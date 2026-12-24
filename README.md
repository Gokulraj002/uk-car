# Detail Circuit

Next.js (App Router), React, JavaScript, CSS Modules. No animation libraries.

```bash
npm install
npm run dev
```

| To change | Edit |
|---|---|
| Phone, email, WhatsApp, Instagram, hours, registered office | `src/config/site.js` |
| Packages, prices, extras, specialist services | `src/content/services.js` |
| Text, pictures and FAQs on each service page | `src/content/pages.js` |
| Main colour and fonts | `src/app/globals.css` (top of file), `src/app/layout.jsx` |
| Before-and-after photos, reviews | `src/content/work.js` |
| General FAQs | `src/content/faqs.js` |
| Live address, enquiry email | `.env.local` (copy `.env.example`) |

```
src/app          one folder per page, metadata, sitemap, robots, enquiry API
src/components   layout, quote (shared state), service (landing page parts), sections, ui
src/content      all page content
src/hooks        scroll film playback
src/lib          quote maths, validation, structured data
public/frames    scroll film frames (built by scripts/build-media.sh)
source-assets    original films, photos, logos and brief
docs/PLAN.md     design system and SEO plan
```
