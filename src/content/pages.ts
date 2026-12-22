import { services, specialist } from "./services";

export type Faq = { q: string; a: string };

/** The landing page for one service. Prices and inclusions stay in services.ts. */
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
  image: string;
  alt: string;
  points: string[];
  steps: { title: string; text: string }[];
  /** Extra ids worth adding to this service */
  extras: string[];
  faqs: Faq[];
  related: string[];
};

const agree = {
  title: "Agree the price",
  text: "Send your vehicle, location and a preferred date. We check availability and confirm the price before anything is booked.",
};

export const servicePages: ServicePage[] = [
  {
    id: "signature",
    slug: "signature-ceramic-detail",
    group: "package",
    label: "Signature ceramic detail",
    tag: "3-year coating",
    h1: "Signature detail with 3-year ceramic coating",
    title: "3-Year Ceramic Coating & Full Detail, Herts & Essex",
    description:
      "Full interior and exterior detail, single-stage machine polish and a 3-year ceramic coating. From £400, at your home in Hertfordshire or Essex.",
    intro:
      "Your car is cleaned inside and out, machine polished to lift the gloss, then sealed with a ceramic coating that lasts up to three years.",
    image: "/images/water-beading.webp",
    alt: "Water beading on freshly coated black paint",
    points: ["3-year ceramic coating", "Single-stage machine polish", "Full interior detail"],
    steps: [
      agree,
      { title: "Wash and decontaminate", text: "Pre-wash, snow foam and a two-bucket hand wash. Tar, insects and bonded contamination come off, with clay bar where the paint needs it." },
      { title: "Machine polish", text: "A single polishing stage lifts gloss and reduces the look of light swirl marks." },
      { title: "Prepare and coat", text: "The paint is prepared and the 3-year ceramic coating applied." },
      { title: "Finish the interior", text: "Vacuum, trim, upholstery and glass, with UV and stain protection for interior surfaces." },
    ],
    extras: ["ceramic-7", "ceramic-wheel", "ceramic-glass", "leather-fabric"],
    faqs: [
      { q: "Can I upgrade to the 7-year coating?", a: "Yes. Choose the 7-year 10H coating as an extra and we will confirm the difference in price. If you also want coated wheels and glass, compare it with the Ultimate Ceramic Detail, which includes both." },
      { q: "Will the polish remove all my scratches?", a: "No. Single-stage polishing reduces light swirl marks and minor imperfections. Deeper scratches and stone chips are assessed separately, and touch-up is priced on application." },
      { q: "How should I wash the car afterwards?", a: "Use coating-safe products and a gentle hand wash. Our Ceramic Coating Maintenance Detail does this for you with pH-neutral products and includes a visual check of the coating." },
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
    description:
      "Our most complete package: 7-year 10H ceramic coating on paint, plus ceramic for wheels and glass and full interior protection. From £592.",
    intro:
      "Our most complete package. A 7-year, 10H coating goes on the paint, with ceramic for the wheels and glass and protection for leather, fabric and Alcantara.",
    image: "/images/coating-application.webp",
    alt: "Gloved hand applying ceramic coating to a black bonnet",
    points: ["7-year, 10H ceramic coating", "Wheels and glass coated", "Interior protection included"],
    steps: [
      agree,
      { title: "Deep exterior clean", text: "Pre-wash, snow foam and hand wash, with wheels, arches, calipers, trim, door shuts and the engine bay cleaned in detail." },
      { title: "Decontaminate and polish", text: "Tar, insects and bonded contamination are removed, then a single machine polishing stage enhances the gloss." },
      { title: "Coat paint, wheels and glass", text: "The 7-year, 10H system is applied to the paintwork, with separate ceramic protection for the wheels and exterior glass." },
      { title: "Protect the interior", text: "Leather, fabric and Alcantara are cleaned, conditioned and protected against stains and UV." },
    ],
    extras: ["anti-fog", "air-con", "roof", "rain-repellent"],
    faqs: [
      { q: "What does the Ultimate add over the Signature?", a: "A 7-year, 10H coating in place of the 3-year one, ceramic on wheels and exterior glass, engine bay cleaning, odour treatment, and protection for leather, fabric and Alcantara." },
      { q: "Does the coating stop stone chips?", a: "No coating stops stone chips. For that, ask about front-end paint protection film, which puts a physical layer over the areas that get hit." },
      { q: "Do I still need to wash the car?", a: "Yes. A coating makes washing easier, and regular coating-safe washes help it keep performing. Our maintenance detail starts from £44." },
    ],
    related: ["signature", "ppf-front", "coating-maintenance"],
  },
  {
    id: "enhancement",
    slug: "paint-enhancement",
    group: "package",
    label: "Paint enhancement",
    tag: "Machine polish",
    h1: "Single-stage paint enhancement",
    title: "Paint Enhancement & Machine Polishing, Herts & Essex",
    description:
      "Mobile single-stage machine polishing that restores gloss and reduces light swirl marks, finished with premium wax. From £224 in Herts and Essex.",
    intro:
      "Machine polishing that brings back clarity and gloss and reduces the look of light swirl marks, finished with a premium wax.",
    image: "/images/gloss-panel.webp",
    alt: "Deep gloss on a black car's bodywork beside water droplets",
    points: ["Single-stage machine polish", "Premium wax finish", "Interior cleaned too"],
    steps: [
      agree,
      { title: "Safe wash", text: "Snow foam pre-wash and hand wash, with wheels, arches and door shuts cleaned." },
      { title: "Decontaminate", text: "Surface contaminants are removed, with clay bar where required, so the polish works on clean paint." },
      { title: "Machine polish", text: "One polishing stage enhances gloss and colour and softens the look of light swirls." },
      { title: "Wax and interior", text: "Premium wax protects the finish while the interior is vacuumed, wiped down and freshened." },
    ],
    extras: ["ceramic-1", "ceramic-3", "ceramic-7", "ceramic-wheel"],
    faqs: [
      { q: "Is this the same as paint correction?", a: "It is the lighter version. A single stage improves clarity and reduces minor marks. Heavy defects can need multi-stage correction, which we would discuss with you after seeing the paint." },
      { q: "Can I add a ceramic coating?", a: "Yes, and freshly polished paint is the right time to do it. Coatings start at £80 for one year. If you want three years, compare the Signature detail as well, because it includes the coating." },
      { q: "Is my car a good fit for this?", a: "It suits cars that look dull or lightly swirled in sunlight but are otherwise sound. If the paint is oxidised or badly weathered, look at paintwork restoration." },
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
    title: "Deep Car Cleaning at Home, Herts & Essex",
    description:
      "A thorough mobile deep clean for seats, carpets, trim and paintwork. For cars that need more than a standard valet, across Hertfordshire and Essex.",
    intro:
      "A thorough reset for cars with built-up dirt. Seats, carpets, mats and trim are cleaned, and the outside is hand washed and waxed.",
    image: "/images/rinse.webp",
    alt: "Snow foam being rinsed from a black car",
    points: ["Seats, carpets and mats", "Detailed hand wash", "Protective wax"],
    steps: [
      agree,
      { title: "Clear and vacuum", text: "A full vacuum of the cabin before any surface is cleaned." },
      { title: "Clean the cabin", text: "Seats, upholstery, carpets, mats, leather, dashboard, trim and controls." },
      { title: "Wash the exterior", text: "Pre-wash, snow foam and a detailed hand wash, including wheels, tyres, trim and door shuts." },
      { title: "Finish", text: "Glass cleaned inside and out, tyres dressed and a protective wax applied." },
    ],
    extras: ["wet-vac", "ozone", "air-con", "leather-fabric"],
    faqs: [
      { q: "How much does a deep clean cost?", a: "We price it for your car, because the condition decides how much work is needed. Send the make, model and a short note about the condition and we will come back with a figure." },
      { q: "Can you get rid of stains and smells?", a: "Add wet vacuum extraction for stains and odours, from £32, or an ozone odour treatment for £40. Some stains are permanent, and we will tell you if we think one is." },
      { q: "How is it different from the mini valet?", a: "The mini valet keeps a clean car clean. The deep clean covers seats, upholstery, carpets and mats and finishes the paint with wax." },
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
    description:
      "A mobile mini valet inside and out: snow foam, safe hand wash, wheels, vacuum and interior wipe-down. From £52 in Hertfordshire and Essex.",
    intro:
      "A regular clean, inside and out, that keeps your car fresh between bigger details.",
    image: "/images/wash-mitt.webp",
    alt: "Gloved hand washing a black car with a soft yellow mitt",
    points: ["Snow foam and hand wash", "Vacuum and wipe-down", "Glass inside and out"],
    steps: [
      agree,
      { title: "Wheels first", text: "Wheels, tyres and arches are cleaned before the bodywork." },
      { title: "Foam, wash, dry", text: "Snow foam pre-wash, a safe hand wash and professional drying." },
      { title: "Refresh the cabin", text: "Rubbish out, vacuum, and dashboard, controls, leather and fabric surfaces cleaned." },
      { title: "Final touches", text: "Glass, door shuts, tyre dressing and a fresh fragrance." },
    ],
    extras: ["sealant", "hard-wax", "rain-repellent", "air-con"],
    faqs: [
      { q: "My car has a ceramic coating. Is this the right clean?", a: "Choose the Ceramic Coating Maintenance Detail. It uses coating-safe products, includes a check of the coating and starts from £44." },
      { q: "My car has not been cleaned for months. Will this be enough?", a: "Probably not. The deep clean is meant for built-up dirt. Tell us the condition in your enquiry and we will recommend the right one." },
      { q: "Can I add paint protection?", a: "Yes. A 6-month paint sealant is £24 and premium hard wax is £52." },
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
    title: "Ceramic Coating Maintenance Wash, Herts & Essex",
    description:
      "Coating-safe maintenance for cars with ceramic protection: pH-neutral wash, interior care and a visual coating check. From £44 in Herts and Essex.",
    intro:
      "Coating-safe care for cars that already have ceramic protection, with pH-neutral products and a visual check of the coating.",
    image: "/images/foam-side.webp",
    alt: "Snow foam running down the side of a black car",
    points: ["pH-neutral products", "Visual coating check", "Interior included"],
    steps: [
      agree,
      { title: "Foam and safe wash", text: "Snow foam pre-wash and a ceramic-safe contact wash." },
      { title: "Clean the detail", text: "Wheels, arches, grilles, trim, glass, door shuts and exhaust tips, with bugs and tar removed where required." },
      { title: "Check the coating", text: "We look over the coated surfaces and tell you what we see." },
      { title: "Maintain the interior", text: "Vacuum, surfaces and glass, with a check of any interior protection." },
    ],
    extras: ["rain-repellent", "anti-fog", "air-con", "leather-fabric"],
    faqs: [
      { q: "Do you maintain coatings applied by someone else?", a: "Ask us. Tell us which coating you have and roughly when it was applied, so we can confirm the right products before booking." },
      { q: "How often should a coated car be washed?", a: "Regularly, so dirt does not build up. How often depends on mileage and where the car is parked. We can suggest a pattern when we see it." },
      { q: "Can you renew a coating that has worn off?", a: "Yes. The Signature and Ultimate details include polishing, preparation and a new coating." },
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
    description:
      "Transparent front-end PPF for bumper, bonnet, wings, mirrors and headlights. Helps protect against stone chips and road debris. Quoted for your car.",
    intro:
      "Clear film over the parts of the car that take the hits. It helps protect against stone chips, road debris and everyday damage.",
    image: "/images/studio-front.webp",
    alt: "Front of a black supercar under studio lights",
    points: ["Transparent film", "Covers high-impact areas", "Quoted for your car"],
    steps: [
      { title: "Choose the coverage", text: "Front bumper, bonnet, front wings, wing mirrors and headlights can all be covered. Tell us which matter most to you." },
      { title: "Get your price", text: "We quote for your make, model and the panels chosen." },
      { title: "Check the paint", text: "Marks under clear film stay visible, so we look at the paint first and discuss polishing if it needs it." },
      { title: "Fit the film", text: "The surfaces are cleaned and prepared, then the film is applied." },
    ],
    extras: ["ceramic-wheel", "ceramic-glass", "touch-up"],
    faqs: [
      { q: "PPF or ceramic coating: which do I need?", a: "They do different jobs. Film is a physical layer that helps against stone chips. A ceramic coating adds gloss and makes the car easier to clean. Many owners have film on the front and coating on the rest." },
      { q: "Is the film visible?", a: "It is transparent. Up close you may see an edge where a panel is only partly covered." },
      { q: "What does front-end PPF cost?", a: "It is priced on application, because the shape of the car and the panels covered change the amount of film and time needed." },
    ],
    related: ["ppf-interior", "ultimate", "tinting"],
  },
  {
    id: "ppf-interior",
    slug: "interior-ppf",
    group: "specialist",
    label: "Interior PPF",
    tag: "Screens and trim",
    h1: "Interior paint protection film",
    title: "Interior PPF for Screens & Trim, Herts & Essex",
    description:
      "Clear protective film for centre consoles, gloss-black trim, touch panels and inlays. Helps reduce scratches and scuffs. Quoted for your car.",
    intro:
      "Clear film for the surfaces your hands, keys and rings touch every day, such as gloss-black trim and centre consoles.",
    image: "/images/droplet.webp",
    alt: "Single water droplet on a flawless gloss-black surface",
    points: ["Gloss-black trim", "Touch-sensitive panels", "Centre consoles and inlays"],
    steps: [
      { title: "Tell us the car", text: "Send the make, model and year, and the surfaces you want to protect." },
      { title: "Confirm what can be covered", text: "Film suits smooth surfaces. We tell you which parts of your interior will take it." },
      { title: "Get your price", text: "We quote for the panels you choose." },
      { title: "Clean and apply", text: "Each surface is cleaned, then the film is fitted." },
    ],
    extras: ["leather-fabric", "alcantara", "anti-fog"],
    faqs: [
      { q: "Which surfaces benefit most?", a: "Gloss-black trim, centre consoles, touch-sensitive panels and decorative inlays. They mark easily and get touched the most." },
      { q: "Can film cover existing scratches?", a: "It protects from new marks. Scratches that are already there may still show through, so newer interiors benefit most." },
      { q: "Can you protect the seats as well?", a: "Film is for hard surfaces. For seats, add leather and fabric protection or Alcantara protection, each £52." },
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
    description:
      "Nano ceramic window tinting for privacy, a sharper look and less solar heat. Fitted within UK glazing rules. Quoted for your car in Herts and Essex.",
    intro:
      "More privacy, a sharper look and less solar heat in the cabin, with shades that stay within UK glazing rules.",
    image: "/images/side-glass.webp",
    alt: "Side windows and mirror of a black car being rinsed",
    points: ["More privacy", "Less solar heat", "Within UK glazing rules"],
    steps: [
      { title: "Tell us the car", text: "Send the make, model and which windows you want tinted." },
      { title: "Choose a shade", text: "We explain which shades are available and what the law allows for each window." },
      { title: "Get your price", text: "Coverage and glass shape decide the price, so each car is quoted individually." },
      { title: "Clean and fit", text: "The glass is cleaned and prepared, then the film is fitted." },
    ],
    extras: ["ceramic-glass", "rain-repellent", "anti-fog"],
    faqs: [
      { q: "How dark can I go legally in the UK?", a: "On cars first used from 1 April 1985, the windscreen must let through at least 75% of light and the front side windows at least 70%. There is no limit for the rear side windows and rear windscreen." },
      { q: "What if my front windows already have a factory tint?", a: "Factory glass can already be close to the legal limit, so adding film may not be possible. We will tell you before booking." },
      { q: "How much does tinting cost?", a: "It is priced on application. Send us the car and the windows you want covered." },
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
    description:
      "Mobile headlight restoration for faded, cloudy or oxidised lenses, with protection to finish. Quoted for your car in Hertfordshire and Essex.",
    intro:
      "For lenses that have turned faded, cloudy or yellow. We aim to improve clarity and light output, then protect the surface.",
    image: "/images/headlight.webp",
    alt: "Close view of a clear headlight on a black supercar",
    points: ["Cloudy or yellowed lenses", "Better clarity and light", "Protected afterwards"],
    steps: [
      { title: "Send a photo or description", text: "Tell us the car and how the lenses look, so we can judge the work needed." },
      { title: "Check the lens", text: "We look at whether the haze is on the outside, where it can be treated." },
      { title: "Restore clarity", text: "The faded, oxidised surface is worked to bring back clarity." },
      { title: "Protect", text: "Suitable surface protection goes on to help the finish last." },
    ],
    extras: ["touch-up", "sealant", "ceramic-glass"],
    faqs: [
      { q: "Will it fix condensation inside the headlight?", a: "No. Moisture or damage inside the unit is a fault with the seal or housing, and usually needs a repair or a new unit." },
      { q: "Will it help with my MOT?", a: "Headlamps are checked at the MOT, and badly clouded lenses can affect the result. Clearer lenses help, but we cannot promise a pass." },
      { q: "What does it cost?", a: "It is priced on application, based on the car and the condition of the lenses." },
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
    description:
      "Restoration for dull, weathered or oxidised car paint: inspection, decontamination, machine polishing and protection. Priced after inspection.",
    intro:
      "For paint that has gone dull, weathered or chalky. We inspect it first, then do the work it can safely take.",
    image: "/images/hand-finish.webp",
    alt: "Gloved hand working across glossy black paint",
    points: ["Inspected first", "Machine polished", "Wax or ceramic finish"],
    steps: [
      { title: "Tell us about the paint", text: "Send the make, model, age and what you can see: fading, chalkiness or patches." },
      { title: "Inspection", text: "We look at the condition of the paint, explain what is realistic and confirm the price." },
      { title: "Decontaminate and polish", text: "Contamination is removed and the paint is machine polished to bring back gloss." },
      { title: "Protect", text: "A protective wax or a ceramic coating finishes the job." },
    ],
    extras: ["ceramic-1", "ceramic-3", "hard-wax", "touch-up"],
    faqs: [
      { q: "Can faded paint always be saved?", a: "Not always. Oxidised paint often responds well to polishing. Peeling lacquer does not, and needs a bodyshop. We will tell you which you have." },
      { q: "Why do you price this after inspection?", a: "Paint condition varies too much to guess. Seeing it means the price matches the work." },
      { q: "How is this different from paint enhancement?", a: "Enhancement is a fixed package for paint in fair condition. Restoration is planned around paint that has weathered or oxidised." },
    ],
    related: ["enhancement", "classic", "headlights"],
  },
  {
    id: "classic",
    slug: "classic-car-restoration",
    group: "specialist",
    label: "Classic car care",
    tag: "Classic and vintage",
    h1: "Classic car appearance restoration",
    title: "Classic Car Detailing & Restoration, Herts & Essex",
    description:
      "Appearance care for classic and vintage cars: careful cleaning, paint enhancement, chrome and metal finishing. Quoted individually in Herts and Essex.",
    intro:
      "Careful appearance work for classic and vintage cars, from paint and chrome to delicate interior surfaces.",
    image: "/images/three-quarter.webp",
    alt: "Black car in a studio with its paint finished to a deep gloss",
    points: ["Paint preservation", "Chrome and metal finishing", "Delicate surfaces"],
    steps: [
      { title: "Tell us the story", text: "Make, year, history of the paint if you know it, and what you want the car ready for." },
      { title: "Assess the car", text: "We look at paint, brightwork and interior materials and agree what should and should not be touched." },
      { title: "Clean and enhance", text: "Careful interior and exterior cleaning, paintwork enhancement, and chrome and metal finishing." },
      { title: "Preserve", text: "Paint preservation and suitable treatments for delicate surfaces." },
    ],
    extras: ["hard-wax", "roof", "leather-fabric", "engine-bay"],
    faqs: [
      { q: "Do you carry out mechanical or body repairs?", a: "This service is about appearance: cleaning, polishing, finishing and preserving. Welding, respraying and mechanical work need a specialist workshop." },
      { q: "Is machine polishing safe on original paint?", a: "It depends on the paint and how much is left. We assess it first and may recommend a gentler approach." },
      { q: "How is the price worked out?", a: "Each car gets an individual quotation, based on its condition, materials and what you want to achieve." },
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

export const areaPages = [
  {
    slug: "hertfordshire",
    county: "Hertfordshire",
    title: "Mobile Car Detailing Hertfordshire | Detail Circuit",
    description:
      "Mobile car detailing and ceramic coating in Hertfordshire, including Watford, St Albans, Stevenage and Hertford. Guide prices from £44.",
    intro:
      "We bring car detailing, ceramic coating and valeting to homes and workplaces across Hertfordshire, from Watford and Hemel Hempstead in the west to Bishop's Stortford in the east.",
    towns: ["Watford", "St Albans", "Hemel Hempstead", "Stevenage", "Hertford", "Bishop's Stortford"],
    note: "Much of the county commutes, so cars pick up motorway film, tar and stone chips. For a car that lives on the M25, M1 or A1(M), a ceramic coating makes washing easier, and front-end film helps with chips.",
    services: ["signature", "ppf-front", "mini-valet"],
    other: "essex",
  },
  {
    slug: "essex",
    county: "Essex",
    title: "Mobile Car Detailing Essex | Detail Circuit",
    description:
      "Mobile car detailing and ceramic coating in Essex, including Chelmsford, Colchester, Southend, Brentwood and Harlow. Guide prices from £44.",
    intro:
      "We bring car detailing, ceramic coating and valeting to homes and workplaces across Essex, from Harlow and Brentwood to Colchester and the coast at Southend and Clacton.",
    towns: ["Chelmsford", "Colchester", "Southend-on-Sea", "Basildon", "Brentwood", "Harlow", "Braintree", "Clacton-on-Sea"],
    note: "Cars kept near the coast collect salt and sand, and both are hard on paint and wheels. Regular safe washing and a layer of protection make a real difference there.",
    services: ["ultimate", "coating-maintenance", "deep-clean"],
    other: "hertfordshire",
  },
];
