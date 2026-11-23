import type { MetadataRoute } from "next";
import { DIET_SITE_URL } from "@/lib/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/consult", "/reviews"].map((path) => ({ url: new URL(path, DIET_SITE_URL).href }));
}
