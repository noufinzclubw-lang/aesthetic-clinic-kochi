import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { articles } from "@/content/articles";
import { legal } from "@/content/legal";
import { treatmentPath, treatments } from "@/content/treatments";
import { url } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/treatments", ...treatments.map((t) => treatmentPath(t.slug)), "/results", "/journal", ...articles.map((a) => `/journal/${a.slug}`), "/faq", "/contact", "/book-appointment", ...Object.values(legal).map((l) => l.slug)].map((p) => ({ url: url(p), lastModified: clinic.contentUpdated }));
}
