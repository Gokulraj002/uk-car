# Detail Circuit landing page: design and SEO plan

## Design system (`src/app/globals.css`)
| Token | Value | Use |
|---|---|---|
| Navy `#050D1D` | logo background | main surface |
| Cyan `#00F2E2` | logo "C" | actions, progress, selected states only |
| Silver `#CED8E2` | logo tagline | lead text on navy |
| Navy 2 `#0A1830`, Navy 3 `#10233F` | lighter steps of the logo navy | form fields, detail panels, quote summary |

- **Type:** Archivo variable, one family. Headings use its extended width (110 to 125%) at a lighter 540 to 580 weight to match the logo lettering; body stays at 100%, 17px / 1.6.
- **Scale:** h1 46 to 124px, h2 38 to 88px, h3 20 to 26px, all fluid.
- **Space:** section padding 88 to 176px, gutters 20 to 88px, 1344px content width.
- **Shape:** the logo's 25 degree cut appears on buttons, image frames, list marks, map pins and progress sectors.

## Page order
Scroll film → what we do (full-width still, text lights up on scroll) → packages and prices (two coating packages as picture panels, four as rows) → ceramic scroll film → extras → specialist work → (gallery, reviews when supplied) → area map → quote form → FAQs → closing call to action.

## Scroll film
`npm run media` turns the two films into WebP frames, dissolving the hard cuts. Desktop gets 1280px frames, phones get their own portrait crop. Frames decode off the main thread in a small window around the scroll position. Visitors who prefer reduced motion get stills and plain text.

## On-page SEO (UK)
| Item | Decision |
|---|---|
| Main search intent | mobile car detailing in Hertfordshire / Essex |
| Supporting topics | ceramic coating, paint enhancement, PPF, window tinting, mini valet, headlight restoration |
| Title | Mobile Car Detailing Hertfordshire & Essex \| Detail Circuit |
| H1 | tagline plus service and both counties |
| Language | `en-GB` page and Open Graph locale, UK spelling, prices in £ |
| Structured data | AutomotiveBusiness with service area and offers, WebSite, FAQPage |
| Crawling | static HTML with all package text present, canonical, sitemap, robots |

No ratings, address or phone are in the structured data, because none were supplied.

### After launch
1. Set `NEXT_PUBLIC_SITE_URL`, then submit `/sitemap.xml` in Google Search Console.
2. Create a Google Business Profile as a service-area business. For local searches this matters more than any on-page change.
3. Keep name and phone identical everywhere they are listed.
4. Add separate pages for ceramic coating, paint enhancement, and PPF and tinting. One landing page cannot rank well for all of them.
