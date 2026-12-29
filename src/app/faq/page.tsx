import Link from "next/link";
import { clinic } from "@/config/clinic";
import { allFaqs, faqGroups } from "@/content/faqs";
import { faqSchema, graph, pageMeta, place } from "@/lib/site";
import { Faqs, JsonLd, PageHead } from "@/components/ui";
export const metadata = pageMeta(`Skin, Hair and Laser FAQs in ${clinic.address.city}`, `Answers on PRP, GFC, laser safety for Indian skin, peels, pregnancy, fees, opening hours and booking at our clinic in ${place}.`, "/faq");
export default function Page() {
  return (
    <>
      <PageHead crumbs={[["FAQ", "/faq"]]} title="Questions people ask us" intro={`Short, direct answers about skin, hair and laser treatment at ${clinic.name} in ${place}. If yours is not here, send it to us. We would rather you asked than guessed.`} />
      {faqGroups.map((g) => <section key={g.title} className="wrap grid12 pb-20"><h2 className="!text-[clamp(1.75rem,2.6vw,2.5rem)] lg:col-span-4">{g.title}</h2><div className="lg:col-span-8"><Faqs items={g.items} /></div></section>)}
      <div className="wrap pb-28"><Link href="/contact" className="btn btn-main">Ask another question</Link></div>
      <JsonLd data={graph(faqSchema(allFaqs))} />
    </>
  );
}
