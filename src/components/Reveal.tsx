"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.replace("reveal-armed", "reveal-in");
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]:not(.reveal-in)").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("reveal-armed");
      io.observe(el);
    });
    return () => { io.disconnect(); document.querySelectorAll(".reveal-armed").forEach((el) => el.classList.remove("reveal-armed")); };
  }, [path]);
  return null;
}
