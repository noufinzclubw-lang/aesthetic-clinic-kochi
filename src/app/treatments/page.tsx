import { clinic } from "@/config/clinic";
import { treatments, treatmentPath } from "@/content/treatments";
import { pageMeta, place } from "@/lib/site";
import { PageHead, Photo } from "@/components/ui";
import { TreatmentFilter } from "@/components/TreatmentList";
const city = clinic.address.city;
export const metadata = pageMeta(`Skin, Hair and Laser Treatments in ${city}`, `Compare PRP, GFC, mesotherapy, microneedling, laser hair reduction and chemical peels in ${place}: what each is for and how many sessions to expect.`, "/treatments");
export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Treatments", "/treatments"]]} title={`Skin, hair and laser treatments in ${city}`} intro={`${clinic.name} offers six treatments in ${place}: PRP, GFC and mesotherapy for thinning hair, microneedling and chemical peels for scars and tone, and laser for unwanted hair. Filter the list, or start with a consultation if you are unsure.`} />
      <section className="wrap" aria-label="All treatments"><TreatmentFilter rows={treatments.map((t) => ({ name: t.name, line: t.line, sessions: t.sessions, group: t.group, href: treatmentPath(t.slug) }))} /></section>
      <section className="wrap section grid12 items-center"><Photo src="/img/profile.jpg" alt="Person resting with eyes closed during a facial treatment" className="aspect-[4/5] lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7"><h2>How do we decide what suits you?</h2><p className="lede mt-7 text-stone">We begin with the cause, not the machine. Hair fall can come from low iron, hormones or family history, and each needs a different answer. Dark marks and true scars look alike in a mirror but respond to different things.</p><p className="prose-w mt-5 text-stone">Sometimes the right advice is a cream, a blood test or no treatment at all. You will hear that from us too.</p></div></section>
    </>
  );
}
