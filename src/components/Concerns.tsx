"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
export type Concern = { name: string; image: string; alt: string; links: [string, string][] };
export function Concerns({ items }: { items: Concern[] }) {
  const [on, setOn] = useState(0);
  return (
    <ul className="rows relative mt-12 lg:min-h-[560px]">
      {items.map((c, i) => (
        <li key={c.name} className="lg:w-[58%]">
          <button type="button" aria-expanded={on === i} aria-controls={`concern-${i}`} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} onFocus={(e) => e.target.matches(":focus-visible") && setOn(i)}
            className={`w-full py-5 text-left font-display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight transition-colors duration-300 lg:py-7 ${on === i ? "text-ink" : "text-stone hover:text-ink"}`}>{c.name}</button>
          <div id={`concern-${i}`} hidden={on !== i} className="pb-7 lg:absolute lg:right-0 lg:top-0 lg:w-[36%] lg:pb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] lg:aspect-[4/5]"><Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover" /></div>
            <p className="mt-3 flex flex-wrap gap-x-6">{c.links.map(([n, h]) => <Link key={h} href={h} className="link">{n}</Link>)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
