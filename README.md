# Detail Circuit

Next.js (App Router), React, JavaScript, CSS Modules. No animation libraries.

```bash
npm install
npm run dev      # work on the design (no PHP, so the built-in prices show)
npm run build    # makes the finished site in out/, and the files to upload in hostinger/
npm run start    # runs out/ with PHP at http://localhost:3000
```

The site is plain HTML with a PHP 8.1+ and MySQL admin panel at `/admin/`. No Node is needed on the host.
**To put it live, follow [docs/HOSTING.md](docs/HOSTING.md).**

Once live, change prices, extras, contact details, photos and reviews in the admin panel, not here.

| To change | Edit |
|---|---|
| Package wording, specialist services, starting prices | `src/content/services.js` |
| Text, pictures and FAQs on each service page | `src/content/pages.js` |
| Main colour and fonts | `src/app/globals.css` (top of file), `src/app/layout.jsx` |
| General FAQs | `src/content/faqs.js` |
| Live address | `.env.local` (copy `.env.example`) |

```
src/app          one folder per page, metadata, sitemap, robots
src/components   layout, quote (shared state), service (landing page parts), sections, ui
src/content      all page content
src/hooks        scroll film playback
src/lib          live admin data, quote maths, validation, structured data
public/api       PHP: enquiry form, site data
public/admin     PHP: admin panel
database         MySQL file to import, sample settings file
public/frames    scroll film frames (built by scripts/build-media.sh)
source-assets    original films, photos, logos and brief
docs/PLAN.md     design system and SEO plan
```
