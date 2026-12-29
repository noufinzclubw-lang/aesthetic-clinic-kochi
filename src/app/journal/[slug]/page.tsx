import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic } from "@/config/clinic";
import { articles } from "@/content/articles";
import { bySlug, treatmentPath } from "@/content/treatments";
import { clinicId, graph, pageMeta, url } from "@/lib/site";
import { Bullets, Crumbs, DataTable, JsonLd, Photo, Reviewed } from "@/components/ui";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
const get = async (p: P["params"]) => { const { slug } = await p; return articles.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P) { const x = (await get(params))!; return pageMeta(x.title, x.desc, `/journal/${x.slug}`, "article"); }
export default async function Page({ params }: P) {
  const x = await get(params);
  if (!x) notFound();
  const path = `/journal/${x.slug}`, org = { "@type": "Organization", "@id": clinicId, name: clinic.name };
  return (
    <article>
      <header className="wrap pb-12 pt-28 lg:pt-36"><Crumbs items={[["Journal", "/journal"], [x.title, path]]} /><h1 className="mt-8 max-w-[20ch]">{x.title}</h1><Reviewed /></header>
      <div className="wrap"><Photo src={x.image} alt={x.alt} eager sizes="100vw" className="aspect-[4/3] lg:aspect-[21/9]" /></div>
      <div className="wrap section grid12"><div className="lg:col-span-7 lg:col-start-4"><p className="lede">{x.intro}</p>
        {x.blocks.map((b) => <section key={b.h} className="mt-14"><h2 className="!text-[clamp(1.6rem,2.4vw,2.25rem)]">{b.h}</h2>{b.p.map((p) => <p key={p} className="prose-w mt-5">{p}</p>)}{b.list && <Bullets items={b.list} />}{b.table && <DataTable t={b.table} />}</section>)}
        <div className="mt-16 border-t border-hairline pt-8"><p>This article is general information, not medical advice. <Link className="inline-link" href="/medical-disclaimer">Read the medical disclaimer</Link>.</p><p className="mt-3 flex flex-wrap gap-x-8">{x.related.map((r) => <Link key={r} href={treatmentPath(r)} className="link">{bySlug(r).name}</Link>)}</p></div></div></div>
      <JsonLd data={graph({ "@type": "Article", headline: x.title, description: x.desc, image: url(x.image), datePublished: clinic.contentUpdated, dateModified: clinic.contentUpdated, inLanguage: "en-IN", mainEntityOfPage: url(path), author: org, publisher: org })} />
    </article>
  );
}
