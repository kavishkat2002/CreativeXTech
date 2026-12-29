import type { ClientWorkspace } from "@/lib/media-dashboard-store";

export type IndustryPageSlug =
  | "fashion-clothing"
  | "real-estate-land"
  | "construction"
  | "hotels-hospitality"
  | "interior-exterior";

export type IndustryPillarId = "content" | "brand" | "social" | "digital";

export type IndustryIconKey =
  | "shirt"
  | "shopping-bag"
  | "sparkles"
  | "store"
  | "home"
  | "map-pin"
  | "building"
  | "compass"
  | "hard-hat"
  | "layers"
  | "wrench"
  | "truck"
  | "palmtree"
  | "utensils"
  | "bed"
  | "camera"
  | "sofa"
  | "paintbrush"
  | "lamp"
  | "ruler";

export interface IndustryPlaybookCard {
  id: string;
  format: string;
  duration: string;
  title: string;
  description: string;
  hookExample: string;
  image: string;
}

export interface IndustryPillar {
  id: IndustryPillarId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  image: string;
  description: string;
  turnaround: string;
  kpiValue: string;
  kpiLabel: string;
  deliverables: string[];
  formats: string[];
  ctaLabel: string;
  showDashboardLink?: boolean;
}

export interface IndustryTouchpoint {
  step: string;
  tag: string;
  title: string;
  method: string;
  impact: string;
  items: string[];
}

export interface IndustryFunnelStep {
  step: string;
  tag: string;
  title: string;
  shortDesc: string;
  metric: string;
  detail: string;
}

export interface IndustrySegment {
  key: string;
  shortLabel: string;
  title: string;
  icon: IndustryIconKey;
  plainSummary: string;
  whatWeShoot: string;
  whereBuyersFindYou: string;
  topHook: string;
  outcome: string;
  recommendedPlan: string;
  cplBase: number;
  visitRate: number;
  cpm: number;
}

export interface IndustryMonthlyPackage {
  id: "silver" | "gold" | "platinum";
  name: "Silver" | "Gold" | "Platinum";
  tagline: string;
  badge?: string;
  theme: "light" | "featured" | "dark";
  originalPrice: number;
  price: number;
  highlights: string[];
  deliverables: string[];
}

export interface IndustryOneTimePackage {
  id: "one-time-01" | "one-time-02";
  code: string;
  name: string;
  tagline: string;
  badge?: string;
  theme: "light" | "dark";
  originalPrice: number;
  discountPrice: number;
  budgetOption: string;
  ctaLabel: string;
  features: string[];
}

export interface IndustryPhotographyPackage {
  title: string;
  tagline: string;
  description: string;
  turnaround: string;
  deliverables: string[];
  scopeOptions: string[];
  idealFor: string;
}

export interface IndustryPageConfig {
  slug: IndustryPageSlug;
  name: string;
  studioLabel: string;
  workspace: Exclude<ClientWorkspace, "All Clients">;
  heroImage: string;
  heroAlt: string;
  headlineLine1: string;
  headlineAccent: string;
  heroSubtitle: string;
  heroStats: Array<{ value: string; label: string }>;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  serviceType: string;
  formatsEyebrow: string;
  formatsTitle: string;
  formatsSubtitle: string;
  playbookCards: IndustryPlaybookCard[];
  pillars: IndustryPillar[];
  brandingHeading: string;
  brandingTouchpoints: IndustryTouchpoint[];
  funnelHeading: string;
  funnelSteps: IndustryFunnelStep[];
  conversionLabel: string;
  chartGrowthBadge: string;
  chartGrowthSubtitle: string;
  chartChannelSubtitle: string;
  leadGrowthSeries: Array<{ month: string; leads: number; conversions: number }>;
  channelStatsSeries: Array<{ channel: string; leads: number; roas: number }>;
  segmentsHeading: string;
  segmentsSubtitle: string;
  segments: IndustrySegment[];
  monthlyPackages: IndustryMonthlyPackage[];
  oneTimePackages: IndustryOneTimePackage[];
  photographyPackage: IndustryPhotographyPackage;
  closingHeadline: string;
  closingAccent: string;
  closingSubtitle: string;
  whatsappGreeting: string;
  geoCoverageNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const SHARED_BUDGET_PRESETS = [
  { label: "LKR 100K", value: 100000 },
  { label: "LKR 350K", value: 350000 },
  { label: "LKR 750K", value: 750000 },
  { label: "LKR 1.5M", value: 1500000 },
];

export const INDUSTRY_PAGE_SLUGS: IndustryPageSlug[] = [
  "fashion-clothing",
  "real-estate-land",
  "construction",
  "hotels-hospitality",
  "interior-exterior",
];

export type IndustryMonthlySlug = IndustryPageSlug | "automotive";

export const INDUSTRY_PHOTOGRAPHY_PACKAGES: Record<
  IndustryMonthlySlug,
  IndustryPhotographyPackage
> = {
  automotive: {
    title: "Automotive Photography Session",
    tagline: "Custom Showroom, Studio & Location Stills",
    description:
      "Crisp, color-calibrated commercial photography built for dealerships, EV launches, importers, and detailing studios — tailored to your vehicle count, lighting style, and locations.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "Showroom, studio & rolling exterior hero shots",
      "Cockpit, leather stitching, wheel & ceramic-coat macro series",
      "Dark-mood or clean-white editorial retouching",
      "Web, social (4:5 / 9:16), Meta ad & print-ready exports",
      "Twilight or Colombo location shoot option",
      "Private high-resolution cloud gallery with commercial rights",
    ],
    scopeOptions: [
      "Half-Day Shoot",
      "Full-Day Shoot",
      "Rolling / Location Stills",
      "Express 24h Proofs",
    ],
    idealFor: "Single vehicle listings, showroom stock catalogs, EV reveals & detailing portfolios",
  },
  "fashion-clothing": {
    title: "Fashion & Lookbook Photography Session",
    tagline: "Custom Editorial, Model & E-Commerce Stills",
    description:
      "Clean daylight lookbooks, studio flat-lays, and fabric macro photography tailored to your collection size, colour ways, and online store format.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "On-model lookbook & natural daylight lifestyle stills",
      "Clean e-commerce flat-lay or ghost-mannequin product shots",
      "Fabric texture, button, embroidery & stitch close-up macros",
      "True-to-colour calibration for online shoppers & Meta ads",
      "4:5 Instagram, vertical story & website banner crops",
      "Private high-resolution cloud gallery with commercial rights",
    ],
    scopeOptions: [
      "Half-Day Shoot",
      "Full-Day Lookbook",
      "Studio Flat-Lay",
      "Express 24h Proofs",
    ],
    idealFor: "Seasonal capsule drops, boutique launches, saree/bridal catalogs & online apparel stores",
  },
  "real-estate-land": {
    title: "Real Estate & Architectural Photography",
    tagline: "Custom Interior, Twilight & Drone Stills",
    description:
      "Bright, straight-line property photography and elevated 4K aerial drone stills that help local and overseas buyers judge space, light, and surroundings accurately.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "Bright natural-light room-by-room architectural stills",
      "Twilight exterior hero shots with balanced interior glow",
      "4K aerial drone overview & surrounding landmark stills",
      "Vertical-line correction, sky balance & clean HDR retouching",
      "Optimized exports for property portals, PDF brochures & ads",
      "Private high-resolution cloud gallery with commercial rights",
    ],
    scopeOptions: [
      "Single Residence",
      "Twilight Exterior",
      "4K Drone Stills",
      "Express 24h Proofs",
    ],
    idealFor: "Houses, luxury residences, apartments, land plots & developer launch brochures",
  },
  construction: {
    title: "Construction & Corporate Site Photography",
    tagline: "Custom Progress, Drone & Handover Stills",
    description:
      "Structured on-site photography documenting real engineering milestones, safety standards, crew craftsmanship, and completed projects for clients and tenders.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "Consistent monthly or milestone site progress photography",
      "4K aerial drone site overviews & surrounding context stills",
      "Executive portraits, engineering team & PPE safety shots",
      "Completed build & key-handover portfolio photography",
      "High-resolution files formatted for tender decks, LinkedIn & print",
      "Organized chronological cloud archive with commercial rights",
    ],
    scopeOptions: [
      "Single Site Visit",
      "4K Drone Stills",
      "Team & Safety Portraits",
      "Completed Handover",
    ],
    idealFor: "Milestone tracking, tender capability decks, corporate profiles & finished home portfolios",
  },
  "hotels-hospitality": {
    title: "Resort, Suite & Culinary Photography",
    tagline: "Custom Stay, Pool, Dining & Experience Stills",
    description:
      "Warm, inviting hospitality photography capturing morning light, crisp suites, plated dishes, and genuine atmosphere calibrated to drive direct bookings.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "Golden-hour pool, facade, lobby & landscaped ground stills",
      "Calm natural-light suite, bathroom & balcony photography",
      "Appetizing food, coffee, cocktail & dining ambience stills",
      "4K aerial drone shots showing coastal or scenic surroundings",
      "Sized exports for Booking.com, Google Maps, menus & web",
      "Private high-resolution cloud gallery with commercial rights",
    ],
    scopeOptions: [
      "Rooms & Property",
      "Food & Cocktail Menu",
      "4K Drone Stills",
      "Golden-Hour Shoot",
    ],
    idealFor: "Boutique hotels, coastal villas, restaurants, cafes & seasonal menu refreshes",
  },
  "interior-exterior": {
    title: "Interior & Exterior Editorial Photography",
    tagline: "Custom Magazine-Grade Architecture & Design Stills",
    description:
      "Straight-line architectural interiors, warm dusk facades, and tactile material close-ups crafted for designers, architects, and furniture showrooms.",
    turnaround: "48h cloud gallery (24h express option)",
    deliverables: [
      "Editorial straight-line room, kitchen, bath & courtyard stills",
      "Dusk exterior facade & architectural lighting showcases",
      "Material, timber, stone, joinery & styled decor macro series",
      "Matched-angle before/after transformation documentation",
      "High-res exports for portfolio PDFs, Instagram & Pinterest",
      "Private high-resolution cloud gallery with commercial rights",
    ],
    scopeOptions: [
      "Single Project",
      "Dusk Facade Shoot",
      "Material Macro Series",
      "Before / After Pair",
    ],
    idealFor: "Interior portfolios, architecture awards, furniture showrooms & landscaping showcases",
  },
};

export const INDUSTRY_MONTHLY_PACKAGES: Record<
  IndustryMonthlySlug,
  IndustryMonthlyPackage[]
> = {
  automotive: [
    {
      id: "silver",
      name: "Silver",
      tagline: "Showroom Presence",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for showrooms",
        "Showroom & vehicle content production",
        "Monthly reach & inquiry report",
      ],
      deliverables: [
        "Character-presenting branding or car showcase — 02 videos",
        "8–10 branded vehicle spec & delivery posts / carousels",
        "2 edited short-form showroom reels (IG / TikTok / FB)",
        "Monthly content calendar & scheduled publishing",
        "Showroom stock & handover capture session",
        "Monthly reach, engagement & follower summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Test-Drive Growth Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Cinema-grade automotive production",
        "Test-drive & buyer lead ad management",
        "Live client dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or car showcase — 04 videos",
        "12–16 high-impact vehicle & showroom creative assets / month",
        "4 cinema-grade vertical rolling/showroom reels with color & sound",
        "Active Meta, Google & TikTok test-drive lead campaigns",
        "Pixel, Conversions API & WhatsApp test-drive routing",
        "Live client dashboard with CPL & ROAS tracking",
        "Bi-weekly strategy & inventory optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Flagship Dealership Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Full-scale rolling, drone & launch shoots",
        "Automotive creator & reviewer campaigns",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & auto performance buyer",
        "Monthly on-location 4K rolling rig & drone shoot day",
        "20+ multi-format video, photo & launch ad assets / month",
        "Verified auto reviewer & POV creator coordination",
        "Showroom branding touchpoints & WhatsApp quote CRO",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
  "fashion-clothing": [
    {
      id: "silver",
      name: "Silver",
      tagline: "Boutique & Feed Presence",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for stores",
        "Basic lookbook & try-on production",
        "Monthly reach & DM inquiry report",
      ],
      deliverables: [
        "Character-presenting branding or fashion showcase — 02 videos",
        "8–10 branded new-arrival & size-guide posts / carousels",
        "2 edited short-form try-on reels (IG / TikTok / FB)",
        "Monthly drop calendar & scheduled publishing",
        "Basic mobile/studio rack & flat-lay capture",
        "Monthly reach, engagement & follower summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Drop & Order Growth Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Professional lookbook & reel production",
        "Collection & catalog sales ad management",
        "Live order dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or fashion showcase — 04 videos",
        "12–16 high-impact outfit & styling assets / month",
        "4 cinema-grade vertical fashion reels with color & sound",
        "Active Meta & TikTok collection + dynamic catalog ads",
        "Pixel, Conversions API & COD/WhatsApp order routing",
        "Live client dashboard with CPL & ROAS tracking",
        "Bi-weekly drop strategy & winning-style optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Full Apparel Brand Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Full-day model lookbook & launch shoots",
        "Fashion creator seeding & promo codes",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & apparel ad buyer",
        "Monthly full-day studio/outdoor 4K lookbook shoot day",
        "20+ multi-format outfit video, photo & catalog assets / month",
        "Vetted fashion creator seeding & promo-code tracking",
        "Hang-tag/packaging guidance & online store CRO input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
  "real-estate-land": [
    {
      id: "silver",
      name: "Silver",
      tagline: "Listing & Plot Visibility",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for listings",
        "Basic property & land capture",
        "Monthly reach & buyer inquiry report",
      ],
      deliverables: [
        "Character-presenting branding or property showcase — 02 videos",
        "8–10 floor-plan, price & location highlight carousels",
        "2 edited short-form residence/land reels (IG / TikTok / FB)",
        "Monthly listing calendar & scheduled publishing",
        "Basic on-site property photo & video capture",
        "Monthly reach, engagement & inquiry summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Buyer & Site-Visit Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Professional walkthrough & listing production",
        "Local & diaspora buyer ad management",
        "Live buyer dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or property showcase — 04 videos",
        "12–16 high-impact property & plot creative assets / month",
        "4 cinema-grade vertical walkthrough reels with color & sound",
        "Active Meta & Google ads for LK, UK, AU & UAE buyers",
        "Pixel, Conversions API & WhatsApp brochure/visit routing",
        "Live client dashboard with CPL & site-visit tracking",
        "Bi-weekly strategy & listing optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Full Project Launch Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Full-scale 4K drone & twilight shoots",
        "Property creator tours & investor scaling",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & property performance buyer",
        "Monthly 4K drone land-boundary & twilight walkthrough shoot day",
        "20+ multi-format aerial, interior & brochure assets / month",
        "Lifestyle creator property tours & diaspora scaling",
        "WhatsApp PDF brochure design & landing-page CRO input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
  construction: [
    {
      id: "silver",
      name: "Silver",
      tagline: "Active Builder Presence",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for contractors",
        "Basic site-progress content capture",
        "Monthly reach & inquiry report",
      ],
      deliverables: [
        "Character-presenting branding or construction project showcase — 02 videos",
        "8–10 material-tip, safety & milestone carousels",
        "2 edited short-form site-progress reels (FB / IG / TikTok)",
        "Monthly content calendar & LinkedIn/FB publishing",
        "Basic on-site phone/camera progress capture",
        "Monthly reach, engagement & inquiry summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Build-Inquiry Growth Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Professional site & explainer production",
        "House & commercial quote ad management",
        "Live quote dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or construction project showcase — 04 videos",
        "12–16 high-impact build proof & explainer assets / month",
        "4 cinema-grade vertical site/handover reels with color & sound",
        "Active Meta & Google Search quote-generation campaigns",
        "Pixel, Conversions API & WhatsApp BOQ/inspection routing",
        "Live client dashboard with CPL & quote-pipeline tracking",
        "Bi-weekly strategy & lead-quality optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Flagship Contractor Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Monthly 4K drone & documentary shoots",
        "Corporate tender & overseas-owner campaigns",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & B2B/residential buyer",
        "Monthly 4K drone progress & executive documentary shoot day",
        "20+ multi-format aerial, crew & handover assets / month",
        "LinkedIn corporate authority & UK/AU/UAE build-home ads",
        "Site hoarding, PPE branding & tender PDF deck input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
  "hotels-hospitality": [
    {
      id: "silver",
      name: "Silver",
      tagline: "Guest & Dining Visibility",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for venues",
        "Basic food, suite & venue capture",
        "Monthly reach & reservation report",
      ],
      deliverables: [
        "Character-presenting branding or hotel or dining showcase — 02 videos",
        "8–10 menu, suite, offer & guest-review carousels",
        "2 edited short-form dining/stay reels (IG / TikTok / FB)",
        "Monthly seasonal calendar & scheduled publishing",
        "Basic on-property food & room capture session",
        "Monthly reach, engagement & reservation summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Direct Booking Growth Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Professional resort & culinary production",
        "Direct-booking ad management (no OTA fee)",
        "Live booking dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or hotel or dining showcase — 04 videos",
        "12–16 high-impact stay, pool & dining assets / month",
        "4 cinema-grade vertical hospitality reels with color & sound",
        "Active Meta & Google ads for local getaways & tourists",
        "Pixel, Conversions API & WhatsApp room/table routing",
        "Live client dashboard with CPL & booking tracking",
        "Bi-weekly offer & occupancy optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Full Resort Brand Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Golden-hour cinema, culinary & drone shoots",
        "Hosted travel & food creator campaigns",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & hospitality ad buyer",
        "Monthly golden-hour resort, culinary & 4K drone shoot day",
        "20+ multi-format stay, food & seasonal offer assets / month",
        "Curated travel & food creator hosted stay coordination",
        "Digital menus, 1-tap Google Review NFC & booking CRO input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
  "interior-exterior": [
    {
      id: "silver",
      name: "Silver",
      tagline: "Refined Portfolio Presence",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management for studios",
        "Basic space & showroom capture",
        "Monthly reach & consult report",
      ],
      deliverables: [
        "Character-presenting branding or interior or exterior showcase — 02 videos",
        "8–10 before/after, material & lighting-tip carousels",
        "2 edited short-form reveal/tour reels (IG / TikTok / FB)",
        "Monthly portfolio calendar & scheduled publishing",
        "Basic completed-room & showroom capture session",
        "Monthly reach, engagement & consult summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Consultation Growth Engine",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Editorial interior & reveal production",
        "Homeowner & office consultation ads",
        "Live consult dashboard & analytics",
      ],
      deliverables: [
        "Character-presenting branding or interior or exterior showcase — 04 videos",
        "12–16 high-impact interior, facade & craft assets / month",
        "4 cinema-grade vertical reveal reels with color & sound",
        "Active Meta & Google Search design-consult campaigns",
        "Pixel, Conversions API & WhatsApp floor-plan routing",
        "Live client dashboard with CPL & consult tracking",
        "Bi-weekly portfolio & lead-quality optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Full Studio Brand Partner",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Full-day editorial & dusk facade shoots",
        "Design creator home tours & commissions",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & design performance buyer",
        "Monthly full-day editorial interior & dusk facade shoot day",
        "20+ multi-format room, detail & portfolio assets / month",
        "Verified Sri Lankan design creator home-tour collaborations",
        "Portfolio lookbook PDF, sample boards & NFC card input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ],
};

export function buildMonthlyPackages(
  subjectLabel: string
): IndustryMonthlyPackage[] {
  return [
    {
      id: "silver",
      name: "Silver",
      tagline: "Build Your Presence",
      theme: "light",
      originalPrice: 30000,
      price: 26999,
      highlights: [
        "Social media management",
        "Basic content production",
        "Monthly performance report",
      ],
      deliverables: [
        `Character-presenting branding or ${subjectLabel} showcase — 02 videos`,
        "8–10 branded feed posts & carousels / month",
        "2 edited short-form reels (IG / TikTok / FB)",
        "Monthly content calendar & publishing",
        "Basic mobile/studio product or location capture",
        "Monthly reach, engagement & follower summary",
        "WhatsApp & email creative support",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      tagline: "Grow & Perform",
      badge: "Most Popular",
      theme: "featured",
      originalPrice: 45000,
      price: 38999,
      highlights: [
        "Professional content production",
        "Advertising campaign management",
        "Client dashboard & analytics",
      ],
      deliverables: [
        `Character-presenting branding or ${subjectLabel} showcase — 04 videos`,
        "12–16 high-impact creative assets / month",
        "4 cinema-grade vertical reels with color & sound",
        "Active Meta, Google & TikTok paid ad management",
        "Pixel, Conversions API & WhatsApp lead routing",
        "Live client dashboard with CPL & ROAS tracking",
        "Bi-weekly strategy & creative optimization call",
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      tagline: "Complete Partnership",
      theme: "dark",
      originalPrice: 65000,
      price: 55000,
      highlights: [
        "Full-scale production & campaigns",
        "Influencer collaboration",
        "Advanced dashboard & priority support",
      ],
      deliverables: [
        "Dedicated creative producer & performance buyer",
        "Monthly on-location 4K cinema & drone shoot day",
        "20+ multi-format video, photo & ad assets / month",
        "Verified creator sourcing & campaign coordination",
        "Multi-channel ad scaling & landing page CRO input",
        "Advanced attribution dashboard & priority SLA",
      ],
    },
  ];
}

export const STANDARD_MONTHLY_PACKAGES: IndustryMonthlyPackage[] =
  buildMonthlyPackages("brand");

function buildOneTimePackages(
  subjectLabel: string
): IndustryOneTimePackage[] {
  return [
    {
      id: "one-time-01",
      code: "Package 01",
      name: "One-Time Day Package 01",
      tagline: "01 Showcase Video · 2 Short Reels",
      theme: "light",
      originalPrice: 8500,
      discountPrice: 7000,
      budgetOption: "LKR 7,000 — One-Time Day Package 01",
      ctaLabel: "Book Day Package 01",
      features: [
        `Character-presenting branding or ${subjectLabel} showcase — 01 video`,
        "2 edited short reels (9:16 vertical, social-ready)",
        "Guaranteed delivery within 24 hours",
        "One-time day shoot — no monthly commitment",
      ],
    },
    {
      id: "one-time-02",
      code: "Package 02",
      name: "One-Time Day Package 02",
      tagline: "02 Showcase Videos · 3 Short Reels",
      badge: "Best Value",
      theme: "dark",
      originalPrice: 10000,
      discountPrice: 8500,
      budgetOption: "LKR 8,500 — One-Time Day Package 02",
      ctaLabel: "Book Day Package 02",
      features: [
        `Character-presenting branding or ${subjectLabel} showcase — 02 videos`,
        "3 edited short reels (9:16 vertical, social-ready)",
        "Guaranteed delivery within 24 hours",
        "One-time day shoot — no monthly commitment",
      ],
    },
  ];
}

export const INDUSTRY_PAGE_CONFIGS: Record<IndustryPageSlug, IndustryPageConfig> = {
  "fashion-clothing": {
    slug: "fashion-clothing",
    name: "Fashion & Clothing",
    studioLabel: "CreativeX Fashion Studio",
    workspace: "Loom & Linen Apparel",
    heroImage: "/media-network/industry-fashion.jpg",
    heroAlt: "Minimalist fashion rack and editorial clothing studio for CreativeX Media Network",
    headlineLine1: "Fashion Content,",
    headlineAccent: "Drops & Sales.",
    heroSubtitle:
      "Turn seasonal collections, boutique launches, and apparel stores into sell-out brands with clean lookbooks, try-on reels, and direct WhatsApp & web order ads.",
    heroStats: [
      { value: "3.8×", label: "Avg. campaign ROAS" },
      { value: "420+", label: "First-week orders" },
      { value: "5.8%", label: "Avg. reel engagement" },
      { value: "LKR 240", label: "Avg. order inquiry CPL" },
    ],
    seoTitle:
      "Fashion & Clothing Digital Marketing, Lookbooks & Reels Sri Lanka | CreativeX Media",
    seoDescription:
      "Fashion photography, lookbook shoots, try-on reels, boutique branding & Meta/TikTok clothing sales ads in Colombo & Sri Lanka. 24-hour day shoots from LKR 7,000 & retainers from LKR 26,999/mo.",
    keywords: [
      "fashion marketing agency Sri Lanka",
      "clothing brand marketing Colombo",
      "lookbook photoshoot Sri Lanka",
      "fashion photography Colombo",
      "try-on reels production Sri Lanka",
      "boutique social media marketing Sri Lanka",
      "ecommerce clothing ads Sri Lanka",
      "apparel brand content creation Colombo",
      "TikTok fashion reels Sri Lanka",
      "Instagram clothing store ads Colombo",
      "fashion influencer marketing Sri Lanka",
      "ghost mannequin photography Sri Lanka",
      "CreativeX Media Fashion",
    ],
    serviceType:
      "Fashion Photography, Lookbook Video Production, Apparel Branding & Social Commerce Advertising",
    formatsEyebrow: "Practical Formats · Built to Sell",
    formatsTitle: "Content Formats That Move Stock",
    formatsSubtitle:
      "Four proven, easy-to-shoot content styles built specifically for Sri Lankan boutiques and clothing brands.",
    playbookCards: [
      {
        id: "try-on-reels",
        format: "9:16 Reel",
        duration: "15–25s",
        title: "Fit & Try-On Reels",
        description:
          "Real movement showing fabric drape, fit across body types, and styling options so shoppers buy confidently.",
        hookExample: "“3 ways to wear this linen shirt from office to dinner.”",
        image: "/media-network/creator-fashion.jpg",
      },
      {
        id: "drop-lookbook",
        format: "Photo + Reel",
        duration: "20–30s",
        title: "Collection Drop Lookbooks",
        description:
          "Clean studio and daylight photos paired with teaser reels that build countdown demand before launch day.",
        hookExample: "“Dropping Friday 7 PM — limited 40 pieces per colour.”",
        image: "/media-network/industry-fashion.jpg",
      },
      {
        id: "fabric-detail",
        format: "Macro Cut",
        duration: "10–18s",
        title: "Fabric & Stitch Proof",
        description:
          "Close-up shots of buttons, seams, texture, and wash durability that justify premium pricing without discounting.",
        hookExample: "“Why this 100% breathable cotton feels cool all day.”",
        image: "/media-network/hero-cinema-camera.jpg",
      },
      {
        id: "styled-orders",
        format: "Behind the Scenes",
        duration: "15–20s",
        title: "Order Packing & Restock",
        description:
          "Honest social proof showing real packaging, tissue wrap, and daily dispatch to build buyer trust fast.",
        hookExample: "“Packing today’s island-wide orders — 2 left in Medium.”",
        image: "/media-network/creator-fashion.jpg",
      },
    ],
    pillars: [
      {
        id: "content",
        tabLabel: "Content & Production",
        eyebrow: "01 · Lookbooks & Try-On Films",
        title: "Crisp Apparel Visuals That Make Every Piece Look Premium",
        image: "/media-network/industry-fashion.jpg",
        description:
          "We shoot clean daylight lookbooks, studio flat-lays, and natural try-on reels that show true colours, stitching, and fit so customers stop asking for extra photos in DMs.",
        turnaround: "3–5 business days",
        kpiValue: "420+",
        kpiLabel: "Avg. first-week drop orders",
        deliverables: [
          "Full-collection model lookbooks & daylight lifestyle shoots",
          "E-commerce flat-lay, rack & fabric close-up product stills",
          "Vertical 9:16 try-on reels highlighting fit & styling",
          "Launch teasers ready for Instagram, TikTok & catalog ads",
        ],
        formats: ["Lookbook Stills", "Try-On Reels", "Fabric Macro", "Launch Cutdowns"],
        ctaLabel: "Book Collection Shoot",
      },
      {
        id: "brand",
        tabLabel: "Fashion Branding",
        eyebrow: "02 · Real-Life Apparel Branding",
        title: "Premium Packaging & Details Shoppers Proudly Unbox",
        image: "/media-network/industry-fashion.jpg",
        description:
          "Great fashion branding is what a customer touches when opening their parcel. We design cohesive hang tags, tissue wrap, thank-you cards, and boutique displays that earn repeat orders.",
        turnaround: "7–12 business days",
        kpiValue: "+58%",
        kpiLabel: "Higher repeat customer rate",
        deliverables: [
          "Woven neck labels, matte hang tags & size guide cards",
          "Branded mailer boxes, tissue paper & unboxing stickers",
          "Minimalist boutique rack headers, mirrors & QR lookbooks",
          "Advisor/staff Smart NFC XCards & clean WhatsApp catalog PDFs",
        ],
        formats: ["Hang Tags", "Unboxing Kits", "Boutique Displays", "Smart NFC Cards"],
        ctaLabel: "Design Your Brand Kit",
      },
      {
        id: "social",
        tabLabel: "Social Media & Creators",
        eyebrow: "03 · Styling Reels & Creator Drops",
        title: "Real People Styling Your Clothes Every Week",
        image: "/media-network/creator-fashion.jpg",
        description:
          "Shoppers trust seeing clothes on real Sri Lankan creators. We pair your weekly content calendar with vetted fashion creators for authentic try-ons, GRWM reels, and promo-code drops.",
        turnaround: "Ongoing monthly cadence",
        kpiValue: "5.8%",
        kpiLabel: "Avg. creator reel engagement",
        deliverables: [
          "Monthly IG, TikTok & Facebook posting calendar",
          "Natural presenter & creator styling/GRWM showcase reels",
          "Coordinated launch-week seeding with tracked promo codes",
          "Simple story polls & restock reminders that drive DMs",
        ],
        formats: ["Try-On Creators", "GRWM Reels", "Story Polls", "Restock Alerts"],
        ctaLabel: "Launch Social Plan",
      },
      {
        id: "digital",
        tabLabel: "Digital Marketing & Funnels",
        eyebrow: "04 · Paid Ads & Order Funnels",
        title: "Turn Scrollers Into WhatsApp & Website Orders",
        image: "/media-network/industry-fashion.jpg",
        description:
          "We promote your best-performing lookbook reels directly to style-conscious buyers across Sri Lanka — routing fast orders straight to your WhatsApp or online store while tracking every rupee.",
        turnaround: "Campaign live in 3–5 days",
        kpiValue: "3.8×",
        kpiLabel: "Avg. paid social ROAS",
        deliverables: [
          "Meta & TikTok collection ads routing to WhatsApp or website",
          "Dynamic catalog ads reminding visitors of items they viewed",
          "Clear size, price & COD info built into every ad caption",
          "Simple live dashboard tracking spend, chats & orders",
        ],
        formats: ["Collection Ads", "WhatsApp Orders", "Catalog Retargeting", "Live Dashboard"],
        ctaLabel: "Start Selling More",
        showDashboardLink: true,
      },
    ],
    brandingHeading: "How Premium Fashion Branding Works in Real Life",
    brandingTouchpoints: [
      {
        step: "01",
        tag: "First Look",
        title: "Storefront & Feed Grid",
        method:
          "Cohesive muted colour palette, clean rack photography, and consistent typography across your website and Instagram.",
        impact: "Shoppers instantly recognize your brand before reading the caption.",
        items: [
          "Cohesive collection visual style",
          "Clean storefront / mirror signage",
          "Clear highlight covers & size guide",
        ],
      },
      {
        step: "02",
        tag: "On the Garment",
        title: "Labels & Hang Tags",
        method:
          "Minimalist woven neck labels, textured matte hang tags, and simple fabric care instructions.",
        impact: "Elevates perceived garment value so you don’t rely on discounts.",
        items: [
          "Matte hang tags with cord",
          "Custom woven size/neck labels",
          "Fabric care & styling card",
        ],
      },
      {
        step: "03",
        tag: "Unboxing Moment",
        title: "Parcel & Packaging",
        method:
          "Branded mailer bag or box, crisp tissue wrap, seal sticker, and a warm thank-you card with a QR reorder link.",
        impact: "Turns every delivery into a free customer story on Instagram.",
        items: [
          "Printed mailers & tissue wrap",
          "Thank-you note + discount QR",
          "Clean scent or care sachet",
        ],
      },
      {
        step: "04",
        tag: "After-Sale Care",
        title: "VIP Repeat Buyers",
        method:
          "Friendly WhatsApp size help, early-access drop broadcasts, and Smart NFC cards for pop-ups and events.",
        impact: "Converts one-time buyers into loyal fans of every new launch.",
        items: [
          "Branded WhatsApp order templates",
          "Early-access VIP broadcast list",
          "Smart NFC XCards for pop-ups",
        ],
      },
    ],
    funnelHeading: "How Online Ads Turn Views Into Real Clothing Orders",
    funnelSteps: [
      {
        step: "01",
        tag: "Instagram · TikTok · Facebook",
        title: "Shopper Sees the Outfit in Motion",
        shortDesc:
          "Try-on and lookbook reels shown directly to Sri Lankan fashion buyers — not random global views.",
        metric: "48K shoppers reached",
        detail:
          "We target buyers by age, city, and style interest so your budget reaches people ready to order.",
      },
      {
        step: "02",
        tag: "Fast Checkout",
        title: "1-Tap WhatsApp or Web Order",
        shortDesc:
          "Shoppers tap once to confirm size, colour, and Cash-on-Delivery straight inside WhatsApp or your site.",
        metric: "LKR 240 avg. / chat",
        detail:
          "Pre-filled product codes stop back-and-forth guessing and help your team confirm orders in seconds.",
      },
      {
        step: "03",
        tag: "Gentle Reminders",
        title: "Viewed-Item Follow-Up Ads",
        shortDesc:
          "People who liked, saved, or viewed your outfit keep seeing it before sizes sell out.",
        metric: "3.8× return on ad spend",
        detail:
          "Simple 'low stock' reminder ads bring undecided shoppers back to complete their order.",
      },
      {
        step: "04",
        tag: "Full Clarity",
        title: "Order Tracking & Restock Decisions",
        shortDesc:
          "See clearly which outfit, reel, and creator code sold the most stock every week.",
        metric: "420+ drop orders",
        detail:
          "Reorder winning styles with real sales numbers instead of guessing what might sell.",
      },
    ],
    conversionLabel: "Orders",
    chartGrowthBadge: "+380% in 6 mo",
    chartGrowthSubtitle: "Representative Sri Lankan apparel store scaling curve (illustrative)",
    chartChannelSubtitle: "Benchmark monthly orders across Reels, Creators, Catalog & Search",
    leadGrowthSeries: [
      { month: "Mo 1", leads: 95, conversions: 38 },
      { month: "Mo 2", leads: 150, conversions: 64 },
      { month: "Mo 3", leads: 220, conversions: 98 },
      { month: "Mo 4", leads: 310, conversions: 142 },
      { month: "Mo 5", leads: 390, conversions: 184 },
      { month: "Mo 6", leads: 485, conversions: 235 },
    ],
    channelStatsSeries: [
      { channel: "IG Reels", leads: 210, roas: 4.1 },
      { channel: "Creators", leads: 145, roas: 4.8 },
      { channel: "Catalog Ads", leads: 120, roas: 3.9 },
      { channel: "TikTok Ads", leads: 95, roas: 3.4 },
    ],
    segmentsHeading: "Tailored for Your Fashion Business",
    segmentsSubtitle:
      "Find your store type below to see exactly what we shoot, how shoppers discover you, and the sales results we target.",
    segments: [
      {
        key: "apparel-label",
        shortLabel: "Clothing Labels",
        title: "Local Clothing Labels & Drops",
        icon: "shirt",
        plainSummary:
          "Sell out seasonal capsule drops faster with cohesive lookbooks and launch-week hype.",
        whatWeShoot: "Model lookbook reels, colour-way showcases & countdown teasers",
        whereBuyersFindYou: "Instagram Reels, TikTok & creator launch waves",
        topHook: "Try-on lookbooks + limited-stock drop teasers",
        outcome: "3.8× average campaign ROAS",
        recommendedPlan: "Gold Plan or One-Time Day Shoot",
        cplBase: 240,
        visitRate: 0.48,
        cpm: 260,
      },
      {
        key: "boutiques",
        shortLabel: "Boutiques",
        title: "Retail Boutiques & Showrooms",
        icon: "store",
        plainSummary:
          "Drive both walk-in shoppers and island-wide Cash-on-Delivery WhatsApp orders every day.",
        whatWeShoot: "New-arrival rack walkarounds, styling ideas & store tour clips",
        whereBuyersFindYou: "Facebook, Instagram & local Colombo/Kandy ads",
        topHook: "Weekly new-arrival walkarounds + styling tips",
        outcome: "+62% weekly walk-in & DM inquiries",
        recommendedPlan: "Silver / Gold Monthly Plan",
        cplBase: 220,
        visitRate: 0.52,
        cpm: 240,
      },
      {
        key: "ecommerce",
        shortLabel: "Online Stores",
        title: "D2C & Online Apparel Stores",
        icon: "shopping-bag",
        plainSummary:
          "Lower wasted ad spend with crisp product visuals and dynamic retargeting that closes carts.",
        whatWeShoot: "Clean studio stills, fabric zoom clips & unboxing proof reels",
        whereBuyersFindYou: "Meta catalog ads, TikTok Shop style reels & retargeting",
        topHook: "Fabric proof + dynamic viewed-item ads",
        outcome: "420+ first-week launch orders",
        recommendedPlan: "Gold / Platinum Monthly Plan",
        cplBase: 260,
        visitRate: 0.45,
        cpm: 280,
      },
      {
        key: "ethnic-bridal",
        shortLabel: "Saree & Bridal",
        title: "Saree, Bridal & Occasionwear",
        icon: "sparkles",
        plainSummary:
          "Attract high-value brides and event shoppers by capturing real embroidery and drape detail.",
        whatWeShoot: "Slow-motion drape films, macro embroidery details & real fittings",
        whereBuyersFindYou: "Instagram Reels, Facebook & direct booking WhatsApp ads",
        topHook: "Close-up craftsmanship + appointment booking ads",
        outcome: "2.9× more showroom fitting bookings",
        recommendedPlan: "One-Time Day Package (24h) or Gold",
        cplBase: 340,
        visitRate: 0.42,
        cpm: 310,
      },
    ],
    monthlyPackages: INDUSTRY_MONTHLY_PACKAGES["fashion-clothing"],
    oneTimePackages: buildOneTimePackages("fashion"),
    photographyPackage: INDUSTRY_PHOTOGRAPHY_PACKAGES["fashion-clothing"],
    closingHeadline: "Ready to sell out your next",
    closingAccent: "collection?",
    closingSubtitle:
      "Chat with our Colombo studio for a fast 24-hour day shoot or a monthly fashion growth plan.",
    whatsappGreeting:
      "Hello CreativeX Media — I'd like to discuss a fashion / clothing shoot or campaign.",
    geoCoverageNote:
      "Island-wide Sri Lanka fashion shoots & campaigns — Colombo, Rajagiriya, Dehiwala, Kandy, Galle, Negombo & nationwide.",
    faqs: [
      {
        question:
          "How much do fashion & clothing shoots and marketing packages cost in Sri Lanka?",
        answer:
          "One-Time Day Shoot Packages start at LKR 7,000 (regular LKR 8,500) for 1 character-presenting fashion showcase video and 2 short reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — guaranteed delivered within 24 hours. Monthly fashion marketing retainers are Silver LKR 26,999/mo, Gold LKR 38,999/mo, and Platinum LKR 55,000/mo.",
      },
      {
        question:
          "Do you shoot lookbooks, flat-lays & e-commerce catalog photos for Sri Lankan clothing brands?",
        answer:
          "Yes. Our Custom Fashion Photography Session covers on-model studio & lifestyle lookbooks, ghost mannequin & flat-lay catalog shots, fabric macro details, and e-commerce-ready retouched imagery quoted transparently by garment count and location.",
      },
      {
        question:
          "Are character-presenting fashion showcase videos included in monthly plans?",
        answer:
          "Yes. Silver includes 02 character-presenting branding or fashion showcase videos per month, and Gold includes 04 presenting videos per month alongside edited try-on reels, Meta/TikTok ads, and reporting.",
      },
      {
        question:
          "Can you run Meta, Instagram & TikTok sales ads to sell new clothing drops fast?",
        answer:
          "Yes. We build dynamic catalog ads, Click-to-WhatsApp order flows, and retargeting funnels tailored for Sri Lankan boutiques and online apparel stores, tracked live with cost per inquiry and ROAS reporting.",
      },
      {
        question: "Which locations in Sri Lanka do your fashion crews cover?",
        answer:
          "We operate from Colombo (Rajagiriya) and shoot island-wide across Colombo, Dehiwala, Battaramulla, Negombo, Gampaha, Kandy, Galle, and Matara — either in-studio, in your boutique, or on outdoor location.",
      },
    ],
  },

  "real-estate-land": {
    slug: "real-estate-land",
    name: "Real Estate & Land",
    studioLabel: "CreativeX Property Studio",
    workspace: "Ceylon Coastal Villas",
    heroImage: "/media-network/industry-real-estate.jpg",
    heroAlt: "Modern twilight luxury residence for CreativeX Real Estate & Land marketing",
    headlineLine1: "Property Films,",
    headlineAccent: "Land & Buyers.",
    heroSubtitle:
      "Sell residences, apartments, and land plots faster with twilight walkthroughs, 4K drone boundary maps, and qualified local & diaspora buyer campaigns.",
    heroStats: [
      { value: "420+", label: "Qualified buyer inquiries" },
      { value: "4K", label: "Licensed drone aerials" },
      { value: "3.4×", label: "More booked site visits" },
      { value: "LK + Global", label: "UK, AU & UAE buyer ads" },
    ],
    seoTitle:
      "Real Estate & Land Video Production, Drone & Marketing Sri Lanka | CreativeX Media",
    seoDescription:
      "Property walkthrough films, 4K drone land mapping, twilight residence photography & qualified local + diaspora buyer lead ads in Sri Lanka. 24h shoots from LKR 7,000 & retainers from LKR 26,999/mo.",
    keywords: [
      "real estate marketing agency Sri Lanka",
      "property video production Colombo",
      "drone land mapping video Sri Lanka",
      "real estate photography Sri Lanka",
      "apartment lead generation ads Sri Lanka",
      "land sale marketing Sri Lanka",
      "property walkthrough reels Colombo",
      "diaspora real estate ads Sri Lanka",
      "twilight house photography Colombo",
      "residential project marketing Sri Lanka",
      "4K aerial drone survey Sri Lanka",
      "property broker social media Sri Lanka",
      "CreativeX Media Real Estate",
    ],
    serviceType:
      "Real Estate Video Production, Aerial Drone Land Mapping, Property Branding & Buyer Lead Generation",
    formatsEyebrow: "Practical Formats · Built to Close Visits",
    formatsTitle: "Visuals That Help Buyers Trust From Afar",
    formatsSubtitle:
      "Clear, honest property formats that qualify serious buyers before they even step onto the land or inside the residence.",
    playbookCards: [
      {
        id: "twilight-walkthrough",
        format: "Walkthrough",
        duration: "30–60s",
        title: "Twilight Residence & Home Tours",
        description:
          "Smooth room-to-room walkthroughs at golden hour so buyers instantly feel layout, natural light, and finish quality.",
        hookExample: "“Step inside this 4-bedroom modern residence 15 mins from Colombo.”",
        image: "/media-network/industry-real-estate.jpg",
      },
      {
        id: "drone-boundary",
        format: "4K Drone",
        duration: "25–45s",
        title: "Aerial Land Boundary Maps",
        description:
          "Crisp drone shots with clean plot-border lines, nearby road access, schools, and distance pins drawn right on screen.",
        hookExample: "“40 perches, 200m to the main road — full boundary view.”",
        image: "/media-network/industry-construction.jpg",
      },
      {
        id: "presenter-tour",
        format: "9:16 Reel",
        duration: "20–40s",
        title: "Agent-Guided Property Reels",
        description:
          "A natural on-camera presenter explaining price, deed status, payment plans, and key highlights without clutter.",
        hookExample: "“Clear deeds, 30% down — here’s what you get per perch.”",
        image: "/media-network/creator-design.jpg",
      },
      {
        id: "neighborhood-proof",
        format: "Buyer Guide",
        duration: "20–30s",
        title: "Area & Lifestyle Highlights",
        description:
          "Quick clips showing cafes, schools, highway exits, and calm surroundings that convince overseas buyers to invest.",
        hookExample: "“Why families and investors are picking this area in 2027.”",
        image: "/media-network/industry-hospitality.jpg",
      },
    ],
    pillars: [
      {
        id: "content",
        tabLabel: "Content & Production",
        eyebrow: "01 · Drone & Walkthrough Films",
        title: "Help Buyers Picture Living There Before Booking a Visit",
        image: "/media-network/industry-real-estate.jpg",
        description:
          "We shoot bright daylight interiors, dramatic twilight exteriors, and clean 4K drone land maps with boundary lines so local and overseas buyers see exact value immediately.",
        turnaround: "4–7 business days",
        kpiValue: "420+",
        kpiLabel: "Qualified inquiries / launch",
        deliverables: [
          "4K aerial drone video with plot boundary & landmark graphics",
          "Twilight architectural exteriors & bright room-by-room stills",
          "Smooth gimbal walkthroughs & 9:16 agent-hosted reels",
          "Clean landscape YouTube cuts for overseas investor sharing",
        ],
        formats: ["4K Drone Maps", "Twilight Stills", "Walkthrough Reels", "YT Full Tours"],
        ctaLabel: "Book Property Shoot",
      },
      {
        id: "brand",
        tabLabel: "Property Branding",
        eyebrow: "02 · Real-Life Project Branding",
        title: "Build Investor Trust on Site & Across Every Brochure",
        image: "/media-network/creator-design.jpg",
        description:
          "High-value buyers judge a project by how cleanly it is presented. We design project names, site hoardings, clear digital payment-plan brochures, and VIP handover folders.",
        turnaround: "10–14 business days",
        kpiValue: "+61%",
        kpiLabel: "Higher inquiry-to-visit trust",
        deliverables: [
          "Project identity, clean plot map & WhatsApp PDF brochure",
          "On-site hoardings, directional boards & sales-office wall graphics",
          "Clear payment-plan one-pagers & deed summary sheets",
          "Broker Smart NFC XCards & branded buyer handover folders",
        ],
        formats: ["PDF Brochures", "Site Signage", "Plot Maps", "Broker NFC Cards"],
        ctaLabel: "Design Project Brand Kit",
      },
      {
        id: "social",
        tabLabel: "Social Media & Creators",
        eyebrow: "03 · Property Reels & Trusted Voices",
        title: "Keep Every Plot & Listing Seen by Serious Buyers",
        image: "/media-network/creator-design.jpg",
        description:
          "We turn complex property specs into easy-to-watch vertical videos, payment explainers, and site-progress updates — plus creator tours that reach high-income families.",
        turnaround: "Ongoing monthly cadence",
        kpiValue: "5.2%",
        kpiLabel: "Avg. listing reel engagement",
        deliverables: [
          "Monthly IG, Facebook, TikTok & YouTube Shorts listing calendar",
          "Easy-to-read price, location & payment-plan carousels",
          "Sold-out updates & customer key-handover proof stories",
          "Architecture & lifestyle creator property walkthroughs",
        ],
        formats: ["Listing Reels", "Payment Carousels", "Handover Proof", "Creator Tours"],
        ctaLabel: "Launch Listing Social Plan",
      },
      {
        id: "digital",
        tabLabel: "Digital Marketing & Funnels",
        eyebrow: "04 · Local & Diaspora Buyer Ads",
        title: "Reach Qualified Local & Overseas Buyers Straight on WhatsApp",
        image: "/media-network/industry-real-estate.jpg",
        description:
          "We run geo-targeted ads across Colombo and Sri Lankan diaspora hubs (UK, Australia, UAE, Singapore), filtering out casual window shoppers and routing serious buyers to your sales team.",
        turnaround: "Campaign live in 4–7 days",
        kpiValue: "3.4×",
        kpiLabel: "More booked site visits",
        deliverables: [
          "Meta & Google ads targeting Sri Lanka + UK, AU & UAE investors",
          "Instant WhatsApp brochure & site-visit booking flows",
          "Simple buyer pre-qualification (budget & preferred location)",
          "Live dashboard showing spend, cost per buyer & site visits",
        ],
        formats: ["Diaspora Buyer Ads", "WhatsApp Brochure", "Google Search", "Live Dashboard"],
        ctaLabel: "Start Getting Buyer Leads",
        showDashboardLink: true,
      },
    ],
    brandingHeading: "How Premium Real Estate Branding Works in Real Life",
    brandingTouchpoints: [
      {
        step: "01",
        tag: "At the Plot / Gate",
        title: "Site Signage & Entrance",
        method:
          "Weatherproof minimalist hoardings, clean directional arrows, and a QR sign linking straight to the drone map and brochure.",
        impact: "Nearby buyers trust the project is properly managed and legitimate.",
        items: [
          "Clean project entrance board",
          "Directional street pointers",
          "QR code for instant brochure",
        ],
      },
      {
        step: "02",
        tag: "Before the Visit",
        title: "WhatsApp PDF Brochure",
        method:
          "A fast-loading mobile PDF showing clear plot numbers, road widths, nearby landmarks, and simple payment schedules.",
        impact: "Answers 90% of buyer questions cleanly so calls close faster.",
        items: [
          "Mobile-friendly layout PDF",
          "Clear price & payment plan table",
          "Google Maps pin + drone map",
        ],
      },
      {
        step: "03",
        tag: "During Inspection",
        title: "Sales Office & Viewing Kit",
        method:
          "Tabletop acrylic QR stands, printed plot maps, and crisp presentation folders handed to visiting families.",
        impact: "Helps families compare and commit during the very first visit.",
        items: [
          "Printed plot master plan",
          "Acrylic QR viewing stand",
          "Clean deed & approval folder",
        ],
      },
      {
        step: "04",
        tag: "Advisor Follow-Up",
        title: "Brokers & Handover",
        method:
          "Smart NFC XCards for property agents, uniform site polos, and branded key-handover folders for proud new owners.",
        impact: "Generates warm referrals from happy landowners and homebuyers.",
        items: [
          "Smart NFC XCards for agents",
          "Tailored site-visit attire",
          "Key handover welcome folder",
        ],
      },
    ],
    funnelHeading: "How Online Ads Bring Serious Property Buyers to Your Site",
    funnelSteps: [
      {
        step: "01",
        tag: "Sri Lanka · UK · AU · UAE",
        title: "Right Buyer Sees Your Listing",
        shortDesc:
          "Drone boundary maps and residence walkthroughs shown to high-intent local and overseas buyers.",
        metric: "62K buyers reached",
        detail:
          "We target cities and buyer profiles matching your exact price bracket — saving wasted clicks.",
      },
      {
        step: "02",
        tag: "Instant Info",
        title: "1-Tap WhatsApp Brochure Request",
        shortDesc:
          "Buyers tap once to receive the PDF brochure, map pin, and price per perch in WhatsApp.",
        metric: "LKR 520 avg. / lead",
        detail:
          "Quick pre-questions filter serious investors from casual curiosity clicks.",
      },
      {
        step: "03",
        tag: "Stay Top of Mind",
        title: "Progress & Availability Reminders",
        shortDesc:
          "Interested buyers see updates on roadwork, approvals, and remaining plots automatically.",
        metric: "Higher investor trust",
        detail:
          "Property decisions take weeks — calm progress updates help buyers feel safe booking.",
      },
      {
        step: "04",
        tag: "Booked Inspections",
        title: "Site Visits & Full Tracking",
        shortDesc:
          "See exactly which project ad and country brought booked site visits and reservations.",
        metric: "3.4× more site visits",
        detail:
          "Clear weekly numbers let your sales team focus strictly on warm, ready buyers.",
      },
    ],
    conversionLabel: "Site Visits",
    chartGrowthBadge: "+340% in 6 mo",
    chartGrowthSubtitle: "Representative Sri Lankan land & residence sales funnel (illustrative)",
    chartChannelSubtitle: "Benchmark monthly buyer inquiries by platform",
    leadGrowthSeries: [
      { month: "Mo 1", leads: 52, conversions: 14 },
      { month: "Mo 2", leads: 88, conversions: 26 },
      { month: "Mo 3", leads: 132, conversions: 42 },
      { month: "Mo 4", leads: 178, conversions: 59 },
      { month: "Mo 5", leads: 224, conversions: 78 },
      { month: "Mo 6", leads: 276, conversions: 96 },
    ],
    channelStatsSeries: [
      { channel: "Meta Leads", leads: 165, roas: 4.2 },
      { channel: "Diaspora Ads", leads: 118, roas: 5.1 },
      { channel: "Google Search", leads: 94, roas: 4.5 },
      { channel: "YouTube Tours", leads: 62, roas: 3.6 },
    ],
    segmentsHeading: "Tailored for Your Property Business",
    segmentsSubtitle:
      "Select your segment to see what we film, how buyers find your listings, and the site visits we target.",
    segments: [
      {
        key: "land-developers",
        shortLabel: "Land Projects",
        title: "Land Developers & Block Sales",
        icon: "map-pin",
        plainSummary:
          "Sell out new land blocks faster with crystal-clear drone boundary videos and local buyer ads.",
        whatWeShoot: "4K drone boundary maps, access road clips & payment-plan reels",
        whereBuyersFindYou: "Facebook, Instagram, WhatsApp & diaspora investor ads",
        topHook: "On-screen plot borders + nearby landmark distances",
        outcome: "420+ qualified inquiries per launch",
        recommendedPlan: "Gold / Platinum Monthly Plan",
        cplBase: 490,
        visitRate: 0.34,
        cpm: 340,
      },
      {
        key: "luxury-villas",
        shortLabel: "Homes & Residences",
        title: "Houses, Residences & Estates",
        icon: "home",
        plainSummary:
          "Show lighting, space, and surroundings clearly so serious buyers book inspections faster.",
        whatWeShoot: "Twilight exteriors, room walkthroughs & presenter showcase reels",
        whereBuyersFindYou: "Instagram, YouTube tours & Google Search ads",
        topHook: "Golden-hour residence walkthrough + price clarity",
        outcome: "3.4× more booked site visits",
        recommendedPlan: "One-Time Day Package (24h) or Gold",
        cplBase: 560,
        visitRate: 0.36,
        cpm: 380,
      },
      {
        key: "apartments",
        shortLabel: "Apartments",
        title: "Apartments & Condos",
        icon: "building",
        plainSummary:
          "Reach local professionals and expats comparing ROI, views, and rooftop amenities.",
        whatWeShoot: "Show-apartment tours, city-view drone rises & lifestyle reels",
        whereBuyersFindYou: "Meta Lead Ads, Google Search & LinkedIn/diaspora ads",
        topHook: "View from the balcony + flexible payment plan",
        outcome: "+58% qualified overseas buyer calls",
        recommendedPlan: "Platinum Monthly Plan",
        cplBase: 620,
        visitRate: 0.32,
        cpm: 410,
      },
      {
        key: "brokers",
        shortLabel: "Agencies",
        title: "Property Brokers & Agencies",
        icon: "compass",
        plainSummary:
          "Stand out from cluttered classified ads with trustworthy agent-hosted listing videos.",
        whatWeShoot: "Quick 1-day listing walkarounds with clear voice-over & specs",
        whereBuyersFindYou: "Facebook, Instagram Reels & WhatsApp direct links",
        topHook: "Honest agent walkthrough + clear deed status",
        outcome: "2.5× faster listing turnover",
        recommendedPlan: "One-Time Day Package (24h)",
        cplBase: 410,
        visitRate: 0.38,
        cpm: 310,
      },
    ],
    monthlyPackages: INDUSTRY_MONTHLY_PACKAGES["real-estate-land"],
    oneTimePackages: buildOneTimePackages("property"),
    photographyPackage: INDUSTRY_PHOTOGRAPHY_PACKAGES["real-estate-land"],
    closingHeadline: "Ready to sell your next",
    closingAccent: "property faster?",
    closingSubtitle:
      "Book a quick 24-hour listing shoot or launch targeted local & overseas buyer campaigns.",
    whatsappGreeting:
      "Hello CreativeX Media — I'd like to discuss a real estate / land video shoot or buyer campaign.",
    geoCoverageNote:
      "Island-wide Sri Lanka property & drone coverage — Colombo, Rajagiriya, Battaramulla, Dehiwala, Gampaha, Negombo, Kandy, Galle & Kurunegala.",
    faqs: [
      {
        question:
          "How much do real estate video & drone marketing packages cost in Sri Lanka?",
        answer:
          "One-Time Day Shoot Packages start at LKR 7,000 (regular LKR 8,500) for 1 presenter-led residence/land showcase video and 2 short vertical reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — guaranteed delivered within 24 hours. Monthly real estate marketing retainers are Silver LKR 26,999/mo, Gold LKR 38,999/mo, and Platinum LKR 55,000/mo.",
      },
      {
        question:
          "Do you provide 4K drone aerials & boundary graphics for land plots in Sri Lanka?",
        answer:
          "Yes. Our crews capture licensed 4K drone video, overhead aerial stills, access-road context, and clean plotted boundary overlays so buyers can evaluate exact plot size, neighborhood landmarks, and proximity before visiting.",
      },
      {
        question:
          "Can you generate qualified Sri Lankan diaspora property leads from the UK, AU & UAE?",
        answer:
          "Yes. On Gold and Platinum retainers we run targeted Meta, Google Search, and WhatsApp lead campaigns reaching both local Colombo buyers and overseas Sri Lankan investors in the UK, Australia, UAE, and Singapore.",
      },
      {
        question:
          "What types of properties do you shoot in Sri Lanka?",
        answer:
          "We shoot homes, modern residences, luxury apartments, condominiums, commercial spaces, and bare residential or agricultural land plots — with walkthrough films, twilight photography, and Custom Property Photography Sessions.",
      },
      {
        question:
          "How fast are property listing videos and edited photos delivered?",
        answer:
          "One-Time Day Package reels and presenting videos are guaranteed delivered within 24 hours of shoot wrap. Custom twilight & aerial photography galleries are delivered color-calibrated and web/MLS-ready within 3–5 business days.",
      },
    ],
  },

  construction: {
    slug: "construction",
    name: "Construction",
    studioLabel: "CreativeX Build Studio",
    workspace: "Skyline Developers",
    heroImage: "/media-network/industry-construction.jpg",
    heroAlt: "High-rise construction site at dusk for CreativeX Construction marketing",
    headlineLine1: "Site Progress,",
    headlineAccent: "Trust & Tenders.",
    heroSubtitle:
      "Win bigger residential, commercial, and corporate contracts by documenting real engineering quality, monthly drone progress, and client handovers.",
    heroStats: [
      { value: "12 Mo", label: "Structured site archive" },
      { value: "4K", label: "Aerial progress tracking" },
      { value: "3.1×", label: "More project inquiries" },
      { value: "98%", label: "On-time reporting" },
    ],
    seoTitle:
      "Construction Marketing, Site Drone Video & Branding Sri Lanka | CreativeX Media",
    seoDescription:
      "Monthly 4K drone site progress videos, construction documentaries, builder branding & homeowner/B2B inquiry ads in Sri Lanka. 24-hour shoots from LKR 7,000 & retainers from LKR 26,999/mo.",
    keywords: [
      "construction marketing agency Sri Lanka",
      "construction site drone video Colombo",
      "builder branding Sri Lanka",
      "engineering documentary production Sri Lanka",
      "construction company social media Sri Lanka",
      "site progress video Sri Lanka",
      "time lapse construction video Colombo",
      "home builder lead generation Sri Lanka",
      "architect and contractor marketing Colombo",
      "B2B LinkedIn construction marketing Sri Lanka",
      "corporate capability film Sri Lanka",
      "structural engineering photography Sri Lanka",
      "CreativeX Media Construction",
    ],
    serviceType:
      "Construction Site Drone Tracking, Progress Documentaries, Corporate Builder Branding & Lead Generation",
    formatsEyebrow: "Practical Formats · Proof of Work",
    formatsTitle: "Show Real Build Quality, Not Just Renders",
    formatsSubtitle:
      "Homeowners and investors choose builders they can verify. These four simple formats turn active sites into your strongest sales tool.",
    playbookCards: [
      {
        id: "drone-progress",
        format: "4K Drone",
        duration: "25–45s",
        title: "Monthly Site Progress Clips",
        description:
          "Repeatable aerial angles captured every month so clients and investors visually track every milestone.",
        hookExample: "“Month 1 vs Month 6 — full structural progress in 30 seconds.”",
        image: "/media-network/industry-construction.jpg",
      },
      {
        id: "engineer-explainer",
        format: "9:16 Reel",
        duration: "20–35s",
        title: "Engineer Site Explainers",
        description:
          "On-site engineers briefly explain waterproofing, steel grade, and concrete curing in plain words buyers trust.",
        hookExample: "“3 checks we never skip before pouring a slab.”",
        image: "/media-network/hero-cinema-camera.jpg",
      },
      {
        id: "handover-proof",
        format: "Case Study",
        duration: "30–60s",
        title: "Finished Build & Handover",
        description:
          "Clean walkthroughs of completed homes or commercial floors paired with honest client feedback.",
        hookExample: "“Completed on schedule — full tour with the homeowner.”",
        image: "/media-network/industry-real-estate.jpg",
      },
      {
        id: "safety-team",
        format: "Brand Trust",
        duration: "15–25s",
        title: "Team, Safety & Standards",
        description:
          "Crisp reels of your crew in branded PPE, neat sites, and disciplined supervision that win corporate tenders.",
        hookExample: "“Inside how our site supervisors run daily quality checks.”",
        image: "/media-network/industry-construction.jpg",
      },
    ],
    pillars: [
      {
        id: "content",
        tabLabel: "Content & Production",
        eyebrow: "01 · Drone & Site Documentaries",
        title: "Document Every Build Milestone Like a Flagship Developer",
        image: "/media-network/industry-construction.jpg",
        description:
          "Clients hesitate to pay large deposits when a builder looks invisible online. We capture clean aerial progress videos, site walkthroughs, and finished project tours that prove reliability.",
        turnaround: "4–6 business days",
        kpiValue: "12 Mo",
        kpiLabel: "Consistent progress archive",
        deliverables: [
          "Monthly 4K drone progress shots & milestone comparison edits",
          "On-site engineering explainers & safety photography",
          "Completed home & commercial handover showcase films",
          "Vertical 9:16 reels ready for Facebook, IG & LinkedIn",
        ],
        formats: ["4K Drone", "Time-Lapse", "Site Explainers", "Handover Films"],
        ctaLabel: "Book Site Shoot",
      },
      {
        id: "brand",
        tabLabel: "Builder Branding",
        eyebrow: "02 · Real-Life Builder Branding",
        title: "Look Like the Most Organized Contractor on Every Street",
        image: "/media-network/hero-cinema-camera.jpg",
        description:
          "From site hoardings and safety helmets to tender pitch decks and client estimate PDFs, consistent physical branding signals stability before you even quote.",
        turnaround: "10–14 business days",
        kpiValue: "+68%",
        kpiLabel: "Higher tender & quote trust",
        deliverables: [
          "Clean site hoardings, safety boards & project info signage",
          "Branded crew PPE, engineer shirts & fleet door decals",
          "Professional company profile & tender capability PDF deck",
          "Director Smart NFC XCards & clean quotation templates",
        ],
        formats: ["Site Hoardings", "Branded PPE", "Tender Decks", "Director NFC Cards"],
        ctaLabel: "Design Builder Brand Kit",
      },
      {
        id: "social",
        tabLabel: "Social Media & Trust",
        eyebrow: "03 · Proof-First Social Presence",
        title: "Turn Active Construction Sites Into Daily Buyer Confidence",
        image: "/media-network/industry-construction.jpg",
        description:
          "Most contractors only post finished photos twice a year. We keep your pages active weekly with honest build updates, material tips, and client milestones.",
        turnaround: "Ongoing monthly cadence",
        kpiValue: "4.9%",
        kpiLabel: "Avg. progress reel engagement",
        deliverables: [
          "Monthly Facebook, IG, TikTok & LinkedIn posting calendar",
          "Short engineer tips answering common homeowner fears",
          "Before/during/after build progress carousel series",
          "Real customer testimonials & key handover highlights",
        ],
        formats: ["Progress Reels", "Material Tips", "LinkedIn Posts", "Client Stories"],
        ctaLabel: "Launch Builder Social Plan",
      },
      {
        id: "digital",
        tabLabel: "Digital Marketing & Funnels",
        eyebrow: "04 · Project Inquiry & Tender Ads",
        title: "Bring Serious House & Commercial Build Inquiries to WhatsApp",
        image: "/media-network/industry-construction.jpg",
        description:
          "We reach Sri Lankan families planning to build, overseas owners building back home, and commercial clients on Facebook, Google Search, and LinkedIn.",
        turnaround: "Campaign live in 4–7 days",
        kpiValue: "3.1×",
        kpiLabel: "More qualified quote requests",
        deliverables: [
          "Meta & Google Search ads for house & commercial builds",
          "Overseas Sri Lankan (UK/AU/UAE) 'build with confidence' ads",
          "Instant WhatsApp quotation & site-inspection booking flow",
          "Simple live dashboard tracking spend, calls & quote pipeline",
        ],
        formats: ["Quote Lead Ads", "Google Search", "LinkedIn B2B", "Live Dashboard"],
        ctaLabel: "Start Getting Project Leads",
        showDashboardLink: true,
      },
    ],
    brandingHeading: "How Premium Construction Branding Works in Real Life",
    brandingTouchpoints: [
      {
        step: "01",
        tag: "Around the Site",
        title: "Hoardings & Project Boards",
        method:
          "Clean perimeter mesh/boards with your logo, project completion timeline, and a QR linking to your portfolio.",
        impact: "Every neighbour and passerby sees an organized, trustworthy builder.",
        items: [
          "Minimalist site perimeter boards",
          "Safety & contact info signage",
          "QR code to completed projects",
        ],
      },
      {
        step: "02",
        tag: "Crew & Fleet",
        title: "Uniforms, PPE & Vehicles",
        method:
          "Branded hard hats, clean high-vis vests, supervisor polos, and subtle decal branding on company pickups.",
        impact: "Signals strict site supervision during surprise client visits.",
        items: [
          "Logo hard hats & safety vests",
          "Supervisor collared polos",
          "Clean pickup / lorry door decals",
        ],
      },
      {
        step: "03",
        tag: "Winning Contracts",
        title: "Tender & Quote Decks",
        method:
          "Structured PDF company profiles with completed square-footage proof, engineering specs, and transparent milestones.",
        impact: "Separates you from informal contractors competing only on price.",
        items: [
          "Company profile & tender PDF",
          "Branded BOQ & quote cover",
          "Milestone photo report template",
        ],
      },
      {
        step: "04",
        tag: "Client Handover",
        title: "Completion & Warranty Kit",
        method:
          "Smart NFC XCards for directors and a clean warranty folder holding drawings, paint codes, and service contacts.",
        impact: "Earns high-value word-of-mouth referrals from every finished build.",
        items: [
          "Warranty & drawing handover kit",
          "Director Smart NFC XCards",
          "As-built photo memory archive",
        ],
      },
    ],
    funnelHeading: "How Online Ads Turn Progress Videos Into Signed Contracts",
    funnelSteps: [
      {
        step: "01",
        tag: "Facebook · Google · LinkedIn",
        title: "Owner Sees Your Real Site Proof",
        shortDesc:
          "Progress reels and handover tours reach families and developers actively planning builds.",
        metric: "44K prospects reached",
        detail:
          "Real engineering updates build far more trust than generic 3D renders alone.",
      },
      {
        step: "02",
        tag: "Direct Estimate",
        title: "1-Tap WhatsApp Quote Request",
        shortDesc:
          "Prospects tap once to share land location, approximate sq. ft., and target start date.",
        metric: "LKR 650 avg. / inquiry",
        detail:
          "Pre-filtered details save your quantity surveyor hours of unqualified calls.",
      },
      {
        step: "03",
        tag: "Trust Over Time",
        title: "Consistent Progress Reminders",
        shortDesc:
          "Prospective clients keep seeing your active sites and handovers while finalizing bank loans.",
        metric: "Higher close confidence",
        detail:
          "Seeing steady progress keeps your firm first in mind when they are ready to sign.",
      },
      {
        step: "04",
        tag: "Full Clarity",
        title: "Site Visits & Tender Tracking",
        shortDesc:
          "Track every inquiry from first WhatsApp chat to site meeting and signed contract.",
        metric: "3.1× more inquiries",
        detail:
          "Simple monthly dashboard showing exactly which ads bring serious construction budgets.",
      },
    ],
    conversionLabel: "Site Meetings",
    chartGrowthBadge: "+310% in 6 mo",
    chartGrowthSubtitle: "Representative Sri Lankan construction firm inquiry growth (illustrative)",
    chartChannelSubtitle: "Benchmark monthly quote inquiries by channel",
    leadGrowthSeries: [
      { month: "Mo 1", leads: 24, conversions: 8 },
      { month: "Mo 2", leads: 42, conversions: 15 },
      { month: "Mo 3", leads: 64, conversions: 24 },
      { month: "Mo 4", leads: 88, conversions: 34 },
      { month: "Mo 5", leads: 112, conversions: 45 },
      { month: "Mo 6", leads: 140, conversions: 58 },
    ],
    channelStatsSeries: [
      { channel: "Meta Proof Ads", leads: 68, roas: 4.4 },
      { channel: "Google Search", leads: 52, roas: 4.9 },
      { channel: "LinkedIn B2B", leads: 29, roas: 5.3 },
      { channel: "YouTube Tours", leads: 24, roas: 3.8 },
    ],
    segmentsHeading: "Tailored for Your Construction Business",
    segmentsSubtitle:
      "Find your specialty below to see what we film, how clients verify your quality, and the projects we help you win.",
    segments: [
      {
        key: "residential",
        shortLabel: "Home Builders",
        title: "Residential Home Builders",
        icon: "home",
        plainSummary:
          "Win trust from families investing life savings by showing clean sites and finished homes.",
        whatWeShoot: "Foundation-to-finish updates, material tips & homeowner handovers",
        whereBuyersFindYou: "Facebook, Instagram Reels, Google Search & WhatsApp",
        topHook: "Real completed house tours + on-time proof",
        outcome: "3.1× more house-build quote requests",
        recommendedPlan: "Gold Plan or One-Time Day Shoot",
        cplBase: 580,
        visitRate: 0.4,
        cpm: 360,
      },
      {
        key: "commercial",
        shortLabel: "Commercial",
        title: "Commercial & Civil Contractors",
        icon: "layers",
        plainSummary:
          "Build corporate and investor authority with disciplined progress tracking and tender decks.",
        whatWeShoot: "Monthly 4K drone progress, safety briefings & director interviews",
        whereBuyersFindYou: "LinkedIn, YouTube case studies & Google Search",
        topHook: "12-month aerial milestone documentaries",
        outcome: "Higher tender shortlist win rate",
        recommendedPlan: "Platinum Monthly Plan",
        cplBase: 890,
        visitRate: 0.35,
        cpm: 450,
      },
      {
        key: "renovation",
        shortLabel: "Renovations",
        title: "Renovation & Fit-Out Teams",
        icon: "wrench",
        plainSummary:
          "Turn cramped old spaces into dramatic before/after stories that win fast homeowner calls.",
        whatWeShoot: "Before/after reveal reels, work-in-progress speed cuts & finishes",
        whereBuyersFindYou: "Instagram Reels, TikTok & local Colombo ads",
        topHook: "Dramatic before/after transformation reels",
        outcome: "40+ monthly renovation quote requests",
        recommendedPlan: "One-Time Day Package (24h) or Silver",
        cplBase: 460,
        visitRate: 0.44,
        cpm: 320,
      },
      {
        key: "suppliers",
        shortLabel: "Materials",
        title: "Building Material Suppliers",
        icon: "truck",
        plainSummary:
          "Reach contractors, architects, and homeowners with clear product strength and delivery proof.",
        whatWeShoot: "Warehouse stock reels, strength tests & site delivery highlights",
        whereBuyersFindYou: "Facebook, Google Search & direct WhatsApp bulk orders",
        topHook: "Side-by-side quality tests + fast dispatch proof",
        outcome: "+48% direct bulk inquiry calls",
        recommendedPlan: "Silver / Gold Monthly Plan",
        cplBase: 390,
        visitRate: 0.46,
        cpm: 290,
      },
    ],
    monthlyPackages: INDUSTRY_MONTHLY_PACKAGES.construction,
    oneTimePackages: buildOneTimePackages("construction project"),
    photographyPackage: INDUSTRY_PHOTOGRAPHY_PACKAGES.construction,
    closingHeadline: "Ready to win bigger",
    closingAccent: "construction contracts?",
    closingSubtitle:
      "Start with a 24-hour site showcase shoot or monthly drone progress & inquiry management.",
    whatsappGreeting:
      "Hello CreativeX Media — I'd like to discuss a construction site shoot or marketing plan.",
    geoCoverageNote:
      "Island-wide Sri Lanka site documentation — Colombo, Gampaha, Kurunegala, Kandy, Galle, Matara & commercial project sites.",
    faqs: [
      {
        question:
          "How much do construction video, drone & marketing packages cost in Sri Lanka?",
        answer:
          "One-Time Day Shoot Packages start at LKR 7,000 (regular LKR 8,500) for 1 site showcase presenting video and 2 short reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — guaranteed within 24 hours. Monthly retainers are Silver LKR 26,999/mo, Gold LKR 38,999/mo, and Platinum LKR 55,000/mo with Custom Site Photography Sessions available.",
      },
      {
        question:
          "Can you capture monthly aerial drone progress tracking for active building sites?",
        answer:
          "Yes. We schedule structured monthly flyovers capturing repeatable angles, milestone timestamps, and progress reels you can share with homeowners, corporate boards, banks, and LinkedIn tender audiences.",
      },
      {
        question:
          "How do you help construction companies win more home-building inquiries in Sri Lanka?",
        answer:
          "We turn real site proof — slab pours, structural steel, waterproofing, safety standards, and completed handovers — into trust-building reels and geo-targeted Meta, Google, and WhatsApp lead ads that attract serious project owners.",
      },
      {
        question:
          "Do you shoot completed handover photography for builder portfolios and tenders?",
        answer:
          "Yes. Our Custom Construction Photography Session covers site progress documentation, team & safety portraits, corporate capability decks, and finished structural exterior/interior photography.",
      },
      {
        question: "Do your crews follow active site safety standards?",
        answer:
          "Yes. Our Colombo-based production and drone crews coordinate with your site engineer prior to every shoot and operate in full compliance with site PPE and safety briefings across Sri Lanka.",
      },
    ],
  },

  "hotels-hospitality": {
    slug: "hotels-hospitality",
    name: "Hotels & Hospitality",
    studioLabel: "CreativeX Hospitality Studio",
    workspace: "Ceylon Coastal Villas",
    heroImage: "/media-network/industry-hospitality.jpg",
    heroAlt: "Golden-hour coastal resort pool for CreativeX Hotels & Hospitality marketing",
    headlineLine1: "Resort Films,",
    headlineAccent: "Direct Bookings.",
    heroSubtitle:
      "Lower high OTA commissions by turning boutique hotels, villas, and restaurants into must-book destinations across Instagram, Google, and travel creators.",
    heroStats: [
      { value: "1.4M+", label: "Organic resort reel reach" },
      { value: "+52%", label: "Direct booking lift" },
      { value: "6.1%", label: "Avg. travel reel engagement" },
      { value: "LKR 320", label: "Avg. booking inquiry CPL" },
    ],
    seoTitle:
      "Hotel, Villa & Hospitality Marketing Agency Sri Lanka | CreativeX Media",
    seoDescription:
      "Golden-hour hotel & villa video production, culinary reels, travel creator stays & commission-free direct booking ads in Colombo, Galle & Sri Lanka. 24h shoots from LKR 7,000 & retainers from LKR 26,999/mo.",
    keywords: [
      "hotel marketing agency Sri Lanka",
      "villa video production Galle",
      "hospitality digital marketing Sri Lanka",
      "resort photography Sri Lanka",
      "direct booking ads hotel Sri Lanka",
      "restaurant social media marketing Colombo",
      "travel influencer campaigns Sri Lanka",
      "boutique hotel branding Sri Lanka",
      "food and beverage photography Colombo",
      "southern coast villa drone video",
      "cafe reels production Colombo",
      "commission free hotel bookings Sri Lanka",
      "CreativeX Media Hospitality",
    ],
    serviceType:
      "Hotel & Resort Video Production, Culinary Content, Travel Creator Campaigns & Direct Booking Ads",
    formatsEyebrow: "Practical Formats · Booked All Season",
    formatsTitle: "Visuals Guests Immediately Want to Book",
    formatsSubtitle:
      "Warm, inviting content styles designed to fill mid-week rooms, weekend stays, and dining tables directly.",
    playbookCards: [
      {
        id: "golden-hour-villa",
        format: "4K + Drone",
        duration: "25–45s",
        title: "Golden-Hour Resort Films",
        description:
          "Morning sunlight over the pool, open suite doors, and calm coastal ambience that sparks instant wanderlust.",
        hookExample: "“Wake up to this view 20 minutes from Galle Fort.”",
        image: "/media-network/industry-hospitality.jpg",
      },
      {
        id: "culinary-reels",
        format: "9:16 Reel",
        duration: "12–20s",
        title: "Food & Cocktail Reels",
        description:
          "Close-up steam, pours, fresh seafood, and table atmosphere that turn casual viewers into weekend diners.",
        hookExample: "“Fresh lagoon crab & sunset cocktails every Friday.”",
        image: "/media-network/creator-travel.jpg",
      },
      {
        id: "guest-pov",
        format: "POV Stay",
        duration: "15–30s",
        title: "24 Hours With Us (POV)",
        description:
          "Walk-through guest experience from welcome drink to breakfast in bed — simple, authentic, and high-saving.",
        hookExample: "“What 24 hours at our boutique hill-country villa feels like.”",
        image: "/media-network/industry-real-estate.jpg",
      },
      {
        id: "seasonal-offer",
        format: "Offer Ad",
        duration: "15–20s",
        title: "Weekend & Couple Offers",
        description:
          "Clean, uncrowded offer reels with direct WhatsApp reservation buttons to fill slow mid-week dates fast.",
        hookExample: "“Full-board couple escape this week — book direct & save 20%.”",
        image: "/media-network/creator-travel.jpg",
      },
    ],
    pillars: [
      {
        id: "content",
        tabLabel: "Content & Production",
        eyebrow: "01 · Resort & Culinary Films",
        title: "Atmosphere That Sells Every Room & Table Directly",
        image: "/media-network/industry-hospitality.jpg",
        description:
          "Travellers book the feeling first. We capture sunrise pools, crisp linen suites, plated dishes, and genuine hospitality smiles across hotels, villas, and restaurants.",
        turnaround: "4–6 business days",
        kpiValue: "1.4M+",
        kpiLabel: "Organic resort reel reach",
        deliverables: [
          "Golden-hour room, pool, garden & aerial drone showcase films",
          "Appetizing food, coffee, cocktail & dining atmosphere reels",
          "Warm editorial stills calibrated for Booking, Google & web",
          "Vertical 9:16 guest-experience POV clips & offer cutdowns",
        ],
        formats: ["Resort Films", "Culinary Reels", "4K Drone", "Booking Stills"],
        ctaLabel: "Book Hospitality Shoot",
      },
      {
        id: "brand",
        tabLabel: "Hospitality Branding",
        eyebrow: "02 · Real-Life Guest Experience Branding",
        title: "Memorable Touches Guests Photograph & Share",
        image: "/media-network/creator-travel.jpg",
        description:
          "Hospitality branding lives in the little physical details: welcome keycards, linen menus, poolside towels, QR guest directories, and smooth check-in warmth.",
        turnaround: "10–14 business days",
        kpiValue: "+46%",
        kpiLabel: "More organic guest tags",
        deliverables: [
          "Minimalist key holders, welcome notes & door hangers",
          "Tactile dining menus, table QR stands & Wi-Fi NFC tags",
          "Poolside towel embroidery, room amenities & scent branding",
          "Staff Smart NFC XCards & clean direct-booking PDF rate sheets",
        ],
        formats: ["Menus & Stands", "Welcome Kits", "QR / NFC Guest Tags", "Rate Cards"],
        ctaLabel: "Design Guest Brand Kit",
      },
      {
        id: "social",
        tabLabel: "Social Media & Creators",
        eyebrow: "03 · Travel Creators & Storytelling",
        title: "Fill Your Calendar With Trusted Travel Voices",
        image: "/media-network/creator-travel.jpg",
        description:
          "We pair steady weekly posting with curated Sri Lankan and international travel creators who film honest stays, dining moments, and booking-link reels.",
        turnaround: "Ongoing monthly cadence",
        kpiValue: "6.1%",
        kpiLabel: "Avg. hospitality reel engagement",
        deliverables: [
          "Monthly IG, TikTok & Facebook seasonal content calendar",
          "Vetted travel & food creator stay coordination",
          "Guest review highlights & Google Maps photo freshness",
          "Direct 'book on WhatsApp' links in every reel & story",
        ],
        formats: ["Travel Creators", "Dining Reels", "Review Highlights", "Direct Links"],
        ctaLabel: "Launch Travel Social Plan",
      },
      {
        id: "digital",
        tabLabel: "Digital Marketing & Funnels",
        eyebrow: "04 · Direct Booking Ads",
        title: "Stop Paying Heavy Commissions on Repeat Guests",
        image: "/media-network/industry-hospitality.jpg",
        description:
          "We run targeted ads reaching couples, families, and foreign travellers planning Sri Lanka trips — sending direct bookings straight to your WhatsApp or booking engine.",
        turnaround: "Campaign live in 4–7 days",
        kpiValue: "+52%",
        kpiLabel: "Direct booking lift",
        deliverables: [
          "Local weekend getaway & international tourist Meta ads",
          "Google Search & Maps visibility when guests search your area",
          "Retargeting ads for visitors who checked your rooms or menu",
          "Simple live dashboard tracking spend, inquiries & bookings",
        ],
        formats: ["Direct Booking Ads", "Google Maps SEO", "WhatsApp Reservations", "Live Dashboard"],
        ctaLabel: "Grow Direct Bookings",
        showDashboardLink: true,
      },
    ],
    brandingHeading: "How Premium Hospitality Branding Works in Real Life",
    brandingTouchpoints: [
      {
        step: "01",
        tag: "Check-In",
        title: "Arrival & Welcome Touch",
        method:
          "Clean entrance signage, embossed room-key sleeves, and a warm handwritten welcome note waiting in each suite.",
        impact: "Sets a five-star mood inside the very first two minutes.",
        items: [
          "Minimalist property signage",
          "Embossed keycard sleeves",
          "Personalized welcome card",
        ],
      },
      {
        step: "02",
        tag: "In-Room & Table",
        title: "Menus, QR & NFC Stands",
        method:
          "Tactile dining menus plus sleek acrylic NFC/QR stands for digital room service, guest Wi-Fi, and 1-tap Google reviews.",
        impact: "Makes guest stays effortless and multiplies 5-star Google reviews.",
        items: [
          "Printed & QR dining menus",
          "Tap-for-Wi-Fi & menu stands",
          "1-tap Google Review NFC stand",
        ],
      },
      {
        step: "03",
        tag: "Visual Identity",
        title: "Shareable Property Moments",
        method:
          "Branded pool towels, signature cocktail garnishes, and cohesive linen-tone tableware designed to look great on phone cameras.",
        impact: "Guests naturally film and tag your property to their friends.",
        items: [
          "Camera-ready dining plating",
          "Consistent colour & linen palette",
          "Signature welcome drink ritual",
        ],
      },
      {
        step: "04",
        tag: "Post-Stay",
        title: "Direct Repeat Booking",
        method:
          "Thank-you WhatsApp note with a direct-booking perk code and manager Smart NFC XCards for weddings & corporate groups.",
        impact: "Turns OTA first-timers into commission-free direct guests.",
        items: [
          "Direct-booking loyalty perk",
          "Manager Smart NFC XCards",
          "Seasonal offer WhatsApp list",
        ],
      },
    ],
    funnelHeading: "How Online Ads Turn Views Into Direct Room & Table Bookings",
    funnelSteps: [
      {
        step: "01",
        tag: "Instagram · TikTok · Google",
        title: "Traveller Discovers Your Escape",
        shortDesc:
          "Golden-hour resort and food reels reach locals and tourists planning their next getaway.",
        metric: "1.4M+ organic reach",
        detail:
          "We highlight the real mood, pool, rooms, and dishes that trigger instant save & share clicks.",
      },
      {
        step: "02",
        tag: "No OTA Fee",
        title: "1-Tap WhatsApp Reservation",
        shortDesc:
          "Guests message dates, room count, or table size straight to your reservations desk.",
        metric: "LKR 320 avg. / chat",
        detail:
          "Direct conversations let your team upsell breakfast, late check-out, or private dinners.",
      },
      {
        step: "03",
        tag: "Fill Slow Dates",
        title: "Gentle Date & Offer Reminders",
        shortDesc:
          "Viewers who saved your reel see tailored mid-week or long-weekend direct booking perks.",
        metric: "+52% direct bookings",
        detail:
          "Smart reminders keep rooms occupied even outside peak holiday weekends.",
      },
      {
        step: "04",
        tag: "Full Clarity",
        title: "Occupancy & Revenue Tracking",
        shortDesc:
          "See clearly which reel, offer, and creator stay produced confirmed direct bookings.",
        metric: "Commission-free ROI",
        detail:
          "Transparent monthly numbers showing exact cost per direct room or event booking.",
      },
    ],
    conversionLabel: "Bookings",
    chartGrowthBadge: "+410% in 6 mo",
    chartGrowthSubtitle: "Representative boutique villa direct-booking curve (illustrative)",
    chartChannelSubtitle: "Benchmark monthly direct booking inquiries by channel",
    leadGrowthSeries: [
      { month: "Mo 1", leads: 64, conversions: 22 },
      { month: "Mo 2", leads: 108, conversions: 39 },
      { month: "Mo 3", leads: 162, conversions: 61 },
      { month: "Mo 4", leads: 225, conversions: 88 },
      { month: "Mo 5", leads: 288, conversions: 115 },
      { month: "Mo 6", leads: 348, conversions: 144 },
    ],
    channelStatsSeries: [
      { channel: "IG Reels", leads: 195, roas: 5.0 },
      { channel: "Travel Creators", leads: 132, roas: 5.4 },
      { channel: "Google Maps", leads: 114, roas: 4.8 },
      { channel: "Direct Offer Ads", leads: 98, roas: 4.3 },
    ],
    segmentsHeading: "Tailored for Your Hospitality Business",
    segmentsSubtitle:
      "Select your venue below to see what we capture, how guests discover you, and the direct bookings we target.",
    segments: [
      {
        key: "boutique-hotels",
        shortLabel: "Hotels & Resorts",
        title: "Boutique Hotels & Resorts",
        icon: "bed",
        plainSummary:
          "Increase commission-free room bookings during both peak season and quiet weekdays.",
        whatWeShoot: "Golden-hour resort films, suite tours & guest-experience POV reels",
        whereBuyersFindYou: "Instagram, Google Maps, travel creators & direct Meta ads",
        topHook: "Morning pool views + direct-booking perks",
        outcome: "+52% direct room bookings",
        recommendedPlan: "Platinum Monthly Plan",
        cplBase: 360,
        visitRate: 0.44,
        cpm: 310,
      },
      {
        key: "coastal-villas",
        shortLabel: "Villas",
        title: "Coastal & Hill-Country Villas",
        icon: "palmtree",
        plainSummary:
          "Fill entire villa stays with group, family, and international tourist bookings.",
        whatWeShoot: "4K drone villa reveals, sunset ambience & group dining clips",
        whereBuyersFindYou: "Instagram Reels, overseas tourist ads & WhatsApp inquiries",
        topHook: "Private-villa walkthrough + full-group rate clarity",
        outcome: "1.4M+ organic reel reach",
        recommendedPlan: "Gold / Platinum Monthly Plan",
        cplBase: 390,
        visitRate: 0.42,
        cpm: 320,
      },
      {
        key: "restaurants",
        shortLabel: "Restaurants",
        title: "Restaurants, Cafes & Bars",
        icon: "utensils",
        plainSummary:
          "Pack tables every weekend with mouth-watering food reels and local dining ads.",
        whatWeShoot: "Fresh plating macro cuts, drink pours & lively evening atmosphere",
        whereBuyersFindYou: "Instagram, TikTok & 5–10km local geo-targeted ads",
        topHook: "Signature dish close-ups + weekend reservation link",
        outcome: "+64% weekend table reservations",
        recommendedPlan: "Silver Plan or One-Time Day Shoot",
        cplBase: 190,
        visitRate: 0.56,
        cpm: 230,
      },
      {
        key: "tours",
        shortLabel: "Experiences",
        title: "Tour & Experience Operators",
        icon: "camera",
        plainSummary:
          "Turn scenic Sri Lankan adventures into direct tourist bookings before they land.",
        whatWeShoot: "Action highlight reels, happy-guest clips & clear itinerary guides",
        whereBuyersFindYou: "TikTok, Instagram Reels & Google Search tourist ads",
        topHook: "1-day itinerary highlight + instant booking link",
        outcome: "2.8× more direct tour bookings",
        recommendedPlan: "One-Time Day Package (24h) or Gold",
        cplBase: 280,
        visitRate: 0.48,
        cpm: 270,
      },
    ],
    monthlyPackages: INDUSTRY_MONTHLY_PACKAGES["hotels-hospitality"],
    oneTimePackages: buildOneTimePackages("hotel or dining"),
    photographyPackage: INDUSTRY_PHOTOGRAPHY_PACKAGES["hotels-hospitality"],
    closingHeadline: "Ready to fill more",
    closingAccent: "rooms & tables directly?",
    closingSubtitle:
      "Book a fast 24-hour venue shoot or start growing commission-free direct bookings every month.",
    whatsappGreeting:
      "Hello CreativeX Media — I'd like to discuss a hotel, villa, or restaurant shoot or campaign.",
    geoCoverageNote:
      "Island-wide Sri Lanka hospitality crews — Colombo, Galle, Bentota, Mirissa, Arugam Bay, Ella, Kandy, Sigiriya & Negombo.",
    faqs: [
      {
        question:
          "How much do hotel, villa & restaurant marketing packages cost in Sri Lanka?",
        answer:
          "One-Time Day Shoot Packages start at LKR 7,000 (regular LKR 8,500) for 1 showcase presenting video and 2 short vertical reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — guaranteed within 24 hours. Monthly retainers are Silver LKR 26,999/mo, Gold LKR 38,999/mo, and Platinum LKR 55,000/mo, plus Custom Hospitality Photography Sessions.",
      },
      {
        question:
          "How do you increase direct bookings and reduce OTA commission fees?",
        answer:
          "We pair golden-hour resort films, suite tours, and culinary reels with Meta, Google Search, and WhatsApp direct-booking ad funnels reaching both local weekend travelers and inbound tourist markets (UK, Europe, UAE, India, Australia).",
      },
      {
        question:
          "Do you travel to Galle, Mirissa, Ella, Kandy & Sigiriya for resort shoots?",
        answer:
          "Yes. Our film, drone, and hospitality photography crews cover every major tourism hub across Sri Lanka, including Colombo, Negombo, Galle, Bentota, Mirissa, Ella, Kandy, Sigiriya, and the East Coast.",
      },
      {
        question:
          "Can you manage travel creators and food influencers for our hotel or restaurant?",
        answer:
          "Yes. Through our Creator Network we shortlist, vet, brief, and track Sri Lankan and international travel & culinary creators with transparent reach, engagement, and booking-link reporting.",
      },
      {
        question:
          "What does the Custom Hospitality Photography Session include?",
        answer:
          "Golden-hour & twilight exterior shots, suite & room interiors, infinity pools, styled culinary & cocktail photography, spa/wellness atmosphere, and guest-experience imagery retouched for Booking, Agoda, websites, and print.",
      },
    ],
  },

  "interior-exterior": {
    slug: "interior-exterior",
    name: "Interior & Exterior",
    studioLabel: "CreativeX Spaces Studio",
    workspace: "Skyline Developers",
    heroImage: "/media-network/industry-interiors.jpg",
    heroAlt: "Minimalist warm architectural living space for CreativeX Interior & Exterior marketing",
    headlineLine1: "Design Portfolios,",
    headlineAccent: "Spaces & Clients.",
    heroSubtitle:
      "Win higher-value residential and commercial design commissions with magazine-grade photography, before/after reveal reels, and homeowner consultation ads.",
    heroStats: [
      { value: "2.9×", label: "More design consults" },
      { value: "5.4%", label: "Avg. reveal reel saves" },
      { value: "Editorial", label: "Magazine-grade lighting" },
      { value: "LKR 380", label: "Avg. consult lead CPL" },
    ],
    seoTitle:
      "Interior & Exterior Design Photography & Marketing Sri Lanka | CreativeX Media",
    seoDescription:
      "Editorial interior & architectural photography, before/after reveal reels, design studio branding & consultation lead ads in Colombo & Sri Lanka. 24h shoots from LKR 7,000 & retainers from LKR 26,999/mo.",
    keywords: [
      "interior design marketing Sri Lanka",
      "architectural photography Colombo",
      "interior photography Sri Lanka",
      "before and after renovation reels Sri Lanka",
      "furniture showroom marketing Colombo",
      "exterior facade photography Sri Lanka",
      "landscape design marketing Sri Lanka",
      "kitchen and wardrobe showroom ads Colombo",
      "design studio branding Sri Lanka",
      "homeowner consultation lead ads Sri Lanka",
      "architect portfolio photography Colombo",
      "luxury interior video walkthrough Sri Lanka",
      "CreativeX Media Interiors",
    ],
    serviceType:
      "Architectural & Interior Photography, Reveal Reels, Design Studio Branding & Consultation Lead Generation",
    formatsEyebrow: "Practical Formats · Win Dream Projects",
    formatsTitle: "Portfolio Content That Attracts Serious Budgets",
    formatsSubtitle:
      "Four calm, high-taste formats that let homeowners and commercial clients feel the craft behind your work.",
    playbookCards: [
      {
        id: "before-after",
        format: "9:16 Reel",
        duration: "15–25s",
        title: "Before & After Reveal Reels",
        description:
          "Clean matched-angle transitions turning bare concrete into warm, finished living rooms that earn huge saves.",
        hookExample: "“From empty shell to calm minimalist living room in 45 days.”",
        image: "/media-network/industry-interiors.jpg",
      },
      {
        id: "material-craft",
        format: "Macro Cut",
        duration: "12–20s",
        title: "Materials, Lighting & Details",
        description:
          "Tactile close-ups of fluted timber, stone textures, warm strip lights, and concealed joinery craft.",
        hookExample: "“3 small lighting choices that make any room feel bigger.”",
        image: "/media-network/creator-design.jpg",
      },
      {
        id: "space-tour",
        format: "Walkthrough",
        duration: "25–45s",
        title: "Designer-Led Space Tours",
        description:
          "A calm presenter walking through layout flow, storage ideas, and budget-smart material swaps.",
        hookExample: "“How we maximized storage inside this compact Colombo apartment.”",
        image: "/media-network/industry-real-estate.jpg",
      },
      {
        id: "exterior-facade",
        format: "Day + Dusk",
        duration: "20–30s",
        title: "Exterior & Garden Facades",
        description:
          "Golden-hour facade, courtyard, and landscaping lighting clips that showcase full architectural harmony.",
        hookExample: "“Night lighting makes this simple modern facade stand out.”",
        image: "/media-network/industry-real-estate.jpg",
      },
    ],
    pillars: [
      {
        id: "content",
        tabLabel: "Content & Production",
        eyebrow: "01 · Editorial Stills & Reveal Films",
        title: "Show Every Texture, Shadow & Line With True Taste",
        image: "/media-network/industry-interiors.jpg",
        description:
          "Phone photos flatten warm lighting and expensive finishes. We shoot straight-line architectural stills, dusk facades, and calm reveal reels worthy of a design magazine.",
        turnaround: "3–5 business days",
        kpiValue: "5.4%",
        kpiLabel: "Avg. reveal reel save rate",
        deliverables: [
          "Color-true interior, kitchen, bath & courtyard stills",
          "Smooth before-and-after transformation reveal reels",
          "Warm evening lighting & exterior facade showcases",
          "Material detail clips ready for Instagram & Pinterest",
        ],
        formats: ["Editorial Stills", "Reveal Reels", "Lighting Films", "Facade Shots"],
        ctaLabel: "Book Space Shoot",
      },
      {
        id: "brand",
        tabLabel: "Studio Branding",
        eyebrow: "02 · Real-Life Design Studio Branding",
        title: "Present Your Studio Like a Boutique Architectural Practice",
        image: "/media-network/creator-design.jpg",
        description:
          "Clients hiring a designer judge taste on the very first document. We craft clean portfolio lookbooks, material sample presentation trays, and tactile client handover packs.",
        turnaround: "10–14 business days",
        kpiValue: "+62%",
        kpiLabel: "Higher fee acceptance",
        deliverables: [
          "Minimalist studio portfolio PDF & proposal templates",
          "Branded material mood-board cards & showroom labels",
          "Custom furniture care cards & project handover books",
          "Principal designer Smart NFC XCards & clean signage",
        ],
        formats: ["Portfolio PDFs", "Sample Boards", "Care Guides", "Studio NFC Cards"],
        ctaLabel: "Design Studio Brand Kit",
      },
      {
        id: "social",
        tabLabel: "Social Media & Creators",
        eyebrow: "03 · Design Education & Tours",
        title: "Build Authority With Calm, Save-Worthy Design Advice",
        image: "/media-network/creator-design.jpg",
        description:
          "Homeowners follow designers who teach them simple truths about light, layout, and durability. We turn your real projects into consistent, trustworthy weekly reels.",
        turnaround: "Ongoing monthly cadence",
        kpiValue: "5.4%",
        kpiLabel: "Avg. post save & share rate",
        deliverables: [
          "Monthly IG, Facebook, TikTok & Pinterest posting calendar",
          "Natural designer walkthroughs explaining real decisions",
          "Before/after carousels & simple budget tip posts",
          "Home-tour collaborations with Sri Lankan design voices",
        ],
        formats: ["Before/After", "Design Tips", "Space Tours", "Design Creators"],
        ctaLabel: "Launch Studio Social Plan",
      },
      {
        id: "digital",
        tabLabel: "Digital Marketing & Funnels",
        eyebrow: "04 · Consultation Lead Ads",
        title: "Turn Admirers Into Paid Design Consultations",
        image: "/media-network/industry-interiors.jpg",
        description:
          "Likes don’t fill your project calendar. We show your best completed rooms to new homeowners, apartment buyers, and business owners ready to hire a designer.",
        turnaround: "Campaign live in 4–7 days",
        kpiValue: "2.9×",
        kpiLabel: "More booked consultations",
        deliverables: [
          "Meta & Google Search ads targeting new homeowners & offices",
          "Instant WhatsApp consultation & floor-plan sharing flow",
          "Reminder ads showing your portfolio to reel savers",
          "Simple live dashboard tracking spend, inquiries & consults",
        ],
        formats: ["Consult Lead Ads", "WhatsApp Floor-Plan", "Portfolio Retargeting", "Live Dashboard"],
        ctaLabel: "Start Getting Design Leads",
        showDashboardLink: true,
      },
    ],
    brandingHeading: "How Premium Interior Studio Branding Works in Real Life",
    brandingTouchpoints: [
      {
        step: "01",
        tag: "First Meeting",
        title: "Proposal & Portfolio Lookbook",
        method:
          "A calm, image-led PDF proposal outlining scope, timelines, 3D phases, and real completed photography.",
        impact: "Instantly builds trust so clients happily agree to professional fees.",
        items: [
          "Clean PDF portfolio lookbook",
          "Scope & payment phase sheet",
          "Branded studio presentation deck",
        ],
      },
      {
        step: "02",
        tag: "Material Selection",
        title: "Showroom & Sample Boards",
        method:
          "Minimalist labelled sample trays for wood, tiles, fabric, and stone plus QR spec stands beside showroom pieces.",
        impact: "Turns client material reviews into an effortless, luxury experience.",
        items: [
          "Labelled mood-board trays",
          "Acrylic QR product spec stands",
          "Clean finish-code reference sheet",
        ],
      },
      {
        step: "03",
        tag: "On Finished Pieces",
        title: "Subtle Craft Details",
        method:
          "Discreet metallic maker plaques inside cabinetry or furniture pieces plus simple finish-care cards.",
        impact: "Quietly reminds guests who designed the space for years.",
        items: [
          "Subtle maker metal tags",
          "Furniture & stone care guide",
          "Branded warranty certificate",
        ],
      },
      {
        step: "04",
        tag: "Studio Identity",
        title: "Team & Referral Follow-Up",
        method:
          "Smart NFC XCards for architects and designers, plus a curated photo album gifted to each homeowner on handover.",
        impact: "Makes sharing your studio with friends natural and effortless.",
        items: [
          "Designer Smart NFC XCards",
          "Handover photo archive link",
          "Monochrome site-visit attire",
        ],
      },
    ],
    funnelHeading: "How Online Ads Bring Serious Design Clients to WhatsApp",
    funnelSteps: [
      {
        step: "01",
        tag: "Instagram · Facebook · Google",
        title: "Homeowner Saves Your Transformation",
        shortDesc:
          "Clean before/after reveal reels reach new homebuyers, apartment owners, and offices.",
        metric: "51K homeowners reached",
        detail:
          "Visual craft attracts higher-budget clients who value taste over cheap quick fixes.",
      },
      {
        step: "02",
        tag: "Simple Brief",
        title: "1-Tap WhatsApp Floor-Plan Chat",
        shortDesc:
          "Prospects tap once to send room photos or floor plans and book a quick consult.",
        metric: "LKR 380 avg. / lead",
        detail:
          "Starting directly on WhatsApp makes high-trust creative conversations easy and warm.",
      },
      {
        step: "03",
        tag: "Gentle Authority",
        title: "Portfolio & Tip Reminders",
        shortDesc:
          "People who saved your reel keep seeing your finished projects while planning their build.",
        metric: "2.9× more consults",
        detail:
          "Design decisions take weeks — calm, consistent portfolio reminders win the project.",
      },
      {
        step: "04",
        tag: "Full Clarity",
        title: "Booked Consults & Tracking",
        shortDesc:
          "Track every inquiry from saved reel to consultation and signed design contract.",
        metric: "Clear ROI view",
        detail:
          "Know which rooms — kitchens, living, offices, or facades — attract your best clients.",
      },
    ],
    conversionLabel: "Consultations",
    chartGrowthBadge: "+290% in 6 mo",
    chartGrowthSubtitle: "Representative Sri Lankan design studio consult pipeline (illustrative)",
    chartChannelSubtitle: "Benchmark monthly design consultation inquiries by channel",
    leadGrowthSeries: [
      { month: "Mo 1", leads: 32, conversions: 11 },
      { month: "Mo 2", leads: 54, conversions: 19 },
      { month: "Mo 3", leads: 78, conversions: 29 },
      { month: "Mo 4", leads: 105, conversions: 41 },
      { month: "Mo 5", leads: 132, conversions: 52 },
      { month: "Mo 6", leads: 162, conversions: 66 },
    ],
    channelStatsSeries: [
      { channel: "IG Reveals", leads: 124, roas: 4.9 },
      { channel: "Google Search", leads: 76, roas: 4.5 },
      { channel: "Design Creators", leads: 58, roas: 4.7 },
      { channel: "Retargeting", leads: 44, roas: 5.2 },
    ],
    segmentsHeading: "Tailored for Your Design Business",
    segmentsSubtitle:
      "Find your studio specialty below to see what we photograph, how clients find you, and the consultations we target.",
    segments: [
      {
        key: "interior-studios",
        shortLabel: "Interior Studios",
        title: "Interior Design Studios",
        icon: "sofa",
        plainSummary:
          "Fill your design calendar with homeowners and offices who appreciate refined work.",
        whatWeShoot: "Finished-room editorials, before/after reels & designer tours",
        whereBuyersFindYou: "Instagram, Pinterest, Google Search & WhatsApp ads",
        topHook: "Before/after reveals + calm walkthroughs",
        outcome: "2.9× more booked design consults",
        recommendedPlan: "Gold Plan or One-Time Day Shoot",
        cplBase: 380,
        visitRate: 0.42,
        cpm: 310,
      },
      {
        key: "furniture",
        shortLabel: "Furniture",
        title: "Furniture & Decor Showrooms",
        icon: "lamp",
        plainSummary:
          "Show grain, cushion comfort, and real room scale so shoppers visit your showroom ready to buy.",
        whatWeShoot: "Styled room setups, craft close-ups & showroom walkarounds",
        whereBuyersFindYou: "Instagram Reels, Facebook & local showroom ads",
        topHook: "Styled space inspiration + price transparency",
        outcome: "+56% showroom visits & orders",
        recommendedPlan: "Silver / Gold Monthly Plan",
        cplBase: 310,
        visitRate: 0.46,
        cpm: 270,
      },
      {
        key: "landscaping",
        shortLabel: "Exterior & Garden",
        title: "Exterior, Facade & Landscaping",
        icon: "paintbrush",
        plainSummary:
          "Capture curb appeal, dusk lighting, and outdoor greenery so property owners request quotes.",
        whatWeShoot: "Day-to-dusk facades, courtyard drones & planting before/afters",
        whereBuyersFindYou: "Facebook, Instagram & Google Search local ads",
        topHook: "Night lighting transformations + outdoor flow",
        outcome: "38+ monthly exterior consult requests",
        recommendedPlan: "One-Time Day Package (24h) or Silver",
        cplBase: 360,
        visitRate: 0.4,
        cpm: 300,
      },
      {
        key: "architects",
        shortLabel: "Architects",
        title: "Architects & Space Planners",
        icon: "ruler",
        plainSummary:
          "Build quiet, unmistakable authority that attracts full architectural commissions.",
        whatWeShoot: "Minimalist photo essays, sunlight studies & calm walkthroughs",
        whereBuyersFindYou: "Instagram, LinkedIn, YouTube & Google portfolio search",
        topHook: "Honest light, proportion & material storytelling",
        outcome: "Higher-value full-scope commissions",
        recommendedPlan: "Platinum Monthly Plan",
        cplBase: 540,
        visitRate: 0.36,
        cpm: 390,
      },
    ],
    monthlyPackages: INDUSTRY_MONTHLY_PACKAGES["interior-exterior"],
    oneTimePackages: buildOneTimePackages("interior or exterior"),
    photographyPackage: INDUSTRY_PHOTOGRAPHY_PACKAGES["interior-exterior"],
    closingHeadline: "Ready to attract higher-value",
    closingAccent: "design clients?",
    closingSubtitle:
      "Book a fast 24-hour space showcase shoot or build a consistent portfolio & inquiry engine.",
    whatsappGreeting:
      "Hello CreativeX Media — I'd like to discuss an interior / exterior shoot or marketing plan.",
    geoCoverageNote:
      "Island-wide Sri Lanka architectural & interior shoots — Colombo, Rajagiriya, Battaramulla, Dehiwala, Kandy, Galle & Negombo.",
    faqs: [
      {
        question:
          "How much do interior & architectural photography and marketing packages cost in Sri Lanka?",
        answer:
          "One-Time Day Shoot Packages start at LKR 7,000 (regular LKR 8,500) for 1 presenter-led space showcase video and 2 short vertical reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — guaranteed within 24 hours. Monthly retainers are Silver LKR 26,999/mo, Gold LKR 38,999/mo, and Platinum LKR 55,000/mo, plus Custom Architectural Photography Sessions.",
      },
      {
        question:
          "Do you shoot magazine-grade interior & exterior architectural stills?",
        answer:
          "Yes. Our Custom Interior & Exterior Photography Session captures balanced natural/ambient lighting, crisp vertical architectural lines, furniture & lighting material macros, twilight facades, and landscaping details for portfolios, awards, and websites.",
      },
      {
        question:
          "Do before-and-after renovation reveal reels actually attract homeowner inquiries?",
        answer:
          "Yes. Reveal reels paired with clear project scope notes and targeted Meta Click-to-WhatsApp ads consistently deliver the highest save rates and qualified consultation requests for Sri Lankan interior designers, architects, and pantry/furniture showrooms.",
      },
      {
        question:
          "Who do you typically work with in Sri Lanka?",
        answer:
          "We partner with interior design studios, architectural practices, bespoke furniture & lighting showrooms, modular kitchen/wardrobe specialists, tiling & surface brands, and landscape/exterior contractors across Sri Lanka.",
      },
      {
        question:
          "How fast are edited interior photos and walkthrough reels delivered?",
        answer:
          "One-Time Day Package reels and walkthroughs are guaranteed delivered within 24 hours of shoot wrap. Retouched editorial architectural photo galleries are delivered within 3–5 business days with full commercial usage rights.",
      },
    ],
  },
};
