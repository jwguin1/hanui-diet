import type { MetadataRoute } from "next";
import { DIET_SITE_URL } from "@/lib/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: DIET_SITE_URL + "/sitemap.xml",
  };
}
