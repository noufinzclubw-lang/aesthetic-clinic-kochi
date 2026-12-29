import Link from "next/link";
import { clinic } from "@/config/clinic";
import { pageMeta, place } from "@/lib/site";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PageHead } from "@/components/ui";
export const metadata = pageMeta(`Before and After Results in ${clinic.address.city}`, `How our clinic in ${place} photographs and shares treatment results: with written patient consent, matched lighting and no retouching.`, "/results");
const rules = [["Consent comes first", "We share a photograph only when the patient has agreed in writing, knows where it will appear, and understands that they can withdraw later."], ["Matched conditions", "Both pictures use the same room, light, distance and expression. Make-up is removed and hair is dry."], ["No retouching", "Images are cropped to protect identity and are otherwise left alone. Redness, pores and remaining scars stay visible."], ["The full story", "Each pair lists the treatment, number of sessions and time between photographs, including cases where change was modest."]];
export default function Page() {
  return (
    <>
      <PageHead crumbs={[["Results", "/results"]]} title="Results, with the context they need" intro={`Before and after photographs can help you understand what a treatment may do. They cannot tell you what it will do for you. At our clinic in ${place}, we show only consented images, taken in the same light.`} />
      <section className="wrap" aria-label="Comparison"><BeforeAfter before="/img/skin.jpg" after="/img/skin.jpg" alt="Close view of skin, used as a sample image" /></section>
      <section className="wrap section grid12"><h2 className="lg:col-span-5">How we take and share photographs</h2><dl className="rows lg:col-span-7">{rules.map(([a, b]) => <div key={a} className="py-7"><dt className="font-display text-2xl">{a}</dt><dd className="prose-w mt-2 text-stone">{b}</dd></div>)}</dl></section>
      <section className="bg-white section"><div className="wrap grid12"><h2 className="lg:col-span-5">What should I look for in any before and after?</h2><div className="prose-w lg:col-span-7"><p>Check the shadows. Light from the side makes scars look deeper, and light from the front hides them. Look at the hairline and parting too, since a small tilt of the head can make hair seem fuller.</p><p className="mt-5 text-stone">Then ask about timing. A photograph taken a week after treatment may show swelling, which smooths the skin for a while. For scars and hair, a gap of several months tells you far more.</p><Link href="/book-appointment" className="btn btn-main mt-8">Discuss your own case</Link></div></div></section>
    </>
  );
}
