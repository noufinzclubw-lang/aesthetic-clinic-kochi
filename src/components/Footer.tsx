import Link from "next/link";
import { clinic } from "@/config/clinic";
import { nav, navTreatments } from "@/lib/nav";
import { addressLines, phone, place, socials, time12 } from "@/lib/site";
import { legal } from "@/content/legal";
import { Logo } from "./ui";
import { TrackLink } from "./Track";

export function Footer() {
  const a = "inline-flex min-h-11 items-center hover:underline underline-offset-4 lg:min-h-9";
  return (
    <footer className="bg-ink pb-20 text-porcelain lg:pb-0">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="col-span-2 lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-[34ch] text-[#d9cfc8]">A skin and hair clinic in {place}. {clinic.tagline}.</p>
        </div>
        <nav aria-label="Footer pages" className="lg:col-span-2"><ul>{[...nav, ["FAQ", "/faq"], ["Book", "/book-appointment"]].map(([n, h]) => <li key={h}><Link className={a} href={h}>{n}</Link></li>)}</ul></nav>
        <nav aria-label="Footer treatments" className="lg:col-span-3"><ul>{navTreatments.flatMap((g) => g.items).map(([n, h]) => <li key={h}><Link className={a} href={h}>{n}</Link></li>)}</ul></nav>
        <div className="col-span-2 lg:col-span-3">
          <address className="not-italic">{addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <div className="mt-5">{clinic.hours.map((h) => <p key={h.days}>{h.days}<br /><span className="text-[#d9cfc8]">{time12(h.open)} to {time12(h.close)}</span></p>)}</div>
          <div className="mt-5 flex flex-col items-start">
            {phone ? <TrackLink event="call_click" className={a} href={phone.href}>{phone.text}</TrackLink> : clinic.isDemo && <span className="text-[#d9cfc8]">{clinic.phoneDisplay}</span>}
            <a className={a} href={`mailto:${clinic.email}`}>{clinic.email}</a>
            {socials.map(([n, h]) => <a key={n} className={`${a} capitalize`} href={h} target="_blank" rel="noopener">{n}</a>)}
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-x-8 gap-y-2 border-t border-white/15 py-6 text-[.95rem] text-[#d9cfc8] lg:flex-row lg:items-center">
        <span className="lg:mr-auto">© {clinic.contentUpdated.slice(0, 4)} {clinic.name}{clinic.isDemo && ". Concept design by Creztio. Not a real clinic."}</span>
        {Object.values(legal).map((l) => <Link key={l.slug} className={a} href={l.slug}>{l.title}</Link>)}
      </div>
    </footer>
  );
}
