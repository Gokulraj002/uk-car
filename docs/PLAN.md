# Detail Circuit website: design and SEO plan

Direction: the clean, light style of sazup.com (white pages, Space Grotesk and IBM Plex), with Detail Circuit's own logo colours, film, wording and layouts.

## Design system (`src/app/globals.css`)
| Token | Value | Use |
|---|---|---|
| Cyan `#00F2E2` | logo "C" | buttons, progress lines, link underlines, label marks |
| Navy `#050D1D` | logo background | headings, text, prices, footer, ticks |
| White | logo "D" and name | page and card surfaces, text on navy |
| Silver `#CED8E2` | logo tagline | borders, text on navy |

- Quieter text, lines and backgrounds are tints of navy, silver and cyan. No other hue is used, apart from red for form errors.
- Cyan is never used for text on white, because it cannot be read there. Buttons are cyan with navy text.
- **Type:** Space Grotesk 600 for headings and prices, IBM Plex Sans for text, IBM Plex Mono for small labels.
- **Scale:** h1 38 to 68px, h2 30 to 48px, h3 20px, body 17px / 1.6.
- **Space:** section padding 64 to 112px, 1248px content width, 6 to 10px corners.
- The light-background logo files (`mark-dark`, `wordmark-dark`) turn the white parts to navy. The cyan is unchanged.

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
`npm run media` turns the two films into WebP frames, dissolving the hard cuts. Desktop gets 1280px frames, phones get their own portrait crop. Frames decode off the main thread in a small window around the scroll position. Visitors who prefer reduced motion get stills and plain text.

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
