import { site } from "@/config/site";
import { fillPrices } from "./quote";

/** Title, description, canonical and share cards for one page. */
export function pageMetadata({ path, title, description, image }) {
  description = fillPrices(description);
  const images = image ? [{ url: image, alt: title }] : [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Detail Circuit automotive detailing" }];
  return {
    title,
    description,
    ...(site.url && { alternates: { canonical: path } }),
    openGraph: { type: "website", locale: "en_GB", siteName: site.name, ...(site.url && { url: path }), title, description, ...(site.url && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(site.url && { images }) },
  };
}
