export type MediaIconName =
  | "clapperboard"
  | "users"
  | "target"
  | "star"
  | "video"
  | "crown"
  | "bar-chart"
  | "car"
  | "shirt"
  | "home"
  | "layers"
  | "building"
  | "sofa"
  | "camera"
  | "megaphone"
  | "layout-grid"
  | "trending-up";

export interface MediaStat {
  value: string;
  labelLine1: string;
  labelLine2: string;
  icon: MediaIconName;
}

export interface MediaQuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: MediaIconName;
  action: "quote-production" | "scroll-packages" | "scroll-creators" | "scroll-dashboard";
}

export interface IndustryVertical {
  id: string;
  title: string;
  href?: string;
  image: string;
  icon: MediaIconName;
  tagline: string;
  description: string;
  deliverables: string[];
  formats: string[];
  benchmarkMetric: string;
  benchmarkLabel: string;
  recommendedTier: "Silver" | "Gold" | "Platinum";
}

export interface MediaService {
  id: string;
  title: string;
  tagline: string;
  icon: MediaIconName;
  shortCopy: string;
  deliverables: string[];
  turnaround: string;
  idealFor: string;
}

export interface MediaPackage {
  id: "silver" | "gold" | "platinum";
  name: "Silver" | "Gold" | "Platinum";
  tagline: string;
  badge?: string;
  theme: "light" | "featured" | "dark";
  monthlyPrice: number;
  quarterlyPrice: number;
  highlights: string[];
  fullDeliverables: string[];
}

export interface CreatorCategory {
  id: string;
  niche:
    | "Lifestyle & Fashion"
    | "Automotive & Tech"
    | "Hospitality & Travel"
    | "Home & Architecture";
  name: string;
  image: string;
  featuredCreator: string;
  handle: string;
  featuredReach: string;
  estimatedReachNum: number;
  startingRateLkr: string;
  location: string;
  rosterSize: number;
  tierLabel: string;
  reachRange: string;
  avgEngagement: string;
  platforms: string[];
  bestFor: string;
  deliverables: string[];
  verifiedCount: string;
}

export interface ShowreelItem {
  id: string;
  title: string;
  industry: string;
  image: string;
  video?: string;
  poster?: string;
  duration: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  gear: string;
  summary: string;
}

export interface MediaFaq {
  question: string;
  answer: string;
}

export const MEDIA_NETWORK_STATS: MediaStat[] = [
  {
    value: "500+",
    labelLine1: "Projects",
    labelLine2: "Delivered",
    icon: "clapperboard",
  },
  {
    value: "100+",
    labelLine1: "Brands",
    labelLine2: "& Businesses",
    icon: "users",
  },
  {
    value: "6",
    labelLine1: "Industry",
    labelLine2: "Verticals",
    icon: "target",
  },
  {
    value: "4.9/5",
    labelLine1: "Client",
    labelLine2: "Rating",
    icon: "star",
  },
];

export const MEDIA_QUICK_ACTIONS: MediaQuickAction[] = [
  {
    id: "book-production",
    title: "Book a Production",
    subtitle: "One-time or per-day",
    icon: "video",
    action: "quote-production",
  },
  {
    id: "explore-packages",
    title: "Explore Packages",
    subtitle: "Silver, Gold & Platinum",
    icon: "crown",
    action: "scroll-packages",
  },
  {
    id: "find-creators",
    title: "Find Creators",
    subtitle: "Verified influencers",
    icon: "users",
    action: "scroll-creators",
  },
  {
    id: "client-dashboard",
    title: "Client Dashboard",
    subtitle: "Track, manage & grow",
    icon: "bar-chart",
    action: "scroll-dashboard",
  },
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: "automotive",
    title: "Automotive",
    href: "/media-network/industries/automotive",
    image: "/media-network/industry-automotive.jpg",
    icon: "car",
    tagline: "Showroom films, launch reels & high-intent lead campaigns.",
    description:
      "We turn vehicles, EVs, dealerships, and aftermarket brands into unmistakable visual experiences — pairing rolling cinematic shoots with retargeted Meta and YouTube test-drive funnels.",
    deliverables: [
      "4K rolling shots & studio lighting commercials",
      "60-second launch films & vertical dealership reels",
      "High-contrast showroom & detailing photography",
      "Geo-targeted test-drive & WhatsApp lead campaigns",
    ],
    formats: ["Cinema 4K", "IG / TikTok Reels", "Meta Lead Ads", "YouTube Pre-Roll"],
    benchmarkMetric: "4.1×",
    benchmarkLabel: "Avg. Test-Drive Lead Lift",
    recommendedTier: "Gold",
  },
  {
    id: "fashion-clothing",
    title: "Fashion & Clothing",
    href: "/media-network/industries/fashion-clothing",
    image: "/media-network/industry-fashion.jpg",
    icon: "shirt",
    tagline: "Seasonal lookbooks, e-commerce catalogs & creator drops.",
    description:
      "Built for Sri Lankan apparel labels, boutiques, and direct-to-consumer stores that need scroll-stopping seasonal drops, studio lookbooks, and profitable catalog ads.",
    deliverables: [
      "Studio & lifestyle seasonal lookbook production",
      "E-commerce flat-lay, ghost mannequin & model shoots",
      "TikTok & Instagram creator seeding waves",
      "Dynamic product catalog & retargeting ad management",
    ],
    formats: ["Lookbook Stills", "Try-On Reels", "Creator Drops", "DPA Catalog Ads"],
    benchmarkMetric: "3.8×",
    benchmarkLabel: "Avg. Campaign ROAS",
    recommendedTier: "Gold",
  },
  {
    id: "real-estate-land",
    title: "Real Estate & Land",
    href: "/media-network/industries/real-estate-land",
    image: "/media-network/industry-real-estate.jpg",
    icon: "home",
    tagline: "Twilight villa films, aerial land maps & qualified buyer leads.",
    description:
      "Help buyers visualize value before booking a site visit with FPV flythroughs, twilight architectural photography, and qualified diaspora & local buyer acquisition campaigns.",
    deliverables: [
      "Twilight architectural photography & interior walkthroughs",
      "4K licensed drone aerials & land boundary graphics",
      "FPV one-take luxury villa showcase films",
      "Qualified investor lead generation (LK, UK, AU, UAE)",
    ],
    formats: ["4K Drone Aerials", "FPV Walkthrough", "Lead Gen Forms", "Diaspora Ads"],
    benchmarkMetric: "420+",
    benchmarkLabel: "Qualified Inquiries / Launch",
    recommendedTier: "Platinum",
  },
  {
    id: "construction",
    title: "Construction",
    href: "/media-network/industries/construction",
    image: "/media-network/industry-construction.jpg",
    icon: "layers",
    tagline: "Progress documentaries, corporate brand films & B2B trust.",
    description:
      "Turn engineering milestones and site safety standards into investor-ready brand authority through monthly aerial time-lapses, documentary edits, and LinkedIn storytelling.",
    deliverables: [
      "Monthly aerial drone progress tracking & time-lapse",
      "Executive & engineering site documentary films",
      "Safety, quality & capability profile photography",
      "B2B LinkedIn & corporate tender showcase decks",
    ],
    formats: ["Time-Lapse 4K", "Drone Progress", "Brand Documentary", "LinkedIn Ads"],
    benchmarkMetric: "12 Mo",
    benchmarkLabel: "Structured Milestone Coverage",
    recommendedTier: "Gold",
  },
  {
    id: "hotels-hospitality",
    title: "Hotels & Hospitality",
    href: "/media-network/industries/hotels-hospitality",
    image: "/media-network/industry-hospitality.jpg",
    icon: "building",
    tagline: "Direct booking visuals, culinary reels & travel creator stays.",
    description:
      "Reduce OTA dependency by turning boutique hotels, villas, and restaurants into must-book destinations across Instagram, Google, and curated travel creators.",
    deliverables: [
      "Golden-hour resort, room & infinity-pool photography",
      "Culinary, cocktail & guest-experience short films",
      "Hosted travel creator & lifestyle influencer stays",
      "Seasonal direct-booking Meta & Google ad funnels",
    ],
    formats: ["Resort Films", "Food & Beverage", "Travel Creators", "Booking Ads"],
    benchmarkMetric: "1.4M+",
    benchmarkLabel: "Organic Resort Reel Reach",
    recommendedTier: "Platinum",
  },
  {
    id: "interior-exterior",
    title: "Interior & Exterior",
    href: "/media-network/industries/interior-exterior",
    image: "/media-network/industry-interiors.jpg",
    icon: "sofa",
    tagline: "Architectural portfolios, before/after transformations & client leads.",
    description:
      "Showcase material craft, lighting design, and spatial harmony with magazine-grade interior photography and renovation reveal reels that attract high-ticket commissions.",
    deliverables: [
      "Editorial interior & facade architectural photography",
      "Before-and-after transformation reveal reels",
      "Material, furniture & lighting detail macro series",
      "High-intent homeowner consultation ad campaigns",
    ],
    formats: ["Editorial Stills", "Reveal Reels", "Portfolio Films", "Search & Social"],
    benchmarkMetric: "2.9×",
    benchmarkLabel: "Increase in Design Consults",
    recommendedTier: "Silver",
  },
];

export const MEDIA_SERVICES: MediaService[] = [
  {
    id: "video-production",
    title: "Video Production",
    tagline: "Brand films, commercials & short reels",
    icon: "video",
    shortCopy:
      "Scroll-stopping brand films, product commercials, and short vertical reels — planned, filmed, and edited for you.",
    deliverables: [
      "Story concept, script & shot planning",
      "4K cinema filming with lighting & audio",
      "Color grading, sound design & licensed music",
      "Ready-to-post cuts for Reels, TikTok & YouTube",
    ],
    turnaround: "5–10 business days",
    idealFor: "Product launches, showrooms, resorts & brand films",
  },
  {
    id: "photography-drone",
    title: "Photography & Drone",
    tagline: "Product, location & aerial visuals",
    icon: "camera",
    shortCopy:
      "Clean commercial photography and licensed 4K drone aerials that make your products, spaces, and sites stand out.",
    deliverables: [
      "Product, showroom, fashion & property photos",
      "4K aerial drone video & wide site views",
      "Professional retouching for web, social & print",
      "Organized cloud gallery with full usage rights",
    ],
    turnaround: "3–5 business days",
    idealFor: "Real estate, hotels, interiors, construction & online stores",
  },
  {
    id: "digital-advertising",
    title: "Digital Advertising",
    tagline: "Meta, Google & TikTok lead ads",
    icon: "megaphone",
    shortCopy:
      "Targeted paid ads across Instagram, Facebook, Google, and TikTok designed to bring real WhatsApp inquiries and sales.",
    deliverables: [
      "Audience targeting, tracking & WhatsApp lead setup",
      "Ad creative testing to find winning hooks & offers",
      "Daily budget monitoring to lower cost per lead",
      "Simple live dashboard & monthly results review",
    ],
    turnaround: "Live in 4–7 days",
    idealFor: "Businesses wanting steady WhatsApp leads, bookings & sales",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    tagline: "Monthly posts, reels & page growth",
    icon: "layout-grid",
    shortCopy:
      "We plan, design, edit, and publish your Instagram, Facebook, TikTok, and LinkedIn content every month so your brand stays active.",
    deliverables: [
      "Monthly content calendar & creative plan",
      "Branded posts, carousels & short edited reels",
      "Clear English & Sinhala captions with scheduling",
      "Monthly reach, engagement & follower summary",
    ],
    turnaround: "Monthly ongoing",
    idealFor: "Growing brands that want consistent posting without the hassle",
  },
  {
    id: "influencer-campaigns",
    title: "Influencer Campaigns",
    tagline: "Trusted Sri Lankan creator promos",
    icon: "users",
    shortCopy:
      "We match your brand with vetted Sri Lankan creators and handle everything from shortlisting to final posting and results.",
    deliverables: [
      "Handpicked creator shortlist matched to your audience",
      "Pricing negotiation, briefs & usage rights handled",
      "Coordinated launch posts & product delivery",
      "Clear report on views, engagement & code sales",
    ],
    turnaround: "7–14 days to launch",
    idealFor: "Fashion drops, hotels, restaurants & local retail launches",
  },
  {
    id: "campaign-strategy",
    title: "Campaign Strategy",
    tagline: "Clear 90-day launch & growth plan",
    icon: "layers",
    shortCopy:
      "A practical 90-day marketing roadmap aligning your message, content plan, ad budget, and landing pages before you spend.",
    deliverables: [
      "Competitor review & ideal customer profile",
      "90-day campaign calendar & main creative angles",
      "Recommended ad budget split & lead targets",
      "Website, WhatsApp & conversion funnel alignment",
    ],
    turnaround: "7–10 business days",
    idealFor: "New brand launches, rebrands & multi-branch businesses",
  },
];

export const MEDIA_PACKAGES: MediaPackage[] = [
  {
    id: "silver",
    name: "Silver",
    tagline: "Build Your Presence",
    theme: "light",
    monthlyPrice: 30000,
    quarterlyPrice: 27000,
    highlights: [
      "Social media management",
      "Basic content production",
      "Monthly performance report",
    ],
    fullDeliverables: [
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
    monthlyPrice: 45000,
    quarterlyPrice: 40500,
    highlights: [
      "Professional content production",
      "Advertising campaign management",
      "Client dashboard & analytics",
    ],
    fullDeliverables: [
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
    monthlyPrice: 65000,
    quarterlyPrice: 58500,
    highlights: [
      "Full-scale production & campaigns",
      "Influencer collaboration",
      "Advanced dashboard & priority support",
    ],
    fullDeliverables: [
      "Dedicated creative producer & performance buyer",
      "Monthly on-location 4K cinema & drone shoot day",
      "20+ multi-format video, photo & ad assets / month",
      "Verified creator sourcing & campaign coordination",
      "Multi-channel ad scaling & landing page CRO input",
      "Advanced attribution dashboard & priority SLA",
    ],
  },
];

export const CREATOR_CATEGORIES: CreatorCategory[] = [
  {
    id: "lifestyle-fashion",
    niche: "Lifestyle & Fashion",
    name: "Apparel, Beauty & Urban Culture",
    image: "/media-network/creator-fashion.jpg",
    featuredCreator: "Ashani Silva",
    handle: "@ashanistyles",
    featuredReach: "284K Reach",
    estimatedReachNum: 284000,
    startingRateLkr: "From LKR 35,000",
    location: "Colombo",
    rosterSize: 48,
    tierLabel: "Micro to Macro",
    reachRange: "15K – 450K followers",
    avgEngagement: "5.8% avg.",
    platforms: ["IG", "TikTok", "YT"],
    bestFor: "Collection drops, lookbook try-ons, boutique launches",
    deliverables: ["Styling Reels", "Story Takeovers", "Promo Codes"],
    verifiedCount: "48 Creators",
  },
  {
    id: "automotive-tech",
    niche: "Automotive & Tech",
    name: "Mobility, Gadgets & Innovation",
    image: "/media-network/creator-auto.jpg",
    featuredCreator: "Kusal Mendis",
    handle: "@drivelk",
    featuredReach: "318K Reach",
    estimatedReachNum: 318000,
    startingRateLkr: "From LKR 45,000",
    location: "Colombo / Island-wide",
    rosterSize: 26,
    tierLabel: "Specialist Reviewers",
    reachRange: "25K – 600K followers",
    avgEngagement: "6.4% avg.",
    platforms: ["YT", "TikTok", "IG"],
    bestFor: "EV launches, car reviews, tech products & software",
    deliverables: ["Walkaround Reviews", "POV Test Drives", "Specs Reels"],
    verifiedCount: "26 Creators",
  },
  {
    id: "hospitality-travel",
    niche: "Hospitality & Travel",
    name: "Resorts, Dining & Experiences",
    image: "/media-network/creator-travel.jpg",
    featuredCreator: "Roshini Perera",
    handle: "@roshinitravels",
    featuredReach: "412K Reach",
    estimatedReachNum: 412000,
    startingRateLkr: "From LKR 40,000",
    location: "Galle & Southern Coast",
    rosterSize: 39,
    tierLabel: "Storytellers",
    reachRange: "20K – 520K followers",
    avgEngagement: "6.1% avg.",
    platforms: ["IG", "TikTok", "YT"],
    bestFor: "Boutique hotels, coastal villas, cafes & dining events",
    deliverables: ["Hosted Stay Reels", "Aerial Highlights", "Booking Links"],
    verifiedCount: "39 Creators",
  },
  {
    id: "home-architecture",
    niche: "Home & Architecture",
    name: "Interiors, Living & Property",
    image: "/media-network/creator-design.jpg",
    featuredCreator: "Dilini Wickrama",
    handle: "@spacesbydilini",
    featuredReach: "196K Reach",
    estimatedReachNum: 196000,
    startingRateLkr: "From LKR 30,000",
    location: "Colombo & Kandy",
    rosterSize: 21,
    tierLabel: "Design Voices",
    reachRange: "10K – 220K followers",
    avgEngagement: "5.2% avg.",
    platforms: ["IG", "YT", "LinkedIn"],
    bestFor: "Villas, apartments, furniture showrooms & homeware",
    deliverables: ["Space Tours", "Design Breakdowns", "Buyer Walkthroughs"],
    verifiedCount: "21 Creators",
  },
];

export const SHOWREEL_ITEMS: ShowreelItem[] = [
  {
    id: "reel-ev-launch",
    title: "BMW 740Le — Colombo Location Cut",
    industry: "Automotive",
    image: "/media-network/auto-reel-bmw-740le-poster.jpg",
    video: "/media-network/auto-reel-bmw-740le.mp4",
    poster: "/media-network/auto-reel-bmw-740le-poster.jpg",
    duration: "00:32",
    metricValue: "4.1×",
    metricLabel: "Test-Drive Leads",
    secondaryMetric: "680K Views",
    gear: "9:16 Vertical Reel · Colombo Location · Color Graded",
    summary:
      "Real agency cut filmed on location at Independence Square, Colombo for Instagram Reels, TikTok, and Meta click-to-WhatsApp lead ads.",
  },
  {
    id: "reel-coastal-resort",
    title: "Southern Coast Resort Film",
    industry: "Hotels & Hospitality",
    image: "/media-network/industry-hospitality.jpg",
    duration: "01:40",
    metricValue: "1.4M+",
    metricLabel: "Organic Reach",
    secondaryMetric: "+52% Direct Bookings",
    gear: "4K Full-Frame · Mavic 3 Cine · Anamorphic Primes",
    summary:
      "Golden-hour infinity pool, suite, and dining showcase supported by a 6-creator coastal stay wave during peak season.",
  },
  {
    id: "reel-seasonal-fashion",
    title: "Minimalist Capsule Lookbook",
    industry: "Fashion & Clothing",
    image: "/media-network/industry-fashion.jpg",
    duration: "00:48",
    metricValue: "3.8×",
    metricLabel: "Paid Social ROAS",
    secondaryMetric: "420+ First-Week Orders",
    gear: "Studio Softboxes · 85mm Prime · Motion Control Slider",
    summary:
      "Coordinated studio photography, editorial motion teasers, and dynamic Meta catalog retargeting that sold out core sizes.",
  },
  {
    id: "reel-horizon-tower",
    title: "Skyline Progress Documentary",
    industry: "Construction",
    image: "/media-network/industry-construction.jpg",
    duration: "02:05",
    metricValue: "98%",
    metricLabel: "On-Time Milestones",
    secondaryMetric: "12-Month Archive",
    gear: "Dual 4K Drones · Time-Lapse Array · Wireless Lav Audio",
    summary:
      "Monthly aerial construction tracking and executive interviews built to earn institutional investor and corporate buyer trust.",
  },
];

export const MEDIA_FAQS: MediaFaq[] = [
  {
    question: "How much do CreativeX Media packages cost in Sri Lanka?",
    answer:
      "CreativeX Media offers One-Time Day Shoot Packages starting at LKR 7,000 (discounted from LKR 8,500) for 1 character-presenting showcase video and 2 short reels, and LKR 8,500 (discounted from LKR 10,000) for 2 presenting videos and 3 short reels — both with guaranteed delivery within 24 hours. Monthly digital marketing & content retainers are Silver at LKR 26,999/month (regular LKR 30,000), Gold at LKR 38,999/month (regular LKR 45,000), and Platinum at LKR 55,000/month (regular LKR 65,000). Custom industry photography sessions are quoted transparently by scope.",
  },
  {
    question: "Do you really guarantee 24-hour delivery on One-Time Day Packages?",
    answer:
      "Yes. Both One-Time Day Packages (LKR 7,000 and LKR 8,500) include guaranteed delivery of your final edited showcase videos and short vertical reels (formatted for Instagram Reels, TikTok, and Facebook) within 24 hours of shoot wrap across Colombo and island-wide bookings.",
  },
  {
    question: "Which areas in Sri Lanka does CreativeX Media cover?",
    answer:
      "Our headquarters is at 166 / B Perera Mawatha, Rajagiriya (Colombo 10100). Our video, drone, and commercial photography crews operate island-wide across Colombo, Rajagiriya, Dehiwala, Battaramulla, Gampaha, Negombo, Kandy, Galle, Matara, and Kurunegala. Our paid ads, editing, and social media teams also serve international clients in the UAE, UK, Australia, and Singapore.",
  },
  {
    question: "Are paid advertising budgets included in the monthly package price?",
    answer:
      "Monthly retainers cover strategy, content production, campaign setup, daily optimization, and reporting. Your actual ad spend on Meta (Facebook & Instagram), Google, TikTok, or YouTube is paid directly from your own ad account for 100% billing transparency and ownership.",
  },
  {
    question: "Which industries does CreativeX Media specialize in?",
    answer:
      "CreativeX Media runs dedicated production and digital marketing studios for six core Sri Lankan verticals: Automotive & Car Dealerships, Fashion & Clothing Brands, Real Estate & Land (homes, residences & apartments), Construction Companies, Hotels, Villas & Hospitality, and Interior & Exterior Design Studios.",
  },
  {
    question: "How does CreativeX vet influencers in the Creator Network?",
    answer:
      "We verify audience location authenticity (focusing on real Sri Lankan reach), engagement consistency, content quality, and brand safety before recommending any creator. You approve the exact shortlist, deliverables, and usage rights before anything goes live.",
  },
  {
    question: "Do we receive ownership of the finished photos and videos?",
    answer:
      "Yes. Every delivered commercial photo, reel, and campaign film includes full commercial usage rights for your owned channels and paid advertising. Raw project files and ungraded masters can be licensed as an optional add-on.",
  },
  {
    question: "What does the Client Dashboard show?",
    answer:
      "Gold and Platinum clients get a centralized reporting hub tracking active ad spend, cost per lead (CPL), ROAS, monthly reach, production calendar milestones, pending content approvals, and WhatsApp lead funnel attribution in real time.",
  },
];

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}
