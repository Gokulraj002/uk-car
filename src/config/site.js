/**
 * Business details. The `null` ones are filled in on the admin panel's Contact
 * details page, and stay hidden on the site until then.
 */
export const site = {
  name: "Detail Circuit",
  legalName: "Detail Circuit Ltd",
  companyNumber: "16570428",
  tagline: "Precision in every detail.",
  /** Empty until .env.local has the real address. Links that need it are left out until then. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, ""),

  /** Display format, e.g. "01992 000000" */
  phone: null,
  email: null,
  /** International digits only, e.g. "447700900000" */
  whatsapp: null,
  /** Handle without the @ */
  instagram: null,
  /** e.g. "Monday to Saturday, 8am to 6pm" */
  hours: null,
  /** A limited company must show this on its website (UK trading disclosures). */
  registeredOffice: null,

  counties: ["Hertfordshire", "Essex"],
};

export const nav = [
  { href: "/ceramic-coating", label: "Ceramic coating" },
  { href: "/prices", label: "Prices" },
  { href: "/areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
];

export const telHref = (phone) => `tel:${phone.replace(/^0/, "+44").replace(/\s+/g, "")}`;
