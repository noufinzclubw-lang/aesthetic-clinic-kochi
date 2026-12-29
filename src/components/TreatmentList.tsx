"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./ui";
export type Row = { name: string; line: string; sessions: string; href: string; group: string };
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="rows">
      {rows.map((t) => (
        <li key={t.href}><Link href={t.href} className="group grid gap-x-8 gap-y-1 py-6 transition-colors hover:text-laterite lg:grid-cols-12 lg:items-baseline lg:py-8">
          <span className="font-display text-[1.75rem] leading-tight lg:col-span-4 lg:text-[2.1rem]">{t.name}</span>
          <span className="lg:col-span-5">{t.line}</span>
          <span className="flex items-center justify-between text-stone lg:col-span-3">{t.sessions}<span className="text-laterite transition-transform duration-300 group-hover:translate-x-1.5"><Arrow /></span></span>
        </Link></li>
      ))}
    </ul>
  );
}
export function TreatmentFilter({ rows }: { rows: Row[] }) {
  const [f, setF] = useState("All");
  const shown = rows.filter((r) => f === "All" || r.group === f);
  return (
    <>
      <div role="group" aria-label="Filter treatments" className="mb-8 flex flex-wrap gap-2.5">{["All", "Skin", "Hair", "Laser"].map((g) => <button key={g} type="button" aria-pressed={f === g} onClick={() => setF(g)} className="pill">{g}</button>)}</div>
      <p className="sr-only" role="status">{shown.length} treatments shown</p>
      <Rows rows={shown} />
    </>
  );
}
