"use client";
import Script from "next/script";
import { useSyncExternalStore } from "react";
const GA = process.env.NEXT_PUBLIC_GA_ID, PX = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const KEY = "analytics-consent";
const sub = (f: () => void) => { addEventListener("consent", f); return () => removeEventListener("consent", f); };
const read = () => { try { return localStorage.getItem(KEY) ?? "ask"; } catch { return "no"; } };

export function Analytics() {
  const state = useSyncExternalStore(sub, read, () => "wait");
  if (!GA && !PX) return null;
  const set = (v: string) => { try { localStorage.setItem(KEY, v); } catch {} dispatchEvent(new Event("consent")); };
  if (state === "ask")
    return (
      <section aria-label="Cookie choice" className="fixed inset-x-4 bottom-24 z-[60] max-w-md rounded-[4px] border border-hairline bg-white p-6 lg:bottom-6 lg:left-6">
        <p>May we use analytics cookies to see which pages are useful? The site works the same either way.</p>
        <div className="mt-4 flex gap-3"><button className="btn btn-line" onClick={() => set("yes")}>Accept</button><button className="btn btn-line" onClick={() => set("no")}>Decline</button></div>
      </section>
    );
  if (state !== "yes") return null;
  return (
    <>
      {GA && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} /><Script id="ga">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${GA}")`}</Script></>}
      {PX && <Script id="px">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${PX}");fbq("track","PageView")`}</Script>}
    </>
  );
}
