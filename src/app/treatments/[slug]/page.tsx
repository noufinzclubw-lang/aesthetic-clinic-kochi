import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic } from "@/config/clinic";
import { bySlug, treatmentPath, treatments } from "@/content/treatments";
import { clinicId, faqSchema, graph, pageMeta, url } from "@/lib/site";
import { Bullets, Crumbs, DataTable, Faqs, JsonLd, Photo, Reviewed } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) { const t = bySlug((await params).slug); return pageMeta(t.title, t.desc, treatmentPath(t.slug)); }

export default async function Page({ params }: P) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const men = !t.procedure, low = men ? "treatment" : t.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
  return (
    <article>
      <header className="wrap grid12 items-end pb-16 pt-28 lg:pt-36">
        <div className="lg:col-span-7 lg:pb-6"><Crumbs items={[["Treatments", "/treatments"], [t.name, treatmentPath(t.slug)]]} /><h1 className="mt-8 max-w-[15ch]">{t.h1}</h1><p className="lede mt-7">{t.answer}</p>
          <a href="#book" className="btn btn-main mt-9">{men ? "Book a consultation" : `Ask about ${low}`}</a></div>
        <Photo src={t.image} alt={t.alt} eager sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]" />
      </header>
      <section className="wrap" aria-label="Quick facts"><dl className="grid grid-cols-2 border-y border-hairline lg:grid-cols-4">{[["Sessions", t.facts.sessions], ["Time per visit", t.facts.time], ["Downtime", t.facts.downtime], ["Cost", t.facts.cost]].map(([a, b]) => <div key={a} className="py-5 pr-4 lg:py-6 lg:pr-6"><dt className="text-stone">{a}</dt><dd className="mt-1 lg:text-lg">{b}</dd></div>)}</dl></section>

      <section className="wrap section grid12"><h2 className="lg:col-span-5">{t.how.q}</h2><div className="lg:col-span-7">{t.how.p.map((p) => <p key={p} className="prose-w mb-5">{p}</p>)}{t.how.table && <DataTable t={t.how.table} />}</div></section>

      <section className="bg-white section"><div className="wrap"><div className="grid gap-14 lg:grid-cols-2 lg:gap-20"><div><h2 className="!text-[clamp(1.75rem,2.6vw,2.5rem)]">Who may it suit?</h2><Bullets items={t.suits} /></div><div><h2 className="!text-[clamp(1.75rem,2.6vw,2.5rem)]">Who should avoid it or wait?</h2><Bullets items={t.avoid} /></div></div><p className="lede mt-12 text-stone">{t.suitNote}</p></div></section>

      <section className="wrap section grid12"><h2 className="lg:col-span-5">What happens on the day?</h2><ol className="rows lg:col-span-7">{t.day.map((d, i) => <li key={d} className="grid grid-cols-[2.5rem_1fr] py-7"><span className="font-display text-2xl text-laterite" aria-hidden="true">{i + 1}</span><p className="prose-w">{d}</p></li>)}</ol></section>

      <section className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20"><div><h2 className="!text-[clamp(1.75rem,2.6vw,2.5rem)]">How do I look after myself afterwards?</h2><Bullets items={t.after} /><p className="prose-w mt-6 text-stone">{t.afterNote}</p></div><div><h2 className="!text-[clamp(1.75rem,2.6vw,2.5rem)]">What are the possible side effects?</h2><Bullets items={t.effects} /></div></section>

      <section className="wrap section grid12"><h2 className="lg:col-span-5">{t.plan.q}</h2><div className="lg:col-span-7">{t.plan.p.map((p) => <p key={p} className="prose-w mb-5">{p}</p>)}<Reviewed /></div></section>

      <section className="wrap pb-[clamp(4.5rem,9vw,9rem)] grid12"><h2 className="lg:col-span-5">{men ? "Questions men ask us" : `Questions about ${low}`}</h2><div className="lg:col-span-7"><Faqs items={t.faqs} />
        <p className="mt-12 text-stone">Related treatments</p><p className="flex flex-wrap gap-x-8">{t.related.map((r) => <Link key={r} href={treatmentPath(r)} className="link">{bySlug(r).name}</Link>)}</p></div></section>

      <section id="book" className="bg-white section"><div className="wrap grid12"><div className="lg:col-span-5"><h2>{men ? "Talk it through with us" : `Is ${low} right for you?`}</h2><p className="lede mt-6 text-stone">Send a few details and we will contact you to arrange a consultation at {clinic.name}. You do not need to decide on a treatment first.</p></div><div className="lg:col-span-6 lg:col-start-7"><EnquiryForm treatment={men ? "" : t.name} /></div></div></section>
      <JsonLd data={graph(...(t.procedure ? [{ "@type": "MedicalProcedure", name: t.name, description: t.answer, url: url(treatmentPath(t.slug)), bodyLocation: t.body, howPerformed: t.day.join(" "), followup: t.after.join(". ") }] : []), { "@type": "MedicalWebPage", name: t.title, url: url(treatmentPath(t.slug)), lastReviewed: clinic.reviewer.name ? clinic.contentUpdated : "", publisher: { "@id": clinicId } }, faqSchema(t.faqs))} />
    </article>
  );
}
