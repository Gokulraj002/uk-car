# Detail Circuit

Next.js (App Router), React, TypeScript, CSS Modules. No animation libraries.

```bash
npm install
npm run dev
```

| To change | Edit |
|---|---|
| Phone, email, WhatsApp, Instagram, hours, registered office | `src/config/site.ts` |
| Packages, prices, extras, specialist services | `src/content/services.ts` |
| Before-and-after photos, reviews | `src/content/work.ts` |
| FAQs | `src/content/faqs.ts` |
| Live address, enquiry email | `.env.local` (copy `.env.example`) |

```
src/app          page, metadata, sitemap, robots, enquiry API
src/components   layout, quote (shared state), sections, ui
src/content      all page content
src/hooks        scroll film playback
src/lib          quote maths, validation, structured data
public/frames    scroll film frames (built by scripts/build-media.sh)
source-assets    original films, logos and brief
docs/PLAN.md     design system and SEO plan
```
