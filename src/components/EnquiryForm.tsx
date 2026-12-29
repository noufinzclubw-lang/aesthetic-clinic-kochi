"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { blank, CONCERNS, digits, slashed, slotsFor, spaced, TREATMENTS, validate, type Enquiry, type Errors } from "@/lib/enquiry";
import { phone, waLink } from "@/lib/site";
import { clinic } from "@/config/clinic";
import { track } from "@/lib/track";

type State = "idle" | "sending" | "sent" | "demo" | "error" | "limited";
const ORDER: (keyof Enquiry)[] = ["concern", "treatment", "name", "phone", "email", "date", "slot", "message", "consent"];

export function EnquiryForm({ steps = false, treatment = "" }: { steps?: boolean; treatment?: string }) {
  const id = useId();
  const [v, setV] = useState<Enquiry>({ ...blank, treatment });
  const [err, setErr] = useState<Errors>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [state, setState] = useState<State>("idle");
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null), trap = useRef<HTMLInputElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (moved.current) head.current?.focus(); }, [step]);
  useEffect(() => { if (state === "sent" || state === "demo") done.current?.focus(); }, [state]);

  const set = <K extends keyof Enquiry>(k: K, x: Enquiry[K]) => {
    setV((o) => { const n = { ...o, [k]: x }; if (k === "date" && n.slot && !slotsFor(n.date).some((s) => s.value === n.slot)) n.slot = ""; return n; });
    setErr((o) => ({ ...o, [k]: undefined }));
  };
  const fail = (e: Errors) => {
    setErr(e);
    const k = ORDER.find((x) => e[x]);
    if (k) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${k}"]`)?.focus());
  };
  const go = (s: 1 | 2) => { moved.current = true; setErr({}); setStep(s); };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (state === "sending") return;
    if (steps && step === 1) { const e = validate(v, 1); return Object.keys(e).length ? fail(e) : go(2); }
    const e = validate(v);
    if (Object.keys(e).length) return fail(e);
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, website: trap.current?.value ?? "" }) });
      const j = (await r.json()) as { status: string; errors?: Errors };
      if (j.status === "invalid") { setState("idle"); return fail(j.errors ?? {}); }
      if (j.status === "sent") track("form_sent");
      setState(j.status === "sent" || j.status === "demo" || j.status === "limited" ? j.status : "error");
    } catch { setState("error"); }
  }

  if (state === "sent" || state === "demo") {
    const first = v.name.trim().split(/\s+/)[0];
    const details = [`Hi ${clinic.name}, I would like to book a consultation.`, `Name: ${v.name.trim()}`, `Concern: ${v.concern}`, v.treatment && `Treatment: ${v.treatment}`, v.date && `Preferred date: ${v.date}`, v.slot && `Preferred time: ${v.slot}`].filter(Boolean).join("\n");
    const wa = waLink(undefined, details);
    return (
      <div ref={done} tabIndex={-1} role="status" className="outline-none">
        {state === "sent"
          ? <p className="font-display text-3xl leading-tight">Thank you, {first}. We have your request and will call or message you to confirm a time.</p>
          : <><p className="font-display text-3xl leading-tight">Demo mode: nothing was sent, {first}.</p><p className="mt-4 text-stone">The form works and your details passed every check, but no delivery service is connected to this concept site. On the live site, the clinic would receive your request and contact you.</p></>}
        {wa && <a href={wa} target="_blank" rel="noopener" onClick={() => track("whatsapp_click")} className="btn btn-main mt-8">Continue on WhatsApp</a>}
      </div>
    );
  }

  const a = (k: keyof Enquiry, hint?: string) => ({ id: `${id}${k}`, name: k, "aria-invalid": err[k] ? true : undefined, "aria-describedby": [err[k] && `${id}${k}-e`, hint].filter(Boolean).join(" ") || undefined });
  const e = (k: keyof Enquiry) => err[k] && <p id={`${id}${k}-e`} className="error">{err[k]}</p>;
  const label = (k: keyof Enquiry, t: string, opt = false) => <label htmlFor={`${id}${k}`} className="label">{t}{opt && <span className="font-normal text-stone"> (optional)</span>}</label>;
  const slots = slotsFor(v.date);
  const count = Object.values(err).filter(Boolean).length;

  return (
    <form ref={form} onSubmit={submit} noValidate className="relative">
      <p className="sr-only" role="alert">{count ? `${count} ${count === 1 ? "answer needs" : "answers need"} attention. ${Object.values(err).filter(Boolean).join(" ")}` : ""}</p>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input ref={trap} name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {steps && <p className="mb-3 text-stone">Step {step} of 2</p>}

      {(!steps || step === 1) && (
        <div className="grid gap-9">
          {steps && <h2 ref={head} tabIndex={-1} className="text-[2rem] outline-none">What can we help with?</h2>}
          <fieldset>
            <legend className={steps ? "sr-only" : "label"}>What can we help with?</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {CONCERNS.map((c) => <label key={c} className="cursor-pointer"><input type="radio" name="concern" value={c} checked={v.concern === c} onChange={() => set("concern", c)} aria-describedby={err.concern ? `${id}concern-e` : undefined} className="peer sr-only" /><span className="pill">{c}</span></label>)}
            </div>
            {e("concern")}
          </fieldset>
          <div>{label("treatment", "Treatment in mind", true)}
            <select {...a("treatment")} value={v.treatment} onChange={(x) => set("treatment", x.target.value)} className="field"><option value="">No preference</option>{TREATMENTS.map((t) => <option key={t}>{t}</option>)}</select>{e("treatment")}</div>
        </div>
      )}

      {(!steps || step === 2) && (
        <div className={`grid gap-9 ${steps ? "" : "mt-9"}`}>
          {steps && <h2 ref={head} tabIndex={-1} className="text-[2rem] outline-none">How do we reach you?</h2>}
          <div>{label("name", "Full name")}<input {...a("name")} value={v.name} onChange={(x) => set("name", x.target.value)} autoComplete="name" maxLength={80} required className="field" />{e("name")}</div>
          <div>{label("phone", "Mobile number")}
            <div className="flex items-end gap-3"><span className="flex min-h-[52px] items-center border-b border-[#94867d] text-lg text-stone">+91</span>
              <input {...a("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" required value={spaced(v.phone)} onChange={(x) => set("phone", digits(x.target.value))} className="field" /></div>{e("phone")}</div>
          {steps && <div>{label("email", "Email", true)}<input {...a("email")} type="email" autoComplete="email" value={v.email} onChange={(x) => set("email", x.target.value.trim())} className="field" />{e("email")}</div>}
          <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
            <div>{label("date", "Preferred date", true)}<input {...a("date")} inputMode="numeric" placeholder="DD/MM/YYYY" autoComplete="off" value={v.date} onChange={(x) => set("date", slashed(x.target.value))} className="field" />{e("date")}</div>
            <div>{label("slot", "Preferred time", true)}<select {...a("slot")} value={v.slot} onChange={(x) => set("slot", x.target.value)} className="field"><option value="">Any time</option>{slots.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>{e("slot")}</div>
          </div>
          <div>{label("message", "Message", true)}<textarea {...a("message", `${id}note`)} rows={3} maxLength={300} value={v.message} onChange={(x) => set("message", x.target.value)} className="field resize-y" />
            <p id={`${id}note`} className="mt-2 flex justify-between gap-4 text-[.95rem] text-stone"><span>Please do not include medical reports here.</span><span>{v.message.length}/300</span></p>{e("message")}</div>
          <div>
            <div className="flex items-start gap-3"><input {...a("consent")} type="checkbox" checked={v.consent} onChange={(x) => set("consent", x.target.checked)} required className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]" />
              <label htmlFor={`${id}consent`}>I agree to be contacted about my enquiry by phone or WhatsApp.</label></div>
            <Link href="/privacy-policy" className="inline-link ml-9 inline-flex min-h-11 items-center">Privacy policy</Link>{e("consent")}
          </div>
        </div>
      )}

      {(state === "error" || state === "limited") && (
        <p role="alert" className="error mt-6">{state === "limited" ? "We have received several requests from you already. Please wait ten minutes and try again." : "Sorry, your request was not sent. Your details are still here, so please try again in a moment."} {phone && <>You can also call us on <a className="underline" href={phone.href}>{phone.text}</a>.</>}</p>
      )}
      <div className="mt-9 flex flex-wrap items-center gap-3">
        {steps && step === 2 && <button type="button" className="btn btn-line" onClick={() => go(1)}>Back</button>}
        <button type="submit" className="btn btn-main" aria-disabled={state === "sending" || undefined}>{steps && step === 1 ? "Continue" : state === "sending" ? "Sending…" : "Send my request"}</button>
      </div>
    </form>
  );
}
