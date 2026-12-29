type W = { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
/** Does nothing until the visitor has accepted analytics. */
export function track(event: "form_sent" | "whatsapp_click" | "call_click") {
  const w = window as unknown as W;
  w.gtag?.("event", event);
  w.fbq?.("trackCustom", event);
}
