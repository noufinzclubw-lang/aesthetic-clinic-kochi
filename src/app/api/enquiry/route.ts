import { clinic } from "@/config/clinic";
import { blank, digits, spaced, validate, type Enquiry } from "@/lib/enquiry";

// In-memory limit: 5 enquiries per 10 minutes per visitor, per server instance.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const t = Date.now(), recent = (hits.get(ip) ?? []).filter((x) => t - x < 600_000);
  recent.push(t);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 5000) return Response.json({ status: "error" }, { status: 413 });
    raw = JSON.parse(text);
    if (!raw || typeof raw !== "object") throw 0;
  } catch { return Response.json({ status: "error" }, { status: 400 }); }

  const e = Object.fromEntries(Object.entries(blank).map(([k, d]) => [k, typeof raw[k] === typeof d ? raw[k] : d])) as Enquiry;
  if (raw.website) return Response.json({ status: "sent" }); // honeypot
  const errors = validate(e);
  if (Object.keys(errors).length) return Response.json({ status: "invalid", errors }, { status: 422 });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return Response.json({ status: "limited" }, { status: 429 });

  const subject = `Website enquiry: ${e.concern}`;
  const body = [["Name", e.name], ["Mobile", `+91 ${spaced(digits(e.phone))}`], ["Email", e.email], ["Concern", e.concern], ["Treatment", e.treatment], ["Preferred date", e.date], ["Preferred time", e.slot], ["Message", e.message], ["Consent to contact", "Yes"]]
    .filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  const { RESEND_API_KEY, ENQUIRY_FROM, WEB3FORMS_KEY } = process.env;
  try {
    let res: Response;
    const signal = AbortSignal.timeout(10_000);
    if (RESEND_API_KEY && ENQUIRY_FROM)
      res = await fetch("https://api.resend.com/emails", { method: "POST", signal, headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: ENQUIRY_FROM, to: [clinic.email], subject, text: body, ...(e.email && { reply_to: e.email }) }) });
    else if (WEB3FORMS_KEY)
      res = await fetch("https://api.web3forms.com/submit", { method: "POST", signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: clinic.name, message: body }) });
    else return Response.json({ status: "demo" });
    if (!res.ok) throw new Error(`Delivery service replied ${res.status}`);
    return Response.json({ status: "sent" });
  } catch (err) {
    console.error("Enquiry not delivered:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ status: "error" }, { status: 502 });
  }
}
