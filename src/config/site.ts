/**
 * Business details. Anything still `null` was marked "to be provided" in the
 * brief and stays hidden on the site until it is filled in here.
 */
export const site = {
  name: "Detail Circuit",
  legalName: "Detail Circuit Ltd",
  companyNumber: "16570428",
  tagline: "Precision in every detail.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /** Display format, e.g. "01992 000000" */
  phone: null as string | null,
  email: null as string | null,
  /** International digits only, e.g. "447700900000" */
  whatsapp: null as string | null,
  /** Handle without the @ */
  instagram: null as string | null,
  /** e.g. "Monday to Saturday, 8am to 6pm" */
  hours: null as string | null,
  /** A limited company must show this on its website (UK trading disclosures). */
  registeredOffice: null as string | null,

  counties: ["Hertfordshire", "Essex"],
};

export const nav = [
  { href: "#packages", label: "Packages" },
  { href: "#ceramic", label: "Ceramic coating" },
  { href: "#extras", label: "Extras" },
  { href: "#specialist", label: "Specialist" },
  { href: "#area", label: "Area" },
  { href: "#faqs", label: "FAQs" },
];

export const telHref = (phone: string) => `tel:${phone.replace(/^0/, "+44").replace(/\s+/g, "")}`;
