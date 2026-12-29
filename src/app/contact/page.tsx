import { clinic } from "@/config/clinic";
import { pageMeta, place } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead, Photo } from "@/components/ui";
import { Visit } from "@/components/Visit";
const { geo, areasServed, address: a, nearestMetro } = clinic;
export const metadata = pageMeta(`Contact Our Skin Clinic in ${place}`, `Address, opening hours, directions and enquiry form for ${clinic.name}, a skin and hair clinic in ${place}, near ${nearestMetro} metro station.`, "/contact");
export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Contact", "/contact"]]} title="Visit us, or ask a question" intro={`${clinic.name} is in ${place} (also known as Cochin), ${a.district} district. The nearest metro station is ${nearestMetro}. Send a message below and we will reply during opening hours.`} />
      <section className="wrap grid12" aria-label="Contact details and form"><div className="lg:col-span-4"><h2 className="sr-only">Contact details</h2><Visit /></div><div className="bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6"><h2 className="!text-[2rem]">Send a message</h2><div className="mt-8"><EnquiryForm /></div></div></section>
      <section className="wrap section grid12 items-center">
        {geo.lat !== null && geo.lng !== null ? <iframe title={`Map showing ${clinic.name}`} src={`https://www.google.com/maps?q=${geo.lat},${geo.lng}&z=16&output=embed`} loading="lazy" className="aspect-[4/3] w-full rounded-[4px] border-0 lg:col-span-7" />
          : <div className="relative lg:col-span-7"><Photo src="/img/bamboo.jpg" alt="Planted corner in a pale, quiet interior" className="aspect-[4/3]" /><p className="mt-3 text-[.95rem] text-stone">The map appears here once the clinic’s location is added.</p></div>}
        <div className="lg:col-span-5"><h2>How do I get there?</h2><p className="mt-6 text-stone">By metro, get off at {nearestMetro} on the {a.city} Metro. Autos wait outside the station. By road, allow extra time between 5:00 pm and 7:30 pm, when the main junctions are slow.</p><p className="mt-5 text-stone">Coming from further away? Tell us your travel time, so that we can plan your consultation and any first treatment in one trip.</p></div>
      </section>
      <section className="bg-white section"><div className="wrap grid12"><h2 className="lg:col-span-5">Which areas do you serve?</h2><div className="lg:col-span-7"><p className="lede">People come to us from {areasServed.slice(0, -1).join(", ")} and {areasServed.at(-1)}.</p><p className="prose-w mt-5 text-stone">All appointments take place at our clinic in {a.area}. We do not offer treatment at home, because lighting, hygiene and emergency equipment matter for every procedure.</p></div></div></section>
    </>
  );
}
