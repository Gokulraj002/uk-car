/**
 * Website text and photos that can be changed in the admin panel. The values here are the
 * originals: the build shows them, and the admin panel goes back to them when a box is emptied.
 *
 * type: line, long (a new line starts a new paragraph), list (one item per line) or photo.
 * *Stars* around words give them the highlight colour. {signature} and similar become live prices.
 */
const line = (key, label, value) => ({ key, label, type: "line", value });
const long = (key, label, value) => ({ key, label, type: "long", value });
const list = (key, label, value) => ({ key, label, type: "list", value });
const photo = (key, label, value, alt = "") => ({ key, label, type: "photo", value, alt });
/** The title, introduction and photo at the top of a page. */
const head = (id, name, title, text, src, alt) => ({
  title: name,
  fields: [line(`${id}.title`, "Title", title), long(`${id}.text`, "Introduction", text), photo(`${id}.photo`, `${name}, top of page`, src, alt)],
});

export const textGroups = [
  {
    id: "home",
    title: "Home page",
    sections: [
      {
        title: "Announcement bar",
        note: "A short message above every page, such as holiday opening times. Leave it empty to hide the bar.",
        fields: [line("notice", "Message", "")],
      },
      {
        title: "Film headlines",
        fields: [
          line("hero.title", "Main headline", "Precision in every detail."),
          line("hero.text", "Line under it", "Mobile car detailing and ceramic coating across Hertfordshire and Essex."),
          line("hero.2.title", "Second headline", "Protect"),
          line("hero.2.text", "Second line", "Ceramic coating for up to seven years, with a 10H system."),
          line("hero.3.title", "Third headline", "Restore"),
          line("hero.3.text", "Third line", "Headlight restoration to improve clarity, appearance and light output."),
          line("hero.4.title", "Fourth headline", "Maintain"),
          line("hero.4.text", "Fourth line", "A safe hand wash and careful cleaning, inside and out."),
          line("hero.5.title", "Last headline", "We come to you"),
          line("hero.5.text", "Last line", "At your home or workplace, where suitable working conditions are available."),
        ],
      },
      {
        title: "Service panels",
        fields: [
          line("panels.title", "Heading", "Enhance, protect, maintain, *restore.*"),
          line("panel.enhance", "First panel", "Enhance"),
          line("panel.protect", "Second panel", "Protect"),
          line("panel.maintain", "Third panel", "Maintain"),
          line("panel.restore", "Fourth panel", "Restore"),
          photo("panel.enhance.photo", "Enhance panel", "/images/photo/machine-polish.webp"),
          photo("panel.protect.photo", "Protect panel", "/images/photo/film-coating.webp"),
          photo("panel.maintain.photo", "Maintain panel", "/images/photo/film-mirror.webp"),
          photo("panel.restore.photo", "Restore panel", "/images/photo/film-headlight.webp"),
        ],
      },
      {
        title: "About and our approach",
        fields: [
          long("home.about", "About", "We bring our detailing equipment to your home or workplace in Hertfordshire and Essex. From a careful hand wash to paint correction and ceramic coating, we tailor the work to your car."),
          line("approach.title", "Approach heading", "More gloss. More protection. *Better care.*"),
          line("approach.1.title", "First point", "Quality workmanship"),
          long("approach.1.text", "First point, text", "From routine maintenance valeting to advanced paint enhancement, ceramic protection and specialist restoration."),
          line("approach.2.title", "Second point", "Professional products"),
          long("approach.2.text", "Second point, text", "A 7-year, 10H ceramic coating system, and suitable pH-neutral products for cars that are already coated."),
          line("approach.3.title", "Third point", "Attention to every detail"),
          long("approach.3.text", "Third point, text", "Our Signature Detail includes the grilles, badges, trim, door shuts and exterior crevices."),
          photo("approach.photo", "Our approach", "/images/photo/pavilion.webp", "Silver sports car with a polished finish in a bright studio"),
        ],
      },
      {
        title: "Ceramic coating",
        fields: [
          line("home.ceramic.title", "Heading", "Three years or *seven.*"),
          long("home.ceramic.text", "Text", "Both ceramic packages start with a full interior and exterior detail and single-stage machine polishing. The Signature finishes with a 3-year coating. The Ultimate uses a 7-year, 10H system and protects wheels, glass and selected interior surfaces too."),
          photo("home.ceramic.photo", "Ceramic coating banner", "/images/dark/droplet.webp", "Single water droplet on a gloss-black surface"),
        ],
      },
      {
        title: "What a full detail covers",
        fields: [
          line("home.covers.title", "Heading", "What a full detail *covers.*"),
          line("home.covers.text", "Text", "This is what our Signature Detail includes."),
          photo("home.exterior.photo", "Exterior", "/images/photo/detail-deep-clean.webp", "Rinsing foam off an alloy wheel"),
          photo("home.interior.photo", "Interior", "/images/photo/bmw-leather-clean.webp", "Deep cleaning a burgundy BMW M5 leather seat with a soft brush"),
        ],
      },
      {
        title: "Prices, extras and specialist services",
        fields: [
          list("home.pricing", "How pricing works", [
            "Prices are guide prices, based on vehicle size.",
            "Condition, contamination, access and the work required can change the price.",
            "Optional treatments and upgrades are charged separately.",
            "Your vehicle size may be adjusted after inspection.",
            "We agree the final price with you before work begins.",
          ]),
          line("home.extras.title", "Extras heading", "Add a little *more.*"),
          line("home.extras.text", "Extras text", "Add any of these treatments to a detailing package."),
          photo("home.extras.photo", "Extras", "/images/photo/page-ceramic-coating.webp", "Water droplets beading on coated silver paint"),
          line("home.specialist.title", "Specialist heading", "Protection and *restoration.*"),
          line("home.specialist.text", "Specialist text", "Assessed and quoted individually, according to the vehicle, materials and work required."),
        ],
      },
      {
        title: "How to book",
        note: "Also shown on every service page.",
        fields: [
          line("steps.1.title", "Step 1", "Choose your service"),
          long("steps.1.text", "Step 1, text", "Pick a service and your vehicle size, and add any optional extras."),
          line("steps.2.title", "Step 2", "Send your details"),
          long("steps.2.text", "Step 2, text", "Give us your vehicle details, the service address and your preferred date."),
          line("steps.3.title", "Step 3", "We confirm"),
          long("steps.3.text", "Step 3, text", "Every booking is subject to our confirmation. We agree the final price with you before work begins."),
        ],
      },
      {
        title: "Service area and closing banner",
        fields: [
          line("home.area.title", "Service area heading", "At home or *at work.*"),
          long("home.area.text", "Service area text", "We cover Hertfordshire, Essex and surrounding areas, subject to availability. Travel charges may apply outside the standard service area."),
          line("cta.title", "Banner heading", "Get a price for your car"),
          line("cta.text", "Banner text", "Send your vehicle details and a preferred date. We agree the final price with you before work begins."),
          photo("cta.photo", "Closing banner", "/images/photo/studio-front.webp"),
        ],
      },
    ],
  },
  {
    id: "about",
    title: "About page",
    sections: [
      head("about", "About", "Precision in every detail", "Detail Circuit is a professional vehicle detailing and automotive protection company specialising in premium car care, paint enhancement, ceramic coatings and vehicle restoration.", "/images/photo/page-about.webp", "A detailer brushing a chrome grille"),
      {
        title: "Our aim",
        fields: [
          line("about.aim.title", "Heading", "Our *aim.*"),
          long("about.aim.text", "Text", "To improve and preserve the appearance of vehicles through professional detailing methods, quality products and careful attention to detail. Our services range from routine maintenance valeting to advanced paint enhancement, ceramic protection and specialist restoration."),
          list("about.aim.points", "Points", ["Quality workmanship", "Professional products", "Attention to every detail"]),
          photo("about.aim.photo", "Our aim", "/images/photo/detail-old-paint.webp", "Finishing silver paint with a microfibre cloth"),
        ],
      },
      {
        title: "We come to you",
        fields: [
          line("about.mobile.title", "Heading", "We come to you"),
          long("about.mobile.text", "Text", "We provide mobile vehicle detailing across Hertfordshire, Essex and surrounding areas, subject to availability. Work can be carried out at your home or workplace, where suitable working conditions are available. Travel charges may apply outside the standard service area."),
        ],
      },
    ],
  },
  {
    id: "pages",
    title: "Other pages",
    sections: [
      head("services", "Services", "Detailing services", "Browse packages for regular care and ceramic protection, or choose a specialist treatment for a particular surface.", "/images/photo/pavilion.webp", "Sports car with a polished finish in a studio"),
      head("packages", "Packages", "Detailing packages", "Choose a clean for everyday use, a polish for tired paint or a ceramic coating for longer protection.", "/images/photo/page-packages.webp", "A silver sports car covered in snow foam"),
      head("specialist", "Specialist services", "Specialist services", "Protect vulnerable surfaces or restore a worn finish. We quote each job individually based on the condition of your car and the materials needed.", "/images/photo/page-specialist.webp", "A detailer fitting transparent paint protection film"),
      head("ceramic", "Ceramic coating", "Ceramic coating", "Durable protection that is easier to maintain. Choose a 3-year coating or a 7-year, 10H system, both combined with single-stage machine polishing.", "/images/photo/page-ceramic-coating.webp", "Water droplets beading on coated silver paint"),
      head("prices", "Prices", "Car detailing prices", "Choose your vehicle size, add a package and any extras, and your quote totals up as you go.", "/images/photo/sports-lineup.webp", "A silver Porsche 911, green Aston Martin Vantage and orange McLaren 720S in a detailing studio"),
      head("areas", "Areas", "Where we travel", "We cover Hertfordshire, Essex and surrounding areas, subject to availability.", "/images/photo/aston-village.webp", "A British racing green Aston Martin DB12 driving through an English village"),
      {
        title: "Planning your visit (Areas page)",
        fields: [list("areas.points", "Points", [
          "At your home or workplace, where suitable working conditions are available",
          "Travel charges may apply outside the standard service area",
          "Give us the service address with your enquiry and we will confirm availability",
        ])],
      },
      head("quote", "Get a quote", "Get your quote", "Send us the details and a preferred date. We will check availability and confirm the price before anything is booked.", "/images/photo/page-quote.webp", "Car key on a leather seat"),
      head("faqs-page", "FAQs", "Your questions", "How we price your car, how booking works and how to look after the finish.", "/images/photo/page-faqs.webp", "Microfibre towels and brushes prepared for detailing"),
    ],
  },
];

const fields = textGroups.flatMap((g) => g.sections.flatMap((s) => s.fields));
export const textField = Object.fromEntries(fields.map((f) => [f.key, f]));
