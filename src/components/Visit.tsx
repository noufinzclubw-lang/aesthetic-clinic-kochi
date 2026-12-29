import { clinic } from "@/config/clinic";
import { addressLines, addressPending, phone, time12, waLink } from "@/lib/site";
import { TrackLink } from "./Track";

export function Visit() {
  const wa = waLink();
  return (
    <div className="grid gap-9">
      <div><h3>Address</h3><address className="mt-3 not-italic text-stone">{clinic.name}<br />{addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
        {addressPending && clinic.isDemo && <p className="mt-2 text-[.95rem] text-stone">Building and road to be added by the clinic.</p>}
        {clinic.mapsUrl && <a href={clinic.mapsUrl} target="_blank" rel="noopener" className="link">Get directions</a>}</div>
      <div><h3>Opening hours</h3><dl className="mt-3 text-stone">{clinic.hours.map((h) => <div key={h.days} className="flex max-w-sm justify-between gap-6 py-1"><dt>{h.days}</dt><dd>{time12(h.open)} to {time12(h.close)}</dd></div>)}</dl></div>
      <div><h3>Phone and WhatsApp</h3>
        <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
          {phone ? <TrackLink event="call_click" href={phone.href} className="link">{phone.text}</TrackLink> : <span className="text-stone">{clinic.phoneDisplay}</span>}
          {wa ? <TrackLink event="whatsapp_click" href={wa} target="_blank" rel="noopener" className="btn btn-line">Chat on WhatsApp</TrackLink> : <button type="button" disabled className="btn btn-line">WhatsApp number to be added</button>}
        </p>
        <a href={`mailto:${clinic.email}`} className="link">{clinic.email}</a></div>
    </div>
  );
}
