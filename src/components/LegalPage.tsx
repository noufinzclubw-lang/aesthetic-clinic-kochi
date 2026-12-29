import { clinic } from "@/config/clinic";
import type { Legal } from "@/content/legal";
import { dmy } from "@/lib/site";
import { PageHead } from "./ui";
export const LegalPage = ({ l }: { l: Legal }) => (
  <>
    <PageHead crumbs={[[l.title, l.slug]]} title={l.title} intro={l.intro}><p className="mt-6 text-stone">Last updated {dmy(clinic.contentUpdated)}.{clinic.isDemo && " Draft for review by the clinic and its legal adviser."}</p></PageHead>
    <div className="wrap rows pb-28">{l.sections.map(([h, ps]) => <section key={h} className="grid12 !gap-4 py-10"><h2 className="!text-[1.75rem] lg:col-span-5">{h}</h2><div className="prose-w lg:col-span-7">{ps.map((p) => <p key={p} className="mb-4 text-stone">{p}</p>)}</div></section>)}</div>
  </>
);
