"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type FilmSet = { path: string; ext: string; count: number; width: number; height: number; focus?: { x: number; y: number } };
export type Manifest = { focus: { x: number; y: number }; sets: { desktop: FilmSet; mobile: FilmSet; large: FilmSet | null }; stills: number[] };
export type Panel = { from: number; to: number; title: string; text?: string; alt: string; actions: { label: string; href: string; kind: "main" | "line" | "link" }[] };

const SHORT = "(max-height: 500px) and (pointer: coarse)";
const PORTRAIT = "(max-aspect-ratio: 1/1), (max-width: 767px)";
const src = (s: FilmSet, i: number) => `${s.path}${String(i + 1).padStart(4, "0")}.${s.ext}`;

export function ScrollFilm({ film, panels }: { film: Manifest; panels: Panel[] }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { desktop, mobile } = film.sets;

  useEffect(() => {
    if (!document.documentElement.classList.contains("film-on")) return;
    let dead = false;
    let stop = () => {};
    const mq = matchMedia(PORTRAIT);
    const begin = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true }); // the address bar sliding away must not make the film jump
      const el = root.current!, cv = canvas.current!, ctx = cv.getContext("2d", { alpha: false })!;
      const copies = [...el.querySelectorAll<HTMLElement>(".film-panel")];
      const lenis = new Lenis({ autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      let set = mq.matches ? film.sets.mobile : film.sets.desktop, frames: (HTMLImageElement | undefined)[] = [], run = 0, drawn = -1, want = 0, raf = 0;
      const state = { p: 0 };

      const nearest = (i: number) => {
        for (let d = 0; d < set.count; d++) { if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; }
        return -1;
      };
      const draw = () => {
        raf = 0;
        const i = nearest(want);
        if (i < 0 || i === drawn) return;
        const at = set.focus ?? film.focus, im = frames[i]!, s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight);
        const w = im.naturalWidth * s, h = im.naturalHeight * s;
        ctx.drawImage(im, (cv.width - w) * at.x, (cv.height - h) * at.y, w, h);
        drawn = i;
        cv.dataset.ready = "";
        cv.dataset.frame = String(i + 1);
        // Decode only the neighbours; holding every decoded frame would exhaust memory on phones.
        for (const d of [1, 2, 3, -1, -2]) frames[i + d]?.decode().catch(() => {});
      };
      const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
      const size = () => {
        const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
        if (w === cv.width && h === cv.height) return;
        cv.width = w; cv.height = h; drawn = -1; draw();
      };
      const load = async (list: number[], id: number) => {
        let n = 0;
        await Promise.all(Array.from({ length: 6 }, async () => {
          while (n < list.length && id === run) {
            const i = list[n++], im = new Image();
            im.decoding = "async"; im.src = src(set, i);
            if (!(await new Promise((ok) => { im.onload = () => ok(true); im.onerror = () => ok(false); }))) continue;
            if (id !== run) return;
            frames[i] = im;
            if (Math.abs(i - want) < Math.abs(drawn - want) || drawn < 0) ask();
          }
        }));
      };
      const start = async () => {
        const id = ++run;
        const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string; downlink?: number } }).connection;
        const step = c?.saveData || matchMedia(SHORT).matches ? 2 : 1; // half the frames, half the data
        const big = !c?.saveData && film.sets.large && innerWidth * devicePixelRatio > 2200 && c?.effectiveType === "4g" && (c.downlink ?? 0) >= 8;
        set = mq.matches ? film.sets.mobile : big ? film.sets.large! : film.sets.desktop;
        frames = []; drawn = -1; want = Math.round(state.p * (set.count - 1));
        await load([want], id); // the matching frame first, so the swap from <img> is invisible
        const all = Array.from({ length: set.count }, (_, i) => i);
        await load(all.filter((i) => i % 8 === 0 || i === set.count - 1), id);
        if (scrollY < 40) await new Promise<void>((ok) => { const t = setTimeout(ok, 2500); addEventListener("scroll", () => { clearTimeout(t); ok(); }, { once: true, passive: true }); });
        await load(all.filter((i) => !frames[i] && i % step === 0), id);
      };
      const render = () => {
        const p = state.p;
        copies.forEach((c, i) => {
          const { from, to } = panels[i], f = 0.035;
          const inn = i === 0 ? 1 : (p - from + f) / f, out = i === panels.length - 1 ? 1 : (to + f - p) / f;
          const o = Math.max(0, Math.min(1, inn, out));
          c.style.opacity = String(o);
          c.toggleAttribute("data-live", o > 0.5);
        });
        const n = Math.round(p * (set.count - 1));
        if (n !== want) { want = n; ask(); }
      };
      size();
      void start();
      const tw = gsap.to(state, { p: 1, ease: "none", onUpdate: render, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      const ro = new ResizeObserver(size);
      ro.observe(cv);
      const swap = () => { void start(); ScrollTrigger.refresh(); };
      mq.addEventListener("change", swap);
      // Keyboard users: focusing a link in a hidden panel scrolls the film to that panel.
      const focus = (e: FocusEvent) => {
        const i = copies.findIndex((c) => c.contains(e.target as Node));
        if (i < 0 || copies[i].hasAttribute("data-live")) return;
        const { from, to } = panels[i];
        scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * (i ? (from + to) / 2 : 0), behavior: "instant" });
      };
      el.addEventListener("focusin", focus);
      stop = () => {
        run++; cancelAnimationFrame(raf); ro.disconnect(); mq.removeEventListener("change", swap); el.removeEventListener("focusin", focus);
        tw.scrollTrigger?.kill(); tw.kill(); gsap.ticker.remove(tick); lenis.destroy(); delete cv.dataset.ready;
      };
    };
    // Start once the first picture is on screen, without waiting for the rest of the page on slow connections.
    // If the player cannot load, fall back to the stacked stills.
    const go = () => { if (!dead) begin().catch(() => { if (!dead) document.documentElement.classList.remove("film-on"); }); };
    const first = root.current!.querySelector<HTMLImageElement>(".film-first img")!;
    if (first.complete) go(); else { first.addEventListener("load", go, { once: true }); first.addEventListener("error", go, { once: true }); }
    return () => { dead = true; first.removeEventListener("load", go); first.removeEventListener("error", go); stop(); };
  }, [film, panels]);

  const still = (i: number, first = false) => {
    const f = (s: FilmSet) => src(s, Math.round(film.stills[i] * (s.count - 1)));
    return (
      <picture className={first ? "film-first" : "film-still"}>
        <source media={PORTRAIT} srcSet={f(mobile)} width={mobile.width} height={mobile.height} />
        <img src={f(desktop)} width={desktop.width} height={desktop.height} alt={first ? "" : panels[i].alt} fetchPriority={i === 0 ? "high" : undefined} loading={i === 0 ? "eager" : "lazy"} decoding={i === 0 ? "sync" : "async"} />
      </picture>
    );
  };

  return (
    <section ref={root} className="film" aria-label="Introduction" style={{ "--fx": `${film.focus.x * 100}%`, "--fy": `${film.focus.y * 100}%`, "--mx": `${(mobile.focus ?? film.focus).x * 100}%`, "--my": `${(mobile.focus ?? film.focus).y * 100}%` } as React.CSSProperties}>
      <div className="film-stage">
        {/* Same file as the first still, so the browser downloads it once. */}
        {still(0, true)}
        <canvas ref={canvas} className="film-canvas" aria-hidden="true" />
        <div className="film-wash" />
        <div>
          {panels.map((p, i) => (
            <div key={p.title} className="film-panel">
              {still(i)}
              <div className="film-copy">
                <div>
                  {i === 0 ? <h1>{p.title}</h1> : <h2 className={p.text ? "film-big" : ""}>{p.title}</h2>}
                  {p.text && <p className="lede mt-4 max-w-[40ch] lg:mt-7">{p.text}</p>}
                  <div className="mt-6 flex flex-wrap gap-3 lg:mt-9">
                    {p.actions.map((a) => {
                      const c = a.kind === "link" ? "link" : `btn btn-${a.kind}`;
                      return a.href.startsWith("http") ? <a key={a.label} href={a.href} target="_blank" rel="noopener" className={c}>{a.label}</a> : <Link key={a.label} href={a.href} className={c}>{a.label}</Link>;
                    })}
                  </div>
                </div>
              </div>
              {i === 0 && <span className="film-cue" aria-hidden="true">Scroll</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
