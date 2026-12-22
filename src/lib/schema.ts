import { site } from "@/config/site";
import { serviceHref, servicePages, type ServicePage } from "@/content/pages";
import { services } from "@/content/services";

const businessId = `${site.url}/#business`;
const county = (name: string) => ({
  "@type": "AdministrativeArea",
  name,
  containedInPlace: { "@type": "Country", name: "United Kingdom" },
});

/** Home page. Unknown business details are left out rather than guessed. */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": businessId,
        name: site.name,
        legalName: site.legalName,
        identifier: { "@type": "PropertyValue", name: "Companies House number", value: site.companyNumber },
        slogan: site.tagline,
        description:
          "Mobile vehicle detailing, ceramic coating, paint enhancement and automotive protection across Hertfordshire and Essex.",
        url: `${site.url}/`,
        logo: `${site.url}/brand/icon-512.png`,
        image: `${site.url}/images/og.jpg`,
        priceRange: "£44 to £640",
        currenciesAccepted: "GBP",
        areaServed: site.counties.map(county),
        ...(site.phone && { telephone: site.phone }),
        ...(site.email && { email: site.email }),
        ...(site.instagram && { sameAs: [`https://www.instagram.com/${site.instagram}/`] }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Car detailing services",
          itemListElement: servicePages.map((p) => ({
            "@type": "Offer",
            url: `${site.url}${serviceHref(p)}`,
            itemOffered: { "@type": "Service", "@id": `${site.url}${serviceHref(p)}#service`, name: p.h1 },
          })),
        },
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: "en-GB", publisher: { "@id": businessId } },
    ],
  };
}

const provider = { "@type": "AutomotiveBusiness", "@id": businessId, name: site.name, url: `${site.url}/` };

export function serviceSchema(p: ServicePage) {
  const url = `${site.url}${serviceHref(p)}`;
  const prices = services.find((s) => s.id === p.id)?.prices;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: p.h1,
    serviceType: p.label,
    description: p.intro,
    url,
    image: `${site.url}${p.image}`,
    areaServed: site.counties.map(county),
    provider,
    ...(prices && {
      offers: { "@type": "AggregateOffer", priceCurrency: "GBP", lowPrice: prices.small, highPrice: prices.xl, offerCount: 4 },
    }),
  };
}

export function areaSchema(a: { slug: string; county: string; towns: string[]; intro: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Mobile car detailing in ${a.county}`,
    serviceType: "Mobile car detailing",
    description: a.intro,
    url: `${site.url}/areas/${a.slug}`,
    areaServed: [county(a.county), ...a.towns.map((name) => ({ "@type": "City", name }))],
    provider,
  };
}
