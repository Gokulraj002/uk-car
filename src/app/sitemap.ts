import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { serviceHref, servicePages } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/services", "/services/packages", "/services/specialist", "/ceramic-coating", "/prices", "/areas", "/about", "/faqs", "/quote"].map((path) => ({ url: `${site.url}${path}` })),
    ...servicePages.map((p) => ({ url: `${site.url}${serviceHref(p)}`, images: [`${site.url}${p.image}`] })),
  ];
}
