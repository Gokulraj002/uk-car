# Detail Circuit website: design and SEO plan

Direction: a premium look close in structure to topazdetailing.com (dark picture panels, slash headings, an About / Questions / Booking row), in black and silver with Detail Circuit's own logo, film, wording and layouts.

## Design system (`src/app/globals.css`)
| Token | Value | Use |
|---|---|---|
| Black `#0A0A0B`, charcoal `#131416`, `#1B1D20` | surfaces | page, raised sections, menus |
| Silver `#CED8E2`, white | from the logo | buttons, selected states, headings, text |
| Cyan `#00F2E2` | logo "C" | slash marks, current menu item, film progress. Nothing larger |

- **Type:** Barlow Condensed in capitals for headings, buttons and menus. Barlow for text.
- **Shape:** square corners, and the logo's 25 degree slant in the shutters, picture wipes, light sweep and progress marks.
- **Pictures:** `npm run media` rebuilds the film frames. `python3 scripts/grade-photos.py` turns `source-assets/photos` into the black-and-silver set in `public/images/mono`.

## Home page
Scroll film with headlines (opens through slanted shutters) → four service panels → About, Questions, Request a booking → ceramic coating → how to book → service area.

The short booking form is step one. Its answers carry to `/quote` in memory and are never stored.

## Content rule
The site states only what is in the business content PDF. Do not add claims, promises, towns or technical advice the business has not supplied.

## Pages
| Page | Search intent |
|---|---|
| `/` | mobile car detailing Hertfordshire / Essex |
| `/services` | overview of all services |
| `/services/...` (12) | one page per service, each with its own title, text, inclusions and FAQs |
| `/ceramic-coating` | compare 3-year and 7-year coatings, with the second scroll film |
| `/prices` | prices by vehicle size, extras |
| `/areas` | service area and map |
| `/about` | about the company |
| `/faqs`, `/quote` | questions, enquiry form |

The quote (service, size, extras) follows the visitor between pages and lasts until the tab closes.

## Scroll film
`npm run media` turns the main film into black-and-white WebP frames, dissolving the hard cuts. Desktop gets 1280px frames, phones get their own portrait crop. Frames decode off the main thread in a small window around the scroll position. Visitors who prefer reduced motion get stills and plain text.

## On-page SEO (UK)
- Unique title (under 60 characters), description (under 155), canonical and share card on every page, one h1 each.
- `en-GB`, UK spelling, prices in pounds.
- Structured data: AutomotiveBusiness and WebSite on the home page, Service with prices on service pages, FAQPage where the questions live, BreadcrumbList on inner pages.
- All pages are static HTML and listed in `/sitemap.xml`.
- No ratings, address or phone are in the structured data, because none were supplied.

### After launch
1. Set `NEXT_PUBLIC_SITE_URL`, then submit `/sitemap.xml` in Google Search Console.
2. Create a Google Business Profile as a service-area business. For local searches this matters more than any on-page change.
3. Keep name and phone identical everywhere they are listed.
4. Replace film stills with real photos of each service.
