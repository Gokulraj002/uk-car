import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import { services, specialist } from "@/content/services";

/** JSON-LD for the page. Unknown details are left out rather than guessed. */
export function getSchema() {
  const id = `${site.url}/#business`;
  const areaServed = site.counties.map((name) => ({
    "@type": "AdministrativeArea",
    name,
    containedInPlace: { "@type": "Country", name: "United Kingdom" },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": id,
        name: site.name,
        legalName: site.legalName,
        identifier: { "@type": "PropertyValue", name: "Companies House number", value: site.companyNumber },
        slogan: site.tagline,
        description:
          "Mobile vehicle detailing, ceramic coating, paint enhancement and automotive protection across Hertfordshire and Essex.",
        url: site.url,
        logo: `${site.url}/brand/icon-512.png`,
        image: `${site.url}/images/og.jpg`,
        priceRange: "£44 to £640",
        currenciesAccepted: "GBP",
        areaServed,
        ...(site.phone && { telephone: site.phone }),
        ...(site.email && { email: site.email }),
        ...(site.instagram && { sameAs: [`https://www.instagram.com/${site.instagram}/`] }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Car detailing services",
          itemListElement: [
            ...services.map((s) => ({
              "@type": s.prices ? "AggregateOffer" : "Offer",
              ...(s.prices && {
                priceCurrency: "GBP",
                lowPrice: s.prices.small,
                highPrice: s.prices.xl,
                offerCount: 4,
              }),
              itemOffered: { "@type": "Service", name: s.name, description: s.description, areaServed, provider: { "@id": id } },
            })),
            ...specialist.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, description: s.text, areaServed, provider: { "@id": id } },
            })),
          ],
        },
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-GB", publisher: { "@id": id } },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faqs`,
        inLanguage: "en-GB",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
