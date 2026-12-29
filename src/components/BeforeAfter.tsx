"use client";
import Image from "next/image";
import { useState } from "react";
export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [x, setX] = useState(50);
  const same = before === after; // the sample shows one photo in two tones, so no result is implied
  return (
    <figure>
      <div className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[4px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-laterite lg:aspect-[16/10]">
        <Image src={after} alt={alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}><Image src={before} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className={`object-cover ${same ? "grayscale" : ""}`} /></div>
        <span className="absolute left-4 top-4 rounded-full bg-porcelain px-3 py-1 text-[.95rem]">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-porcelain px-3 py-1 text-[.95rem]">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-porcelain" style={{ left: `${x}%` }}>
          <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-porcelain"><svg viewBox="0 0 24 12" className="w-6" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M1 6h22M5 2 1 6l4 4M19 2l4 4-4 4" /></svg></span>
        </div>
        <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Compare before and after" aria-valuetext={`${x}% before, ${100 - x}% after`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <figcaption className="mt-4 text-stone">{same ? "Sample layout. Patient images to be supplied with consent." : "Shown with the patient’s written consent. Results vary from person to person."}</figcaption>
    </figure>
  );
}
