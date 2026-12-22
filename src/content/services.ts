export type SizeId = "small" | "medium" | "large" | "xl" | "van";

export const sizes: { id: SizeId; label: string; examples: string }[] = [
  { id: "small", label: "Small", examples: "Audi TT, Fiat 500, Abarth 500, Toyota GR Yaris and similar" },
  { id: "medium", label: "Medium", examples: "Audi A3, BMW 1 Series, Porsche Cayman and similar" },
  { id: "large", label: "Large", examples: "Mercedes-Benz C-Class and E-Class, BMW 3, 4 and 5 Series, Audi A4 and A5" },
  { id: "xl", label: "Extra large", examples: "Range Rover Sport, Audi Q models, Porsche Macan and Cayenne" },
  { id: "van", label: "Van", examples: "Vans and specialist vehicles are quoted individually on size and condition" },
];

export type Service = {
  id: string;
  name: string;
  summary: string;
  description: string;
  exterior: string[];
  interior: string[];
  /** null = price on request for every size */
  prices: Record<Exclude<SizeId, "van">, number> | null;
  /** Leads the price list as a picture panel. */
  feature?: { image: string; points: string[] };
  /** Extras this package already covers, so they are never charged twice. */
  covers?: string[];
};

export const services: Service[] = [
  {
    id: "signature",
    name: "Signature Detail & Ceramic Protection",
    summary: "Full interior and exterior detail, single-stage polish and a 3-year ceramic coating.",
    description:
      "A comprehensive interior and exterior detail combining single-stage machine polishing with a 3-year ceramic coating. It improves gloss, reduces the look of light swirl marks and leaves protection that is durable and easier to maintain. A 7-year coating upgrade is available.",
    exterior: [
      "3-year ceramic paint protection, with a 7-year upgrade available",
      "Single-stage machine polishing to enhance gloss and reduce light swirl marks",
      "Deep cleaning of wheels, arches and brake calipers",
      "Pre-wash, snow foam and safe two-bucket hand wash",
      "Grilles, badges, trim and exterior crevices cleaned in detail",
      "Tar, insect residue and contaminant removal, with clay bar where required",
      "Tyre dressing, exterior glass and door shuts",
      "Exhaust tip finishing, coating preparation and application",
    ],
    interior: [
      "Full vacuum and removal of loose rubbish",
      "Dashboard, centre console and trim cleaning",
      "Leather, fabric and upholstery cleaning",
      "Interior UV and stain protection",
      "Pedals, controls and interior glass cleaned",
      "Fresh fragrance and final presentation",
    ],
    prices: { small: 400, medium: 416, large: 432, xl: 448 },
    covers: ["ceramic-3"],
    feature: {
      image: "/images/water-beading.webp",
      points: ["3-year ceramic coating", "Single-stage machine polish", "Full interior detail"],
    },
  },
  {
    id: "ultimate",
    name: "Ultimate Ceramic Protection Detail",
    summary: "Our most complete package: a 7-year 10H coating, plus ceramic on wheels and glass.",
    description:
      "For owners who want an exceptional finish and extended protection. Single-stage machine polishing is followed by a 7-year, 10H ceramic coating system, with further protection for wheels, glass and selected interior surfaces.",
    exterior: [
      "7-year, 10H ceramic coating for paintwork",
      "Ceramic coating for wheels and exterior glass",
      "Single-stage machine polishing",
      "Detailed wheel, arch and caliper cleaning",
      "Pre-wash, snow foam and safe hand washing",
      "Exterior trim and hard-to-reach areas detailed",
      "Tar, insect and paint contamination removal, with clay bar where required",
      "Paint gloss enhancement, tyre dressing and glass preparation",
      "Door shuts, exhaust tip polishing, engine bay cleaning and dressing",
      "Ceramic coating preparation and application",
    ],
    interior: [
      "Protection for leather, fabric and Alcantara",
      "Stain resistance and UV protection",
      "Complete surface cleaning and deep vacuuming",
      "Leather and fabric cleaning and conditioning",
      "Pedals, controls and interior glass detailed",
      "Odour treatment, fresh fragrance and final presentation",
    ],
    prices: { small: 592, medium: 608, large: 624, xl: 640 },
    covers: ["ceramic-7", "ceramic-glass", "ceramic-wheel", "engine-bay", "leather-fabric", "alcantara"],
    feature: {
      image: "/images/droplet.webp",
      points: ["7-year, 10H ceramic coating", "Ceramic on wheels and glass", "Leather, fabric and Alcantara protection"],
    },
  },
  {
    id: "enhancement",
    name: "Single-Stage Paint Enhancement Detail",
    summary: "Machine polishing that restores clarity and gloss, finished with premium wax.",
    description:
      "Improves paint clarity, restores gloss and reduces the look of light swirl marks and minor imperfections. Ideal for vehicles that need more than a standard clean but not extensive multi-stage correction.",
    exterior: [
      "Professional single-stage machine polishing",
      "Paint gloss and colour enhancement",
      "Wheel, arch and exterior cleaning",
      "Snow foam pre-wash and safe hand wash",
      "Surface contaminant removal, with clay bar where required",
      "Tyre dressing and exterior glass cleaning",
      "Door shut cleaning and exhaust tip finishing",
      "Premium wax protection, with a ceramic upgrade available",
    ],
    interior: [
      "Complete vacuum and surface cleaning",
      "Dashboard and trim detailing",
      "Leather and fabric cleaning",
      "Pedals, controls and interior glass cleaned",
      "Fresh fragrance",
    ],
    prices: { small: 224, medium: 240, large: 256, xl: 272 },
    covers: ["hard-wax"],
  },
  {
    id: "deep-clean",
    name: "Deep Interior & Exterior Clean",
    summary: "A thorough reset for built-up dirt, inside and out.",
    description:
      "Removes built-up dirt, refreshes interior surfaces and lifts the overall presentation. Suited to vehicles that need more attention than a standard maintenance valet.",
    exterior: [
      "Pre-wash and snow foam",
      "Wheel and tyre cleaning",
      "Detailed hand wash",
      "Exterior trim and door shut cleaning",
      "Glass cleaning, tyre dressing and protective wax",
    ],
    interior: [
      "Full vacuum",
      "Dashboard and trim cleaning",
      "Seat, upholstery, carpet and mat cleaning",
      "Leather, pedal and control cleaning",
      "Interior glass cleaning and fresh fragrance",
    ],
    prices: null,
  },
  {
    id: "mini-valet",
    name: "Maintenance Mini Valet",
    summary: "Keeps a well-kept car that way between bigger details.",
    description:
      "A convenient clean, inside and out, for keeping your vehicle fresh between more comprehensive detailing appointments.",
    exterior: [
      "Wheel, tyre and wheel arch cleaning",
      "Snow foam pre-wash and safe hand wash",
      "Professional drying",
      "Tyre dressing",
      "Exterior glass and door shut cleaning",
    ],
    interior: [
      "Loose rubbish removal and vacuuming",
      "Dashboard and surface cleaning",
      "Pedal and control cleaning",
      "Leather and fabric surface cleaning",
      "Interior glass cleaning and fresh fragrance",
    ],
    prices: { small: 52, medium: 56, large: 60, xl: 64 },
  },
  {
    id: "coating-maintenance",
    name: "Ceramic Coating Maintenance Detail",
    summary: "Coating-safe care for cars that already have ceramic protection.",
    description:
      "Regular specialist maintenance helps preserve coating performance, hold gloss and keep the vehicle clean, using pH-neutral products and safe washing techniques.",
    exterior: [
      "Snow foam pre-wash and ceramic-safe contact wash",
      "Detailed wheel, arch, grille and trim cleaning",
      "Bug and tar removal where required",
      "Professional drying and tyre dressing",
      "Glass, door shuts and exhaust tip maintenance",
      "Light engine bay cleaning and dressing",
      "Visual check of the ceramic coating",
    ],
    interior: [
      "Rubbish removal and thorough vacuuming",
      "Dashboard, trim, leather and fabric maintenance",
      "Interior UV protection, pedal and control cleaning",
      "Interior glass cleaning and fresh fragrance",
      "Interior protection check",
    ],
    prices: { small: 44, medium: 48, large: 52, xl: 56 },
  },
];

export type Extra = {
  id: string;
  name: string;
  group: "exterior" | "interior";
  /** [from, to], or null for price on request */
  price: [number, number] | null;
  /** Paint coatings are alternatives: only one can be picked. */
  coating?: boolean;
};

export const extras: Extra[] = [
  { id: "ceramic-1", name: "1-year ceramic coating", group: "exterior", price: [80, 80], coating: true },
  { id: "ceramic-3", name: "3-year ceramic coating", group: "exterior", price: [200, 200], coating: true },
  { id: "ceramic-7", name: "7-year 10H ceramic coating", group: "exterior", price: [280, 280], coating: true },
  { id: "ceramic-glass", name: "Ceramic glass protection", group: "exterior", price: [52, 52] },
  { id: "ceramic-wheel", name: "Ceramic wheel protection", group: "exterior", price: [52, 52] },
  { id: "sealant", name: "6-month paint sealant", group: "exterior", price: [24, 24] },
  { id: "hard-wax", name: "Premium hard wax protection", group: "exterior", price: [52, 52] },
  { id: "rain-repellent", name: "Rain-repellent glass treatment", group: "exterior", price: [8, 8] },
  { id: "engine-bay", name: "Engine bay detailing and dressing", group: "exterior", price: [24, 40] },
  { id: "roof", name: "Convertible roof cleaning and protection", group: "exterior", price: [40, 40] },
  { id: "touch-up", name: "Scratch and stone-chip touch-up", group: "exterior", price: null },
  { id: "screen-wash", name: "Seasonal screen wash treatment", group: "exterior", price: null },
  { id: "leather-fabric", name: "Leather and fabric protection", group: "interior", price: [52, 52] },
  { id: "alcantara", name: "Alcantara protection", group: "interior", price: [52, 52] },
  { id: "anti-fog", name: "Interior glass anti-fog treatment", group: "interior", price: [12, 12] },
  { id: "air-con", name: "Air-conditioning antibacterial treatment and deodorisation", group: "interior", price: [24, 24] },
  { id: "wet-vac", name: "Wet vacuum extraction for stains and odours", group: "interior", price: [32, 40] },
  { id: "ozone", name: "Ozone odour treatment", group: "interior", price: [40, 40] },
];

export const specialist = [
  {
    id: "ppf-front",
    image: "/images/studio-front.webp",
    name: "Front-end paint protection film",
    text: "Transparent film over the areas that take the hits: front bumper, bonnet, front wings, wing mirrors and headlights. It helps protect against stone chips, road debris and everyday damage.",
    price: "Price on application",
  },
  {
    id: "ppf-interior",
    image: "/images/droplet.webp",
    name: "Interior paint protection film",
    text: "Clear film for high-contact surfaces such as centre consoles, gloss-black trim, touch-sensitive panels and decorative inlays, helping reduce scratches and scuffs.",
    price: "Price on application",
  },
  {
    id: "tinting",
    image: "/images/studio-side.webp",
    name: "Nano ceramic window tinting",
    text: "More privacy, a sharper look and less solar heat in the cabin. Shades and coverage depend on the vehicle, and all work must comply with UK vehicle glazing regulations.",
    price: "Price on application",
  },
  {
    id: "headlights",
    image: "/images/headlight.webp",
    name: "Headlight restoration",
    text: "For faded, cloudy or oxidised lenses. We aim to improve clarity, appearance and light output, then add suitable surface protection.",
    price: "Price on application",
  },
  {
    id: "old-paint",
    image: "/images/coating-application.webp",
    name: "Old paintwork restoration",
    text: "For dull, weathered or oxidised paint. Work may include inspection, decontamination, machine polishing, gloss enhancement and a protective wax or ceramic coating.",
    price: "Priced after inspection",
  },
  {
    id: "classic",
    image: "/images/water-beading.webp",
    name: "Classic car restoration",
    text: "Appearance care for classic and vintage vehicles: careful cleaning, paintwork enhancement, chrome and metal finishing, paint preservation and treatments for delicate surfaces.",
    price: "Individual quotation",
  },
];
