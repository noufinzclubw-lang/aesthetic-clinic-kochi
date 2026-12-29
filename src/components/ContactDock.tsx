"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { phone, waLink } from "@/lib/site";
import { treatmentNames } from "@/lib/nav";
import { track } from "@/lib/track";

/** Desktop: floating WhatsApp button. Mobile: slim bar with Call, WhatsApp and Book. Hidden while a form is on screen. */
export function ContactDock() {
  const path = usePathname();
  const [past, setPast] = useState(false);
  const [form, setForm] = useState(false);
  useEffect(() => {
    const f = () => setPast(scrollY > innerHeight * 0.6);
    f();
    addEventListener("scroll", f, { passive: true });
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); setForm(seen.size > 0); });
    document.querySelectorAll("form").forEach((x) => io.observe(x));
    return () => { removeEventListener("scroll", f); io.disconnect(); };
  }, [path]);
  const wa = waLink(treatmentNames[path]);
  const show = past && !form;
  const cell = "flex min-h-14 flex-1 items-center justify-center font-medium";
  return (
    <>
      {wa && (
        <a href={wa} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" onClick={() => track("whatsapp_click")}
          className={`fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-ink text-porcelain transition-opacity duration-300 hover:bg-laterite lg:flex ${show ? "" : "invisible opacity-0"}`}>
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 8.2c-.6 2.8 3.6 7 6.6 6.8l.9-1.7-2.1-1.1-1 1c-1-.4-2-1.4-2.4-2.5l.9-1-1-2z" /></svg>
        </a>
      )}
      <div className={`fixed inset-x-0 bottom-0 z-40 flex border-t border-hairline bg-porcelain pb-[env(safe-area-inset-bottom)] transition-transform duration-300 lg:hidden ${show ? "" : "invisible translate-y-full"}`}>
        {phone && <a href={phone.href} onClick={() => track("call_click")} className={cell}>Call</a>}
        {wa && <a href={wa} target="_blank" rel="noopener" onClick={() => track("whatsapp_click")} className={`${cell} border-l border-hairline`}>WhatsApp</a>}
        <Link href="/book-appointment" className={`${cell} bg-laterite text-white`}>{phone || wa ? "Book" : "Book a consultation"}</Link>
      </div>
    </>
  );
}
