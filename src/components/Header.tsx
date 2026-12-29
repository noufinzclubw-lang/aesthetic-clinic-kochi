"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clinic } from "@/config/clinic";
import { phone, time12 } from "@/lib/site";
import { nav, navTreatments } from "@/lib/nav";
import { Logo } from "./ui";
import { track } from "@/lib/track";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const f = () => setSolid(scrollY > 24);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); panel.current?.querySelector("button")?.focus(); } };
    const out = (e: Event) => { if (!panel.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", out); addEventListener("focusin", out);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); removeEventListener("focusin", out); };
  }, [open]);

  const close = () => { setOpen(false); menu.current?.close(); };
  const current = (h: string) => (path === h || (h !== "/" && path.startsWith(h + "/")) ? "page" as const : undefined);
  const item = "inline-flex min-h-11 items-center underline-offset-8 hover:underline aria-[current=page]:underline";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid || open ? "border-hairline bg-porcelain" : "border-transparent"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label={`${clinic.name}, home`} className="flex min-h-11 items-center"><Logo /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.map(([n, h]) => h === "/treatments" ? (
              <li key={h} ref={panel}>
                <button type="button" aria-expanded={open} aria-controls="treat-panel" onClick={() => setOpen(!open)} className={`${item} gap-2`} aria-current={current(h)}>
                  {n}<svg viewBox="0 0 10 6" className={`w-2.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
                </button>
                <div id="treat-panel" hidden={!open} className="absolute inset-x-0 top-full border-b border-hairline bg-porcelain">
                  <div className="wrap grid grid-cols-12 gap-8 py-12">
                    <div className="col-span-4"><Link href="/treatments" onClick={close} className="link">See all treatments</Link></div>
                    {navTreatments.map((g) => (
                      <div key={g.title} className="col-span-4">
                        <p className="text-stone">{g.title}</p>
                        <ul className="mt-3">{g.items.map(([t, p]) => <li key={p}><Link href={p} onClick={close} aria-current={current(p)} className="inline-flex min-h-11 items-center font-display text-2xl hover:text-laterite">{t}</Link></li>)}</ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ) : <li key={h}><Link href={h} aria-current={current(h)} className={item}>{n}</Link></li>)}
          </ul>
        </nav>
        <Link href="/book-appointment" className="btn btn-main !hidden lg:!inline-flex">Book a consultation</Link>
        <button type="button" onClick={() => menu.current?.showModal()} className="flex min-h-11 items-center px-1 font-medium lg:hidden">Menu</button>
      </div>

      <dialog ref={menu} data-lenis-prevent aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-porcelain text-ink">
        <div className="wrap flex h-[72px] items-center justify-between"><Logo /><button type="button" onClick={close} className="min-h-11 px-1 font-medium">Close</button></div>
        <nav aria-label="Mobile" className="wrap pt-6">
          <ul className="rows">{nav.map(([n, h]) => <li key={h}><Link href={h} onClick={close} aria-current={current(h)} className="flex min-h-16 items-center font-display text-[2rem] aria-[current=page]:text-laterite">{n}</Link></li>)}</ul>
        </nav>
        <div className="wrap py-8 text-stone">
          {phone && <a href={phone.href} onClick={() => track("call_click")} className="link">{phone.text}</a>}
          {clinic.hours.map((h) => <p key={h.days}>{h.days}: {time12(h.open)} to {time12(h.close)}</p>)}
          <Link href="/book-appointment" onClick={close} className="btn btn-main mt-6 w-full">Book a consultation</Link>
        </div>
      </dialog>
    </header>
  );
}
