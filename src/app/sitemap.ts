import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { areaPages, serviceHref, servicePages } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/services", "/ceramic-coating", "/prices", "/areas", "/faqs", "/quote"].map((path) => ({ url: `${site.url}${path}` })),
    ...servicePages.map((p) => ({ url: `${site.url}${serviceHref(p)}`, images: [`${site.url}${p.image}`] })),
    ...areaPages.map((a) => ({ url: `${site.url}/areas/${a.slug}` })),
  ];
}
