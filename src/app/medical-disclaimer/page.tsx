import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/content/legal";
import { pageMeta } from "@/lib/site";
const l = legal.disclaimer;
export const metadata = pageMeta(l.title, l.desc, l.slug);
export default function Page() { return <LegalPage l={l} />; }
