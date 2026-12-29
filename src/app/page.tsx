import Image from "next/image";
import Link from "next/link";
import film from "../../public/film/manifest.json";
import { clinic } from "@/config/clinic";
import { homeFaqs } from "@/content/faqs";
import { bySlug, procedures, treatmentPath } from "@/content/treatments";
import { faqSchema, graph, hasDoctor, pageMeta, place, waLink } from "@/lib/site";
import { ScrollFilm, type Manifest, type Panel } from "@/components/ScrollFilm";
import { Concerns, type Concern } from "@/components/Concerns";
import { Rows } from "@/components/TreatmentList";
import { BeforeAfter } from "@/components/BeforeAfter";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Visit } from "@/components/Visit";
import { Faqs, JsonLd, Photo } from "@/components/ui";

const city = clinic.address.city;
export const metadata = pageMeta(`Skin and Hair Clinic in ${city}`, `Skin, hair and laser treatments in ${place}. PRP, GFC, microneedling, peels and laser hair reduction. Book a consultation or chat on WhatsApp.`, "/");

const wa = waLink();
const book = { label: "Book a consultation", href: "/book-appointment", kind: "main" as const };
const panels: Panel[] = [
  { from: 0, to: 0.14, title: `Skin and hair care in ${city}, planned around you`, text: `${hasDoctor ? "Doctor-led" : "Personalised"} treatments for acne scars, pigmentation, hair fall and unwanted hair.`, alt: "Woman with dark hair tied back, resting her face against her hand in soft light", actions: [book, wa ? { label: "Chat on WhatsApp", href: wa, kind: "line" } : { label: "See treatments", href: "/treatments", kind: "line" }] },
  { from: 0.18, to: 0.4, title: "Skin", text: "Peels and microneedling for texture, tone and scars.", alt: "Close view of natural skin texture", actions: [{ label: "See skin treatments", href: treatmentPath("microneedling-kochi"), kind: "link" }] },
  { from: 0.44, to: 0.66, title: "Hair", text: "PRP, GFC and mesotherapy for thinning and hair fall.", alt: "Fine strands of dark hair in warm light", actions: [{ label: "See hair treatments", href: treatmentPath("prp-hair-treatment-kochi"), kind: "link" }] },
  { from: 0.7, to: 0.86, title: "Smooth", text: "Laser hair reduction, set to your skin tone.", alt: "Neck and shoulder in soft shadow", actions: [{ label: "See laser treatment", href: treatmentPath("laser-hair-reduction-kochi"), kind: "link" }] },
  { from: 0.9, to: 1, title: "It starts with a conversation", alt: "The same woman, calm, against a pale wall", actions: [book] },
];
const link = (...s: string[]) => s.map((x) => [bySlug(x).name, treatmentPath(x)] as [string, string]);
const concerns: Concern[] = [
  { name: "Hair fall and thinning", image: "/img/curls.jpg", alt: "Long, dark, wavy hair in low light", links: link("prp-hair-treatment-kochi", "gfc-hair-treatment-kochi", "mesotherapy-kochi") },
  { name: "Acne scars", image: "/img/profile.jpg", alt: "Side view of a face with natural skin texture", links: link("microneedling-kochi", "chemical-peel-kochi") },
  { name: "Pigmentation and dull skin", image: "/img/mask.jpg", alt: "Treatment being brushed on to a person’s face", links: link("chemical-peel-kochi", "mesotherapy-kochi") },
  { name: "Unwanted hair", image: "/img/laserarm.jpg", alt: "Laser handpiece above a forearm", links: link("laser-hair-reduction-kochi") },
  { name: "Fine lines and texture", image: "/img/skin.jpg", alt: "Fine lines and pores in close view", links: link("microneedling-kochi", "mesotherapy-kochi") },
];
const steps = [
  ["Consultation", "We look at your skin or scalp, ask about your health and medicines, and listen to what you want to change."],
  ["Your plan", "You get a written plan with the treatment, number of sessions, cost and likely downtime."],
  ["Treatment", "Your clinician explains each step before it starts and checks your comfort throughout."],
  ["Follow-up", "We review your progress, adjust the plan and guide your home care."],
];
const climate = [
  ["Humidity", "Heavy air slows the drying of sweat and oil, so pores block easily.", "Change a thick cream for a gel moisturiser."],
  ["Strong sun", "Ultraviolet light is high all year here and deepens dark marks.", "Use SPF 30 or more, and top it up at lunchtime."],
  ["Sweat", "Salt and friction can bring on rashes and body acne.", "Rinse and change your clothes soon after exercise."],
  ["Monsoon", "Damp shoes, hair and fabric give fungi a place to grow.", "Dry between your toes and wear breathable cotton."],
];

export default function Home() {
  const doc = clinic.doctors[0];
  return (
    <>
      <ScrollFilm film={film as Manifest} panels={panels} />

      <section className="wrap section" aria-label="About the clinic">
        <p className="max-w-[30ch] font-display text-[clamp(1.75rem,3.3vw,3.1rem)] leading-[1.25] lg:max-w-[36ch]">{clinic.name} is a skin and hair clinic in {place}. We offer PRP, GFC, mesotherapy, microneedling, laser hair reduction and chemical peels, each planned after a one-to-one consultation.</p>
      </section>

      <section className="wrap pb-[clamp(4.5rem,9vw,9rem)]"><h2>What would you like help with?</h2><Concerns items={concerns} /></section>

      <section className="bg-white section"><div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><h2>Treatments</h2><Link href="/treatments" className="link">See all treatments</Link></div>
        <Rows rows={procedures.map((t) => ({ name: t.name, line: t.line, sessions: t.sessions, group: t.group, href: treatmentPath(t.slug) }))} />
      </div></section>

      <section className="wrap section grid12">
        <div className="lg:col-span-5"><h2 className="lg:sticky lg:top-32">How it works</h2></div>
        <ol className="rows lg:col-span-7">{steps.map(([t, d], i) => <li key={t} className="grid grid-cols-[3rem_1fr] py-8 lg:grid-cols-[6rem_1fr] lg:py-10"><span className="font-display text-2xl text-laterite" aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p className="prose-w mt-3 text-stone">{d}</p></div></li>)}</ol>
      </section>

      <section className="wrap pb-[clamp(4.5rem,9vw,9rem)] grid12 items-end">
        {doc ? <Photo src={doc.photo} alt={`Portrait of ${doc.name}`} className="aspect-[4/5] lg:col-span-5" />
          : <div className="flex aspect-[4/5] items-center justify-center rounded-[4px] bg-[#e9e3dd] lg:col-span-5"><svg viewBox="0 0 64 64" className="h-32 text-stone/60" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M32 60C32 48 32 42 32 35M32 35C22 30 20 17 32 4C44 17 42 30 32 35ZM32 35C20 36 12 28 12 16C19 17 24 20 26 25M32 35C44 36 52 28 52 16C45 17 40 20 38 25M32 50C27 50 23 47 21 42" /></svg></div>}
        <div className="lg:col-span-6 lg:col-start-7">
          <h2>Your clinician</h2>
          {doc ? <><h3 className="mt-8">{doc.name}</h3><p className="mt-2 text-stone">{doc.qualification}. Registration number {doc.registrationNo}</p><p className="prose-w mt-5">{doc.bio}</p></>
            : <><p className="lede mt-6">The person who plans your treatment should be easy to look up. This space introduces them properly.</p><dl className="rows mt-8">{[["Name", "To be supplied by the clinic"], ["Qualification", "Degree and specialist training"], ["Registration", "Medical council number"]].map(([a, b]) => <div key={a} className="flex flex-wrap justify-between gap-x-6 py-4"><dt>{a}</dt><dd className="text-stone">{b}</dd></div>)}</dl><p className="mt-4 text-[.95rem] text-stone">Sample profile. No clinician is named in this concept design.</p></>}
          <Link href="/about" className="link mt-6">About the clinic</Link>
        </div>
      </section>

      <section className="bg-white section"><div className="wrap grid12 items-center">
        <div className="lg:col-span-4"><h2>Results, shown fairly</h2><p className="mt-6 text-stone">Same person, same light, same angle. Drag the handle, or use your arrow keys, to compare.</p><Link href="/results" className="link mt-4">How we record results</Link></div>
        <div className="lg:col-span-8"><BeforeAfter before="/img/skin.jpg" after="/img/skin.jpg" alt="Close view of skin, used as a sample image" /></div>
      </div></section>

      <section className="relative overflow-hidden bg-ink text-porcelain">
        <div className="relative h-[46vh] min-h-72 lg:h-[62vh]"><Image src="/img/palms.jpg" alt="Coconut palms in morning mist" fill sizes="100vw" className="rounded-none object-cover" /></div>
        <div className="wrap section"><h2 className="max-w-[16ch]">Skin care in {city}’s climate</h2>
          <dl className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">{climate.map(([t, d, tip]) => <div key={t} className="border-t border-white/20 pt-6"><dt className="font-display text-2xl">{t}</dt><dd className="mt-3 max-w-[46ch] text-[#d9cfc8]">{d} <span className="text-porcelain">{tip}</span></dd></div>)}</dl>
          <Link href="/journal/skin-care-kochi-monsoon-humidity" className="btn mt-14 border border-white/40 hover:bg-porcelain hover:text-ink">Read the full guide</Link></div>
      </section>

      <section className="wrap section grid12"><div className="lg:col-span-4"><h2>Questions</h2><Link href="/faq" className="link mt-4">See all questions</Link></div><div className="lg:col-span-8"><Faqs items={homeFaqs} /></div></section>

      <section className="bg-white section" id="enquire"><div className="wrap grid12">
        <div className="lg:col-span-7"><h2>Tell us what you would like to change</h2><div className="mt-12 max-w-xl"><EnquiryForm /></div></div>
        <div className="lg:col-span-4 lg:col-start-9 lg:pt-4"><Visit /></div>
      </div></section>
      <JsonLd data={graph(faqSchema(homeFaqs))} />
    </>
  );
}
