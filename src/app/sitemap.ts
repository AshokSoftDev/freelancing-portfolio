import type { MetadataRoute } from "next";
import { paths, site } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return site ? paths.map((path) => ({ url: site + path })) : [];
}
