import { services, specialist } from "./services";

export type Faq = { q: string; a: string };

/**
 * The landing page for one service. Everything here comes from the business
 * content PDF in source-assets. Prices and inclusions stay in services.ts.
 */
export type ServicePage = {
  /** Matches the id in services.ts */
  id: string;
  slug: string;
  group: "package" | "specialist";
  /** Short name for menus and cards */
  label: string;
  tag: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  /** One line: which cars or owners it suits */
  suits: string;
  /** Second paragraph of "About this service" */
  more: string;
  image: string;
  alt: string;
  points: string[];
  /** Specialist services: what the work covers */
  covers?: { title: string; items: string[] };
  /** Packages: optional extras shown on the page, by id */
  extras?: string[];
  faqs: Faq[];
  related: string[];
};

/** How every booking works, shown on the home page and each service page. */
export const bookingSteps = [
  { title: "Choose your service", text: "Pick a service and your vehicle size, and add any optional extras." },
  { title: "Send your details", text: "Give us your vehicle details, the service address and your preferred date." },
  { title: "We confirm", text: "Every booking is subject to our confirmation. We agree the final price with you before work begins." },
];

export const servicePages: ServicePage[] = [
  {
    id: "signature",
    slug: "signature-ceramic-detail",
    group: "package",
    label: "Signature ceramic detail",
    tag: "3-year coating",
    h1: "Signature detail with 3-year ceramic coating",
    title: "3-Year Ceramic Coating & Full Detail, Herts & Essex",
    description: "Full interior and exterior detail, single-stage machine polish and a 3-year ceramic coating. From £400 across Hertfordshire and Essex.",
    intro: "A comprehensive interior and exterior detail, combining single-stage machine polishing with a 3-year ceramic coating.",
    suits: "Cars that need more gloss and lasting protection.",
    more: "The work covers the whole car, from wheels, arches and brake calipers to the dashboard, seats and glass. Tar, insect residue and other contaminants are removed, with clay bar treatment where required, before the coating is prepared and applied.",
    image: "/images/photo/detail-signature.webp",
    alt: "Water beading on silver paint",
    points: ["3-year ceramic coating", "Single-stage machine polish", "Full interior detail"],
    extras: ["ceramic-7", "ceramic-wheel", "ceramic-glass", "leather-fabric"],
    faqs: [
      { q: "Can I upgrade to the 7-year coating?", a: "Yes. A 7-year coating upgrade is available. Choose it as an extra and we will confirm the price." },
      { q: "What does the polishing do?", a: "Single-stage machine polishing enhances gloss and reduces the appearance of light swirl marks." },
      { q: "How much is it for my car?", a: "Guide prices are £400 for a small car, £416 for medium, £432 for large and £448 for extra large. Vans are priced on application." },
    ],
    related: ["ultimate", "enhancement", "coating-maintenance"],
  },
  {
    id: "ultimate",
    slug: "ultimate-ceramic-detail",
    group: "package",
    label: "Ultimate ceramic detail",
    tag: "7-year coating",
    h1: "Ultimate detail with 7-year 10H ceramic coating",
    title: "7-Year 10H Ceramic Coating, Herts & Essex",
    description: "7-year 10H ceramic coating on paint, ceramic for wheels and glass, single-stage polishing and interior protection. From £592 in Herts and Essex.",
    intro: "A premium package for an exceptional finish and extended protection, with a 7-year, 10H ceramic coating and added protection for wheels, glass and selected interior surfaces.",
    suits: "Owners who want an exceptional finish and extended protection.",
    more: "Inside, leather, fabric and Alcantara are cleaned and protected, with stain resistance and UV protection. Engine bay cleaning and dressing, odour treatment and exhaust tip polishing are part of the package too.",
    image: "/images/photo/detail-ultimate.webp",
    alt: "Applying ceramic coating with a soft pad",
    points: ["7-year, 10H ceramic coating", "Wheels and glass coated", "Interior protection included"],
    extras: ["anti-fog", "air-con", "roof", "rain-repellent"],
    faqs: [
      { q: "What does the Ultimate add over the Signature?", a: "A 7-year, 10H coating in place of the 3-year coating, ceramic coating for wheels and exterior glass, engine bay cleaning and dressing, odour treatment, and protection for leather, fabric and Alcantara." },
      { q: "Is machine polishing included?", a: "Yes. Single-stage machine polishing is part of the package." },
      { q: "How much is it for my car?", a: "Guide prices are £592 for a small car, £608 for medium, £624 for large and £640 for extra large. Vans are priced on application." },
    ],
    related: ["signature", "coating-maintenance", "ppf-front"],
  },
  {
    id: "enhancement",
    slug: "paint-enhancement",
    group: "package",
    label: "Paint enhancement",
    tag: "Machine polish",
    h1: "Single-stage paint enhancement",
    title: "Paint Enhancement & Machine Polishing, Herts & Essex",
    description: "Single-stage machine polishing that improves clarity, restores gloss and reduces light swirl marks, with premium wax. From £224 in Herts and Essex.",
    intro: "Machine polishing designed to improve paint clarity, restore gloss and reduce the appearance of light swirl marks and minor surface imperfections.",
    suits: "Cars that need more than a standard clean, but not extensive multi-stage correction.",
    more: "Before polishing, the car has a snow foam pre-wash and a safe hand wash, and surface contaminants are removed, with clay bar treatment where required. It is finished with premium wax, or you can upgrade to a ceramic coating.",
    image: "/images/photo/detail-enhancement.webp",
    alt: "Machine polishing a silver body panel",
    points: ["Single-stage machine polish", "Premium wax protection", "Interior cleaned too"],
    extras: ["ceramic-1", "ceramic-3", "ceramic-7", "ceramic-wheel"],
    faqs: [
      { q: "Is this multi-stage paint correction?", a: "No. It is a single-stage package, ideal for vehicles that need more than a standard clean but not extensive multi-stage correction." },
      { q: "Can I add a ceramic coating?", a: "Yes. A ceramic upgrade is available. Coatings are £80 for one year, £200 for three years and £280 for the 7-year 10H coating." },
      { q: "How much is it for my car?", a: "Guide prices are £224 for a small car, £240 for medium, £256 for large and £272 for extra large. Vans are priced on application." },
    ],
    related: ["signature", "old-paint", "deep-clean"],
  },
  {
    id: "deep-clean",
    slug: "deep-clean",
    group: "package",
    label: "Deep clean",
    tag: "Inside and out",
    h1: "Deep interior and exterior clean",
    title: "Deep Car Cleaning, Hertfordshire & Essex",
    description: "A thorough mobile clean for seats, carpets, trim and bodywork. For vehicles that need more than a standard maintenance valet, in Herts and Essex.",
    intro: "A thorough clean to remove built-up dirt, refresh interior surfaces and improve the overall presentation of your vehicle.",
    suits: "Cars that need more attention than a standard maintenance valet.",
    more: "Seats, upholstery, carpets and mats are cleaned along with the dashboard, trim, pedals and controls. Outside, the car has a pre-wash, snow foam and a detailed hand wash, and is finished with tyre dressing and protective wax.",
    image: "/images/photo/detail-deep-clean.webp",
    alt: "Rinsing foam off an alloy wheel",
    points: ["Seats, carpets and mats", "Detailed hand wash", "Protective wax"],
    extras: ["wet-vac", "ozone", "air-con", "leather-fabric"],
    faqs: [
      { q: "Who is the deep clean for?", a: "It suits vehicles that need more attention than a standard maintenance valet." },
      { q: "Can I add stain or odour treatment?", a: "Yes. Wet vacuum extraction for stains and odours is £32 to £40, and ozone odour treatment is £40." },
      { q: "How much does it cost?", a: "The price is on request. Send us your vehicle details and we will confirm it with you before work begins." },
    ],
    related: ["mini-valet", "enhancement", "signature"],
  },
  {
    id: "mini-valet",
    slug: "mini-valet",
    group: "package",
    label: "Mini valet",
    tag: "Regular care",
    h1: "Maintenance mini valet",
    title: "Mobile Mini Valet, Hertfordshire & Essex",
    description: "A mobile mini valet inside and out: snow foam, safe hand wash, wheels, vacuum and interior surfaces. From £52 in Hertfordshire and Essex.",
    intro: "A convenient clean that maintains your vehicle between more comprehensive detailing appointments.",
    suits: "Keeping a car clean between more comprehensive details.",
    more: "Outside, it covers wheels, tyres and arches, a snow foam pre-wash, a safe hand wash and professional drying. Inside, the car is vacuumed, and surfaces, pedals, controls and glass are cleaned.",
    image: "/images/photo/detail-mini-valet.webp",
    alt: "Hand washing a bonnet with a soft mitt",
    points: ["Snow foam and hand wash", "Vacuum and surface clean", "Interior and exterior glass"],
    extras: ["sealant", "hard-wax", "rain-repellent", "air-con"],
    faqs: [
      { q: "Is the interior included?", a: "Yes. It covers vacuuming, dashboard and surface cleaning, pedals and controls, leather and fabric surfaces, interior glass and a fresh fragrance." },
      { q: "My car has a ceramic coating. Is there a package for it?", a: "Yes. The Ceramic Coating Maintenance Detail is for vehicles with existing ceramic protection and starts from £44." },
      { q: "How much is it for my car?", a: "Guide prices are £52 for a small car, £56 for medium, £60 for large and £64 for extra large. Vans are priced on application." },
    ],
    related: ["deep-clean", "coating-maintenance", "enhancement"],
  },
  {
    id: "coating-maintenance",
    slug: "ceramic-coating-maintenance",
    group: "package",
    label: "Coating maintenance",
    tag: "For coated cars",
    h1: "Ceramic coating maintenance detail",
    title: "Ceramic Coating Maintenance, Herts & Essex",
    description: "Maintenance for cars with ceramic protection: pH-neutral products, safe washing, interior care and a visual coating check. From £44 in Herts and Essex.",
    intro: "A specialist maintenance service for vehicles with existing ceramic protection, using suitable pH-neutral products and safe washing techniques.",
    suits: "Cars with existing ceramic protection.",
    more: "The wash uses a snow foam pre-wash and a ceramic-safe contact wash. We also check the condition of the coating by eye, maintain the glass, door shuts and exhaust tips, and clean the interior.",
    image: "/images/photo/detail-coating-maintenance.webp",
    alt: "Foam on the side mirror and door",
    points: ["pH-neutral products", "Visual coating check", "Interior included"],
    extras: ["rain-repellent", "anti-fog", "air-con", "leather-fabric"],
    faqs: [
      { q: "Why maintain a ceramic coating?", a: "Regular maintenance helps preserve coating performance, maintain gloss and keep the vehicle clean." },
      { q: "Do you check the coating?", a: "Yes. A visual check of the ceramic coating's condition is included, along with an interior protection check." },
      { q: "How much is it for my car?", a: "Guide prices are £44 for a small car, £48 for medium, £52 for large and £56 for extra large. Vans are priced on application." },
    ],
    related: ["signature", "ultimate", "mini-valet"],
  },
  {
    id: "ppf-front",
    slug: "paint-protection-film",
    group: "specialist",
    label: "Paint protection film",
    tag: "Front-end PPF",
    h1: "Front-end paint protection film",
    title: "Paint Protection Film (PPF), Hertfordshire & Essex",
    description: "Transparent front-end PPF that helps protect against stone chips, road debris and everyday damage. Quoted for your vehicle in Herts and Essex.",
    intro: "Transparent film applied to vulnerable front-end areas to help protect against stone chips, road debris and everyday damage.",
    suits: "The front-end areas most open to stone chips and road debris.",
    more: "We assess your vehicle, then quote for the coverage, materials and work required.",
    image: "/images/photo/detail-ppf-front.webp",
    alt: "Fitting clear protective film to a bumper",
    points: ["Transparent film", "Front-end coverage", "Quoted for your vehicle"],
    covers: { title: "Areas it can cover", items: ["Front bumper", "Bonnet", "Front wings", "Wing mirrors", "Headlights"] },
    faqs: [
      { q: "What does it help protect against?", a: "Stone chips, road debris and everyday damage." },
      { q: "How much does it cost?", a: "It is priced on application, according to the vehicle, materials and work required." },
    ],
    related: ["ppf-interior", "tinting", "ultimate"],
  },
  {
    id: "ppf-interior",
    slug: "interior-ppf",
    group: "specialist",
    label: "Interior PPF",
    tag: "High-contact surfaces",
    h1: "Interior paint protection film",
    title: "Interior PPF, Hertfordshire & Essex",
    description: "Transparent film for centre consoles, gloss-black trim, touch-sensitive surfaces and decorative panels. Quoted for your car in Herts and Essex.",
    intro: "Transparent protective film for suitable interior surfaces, helping reduce scratches and scuffs on high-contact areas.",
    suits: "Interior surfaces that are touched often.",
    more: "We assess the surfaces in your vehicle, then quote for the materials and work required.",
    image: "/images/photo/detail-ppf-interior.webp",
    alt: "Leather seats and centre console",
    points: ["Transparent film", "High-contact areas", "Quoted for your vehicle"],
    covers: { title: "Areas it can cover", items: ["Centre consoles", "Gloss-black trim", "Touch-sensitive surfaces", "Decorative panels"] },
    faqs: [
      { q: "What does interior film do?", a: "It helps reduce scratches and scuffs on high-contact areas." },
      { q: "How much does it cost?", a: "It is priced on application, according to the vehicle, materials and work required." },
    ],
    related: ["ppf-front", "tinting", "ultimate"],
  },
  {
    id: "tinting",
    slug: "window-tinting",
    group: "specialist",
    label: "Window tinting",
    tag: "Nano ceramic",
    h1: "Nano ceramic window tinting",
    title: "Ceramic Window Tinting, Hertfordshire & Essex",
    description: "Nano ceramic window tinting to enhance privacy, improve appearance and reduce solar heat in the cabin. Quoted for your car in Herts and Essex.",
    intro: "Window tinting options designed to enhance privacy, improve appearance and reduce solar heat entering the cabin.",
    suits: "Owners who want more privacy and less solar heat in the cabin.",
    more: "We assess your vehicle, then quote for the coverage, materials and work required.",
    image: "/images/photo/detail-tinting.webp",
    alt: "Tinted side windows reflecting the sky",
    points: ["Enhanced privacy", "Less solar heat", "UK glazing compliant"],
    covers: { title: "What it is designed to do", items: ["Enhance privacy", "Improve appearance", "Reduce solar heat entering the cabin"] },
    faqs: [
      { q: "Which shades are available?", a: "Available shades and coverage depend on the vehicle. All work must comply with applicable UK vehicle glazing regulations." },
      { q: "How much does it cost?", a: "It is priced on application, according to the vehicle, materials and work required." },
    ],
    related: ["ppf-front", "ppf-interior", "signature"],
  },
  {
    id: "headlights",
    slug: "headlight-restoration",
    group: "specialist",
    label: "Headlight restoration",
    tag: "Clearer lenses",
    h1: "Headlight restoration",
    title: "Headlight Restoration, Hertfordshire & Essex",
    description: "Restoration of faded, cloudy or oxidised headlights, followed by suitable surface protection. Quoted for your car in Hertfordshire and Essex.",
    intro: "Restoration of faded, cloudy or oxidised headlights, followed by suitable surface protection.",
    suits: "Headlights that are faded, cloudy or oxidised.",
    more: "We assess the condition of your headlights, then quote for the work required.",
    image: "/images/photo/detail-headlights.webp",
    alt: "Clear headlight lens on a silver car",
    points: ["Faded or cloudy lenses", "Oxidised lenses", "Surface protection"],
    covers: { title: "What we aim to improve", items: ["Clarity", "Appearance", "Light output"] },
    faqs: [
      { q: "Which headlights is it for?", a: "Headlights that are faded, cloudy or oxidised." },
      { q: "How much does it cost?", a: "It is priced on application, according to the vehicle and the work required." },
    ],
    related: ["old-paint", "enhancement", "ppf-front"],
  },
  {
    id: "old-paint",
    slug: "paintwork-restoration",
    group: "specialist",
    label: "Paintwork restoration",
    tag: "Dull or weathered paint",
    h1: "Old paintwork restoration",
    title: "Car Paintwork Restoration, Hertfordshire & Essex",
    description: "Restoration for dull, weathered or oxidised car paintwork, with machine polishing and protection. Priced following inspection in Herts and Essex.",
    intro: "A service for dull, weathered or oxidised paintwork, planned around the condition of the paint.",
    suits: "Paintwork that is dull, weathered or oxidised.",
    more: "The work is planned around the condition of the paint, so we inspect it before giving you a price.",
    image: "/images/photo/detail-old-paint.webp",
    alt: "Buffing paint with a microfibre cloth",
    points: ["Dull paint", "Weathered paint", "Oxidised paint"],
    covers: { title: "Work may include", items: ["Inspection", "Decontamination", "Machine polishing", "Gloss enhancement", "Protective wax or ceramic coating"] },
    faqs: [
      { q: "What work will my car need?", a: "It depends on the paint condition, which is why the price follows an inspection." },
      { q: "How much does it cost?", a: "It is priced following inspection. We agree the final price with you before work begins." },
    ],
    related: ["enhancement", "classic", "headlights"],
  },
  {
    id: "classic",
    slug: "classic-car-restoration",
    group: "specialist",
    label: "Classic car restoration",
    tag: "Classic and vintage",
    h1: "Classic car restoration",
    title: "Classic Car Restoration & Detailing, Herts & Essex",
    description: "Specialist appearance care for classic and vintage vehicles, including paintwork, chrome and metal finishing. Quoted individually in Herts and Essex.",
    intro: "Specialist appearance care for classic and vintage vehicles.",
    suits: "Classic and vintage vehicles.",
    more: "Every vehicle is quoted individually, according to the materials and work required.",
    image: "/images/photo/detail-classic.webp",
    alt: "Silver classic coupé in a studio",
    points: ["Classic vehicles", "Vintage vehicles", "Individual quotation"],
    covers: { title: "Work may include", items: ["Careful interior and exterior cleaning", "Paintwork enhancement", "Chrome and metal finishing", "Paint preservation", "Specialist treatments for delicate surfaces"] },
    faqs: [
      { q: "What does the service focus on?", a: "Appearance care for classic and vintage vehicles, including paintwork, chrome, metal and delicate surfaces." },
      { q: "How is the price worked out?", a: "Each vehicle is given an individual quotation, according to the vehicle, materials and work required." },
    ],
    related: ["old-paint", "enhancement", "headlights"],
  },
];

export const packagePages = servicePages.filter((p) => p.group === "package");
export const specialistPages = servicePages.filter((p) => p.group === "specialist");
export const pageById = (id: string) => servicePages.find((p) => p.id === id)!;
export const pageBySlug = (slug: string) => servicePages.find((p) => p.slug === slug);
export const serviceHref = (p: ServicePage) => `/services/${p.slug}`;

/** "From £44", or the wording used for work that is quoted individually. */
export function priceLabel(id: string) {
  const prices = services.find((s) => s.id === id)?.prices;
  return prices ? `From £${prices.small}` : (specialist.find((s) => s.id === id)?.price ?? "Price on request");
}
