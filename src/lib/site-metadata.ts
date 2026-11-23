import type { Metadata } from "next";
import { DIET_SITE_URL } from "./clinic";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, DIET_SITE_URL).href;
  const image = DIET_SITE_URL + "/og-image.jpg";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url,
      siteName: "일산한의원 다이어트",
      locale: "ko_KR",
      type: "website",
      images: [{ url: image, alt: "일산한의원 감비환" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
