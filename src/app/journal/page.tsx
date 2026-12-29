import Link from "next/link";
import { clinic } from "@/config/clinic";
import { articles } from "@/content/articles";
import { pageMeta, place } from "@/lib/site";
import { PageHead, Photo } from "@/components/ui";
export const metadata = pageMeta(`Skin and Hair Journal from ${clinic.address.city}`, `Plain-language guides to hair fall, laser and skin care in ${clinic.address.city}’s climate, written by our clinic in ${place}.`, "/journal");
export default function Page() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHead crumbs={[["Journal", "/journal"]]} title="Read before you decide" intro={`Guides from our clinic in ${place} on hair fall, laser and everyday skin care in ${clinic.address.city}. They explain what is known, what is uncertain and what to ask, whichever clinic you choose.`} />
      <section className="wrap" aria-label="Articles">
        <Link href={`/journal/${first.slug}`} className="group grid12 items-center"><Photo src={first.image} alt={first.alt} eager className="aspect-[4/3] lg:col-span-7" /><div className="lg:col-span-5"><h2 className="group-hover:text-laterite">{first.title}</h2><p className="mt-5 text-stone">{first.desc}</p></div></Link>
        <div className="section grid gap-14 md:grid-cols-2 lg:gap-8">{rest.map((x, i) => <Link key={x.slug} href={`/journal/${x.slug}`} className={`group ${i ? "lg:mt-24" : ""}`}><Photo src={x.image} alt={x.alt} className="aspect-[4/3]" /><h2 className="mt-6 !text-[clamp(1.6rem,2.4vw,2.25rem)] group-hover:text-laterite">{x.title}</h2><p className="prose-w mt-3 text-stone">{x.desc}</p></Link>)}</div>
      </section>
    </>
  );
}
