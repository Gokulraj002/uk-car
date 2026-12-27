import { site } from "@/config/site";

export const dynamic = "force-static";

export default function robots() {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(site.url && { sitemap: `${site.url}/sitemap.xml` }) };
}
