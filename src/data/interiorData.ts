/**
 * Official specifications and data for Karan's Interior's, Davangere, Karnataka.
 */

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  imageSrc: string;
  startingPrice: string;
  unit: string;
  inclusions: string[];
  finishes: string[];
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  initials: string;
  verified: boolean;
  avatarBg: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// Map real generated image paths as string paths for Vite asset server
export const OFFICIAL_IMAGES = {
  hero: "/src/assets/images/hero_interior_1780063469680.png",
  kitchen: "/src/assets/images/modular_kitchen_1780063492143.png",
  wardrobe: "/src/assets/images/custom_wardrobe_1780063510128.png",
  ceiling: "/src/assets/images/false_ceiling_partition_1780063529393.png",
  tvUnit: "/src/assets/images/tv_unit_design_1780063550128.png",
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'modular-kitchen',
    title: "MODULAR KITCHEN",
    category: "Cooking Spaces",
    tagline: "Ergonomic & Elegant Master Culinary Centers",
    imageSrc: OFFICIAL_IMAGES.kitchen,
    startingPrice: "₹1,25,000",
    unit: "layout",
    finishes: ["Anti-Scratch Acrylic", "High-Gloss Poly-glass", "Soft-Touch Matte Laminate", "PU Coating / Duco Paint"],
    inclusions: [
      "Waterproof Boiling-Water-Resistant (BWR) Marine Plywood chassis",
      "Dynamic soft-close tandem drawers (Hettich / Blum)",
      "Dedicated chimney exhaust cut-outs & profile shutters",
      "Food-grade stainless steel wire baskets & cutlery organizers",
      "Corner carousels or magic pull-outs for dead corners",
      "Elegant profile handles or handle-less push doors"
    ],
    description: "Tailor-made kitchens optimized for the Indian cooking style. We use premium grade Boiling Water Resistant plywood to protect against deep water spills, steam, and high heat."
  },
  {
    id: 'wardrobe',
    title: "LUXURY WARDROBE",
    category: "Storage Solutions",
    tagline: "Sleek Slide-open and Hinged Almirahs",
    imageSrc: OFFICIAL_IMAGES.wardrobe,
    startingPrice: "₹85,000",
    unit: "unit",
    finishes: ["Textured Wooden Laminates", "Tinted Glass Shelves", "Premium PU Lacquered Gloss", "Mirror Profile glass"],
    inclusions: [
      "Boiling-Water-Proof standard plywood interior carcasses",
      "Heavy duty German sliding track channels (Hafele)",
      "Built-in vertical LED light bars with auto-on sensor triggers",
      "Hidden digital safe locker box and luxury jewelry trays",
      "Soft-close loft doors for floor-to-ceiling optimized space",
      "High strength matte-finish modern metal hanging pull-out rods"
    ],
    description: "Custom floor-to-ceiling wardrobes built around your lifestyle. Select from sliding tinted glass doors to classic high-gloss doors tailored to fit any awkward wall dimensions."
  },
  {
    id: 'tv-unit',
    title: "TV MEDIA UNIT",
    category: "Living Room Showpieces",
    tagline: "Architectural Entertainment Hubs",
    imageSrc: OFFICIAL_IMAGES.tvUnit,
    startingPrice: "₹32,000",
    unit: "concept",
    finishes: ["Marble Pattern Back-panels", "Fluted Wooden Louvers", "Charcoal Textured Strips", "Metallic Brass Accents"],
    inclusions: [
      "Engineered solid wall back framing with integrated cable-hiding passages",
      "Floating multi-drawer floor console with soft-closing push-to-open slides",
      "Premium illuminated display shelving arrays with glass shelves",
      "Luxurious wood-grain fluted louvers of high density polystyrene",
      "Warm LED backlights with dual toggle wireless remote switch systems"
    ],
    description: "Complete your main family space with an integrated media partition. Designed to completely hide messy electrical cables while creating a striking aesthetic focus."
  },
  {
    id: 'false-ceiling',
    title: "FALSE CEILING (POP, PVC)",
    category: "Atmosphere & Lights",
    tagline: "Sculptured Ceilings & Integrated Cove Light tracks",
    imageSrc: OFFICIAL_IMAGES.ceiling,
    startingPrice: "₹95",
    unit: "sq.ft.",
    finishes: ["Saint-Gobain Gypsum POP", "Premium PVC Panel Slabs", "Textured Wood Rafter Accents"],
    inclusions: [
      "Suspended rust-proof metal framing networks with heavy duty anchor fast-bolts",
      "Perfect dust-free putty finishing with premium anti-fungal paint coats",
      "Recessed profile channels for sleek linear LED magnetic track lights",
      "Pre-molded heavy-duty architectural cornice accents",
      "PVC water-resistant planks for balcony and dining corridors"
    ],
    description: "From minimalist flat ceilings to double-stepped floating designs with ambient lighting. Change the entire look and height feeling of your living layout with elegant ambient structures."
  }
];

export const OTHER_SERVICES = [
  {
    title: "PARTITION & PANELING WORKS",
    starting: "₹18,000",
    items: ["Sleek Fluted Wood Dividers", "Laser-cut Geometric CNC Jali panels", "Mural Wall Planks", "Acoustic fabric cladding"]
  },
  {
    title: "STORAGE HYDRAULIC COT",
    starting: "₹42,000",
    items: ["Pneumatic high-lift gas springs", "Padded luxury tufted headboard", "Reinforced plywood base framing", "Hidden bedding cubbies"]
  },
  {
    title: "CROCKERY UNIT",
    starting: "₹28,000",
    items: ["Glass framed vertical cabinet shuts", "Embedded warm halogen spots", "Dining area accent wine glass rack", "Linoleum felt silverwares organizer"]
  }
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    name: "Abhishek S.",
    rating: 5,
    date: "1 week ago",
    text: "Had a great experience! They understood our taste perfectly and transformed our home beautifully 😊 Vinay and his team were polite and paid close attention to our finishing needs.",
    initials: "AS",
    verified: true,
    avatarBg: "bg-amber-600 text-amber-50"
  },
  {
    id: 'rev-2',
    name: "Madhusudhan Gowda",
    rating: 5,
    date: "3 weeks ago",
    text: "The quality of work, attention to detail, and finishing were all impressive. They were professional, completed the work on time, and kept me informed throughout the entire process on the modular kitchen installation. Highly recommended!",
    initials: "MG",
    verified: true,
    avatarBg: "bg-stone-700 text-stone-50"
  },
  {
    id: 'rev-3',
    name: "Priyanka Naik",
    rating: 5,
    date: "1 month ago",
    text: "Neat, timely, and high-quality interior work. Truly professional execution. From false ceiling to wardrobe doors, the finish is outstanding. No hidden charges.",
    initials: "PN",
    verified: true,
    avatarBg: "bg-lime-800 text-lime-50"
  },
  {
    id: 'rev-4',
    name: "Ravi Kumar",
    rating: 4,
    date: "2 months ago",
    text: "Opposite Sai International Hotel, this is the best interior designer showroom in Davangere. They gave us detailed 3D designs beforehand showing modular layouts. Extremely satisfied with wardrobe finishing and wood thickness.",
    initials: "RK",
    verified: true,
    avatarBg: "bg-orange-700 text-orange-50"
  }
];

export const FAQS_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    question: "Do you provide 3D interior renders before building?",
    answer: "Yes, absolutely! We compile custom 3D high-fidelity layouts based on your room dimensions. Once you verify the layout, color palette, and hardware positions, we begin precision factory production."
  },
  {
    id: 'faq-2',
    question: "What wood material do you use for modular kitchens?",
    answer: "For kitchens, we strictly use Boiling Water Resistant (BWR) IS:710 Marine Grade Plywood to protect against intense humidity, moisture, and potential leaks. We never use MDF or particle board for kitchen cabinetry."
  },
  {
    id: 'faq-3',
    question: "How long does a typical home interior transformation take?",
    answer: "Our standard turnaround time is 40 to 45 days. Most components are machine-fabricated at our modern manufacturing unit to avoid household dust and are assembled on-site in just 5-7 days."
  },
  {
    id: 'faq-4',
    question: "Do you offer warranties on hardware and laminates?",
    answer: "Yes, we offer up to a 10-Year Comprehensive Warranty on core plywood structural decay and lifetime replacement warranties on top-tier branded hardware hinges (Blum, Hettich, Hafele)."
  }
];

export const DAVANGERE_NEIGHBORHOODS = [
  "MCC A-Block & B-Block",
  "Vidya Nagar",
  "Nittuvalli",
  "Karur Industrial Area",
  "PB Road / Sai International vicinity",
  "SS Layout (Siddaveerappa Layout)",
  "Harihar Road",
  "Davanagere City Center",
  "Anjaneya Layout",
  "Vinobha Nagar",
  "Other Area (Outside Davangere)"
];
