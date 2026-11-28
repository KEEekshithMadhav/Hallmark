export type ConfigurationOption = "3 BHK" | "3.5 BHK" | "4 BHK";

export type EnquiryType =
  | "Private Consultation & Pricing"
  | "Floor Plan & Brochure"
  | "3D Walkthrough & Site Visit"
  | "Tower A & B Availability"
  | "Investment Advisory";

export interface ProjectHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface ResidenceConfiguration {
  id: string;
  category: ConfigurationOption;
  title: string;
  subtitle: string;
  sizeRangeSqFt: string;
  towerPresence: string;
  clearHeight: string;
  priceDisplay: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface FloorPlanItem {
  id: string;
  tabLabel: string;
  category: ConfigurationOption;
  title: string;
  areaRange: string;
  towerApplicability: string;
  facingOptions: string;
  summary: string;
  zones: string[];
  /**
   * Configure only when an actual official floor plan PDF asset exists in /public/docs/
   * or a verified official URL. Never fabricate placeholder PDFs.
   */
  pdfUrl: string | null;
  schematicVariant: "3bhk" | "3_5bhk" | "4bhk" | "typology";
}

export interface AmenityTier {
  id: string;
  title: string;
  areaHighlight: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string; caption: string }[];
  features: string[];
}

export interface LocationLandmark {
  id: string;
  name: string;
  category: "IT & Financial Hubs" | "Education" | "Healthcare & Retail" | "Transit & Connectivity";
  distanceLabel: string;
  /** Keep null unless verified travel time is configured by project management */
  travelTimeLabel: string | null;
  xPercent: number;
  yPercent: number;
  note: string;
}

export interface MasterplanHotspot {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  xPercent: number;
  yPercent: number;
}

export const PROJECT_DATA = {
  brand: {
    name: "HALLMARK ALTUS",
    shortName: "Altus",
    developer: "Hallmark Builders",
    developerEntity: "Hallmark Infra Heights LLP",
    partnerName: "Nexhouz",
    partnerRole: "Authorized Marketing Partner",
    tagline: "Elevated Above the Western Skyline",
  },
  legal: {
    reraNumber: "P02400008439",
    reraAuthority: "Telangana RERA (TG RERA)",
    reraPortalUrl: "https://rera.telangana.gov.in/",
    /** Configurable municipal / HMDA / GHMC approval reference when provided */
    approvalReference: null as string | null,
    possessionTarget: "Configurable — Confirm with Nexhouz Advisory Desk",
    disclaimer:
      "Presented by Nexhouz as an Authorized Marketing Partner for Hallmark Altus (developed by Hallmark Infra Heights LLP, TS RERA Reg. No. P02400008439). All architectural visuals, spatial schematics, and renders are artistic representations intended for conceptual guidance only. Actual specifications, dimensions, elevations, and finishes are subject to sanctioned approvals and the terms of the Agreement for Sale.",
  },
  location: {
    locality: "Kondapur",
    street: "Narne Estate Road",
    microMarket: "Kondapur · Serilingampalle",
    city: "Hyderabad",
    state: "Telangana",
    pinCode: "500084",
    fullAddress:
      "Hallmark Altus, Narne Estate Road, Kondapur, Narne Estates, Serilingampalle (M), Hyderabad, Telangana 500084",
    partnerOfficeAddress:
      "B-609, B Block, Asian Sun City, Kothaguda X Road, Kondapur, Hyderabad 500084",
    coordinates: {
      lat: 17.4609,
      lng: 78.3532,
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hallmark+Altus+Narne+Estate+Road+Kondapur+Hyderabad",
  },
  contact: {
    phoneDisplay: "+91 98858 58529",
    phoneHref: "tel:+919885858529",
    secondaryPhoneDisplay: "+91 85858 54853",
    secondaryPhoneHref: "tel:+918585854853",
    whatsappNumber: "919885858529",
    secondaryWhatsappNumber: "918585854853",
    whatsappPrefill:
      "Hello Nexhouz Advisory Desk, I would like to request the official brochure, floor plans, and a private consultation for Hallmark Altus, Kondapur.",
    email: "admin@nexhouz.com",
    viewingHours: "Daily · 10:00 AM – 7:00 PM IST (By Appointment Recommended)",
  },
  assets: {
    /**
     * Configure official PDF URL via environment variable or direct path under /public/docs/.
     * Kept null until actual verified PDF document is supplied.
     */
    brochurePdfUrl: process.env.NEXT_PUBLIC_BROCHURE_PDF_URL || null,
    virtualTourUrl: null as string | null,
  },
  pricing: {
    /** Do not invent pricing; keep configurable here for official release */
    indicativeRange: null as string | null,
    label: "Upon Private Consultation",
  },
  stats: [
    {
      id: "land",
      label: "Land Parcel",
      value: "3.5 Acres",
      detail: "Prime Narne Estate Rd, Kondapur",
    },
    {
      id: "open-space",
      label: "Open & Landscaped Zone",
      value: "~70%",
      detail: "Expansive podium & green retreats",
    },
    {
      id: "towers",
      label: "Architectural Towers",
      value: "S+50 & 2S+44",
      detail: "Tower A (50 Floors) · Tower B (44 Floors)",
    },
    {
      id: "units",
      label: "Exclusive Residences",
      value: "490",
      detail: "Strictly 3, 3.5 & 4 BHK formats",
    },
    {
      id: "clubhouse",
      label: "Multi-Level Clubhouse",
      value: "50,800 Sq. Ft.",
      detail: "Within 1.3+ Lakh Sq. Ft. total amenity ecosystem",
    },
    {
      id: "sizes",
      label: "Residence Dimensions",
      value: "1,760 – 4,685",
      detail: "Sq. Ft. ultra-spacious configurations",
    },
  ] satisfies ProjectHighlight[],
  residences: [
    {
      id: "res-3bhk",
      category: "3 BHK",
      title: "Signature 3 BHK Residences",
      subtitle: "Block B · 1,760 / 1,950 / 2,265 Sq. Ft.",
      sizeRangeSqFt: "1,760 – 2,265 Sq. Ft.",
      towerPresence: "Tower B (2S+44 Floors)",
      clearHeight: "Approx. 11 Ft. Clear Slab Height (Block B)",
      priceDisplay: "Upon Private Consultation",
      image: "/images/residence-living.jpg",
      imageAlt: "Luxury 3 BHK living and dining space at Hallmark Altus with floor-to-ceiling glazing",
      highlights: [
        "Verified Block B typologies: 1,760, 1,950 & 2,265 sq. ft. layouts",
        "Expansive living & dining spine opening onto sky-framed deck",
        "All three bedrooms crafted for privacy and cross-ventilation",
        "Dedicated utility & service zone integrated cleanly off the kitchen",
      ],
    },
    {
      id: "res-3-5bhk",
      category: "3.5 BHK",
      title: "Grand 3 BHK & Executive Suites",
      subtitle: "Block B · 2,540 & 2,975 Sq. Ft.",
      sizeRangeSqFt: "2,540 – 2,975 Sq. Ft.",
      towerPresence: "Tower B Corner & Podium Wings",
      clearHeight: "Approx. 11 Ft. Expansive Volumes",
      priceDisplay: "Upon Private Consultation",
      image: "/images/residence-salon.jpg",
      imageAlt: "Spacious double-height executive living lounge for Grand 3 BHK residences",
      highlights: [
        "Verified Block B large 3 BHK bands: 2,540 & 2,975 sq. ft. formats",
        "Generous foyer separation with space for home office / study zoning",
        "Corner-oriented suites overlooking Kondapur's landscaped podium",
        "Multi-zone entertaining flow between formal lounge and dining",
      ],
    },
    {
      id: "res-4bhk",
      category: "4 BHK",
      title: "Crown 4 BHK & Home Theatre Residences",
      subtitle: "Block B (3,270) & Block A (4,575 / 4,685 Sq. Ft.)",
      sizeRangeSqFt: "3,270 – 4,685 Sq. Ft.",
      towerPresence: "Block A (S+50) & Block B Top Stacks",
      clearHeight: "Approx. 12 Ft. Grand Slab Height (Block A)",
      priceDisplay: "Upon Private Consultation",
      image: "/images/residence-skyvilla.jpg",
      imageAlt: "4 BHK corner sky deck residence overlooking illuminated Hyderabad skyline at dusk",
      highlights: [
        "Block A exclusive 4 BHK + Home Theatre plates: 4,575 & 4,685 sq. ft.",
        "Block B North-facing 4 BHK suites at 3,270 sq. ft.",
        "Grand arrival vestibule separating entertaining salons from private quarters",
        "Uninterrupted panoramic views from Kondapur's 50-storey landmark tower",
      ],
    },
  ] satisfies ResidenceConfiguration[],
  floorPlans: [
    {
      id: "fp-3bhk",
      tabLabel: "3 BHK (1,760–2,265)",
      category: "3 BHK",
      title: "Block B · 3 BHK Spatial Layout",
      areaRange: "1,760 / 1,950 / 2,265 Sq. Ft.",
      towerApplicability: "Tower B (Units 3, 6 & 7 per Typical Floor)",
      facingOptions: "Confirm exact East / West wing availability with Nexhouz",
      summary:
        "Verified Block B three-bedroom configurations across 1,760, 1,950, and 2,265 sq. ft., maximizing natural light and private bedroom wings.",
      zones: [
        "Grand Foyer & Formal Living-Dining Salon",
        "Primary Bedroom Suite with Walk-in Wardrobe Niche",
        "Two Secondary Bedrooms with Attached Baths",
        "Kitchen with Adjacent Utility Balcony",
      ],
      pdfUrl: null,
      schematicVariant: "3bhk",
    },
    {
      id: "fp-3-5bhk",
      tabLabel: "Grand 3 BHK (2,540–2,975)",
      category: "3.5 BHK",
      title: "Block B · Large 3 BHK Layout",
      areaRange: "2,540 / 2,975 Sq. Ft.",
      towerApplicability: "Tower B (Units 4, 5, 8 & 9 per Typical Floor)",
      facingOptions: "Confirm tower stack orientation with Nexhouz",
      summary:
        "Expansive 2,540 and 2,975 sq. ft. Block B layouts offering extended living salons, executive study flexibility, and panoramic sit-out balconies.",
      zones: [
        "Formal Arrival Gallery & Powder Room",
        "Dedicated Private Study / Flex Lounge Zone",
        "Expanded Sky Balcony Off Living & Dining",
        "Three Full En-suite Bedrooms + Utility Wing",
      ],
      pdfUrl: null,
      schematicVariant: "3_5bhk",
    },
    {
      id: "fp-4bhk",
      tabLabel: "4 BHK + H.T. (3,270–4,685)",
      category: "4 BHK",
      title: "Block A & B · 4 BHK Signature Sky Layout",
      areaRange: "3,270 / 4,575 / 4,685 Sq. Ft.",
      towerApplicability: "Block A (4,575 & 4,685 Sft. + H.T.) · Block B (3,270 Sft.)",
      facingOptions: "2 Exclusive Residences per Floor in Block A (S+50)",
      summary:
        "Flagship estate-scale sky residences featuring Block B's 3,270 sq. ft. 4 BHK layouts and Block A's exclusive 4,575 & 4,685 sq. ft. 4 BHK + Home Theatre plates.",
      zones: [
        "Private Lift Lobby / Foyer Transition",
        "Dual Living & Dining Salons with Expansive Deck",
        "Dedicated Home Theatre Suite (Block A 4,575 & 4,685 Sft.)",
        "Four Spacious En-suite Bedrooms & Staff Wing",
      ],
      pdfUrl: null,
      schematicVariant: "4bhk",
    },
    {
      id: "fp-typology",
      tabLabel: "Tower Typology",
      category: "4 BHK",
      title: "Dual-Tower Elevation & Core Overview",
      areaRange: "Tower A (S+50) · Tower B (2S+44)",
      towerApplicability: "490 Total Residences across 3.5 Acres",
      facingOptions: "Zero compact 1/2 BHK formats — 100% large-format cohort",
      summary:
        "Two distinct architectural towers rising above a sprawling vehicle-conscious podium, linking multi-level clubhouse spaces to serene sky terraces.",
      zones: [
        "Tower A: Stilt + 50 Floors (4,575 & 4,685 Sq. Ft. 4 BHK + H.T.)",
        "Tower B: 2 Cellars + 44 Floors (1,760 – 3,270 Sq. Ft. 3 & 4 BHK)",
        "50,800 Sq. Ft. Multi-Level Clubhouse Core",
        "~70% Open Landscaped Grounds & Sky-Borne Terraces",
      ],
      pdfUrl: null,
      schematicVariant: "typology",
    },
  ] satisfies FloorPlanItem[],
  amenityTiers: [
    {
      id: "clubhouse",
      title: "50,800 Sq. Ft. Multi-Level Clubhouse",
      areaHighlight: "Multi-Level Architectural Pavilion",
      tagline: "Private Social, Wellness & Cultural Sanctuaries",
      description:
        "Spanning multiple curated levels inside a monumental 50,800 sq. ft. clubhouse, every social and fitness ritual unfolds in quiet hospitality-grade calm.",
      image: "/images/official-clubhouse.webp",
      imageAlt: "Official architectural exterior of the multi-level clubhouse at Hallmark Altus",
      gallery: [
        {
          src: "/images/official-clubhouse.webp",
          alt: "Hallmark Altus Clubhouse twilight exterior",
          caption: "Clubhouse Facade",
        },
        {
          src: "/images/official-lounge.webp",
          alt: "Hallmark Altus Residents Lounge & Reception",
          caption: "Arrival Lounge",
        },
        {
          src: "/images/official-banquet.webp",
          alt: "Hallmark Altus Multi-Purpose Banquet Salon",
          caption: "Banquet Salon",
        },
      ],
      features: [
        "Elevated Swimming Pool & Leisure Deck",
        "State-of-the-Art Gymnasium & Fitness Studio",
        "Indoor Badminton & Squash Courts",
        "Spa, Wellness & Sauna Suites",
        "Private Preview Theatre & Music Room",
        "Multi-Purpose Banquet Halls & Guest Suites",
        "Residents' Café, Co-Working & Meeting Lounges",
      ],
    },
    {
      id: "podium",
      title: "Stilt & Landscaped Podium Retreat",
      areaHighlight: "Part of 1.3+ Lakh Sq. Ft. Amenity Stack",
      tagline: "Open-Air Vitality Across ~70% Open Space",
      description:
        "Expansive vehicle-free landscaped zones uniting active court sports, tranquil reflection water bodies, and shaded intergenerational gardens.",
      image: "/images/official-gardens.webp",
      imageAlt: "Landscaped residential podium steps, gardens, and sport zones at Hallmark Altus",
      gallery: [
        {
          src: "/images/official-gardens.webp",
          alt: "Hallmark Altus landscaped stepped promenade",
          caption: "Stepped Gardens",
        },
        {
          src: "/images/amenity-gardens.jpg",
          alt: "Reflection water court and shaded timber pavilion",
          caption: "Reflection Courtyard",
        },
      ],
      features: [
        "Tennis Court & Half-Basketball Court",
        "Pickleball Court & Cricket Practice Nets",
        "Skating Rink & Open-Air Fitness Lawns",
        "Reflection Pools & Shaded Garden Pavilions",
        "Multi-Age Children's Play Zones & Sand Pits",
        "Dedicated Crèche / Daycare & Senior Citizen Seating",
        "Gathering Lawns & Jogging Promenade",
      ],
    },
    {
      id: "sky-terraces",
      title: "Sky-Borne Terraces & Elevated Leisure",
      areaHighlight: "High-Altitude Twilight Horizons",
      tagline: "Curated Experiences Above Kondapur",
      description:
        "Thoughtfully programmed elevated pool deck and rooftop zones designed for twilight gatherings, quiet morning mindfulness, and starlit leisure above Hyderabad's skyline.",
      image: "/images/official-pool.webp",
      imageAlt: "Elevated swimming pool deck overlooking residential towers at Hallmark Altus",
      gallery: [
        {
          src: "/images/official-pool.webp",
          alt: "Hallmark Altus elevated swimming pool deck",
          caption: "Clubhouse Pool Deck",
        },
        {
          src: "/images/amenity-pool.jpg",
          alt: "Twilight resort-style infinity water edge",
          caption: "Evening Pool Lounge",
        },
      ],
      features: [
        "Rooftop Cinema / Sky Theatre",
        "Elevated Sky Lounge & Barbecue Deck",
        "Tranquil Rooftop Yoga & Meditation Zone",
        "Rooftop Mini-Golf Putting Green",
        "EV Charging Infrastructure & RFID Access",
        "100% DG Power Backup & Centralized Piped Gas",
        "High-Speed Elevators, STP Reuse & Rainwater Harvesting",
      ],
    },
  ] satisfies AmenityTier[],
  landmarks: [
    {
      id: "lm-chirec",
      name: "CHIREC International School",
      category: "Education",
      distanceLabel: "Approx. 0.6 km",
      travelTimeLabel: null,
      xPercent: 46,
      yPercent: 32,
      note: "Premier international K-12 campus right in the Kondapur neighborhood.",
    },
    {
      id: "lm-sarath",
      name: "Sarath City Capital Mall",
      category: "Healthcare & Retail",
      distanceLabel: "Kondapur Core Corridor",
      travelTimeLabel: null,
      xPercent: 63,
      yPercent: 39,
      note: "Flagship luxury retail, cinema, and dining destination along Kondapur Main Road.",
    },
    {
      id: "lm-citizens",
      name: "Citizens Specialty Hospital",
      category: "Healthcare & Retail",
      distanceLabel: "Nallagandla – Kondapur Belt",
      travelTimeLabel: null,
      xPercent: 25,
      yPercent: 45,
      note: "Multi-specialty tertiary care medical center serving the western corridor.",
    },
    {
      id: "lm-uoh",
      name: "University of Hyderabad",
      category: "Education",
      distanceLabel: "Approx. 2.0 km",
      travelTimeLabel: null,
      xPercent: 34,
      yPercent: 60,
      note: "Expansive verdant campus anchoring the Gachibowli–Kondapur green lung.",
    },
    {
      id: "lm-hitec",
      name: "HITEC City & Cyber Towers",
      category: "IT & Financial Hubs",
      distanceLabel: "Approx. 4.7 km",
      travelTimeLabel: null,
      xPercent: 75,
      yPercent: 52,
      note: "Epicenter of global technology campuses and Grade-A corporate offices.",
    },
    {
      id: "lm-gachibowli",
      name: "Gachibowli Financial District & ORR",
      category: "IT & Financial Hubs",
      distanceLabel: "Approx. 5.6 km",
      travelTimeLabel: null,
      xPercent: 56,
      yPercent: 76,
      note: "Direct access to global tech headquarters (Google / Microsoft belt) & Outer Ring Road.",
    },
    {
      id: "lm-iiit",
      name: "IIIT Hyderabad & ISB Campus",
      category: "Education",
      distanceLabel: "Within ~4.5 km radius",
      travelTimeLabel: null,
      xPercent: 48,
      yPercent: 68,
      note: "Globally acclaimed management and technology research institutions.",
    },
    {
      id: "lm-raidurg",
      name: "Raidurg Metro Station",
      category: "Transit & Connectivity",
      distanceLabel: "Approx. 7.3 km",
      travelTimeLabel: null,
      xPercent: 78,
      yPercent: 68,
      note: "Blue Line Metro terminal connecting western IT hubs to central Hyderabad.",
    },
    {
      id: "lm-lingampalli",
      name: "Lingampalli Railway Station & Airport",
      category: "Transit & Connectivity",
      distanceLabel: "Station ~3.0 km · RGIA ~34 km",
      travelTimeLabel: null,
      xPercent: 20,
      yPercent: 26,
      note: "MMTS/rail hub nearby and seamless ORR expressway connectivity to RGIA Airport.",
    },
  ] satisfies LocationLandmark[],
  masterplanHotspots: [
    {
      id: "mp-tower-a",
      code: "01",
      title: "Block A — Prestige Skyscraper",
      subtitle: "Stilt + 50 Floors · 4,575 & 4,685 Sq. Ft.",
      description:
        "Signature two-per-floor 4 BHK + Home Theatre plates (Units 1 & 2) featuring approx. 12 ft clear floor heights and panoramic vistas.",
      xPercent: 46,
      yPercent: 58,
    },
    {
      id: "mp-tower-b",
      code: "02",
      title: "Block B — Executive Tower",
      subtitle: "2 Cellars + 44 Floors · 1,760 – 3,270 Sq. Ft.",
      description:
        "Nine thoughtfully zoned residences per floor spanning 3 BHK (1,760–2,975 sq. ft.) and North-facing 4 BHK (3,270 sq. ft.) configurations.",
      xPercent: 71,
      yPercent: 48,
    },
    {
      id: "mp-club",
      code: "03",
      title: "Multi-Level Clubhouse Pavilion",
      subtitle: "50,800 Sq. Ft.",
      description:
        "Anchored along the front plaza adjacent to the party lawn, housing indoor sports courts, spa, preview theatre, banquet salon, and rooftop pool.",
      xPercent: 45,
      yPercent: 31,
    },
    {
      id: "mp-podium",
      code: "04",
      title: "Outdoor Sports Courts & Party Lawn",
      subtitle: "~70% Open Landscaped Zone",
      description:
        "Dedicated tennis court, half-basketball court, expansive central party lawn, reflection courts, and shaded intergenerational gardens.",
      xPercent: 72,
      yPercent: 12,
    },
    {
      id: "mp-arrival",
      code: "05",
      title: "Narne Estate Road Main Entry",
      subtitle: "Kondapur Approach",
      description:
        "Grand vehicle arrival court off the western road edge with controlled security entry and perimeter drive keeping podium lawns pedestrian-friendly.",
      xPercent: 32,
      yPercent: 50,
    },
  ] satisfies MasterplanHotspot[],
} as const;
