# Detail Circuit website: design and SEO plan

Direction: a premium look close in structure to topazdetailing.com (white pages, dark picture panels, one strong colour, slash headings, an About / Questions / Booking row), with Detail Circuit's own logo, film, wording and layouts.

## Design system (`src/app/globals.css`)
| Token | Value | Use |
|---|---|---|
| White, light grey `#F5F5F5` | the third colour | reading areas, taking turns |
| Black `#0B0B0C` | the van's roof and trim | the frame (header, film, page tops, How to book, footer), text, and whatever the customer has chosen: size, extras, open question |
| Orange `#F2500F` | the van's paint | things to press, booking box, progress and step numbers, the slash before labels, one phrase in headings on black, the closing band. About 3 to 10% of a page. Always with black text on it, never as small text on white |
| Pale grey `#DCDCDE` | neutral | text on black |

Put `className="dark"` on an area and its text, lines and marks switch to the black set.

- **Type:** Barlow Condensed in capitals for headings, buttons and menus. Barlow for text.
- **Shape:** square corners, and the logo's 25 degree slant in the shutters, picture wipes, light sweep and progress marks.
- **Page rhythm:** black top, white and grey reading areas, black How to book, orange closing band, black footer. Two sections of the same colour never touch.
- **Photos:** silver cars in neutral light. Only props and brake calipers are orange.
- **Logo:** the files in `public/brand` use orange in place of the original cyan. The original logo is untouched in `source-assets`.
- **Pictures:** `npm run media` rebuilds the film frames. `python3 scripts/grade-photos.py` copies `source-assets/photos` to `public/images/photo` in colour, and turns teal props orange, and makes the black-and-white versions used behind white text in `public/images/dark`.

## Home page
Scroll film with headlines (opens through slanted shutters) → four service panels → About, Questions, Request a booking → our approach → ceramic coating → Signature or Ultimate → what a full detail covers → vehicle size and prices → extras → specialist services → how to book → service area.

The short booking form is step one. Its answers carry to `/quote` in memory and are never stored.

## Content rule
The site states only what is in the business content PDF. Do not add claims, promises, towns or technical advice the business has not supplied.

## Pages
| Page | Search intent |
|---|---|
| `/` | mobile car detailing Hertfordshire / Essex |
| `/services` | overview of all services |
| `/services/...` (12) | one page per service, each with its own title, text, inclusions and FAQs |
| `/ceramic-coating` | compare 3-year and 7-year coatings |
| `/prices` | prices by vehicle size, extras |
| `/areas` | service area and map |
| `/about` | about the company |
| `/faqs`, `/quote` | questions, enquiry form |

The quote (service, size, extras) follows the visitor between pages and lasts until the tab closes.

## Scroll film
`npm run media` turns the main film into WebP frames, dissolving the hard cuts. Desktop gets 1280px frames, phones get their own portrait crop. Frames decode off the main thread in a small window around the scroll position. Visitors who prefer reduced motion get stills and plain text.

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

## Hosting and admin

Static export (`out/`) on PHP hosting. Pages are prerendered with the prices in `src/content/services.js`, then `src/lib/live.jsx` loads the current prices, extras, contact details, photos and reviews from `/api/site.php`. If PHP or the database is down, the built-in content stays. Text uses price tokens such as `{signature}` and `{extra:ozone}` (see `fillPrices`), so wording follows the admin panel. Page addresses end in a slash.
