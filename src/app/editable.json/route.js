import { ceramicFaqs, faqs } from "@/content/faqs";
import { servicePages } from "@/content/pages";
import { services, specialist } from "@/content/services";
import { textGroups } from "@/content/texts";

export const dynamic = "force-static";

/** The original wording, for the admin panel. scripts/after-build.mjs moves it into a private folder. */
export function GET() {
  const originals = servicePages.map((p) => {
    const s = services.find((x) => x.id === p.id) ?? specialist.find((x) => x.id === p.id);
    const { id, slug, label, tag, h1, intro, suits, more, image, alt, points, extras = [], faqs: questions } = p;
    return [id, {
      slug, label, tag, h1, intro, suits, more, image, alt, points, extras, faqs: questions,
      summary: s.summary ?? "", description: s.description ?? s.text ?? "",
      exterior: s.exterior ?? [], interior: s.interior ?? [], covers: p.covers?.items ?? [],
    }];
  });
  return Response.json({ groups: textGroups, services: Object.fromEntries(originals), faqs: { faqs, "faqs.ceramic": ceramicFaqs } });
}
