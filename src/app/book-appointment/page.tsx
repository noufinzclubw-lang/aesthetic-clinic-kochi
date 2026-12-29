import { clinic } from "@/config/clinic";
import { pageMeta, place } from "@/lib/site";
import { Crumbs } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
export const metadata = pageMeta(`Book a Skin or Hair Consultation in ${clinic.address.city}`, `Request a consultation at ${clinic.name} in ${place}. Choose a concern, a day and a time, and we will call or message you to confirm.`, "/book-appointment");
export default function Page() {
  return (
    <div className="wrap grid12 pb-28 pt-28 lg:pt-36">
      <div className="lg:col-span-5"><Crumbs items={[["Book", "/book-appointment"]]} /><h1 className="mt-8">Book a consultation</h1><p className="lede mt-7 text-stone">Request a skin or hair consultation at {clinic.name} in {place}. It takes about a minute. We will then call or message you to agree a time.</p>
        <div className="mt-10 hidden lg:block"><h2 className="!text-2xl">Good to have with you</h2><ul className="mt-3 text-stone"><li>Names of any medicines you take</li><li>Recent blood tests, if your concern is hair fall</li><li>Photographs of how your skin or hair used to look</li></ul></div></div>
      <div className="bg-white p-6 sm:p-12 lg:col-span-6 lg:col-start-7"><EnquiryForm steps /></div>
    </div>
  );
}
