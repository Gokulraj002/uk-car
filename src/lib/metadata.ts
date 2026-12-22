import type { Metadata } from "next";
import { site } from "@/config/site";

/** Title, description, canonical and share cards for one page. */
export function pageMetadata({ path, title, description, image }: { path: string; title: string; description: string; image?: string }): Metadata {
  const images = image ? [{ url: image, width: 1280, height: 720, alt: title }] : [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Detail Circuit automotive detailing" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_GB", siteName: site.name, url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
