import type { Metadata } from "next";
import { clinic } from "@/config/clinic";

const a = clinic.address;
const given = (s: string) => Boolean(s) && !s.trim().startsWith("[");

export const place = `${a.area}, ${a.city}`;
export const phone = clinic.phoneE164
  ? { href: `tel:${clinic.phoneE164}`, text: clinic.phoneE164.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2") }
  : null;
export const streetLines = [a.line1, a.line2].filter(given);
export const addressLines = [...streetLines, a.area, `${a.city} ${a.pin}`, a.state];
export const addressPending = streetLines.length === 0;
export const socials = Object.entries(clinic.social).filter(([, v]) => v);
export const hasDoctor = clinic.doctors.length > 0;

export const time12 = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const dmy = (iso: string) => iso.split("-").reverse().join("/");

export const waLink = (treatment?: string, details?: string) =>
  clinic.whatsapp
    ? `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
        details ??
          (treatment
            ? `Hi ${clinic.name}, I would like to know more about ${treatment}.`
            : `Hi ${clinic.name}, I would like to book a consultation.`),
      )}`
    : null;

const sunday = clinic.hours.find((h) => h.dow.includes(0));
export const sundayText = sunday
  ? `Yes. We are open on Sundays from ${time12(sunday.open)} to ${time12(sunday.close)}.`
  : "No. We are closed on Sundays.";

export function pageMeta(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const full = `${title} | ${clinic.name}`;
  const image = `/og?t=${encodeURIComponent(title)}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    robots: clinic.isDemo ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title: full, description, url: path, siteName: clinic.name, locale: "en_IN", type, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

/* ---------- structured data ---------- */
type Json = Record<string, unknown>;
const clean = (v: unknown): unknown => {
  if (Array.isArray(v)) {
    const r = v.map(clean).filter((x) => x !== undefined);
    return r.length ? r : undefined;
  }
  if (v && typeof v === "object") {
    const e = Object.entries(v).map(([k, x]) => [k, clean(x)] as const).filter(([, x]) => x !== undefined);
    return e.some(([k]) => k !== "@type") ? Object.fromEntries(e) : undefined;
  }
  return v === "" || v === null || v === undefined ? undefined : v;
};
export const url = (p: string) => new URL(p, clinic.siteUrl).toString().replace(/\/$/, "");
export const graph = (...items: Json[]) => ({ "@context": "https://schema.org", "@graph": items.map(clean).filter(Boolean) });
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const clinicId = `${url("/")}/#clinic`;

export const clinicSchema = (): Json => ({
  "@type": "MedicalClinic", "@id": clinicId, name: clinic.name, slogan: clinic.tagline, url: url("/"),
  logo: url(clinic.logo.lockup), image: url("/og"), telephone: clinic.phoneE164,
  email: clinic.email.endsWith("@example.com") ? "" : clinic.email,
  address: { "@type": "PostalAddress", streetAddress: [...streetLines, a.area].join(", "), addressLocality: a.city, addressRegion: a.state, postalCode: a.pin, addressCountry: a.country },
  geo: clinic.geo.lat !== null && clinic.geo.lng !== null ? { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng } : null,
  hasMap: clinic.mapsUrl,
  openingHoursSpecification: clinic.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.dow.map((d) => DAYS[d]), opens: h.open, closes: h.close })),
  areaServed: clinic.areasServed.map((n) => ({ "@type": "Place", name: `${n}, ${a.city}` })),
  sameAs: socials.map(([, v]) => v),
});
export const websiteSchema = (): Json => ({ "@type": "WebSite", "@id": `${url("/")}/#website`, name: clinic.name, url: url("/"), inLanguage: "en-IN", publisher: { "@id": clinicId } });
export type Crumb = [string, string];
export const crumbSchema = (c: Crumb[]): Json => ({ "@type": "BreadcrumbList", itemListElement: c.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) })) });
export type QA = { q: string; a: string };
export const faqSchema = (f: QA[]): Json => ({ "@type": "FAQPage", mainEntity: f.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
export const doctorSchema = (): Json[] => clinic.doctors.map((d) => ({ "@type": "Physician", name: d.name, description: d.bio, image: d.photo && url(d.photo), identifier: d.registrationNo, parentOrganization: { "@id": clinicId } }));
export { clinicId };
