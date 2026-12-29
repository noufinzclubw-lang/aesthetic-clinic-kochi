import { clinic } from "@/config/clinic";
import { time12 } from "./site";

export const CONCERNS = ["Hair fall", "Acne scars", "Pigmentation", "Unwanted hair", "Skin texture", "Not sure yet"];
export const TREATMENTS = ["PRP therapy", "GFC treatment", "Mesotherapy", "Microneedling", "Laser hair reduction", "Chemical peels", "Please advise me"];
export type Enquiry = { concern: string; treatment: string; name: string; phone: string; email: string; date: string; slot: string; message: string; consent: boolean };
export type Errors = Partial<Record<keyof Enquiry, string>>;
export const blank: Enquiry = { concern: "", treatment: "", name: "", phone: "", email: "", date: "", slot: "", message: "", consent: false };

/** Accepts pasted numbers with +91, 91, 0, spaces or dashes. Returns up to 10 digits. */
export function digits(v: string) {
  let d = v.replace(/\D/g, "");
  if (/^\s*\+\s*91/.test(v)) d = d.slice(2);
  else if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  return d.replace(/^0+/, "").slice(0, 10);
}
export const spaced = (d: string) => (d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d);
export const slashed = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 8); return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join("/"); };

export function parseDate(v: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  return d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1 ? d : null;
}
const now = () => new Date(Date.now() + 5.5 * 3600e3); // India time, read through UTC getters
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const hhmm = (n: number) => `${Math.floor(n / 60)}:${n % 60}`;
const PARTS: [string, number, number][] = [["Morning", 0, 720], ["Afternoon", 720, 960], ["Evening", 960, 1440]];

/** Morning, Afternoon and Evening, trimmed to that day's opening hours. */
export function slotsFor(date: string): { value: string; label: string }[] {
  const d = parseDate(date);
  const h = d ? clinic.hours.find((x) => x.dow.includes(d.getUTCDay())) : clinic.hours[0];
  if (!h) return [];
  const n = now();
  const today = d && d.toISOString().slice(0, 10) === n.toISOString().slice(0, 10) ? n.getUTCHours() * 60 + n.getUTCMinutes() : -1;
  return PARTS.flatMap(([value, a, b]) => {
    const s = Math.max(a, mins(h.open)), e = Math.min(b, mins(h.close));
    return e > s && e > today ? [{ value, label: `${value}, ${time12(hhmm(s))} to ${time12(hhmm(e))}` }] : [];
  });
}

export function validate(e: Enquiry, step?: 1 | 2): Errors {
  const r: Errors = {};
  if (step !== 2) {
    if (!CONCERNS.includes(e.concern)) r.concern = "Please choose one. “Not sure yet” is fine.";
    if (e.treatment && !TREATMENTS.includes(e.treatment)) r.treatment = "Please choose a treatment from the list.";
  }
  if (step !== 1) {
    if (e.name.trim().length < 2 || e.name.length > 80) r.name = "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(digits(e.phone))) r.phone = "Please enter a 10-digit Indian mobile number, starting with 6, 7, 8 or 9.";
    if (e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email)) r.email = "This email address looks incomplete. You can also leave it empty.";
    if (e.date) {
      const d = parseDate(e.date);
      if (!d) r.date = "Please write the date as DD/MM/YYYY.";
      else if (d.toISOString().slice(0, 10) < now().toISOString().slice(0, 10)) r.date = "This date has passed. Please choose today or later.";
      else if (!slotsFor(e.date).length) r.date = "We are closed then. Please choose another day.";
    }
    if (e.slot && !r.date && !slotsFor(e.date).some((s) => s.value === e.slot)) r.slot = "That time is not available on this day.";
    if (e.message.length > 300) r.message = "Please keep your message under 300 characters.";
    if (e.consent !== true) r.consent = "Please tick the box so that we may contact you.";
  }
  return r;
}
