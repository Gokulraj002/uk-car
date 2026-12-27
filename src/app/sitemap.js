import { site } from "@/config/site";
import { serviceHref, servicePages } from "@/content/pages";

export const dynamic = "force-static";

export default function sitemap() {
  if (!site.url) return [];
  return [
    ...["", "/services", "/services/packages", "/services/specialist", "/ceramic-coating", "/prices", "/areas", "/about", "/faqs", "/quote"].map((path) => ({ url: `${site.url}${path}/` })),
    ...servicePages.map((p) => ({ url: `${site.url}${serviceHref(p)}/`, images: [`${site.url}${p.image}`] })),
  ];
}
