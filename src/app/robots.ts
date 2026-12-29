import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return site
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: site + "/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
