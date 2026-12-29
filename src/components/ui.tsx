import Image from "next/image";
import Link from "next/link";
import { clinic } from "@/config/clinic";
import { crumbSchema, dmy, graph, type Crumb, type QA } from "@/lib/site";
import type { Table } from "@/content/treatments";

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export function Logo({ light = false, className = "h-9" }: { light?: boolean; className?: string }) {
  if (clinic.logo.useFile)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={light ? clinic.logo.light : clinic.logo.lockup} alt={clinic.name} className={`${className} w-auto rounded-none`} />;
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-porcelain" : "text-ink"}`}>
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M32 60C32 48 32 42 32 35M32 35C22 30 20 17 32 4C44 17 42 30 32 35ZM32 35C20 36 12 28 12 16C19 17 24 20 26 25M32 35C44 36 52 28 52 16C45 17 40 20 38 25M32 50C27 50 23 47 21 42" />
      </svg>
      <span className="whitespace-nowrap font-display text-[.95rem] uppercase leading-none tracking-[.16em] sm:text-[1.05rem]">{clinic.name}</span>
    </span>
  );
}

export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [["Home", "/"], ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-[.95rem] text-stone">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map(([n, p], i) => (
            <li key={p} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < all.length - 1 ? <Link href={p} className="inline-flex min-h-11 items-center hover:text-ink hover:underline">{n}</Link> : <span aria-current="page">{n}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={graph(crumbSchema(all))} />
    </>
  );
}

export function PageHead({ crumbs, title, intro, children }: { crumbs: Crumb[]; title: string; intro: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pb-14 pt-28 lg:pb-20 lg:pt-36">
      <Crumbs items={crumbs} />
      <h1 className="mt-8 max-w-[16ch] lg:max-w-[18ch]">{title}</h1>
      <p className="lede mt-7 text-stone">{intro}</p>
      {children}
    </header>
  );
}

export const Faqs = ({ items }: { items: QA[] }) => (
  <div className="rows">
    {items.map(({ q, a }) => (
      <details key={q} className="group">
        <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
          <h3 className="text-[1.25rem]">{q}</h3>
          <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-laterite transition-transform duration-300 group-open:rotate-45" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M10 2v16M2 10h16" /></svg>
        </summary>
        <p className="prose-w pb-7 text-stone">{a}</p>
      </details>
    ))}
  </div>
);

export const DataTable = ({ t }: { t: Table }) => (
  <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label={t.caption}>
    <table className="w-full border-collapse text-left text-[.95rem] sm:text-base">
      <caption className="pb-3 text-left text-[.95rem] text-stone">{t.caption}</caption>
      <thead><tr className="border-b border-ink">{t.head.map((h, i) => (h ? <th key={i} scope="col" className="py-3 pr-5 font-medium">{h}</th> : <td key={i} />))}</tr></thead>
      <tbody>{t.rows.map((r) => <tr key={r[0]} className="border-b border-hairline align-top">{r.map((c, i) => (i ? <td key={i} className="py-3 pr-3 text-stone sm:pr-5">{c}</td> : <th key={i} scope="row" className="py-3 pr-3 font-medium sm:pr-5">{c}</th>))}</tr>)}</tbody>
    </table>
  </div>
);

export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="rows mt-6">{items.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>
);

export function Reviewed() {
  const r = clinic.reviewer;
  return (
    <p className="mt-8 text-[.95rem] text-stone">
      Written by the {clinic.name} team.{" "}
      {r.name ? `Medically reviewed by ${r.name}, ${r.qualification}, ${r.date}.` : "Medically reviewed by [name, qualification], [date], to be completed by the clinic."}{" "}
      Last updated <time dateTime={clinic.contentUpdated}>{dmy(clinic.contentUpdated)}</time>.
    </p>
  );
}

export const Photo = ({ src, alt, className = "", sizes = "(min-width:1024px) 50vw, 100vw", eager = false }: { src: string; alt: string; className?: string; sizes?: string; eager?: boolean }) => (
  <div className={`relative overflow-hidden rounded-[4px] ${className}`} data-reveal={eager ? undefined : ""}>
    <Image src={src} alt={alt} fill sizes={sizes} preload={eager} fetchPriority={eager ? "high" : undefined} className="object-cover" />
  </div>
);

export const Arrow = () => (
  <svg viewBox="0 0 24 12" className="w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" /></svg>
);
