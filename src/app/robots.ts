import type { MetadataRoute } from "next";
import { url } from "@/lib/site";
// Crawling stays allowed in demo mode, so that search engines can see the noindex tag on each page.
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: url("/sitemap.xml") }; }
