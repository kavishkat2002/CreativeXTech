import type {
  FeaturedFilterGroup,
  HeroSlide,
  StoreCategory,
  StoreProduct,
} from "./types";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "xcard-nfc-solutions",
    kicker: "NFC BUSINESS SOLUTIONS",
    titleStart: "XCard Smart NFC Cards & Stands for",
    titleAccent: "Modern Networking",
    subtitle:
      "Share your contact details, digital profile, and Google Review links with a single tap or scan. No app required.",
    primaryCtaLabel: "Customize Your XCard",
    primaryCtaHref: "/xcard#customize",
    secondaryCtaLabel: "Explore XCard",
    secondaryCtaHref: "/xcard",
    image: "/store/xcard-hero-studio.jpg",
    peekTitle: "XCard NFC Solutions",
    peekSubtitle: "Smart business cards, review stands & corporate team packs.",
    peekTone: "slate",
  },
  {
    id: "robotics-automation",
    kicker: "CREATIVEX STORE",
    titleStart: "Robotics & Automation Solutions for",
    titleAccent: "Modern Businesses",
    subtitle:
      "Industrial Robots, Service Robots, and Smart Automation Tools — All in One Store.",
    primaryCtaLabel: "Shop Robotics",
    primaryCtaHref: "/store/products?category=robotics-automation",
    secondaryCtaLabel: "Explore Catalog",
    secondaryCtaHref: "/store/products",
    image: "/store/hero-robotics.png",
    peekTitle: "Robotics & Automation",
    peekSubtitle: "Precision cobots, inspection drones & smart fulfillment.",
    peekTone: "warm",
  },
  {
    id: "iot-smart-devices",
    kicker: "CONNECTED OPERATIONS",
    titleStart: "IoT Gateways & Sensors for",
    titleAccent: "Smart Facilities",
    subtitle:
      "Connect, monitor, and automate warehouses, retail branches, and manufacturing lines.",
    primaryCtaLabel: "Shop IoT Hardware",
    primaryCtaHref: "/store/products?category=iot-smart-devices",
    secondaryCtaLabel: "Security Cameras",
    secondaryCtaHref: "/store/products?category=security-surveillance",
    image: "/store/hero-iot.png",
    peekTitle: "IoT & Smart Devices",
    peekSubtitle: "Connect, Monitor and Automate Your Operations.",
    peekTone: "slate",
  },
  {
    id: "ai-business-tech",
    kicker: "ENTERPRISE COMPUTE",
    titleStart: "AI Workstations & Edge Systems for",
    titleAccent: "Business Growth",
    subtitle:
      "Fanless Edge AI nodes, enterprise POS terminals, and CreativeOS software licenses ready to deploy.",
    primaryCtaLabel: "Shop IT Hardware",
    primaryCtaHref: "/store/products?category=computers-it-hardware",
    secondaryCtaLabel: "Request B2B Quote",
    secondaryCtaHref: "/store/checkout?mode=quote",
    image: "/store/hero-ai.png",
    peekTitle: "AI & Business Technology",
    peekSubtitle: "AI Tools, Edge Devices and Smart Solutions for Growth.",
    peekTone: "terracotta",
  },
];

export const STORE_CATEGORIES: StoreCategory[] = [
  {
    slug: "robotics-automation",
    name: "Robotics & Automation",
    shortName: "Robotics",
    description:
      "Collaborative 6-axis cobot arms, inspection drones, and additive manufacturing hardware.",
    image: "/store/cat-robotics.png",
    featuredGroup: "robotics",
  },
  {
    slug: "nfc-business-cards",
    name: "NFC Business Cards",
    shortName: "NFC Cards",
    description:
      "Smart NFC & QR metal, custom PVC, bamboo cards, tap-to-review stands, and team dashboards.",
    image: "/store/cat-nfc.svg",
    featuredGroup: "nfc",
  },
  {
    slug: "security-surveillance",
    name: "Security & Surveillance",
    shortName: "Security",
    description:
      "4K AI-enabled IP cameras, perimeter monitoring units, and commercial NVR systems.",
    image: "/store/cat-security.png",
    featuredGroup: "iot",
  },
  {
    slug: "iot-smart-devices",
    name: "IoT & Smart Devices",
    shortName: "IoT Devices",
    description:
      "Industrial LoRaWAN gateways, telemetry hubs, and facility automation controllers.",
    image: "/store/cat-iot.png",
    featuredGroup: "iot",
  },
  {
    slug: "computers-it-hardware",
    name: "Computers & IT Hardware",
    shortName: "IT Hardware",
    description:
      "Engineering laptops, fanless Edge AI mini PCs, and commercial dual-screen POS terminals.",
    image: "/store/cat-computers.png",
    featuredGroup: "it-hardware",
  },
  {
    slug: "displays-peripherals",
    name: "Displays & Peripherals",
    shortName: "Displays",
    description:
      "Color-calibrated 4K studio monitors, mounting arms, and workstation peripherals.",
    image: "/store/cat-displays.png",
    featuredGroup: "it-hardware",
  },
  {
    slug: "office-business-tools",
    name: "Office & Business Tools",
    shortName: "Office Tools",
    description:
      "High-duty enterprise multifunction printers, barcode scanners, and branch hardware.",
    image: "/store/cat-office.svg",
    featuredGroup: "accessories",
  },
  {
    slug: "components-accessories",
    name: "Components & Accessories",
    shortName: "Components",
    description:
      "Embedded AI compute modules, industrial sensors, and modular controller kits.",
    image: "/store/cat-components.png",
    featuredGroup: "accessories",
  },
  {
    slug: "software-licenses",
    name: "Software & Licenses",
    shortName: "Software",
    description:
      "CreativeOS ERP, warehouse automation, and edge vision deployment licenses.",
    image: "/store/cat-software.png",
    featuredGroup: "accessories",
  },
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "cx-sec-ezviz-h9c-3k",
    slug: "ezviz-h9c-3k-dual-lens-pan-tilt-4g-wifi-camera",
    sku: "EZVIZ-H9C-3K-4G",
    name: "EZVIZ H9c 3K Dual-Lens Pan & Tilt 4G & Wi-Fi Camera",
    brand: "EZVIZ",
    categorySlug: "security-surveillance",
    featuredGroup: "iot",
    badge: "Hot",
    priceLkr: 26100,
    compareAtPriceLkr: 31840,
    stockStatus: "in_stock",
    warranty: "1 Year Official Sri Lanka Warranty",
    deliveryEstimate: "1–3 Business Days (Islandwide)",
    shortDescription:
      "Dual 3K+3K outdoor smart security camera with 360° pan & tilt, co-detection auto-tracking, color night vision, and 4G + Wi-Fi connectivity.",
    description:
      "Protect large outdoor spaces with the EZVIZ H9c 3K Dual-Lens Pan & Tilt 4G & Wi-Fi Camera. Engineered with two synchronized 3K lenses — a wide-angle fixed top lens and a 360° motorized bottom pan-and-tilt lens — it monitors two directions simultaneously and automatically locks onto moving people or vehicles. Built with weatherproof outdoor housing, full-color night vision, active siren & strobe defense, two-way audio, and up to 512 GB microSD storage for reliable 24/7 surveillance across homes, warehouses, and commercial premises in Sri Lanka.",
    highlights: [
      "Dual 3K + 3K Lenses: Fixed wide-angle upper lens + 360° motorized pan & tilt lower lens",
      "Smart Co-Detection & Auto-Tracking: AI-powered human and vehicle shape detection",
      "Color Night Vision up to 40m with built-in spotlights and IR mode",
      "Active Defense: Loud siren and flashing dual spotlights deter intruders",
      "Weatherproof Outdoor Design with Dual High-Gain Antennas (4G & Wi-Fi)",
      "Two-Way Talk & Flexible Storage: Supports microSD up to 512 GB & EZVIZ CloudPlay",
    ],
    specs: [
      { label: "Resolution", value: "Dual 3K + 3K (2880 × 1620)" },
      { label: "Lens System", value: "2.8mm Fixed Top Lens + 6mm Pan & Tilt Bottom Lens" },
      { label: "Connectivity", value: "4G LTE & 2.4 GHz Dual-Antenna Wi-Fi + RJ45" },
      { label: "Night Vision", value: "Color Night Vision & IR up to 40m" },
      { label: "AI Detection", value: "Human & Vehicle Shape Detection + Auto-Tracking" },
      { label: "Audio", value: "Built-in Mic & Speaker (Two-Way Talk)" },
      { label: "Storage", value: "MicroSD Card (up to 512 GB) & EZVIZ CloudPlay" },
      { label: "Weather Rating", value: "Weatherproof Outdoor Enclosure" },
    ],
    image: "/store/prod-ezviz-h9c-3k.png",
    gallery: ["/store/prod-ezviz-h9c-3k.png"],
    featured: true,
  },
  {
    id: "aerox-inspect-m4",
    slug: "aerox-inspect-m4",
    sku: "AX-UAV-404",
    name: "AeroX M4 Autonomous Inspection Drone",
    brand: "AeroX Systems",
    categorySlug: "robotics-automation",
    featuredGroup: "robotics",
    badge: "Hot",
    priceLkr: 345000,
    compareAtPriceLkr: 375000,
    stockStatus: "in_stock",
    warranty: "1-Year Flight Controller & Gimbal Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "4K optical-zoom quadcopter with 38-minute endurance for warehouse, solar, and site audits.",
    description:
      "Built for Sri Lankan commercial estates, solar arrays, and logistics yards. Features omnidirectional obstacle avoidance, stabilized 3-axis 4K imaging, and automated waypoint mission planning.",
    highlights: [
      "38-minute max flight time per intelligent battery",
      "4K/60fps 3-axis stabilized inspection camera",
      "RTK-ready positioning & wind resistance up to 12 m/s",
    ],
    specs: [
      { label: "Flight Endurance", value: "38 minutes (no wind)" },
      { label: "Camera Sensor", value: '1/1.3" CMOS 48 MP / 4K60' },
      { label: "Transmission Range", value: "10 km (line-of-sight)" },
      { label: "Takeoff Weight", value: "895 g (foldable frame)" },
      { label: "Operating Temp", value: "-10°C to 45°C" },
    ],
    image: "/store/prod-drone.png",
    gallery: ["/store/prod-drone.png"],
    featured: true,
  },
  {
    id: "sentry-ptz-4k-ai",
    slug: "sentry-ptz-4k-ai",
    sku: "SN-CAM-402",
    name: "Sentry 4K AI Smart Surveillance Camera",
    brand: "Sentry Vision",
    categorySlug: "security-surveillance",
    featuredGroup: "iot",
    badge: "New",
    priceLkr: 42500,
    compareAtPriceLkr: 48000,
    stockStatus: "in_stock",
    warranty: "2-Year Replacement Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Indoor/outdoor PoE 4K camera with on-device perimeter detection and low-light imaging.",
    description:
      "High-clarity commercial security camera equipped with an on-device NPU for accurate person, vehicle, and zone-crossing alerts without cloud subscription lock-in. ONVIF Profile S/T compliant.",
    highlights: [
      "8 MP 4K UHD sensor with starlight night vision",
      "Built-in PoE (802.3af) & IP67 weather sealing",
      "ONVIF & RTSP stream support for NVR or CreativeOS",
    ],
    specs: [
      { label: "Resolution", value: "3840 × 2160 @ 30fps" },
      { label: "Connectivity", value: "100M PoE + Dual-Band Wi-Fi 6" },
      { label: "Local Storage", value: "microSD up to 512 GB + NVR" },
      { label: "Ingress Rating", value: "IP67 Weatherproof" },
      { label: "Audio", value: "Two-way talk + noise reduction" },
    ],
    image: "/store/cat-security.png",
    gallery: ["/store/cat-security.png"],
    featured: true,
  },
  {
    id: "edgecore-nx-industrial",
    slug: "edgecore-nx-industrial",
    sku: "EC-IPC-816",
    name: "EdgeCore NX Fanless AI Compute Box",
    brand: "EdgeCore",
    categorySlug: "computers-it-hardware",
    featuredGroup: "it-hardware",
    priceLkr: 265000,
    stockStatus: "in_stock",
    warranty: "3-Year Industrial Hardware Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "Ruggedized 100 TOPS fanless Edge AI PC with dual 2.5GbE LAN, 32 GB RAM, and DIN-rail mount.",
    description:
      "Designed for 24/7 factory floor computer vision, retail analytics, and local LLM/agent inference. Zero moving parts inside an extruded aluminum heatsink chassis.",
    highlights: [
      "100 TOPS dedicated AI inference accelerator",
      "Fanless dust-resistant thermal chassis (-20°C to 60°C)",
      "Dual 2.5GbE RJ45, 4× USB 3.2, Dual HDMI 2.1, RS-232/485",
    ],
    specs: [
      { label: "AI Performance", value: "100 TOPS INT8" },
      { label: "Memory & Storage", value: "32 GB LPDDR5 / 1 TB NVMe SSD" },
      { label: "Networking", value: "2× 2.5GbE + M.2 5G/LTE slot" },
      { label: "Chassis", value: "Fanless extruded aluminum" },
      { label: "OS Support", value: "Ubuntu 24.04 LTS / Windows IoT" },
    ],
    image: "/store/prod-edge-pc.png",
    gallery: ["/store/prod-edge-pc.png", "/store/hero-ai.png"],
    featured: true,
  },
  {
    id: "pospro-dual-15",
    slug: "pospro-dual-15",
    sku: "CX-POS-152",
    name: "CreativeX Pro Dual-Display Smart POS Terminal",
    brand: "CreativeX Hardware",
    categorySlug: "computers-it-hardware",
    featuredGroup: "it-hardware",
    badge: "Bestseller",
    priceLkr: 148000,
    compareAtPriceLkr: 162000,
    stockStatus: "in_stock",
    warranty: "2-Year On-Site Warranty (Colombo)",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "15.6\" FHD capacitive operator touchscreen + 10.1\" customer display for retail & hospitality.",
    description:
      "A sleek, weighted die-cast aluminum POS workstation built for restaurants, pharmacies, and supermarkets. Compatible with CreativeOS POS, Odoo, and web-based billing terminals.",
    highlights: [
      "15.6\" main FHD touch + 10.1\" customer-facing screen",
      "Integrated high-speed 80 mm auto-cutter thermal printer option",
      "6× USB, Cash Drawer RJ11, Gigabit LAN, Wi-Fi & Bluetooth",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i5-1235U / 16 GB RAM" },
      { label: "Storage", value: "256 GB NVMe SSD" },
      { label: "Displays", value: '15.6" IPS Touch + 10.1" Customer IPS' },
      { label: "Stand", value: "Die-cast aluminum cable-routed base" },
      { label: "OS Compatibility", value: "Windows 11 Pro / Linux" },
    ],
    image: "/store/prod-pos.png",
    gallery: ["/store/prod-pos.png"],
    featured: true,
  },
  {
    id: "forge-x1-enclosed",
    slug: "forge-x1-enclosed",
    sku: "FG-3DP-101",
    name: "Forge X1 Enclosed Industrial 3D Printer",
    brand: "ForgeLab",
    categorySlug: "robotics-automation",
    featuredGroup: "robotics",
    priceLkr: 295000,
    stockStatus: "in_stock",
    warranty: "1-Year Official Warranty + Spare Hotend",
    deliveryEstimate: "2–4 business days islandwide",
    shortDescription:
      "High-speed CoreXY enclosed 3D printer for carbon-fiber, ABS, and functional engineering parts.",
    description:
      "Produce jigs, enclosures, and end-use brackets in-house at up to 500 mm/s. Features an actively heated chamber, hardened steel 320°C nozzle, and automatic LiDAR bed leveling.",
    highlights: [
      "256 × 256 × 256 mm build volume with HEPA carbon filtration",
      "Hardened steel nozzle ready for PA-CF & PETG-CF",
      "LAN mode & offline USB printing for IP security",
    ],
    specs: [
      { label: "Build Volume", value: "256 × 256 × 256 mm" },
      { label: "Max Nozzle Temp", value: "320°C (Hardened Steel)" },
      { label: "Max Print Speed", value: "500 mm/s (20,000 mm/s²)" },
      { label: "Filaments", value: "PLA, PETG, ABS, ASA, TPU, PA-CF" },
      { label: "Chamber", value: "Enclosed aluminum + tempered glass" },
    ],
    image: "/store/prod-3d-printer.png",
    gallery: ["/store/prod-3d-printer.png"],
    featured: true,
  },
  {
    id: "iotlink-lora-gw8",
    slug: "iotlink-lora-gw8",
    sku: "IL-GW-808",
    name: "IoTLink Industrial LoRaWAN 8-Channel Gateway",
    brand: "IoTLink",
    categorySlug: "iot-smart-devices",
    featuredGroup: "iot",
    badge: "New",
    priceLkr: 78000,
    stockStatus: "in_stock",
    warranty: "2-Year Official Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Long-range AS923/EU868 LoRaWAN gateway with PoE, 4G LTE failover, and MQTT bridge.",
    description:
      "Connect up to 1,000+ temperature, cold-chain, water-level, and energy meters across plantations, warehouses, and smart buildings with up to 12 km rural range.",
    highlights: [
      "8-channel full-duplex SX1302 LoRa concentrator",
      "Built-in ChirpStack / MQTT / HTTP webhook forwarder",
      "Dual-SIM 4G LTE cellular backup + Gigabit PoE",
    ],
    specs: [
      { label: "Frequency Band", value: "AS923 / EU868 / US915 Configurable" },
      { label: "Backhaul", value: "Gigabit Ethernet (PoE) + 4G LTE" },
      { label: "Coverage", value: "Up to 3 km urban / 12 km rural" },
      { label: "Power", value: "802.3af PoE or 12–24V DC Terminal" },
      { label: "Mounting", value: "DIN-rail, wall, or outdoor mast" },
    ],
    image: "/store/cat-iot.png",
    gallery: ["/store/cat-iot.png", "/store/hero-iot.png"],
    featured: true,
  },
  {
    id: "probook-ai-workstation-16",
    slug: "probook-ai-workstation-16",
    sku: "PW-LT-160",
    name: 'ProWork 16" Engineering Laptop Workstation',
    brand: "ProWork",
    categorySlug: "computers-it-hardware",
    featuredGroup: "it-hardware",
    priceLkr: 420000,
    compareAtPriceLkr: 445000,
    stockStatus: "in_stock",
    warranty: "2-Year Official Hardware Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "CNC aluminum 16\" workstation with 32 GB RAM, 1 TB Gen4 SSD, and dedicated NPU/GPU compute.",
    description:
      "Built for software engineers, CAD designers, and data teams who need sustained thermal performance without bulk. Anti-glare 2560×1600 120Hz matte display.",
    highlights: [
      "32 GB DDR5 RAM & 1 TB PCIe Gen4 NVMe SSD",
      '16" QHD+ 120Hz 100% sRGB anti-glare IPS panel',
      "Dual Thunderbolt 4, HDMI 2.1, SD card & RJ45 Ethernet",
    ],
    specs: [
      { label: "CPU / NPU", value: "14-Core Workstation CPU + 45 TOPS NPU" },
      { label: "Memory", value: "32 GB DDR5-5600 (Upgradable to 64 GB)" },
      { label: "Storage", value: "1 TB NVMe PCIe 4.0 SSD" },
      { label: "Display", value: '16.0" 2560×1600 IPS 400-nit Matte' },
      { label: "Weight", value: "1.82 kg CNC Aluminum" },
    ],
    image: "/store/cat-computers.png",
    gallery: ["/store/cat-computers.png", "/store/hero-ai.png"],
    featured: true,
  },
  {
    id: "trueview-27-4k-ips",
    slug: "trueview-27-4k-ips",
    sku: "TV-MON-274",
    name: 'TrueView 27" 4K Color-Calibrated IPS Display',
    brand: "TrueView",
    categorySlug: "displays-peripherals",
    featuredGroup: "it-hardware",
    priceLkr: 118500,
    stockStatus: "in_stock",
    warranty: "3-Year Zero-Bright-Dot Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Ultra-thin bezel 4K UHD monitor with 90W USB-C single-cable power delivery and ergonomic stand.",
    description:
      "Factory calibrated to Delta E < 2 across 99% DCI-P3 and 100% sRGB. Built-in KVM switch lets engineers toggle cleanly between workstation laptop and edge compute boxes.",
    highlights: [
      "90W USB-C Power Delivery + integrated USB-A hub & KVM",
      "Height, pivot, swivel, and tilt ergonomic stand",
      "Flicker-free hardware low-blue-light certification",
    ],
    specs: [
      { label: "Panel", value: '27" IPS 3840 × 2160 (4K UHD)' },
      { label: "Color Accuracy", value: "99% DCI-P3 / Delta E < 2" },
      { label: "Ports", value: "USB-C (90W PD), 2× HDMI 2.0, DP 1.4" },
      { label: "Mounting", value: "VESA 100 × 100 mm" },
    ],
    image: "/store/cat-displays.png",
    gallery: ["/store/cat-displays.png"],
    featured: false,
  },
  {
    id: "bizprint-m420-laser",
    slug: "bizprint-m420-laser",
    sku: "BP-MFP-420",
    name: "BizPrint M420 Enterprise Multifunction Laser Printer",
    brand: "BizPrint",
    categorySlug: "office-business-tools",
    featuredGroup: "accessories",
    priceLkr: 94000,
    stockStatus: "in_stock",
    warranty: "1-Year On-Site Service Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "40 ppm automatic duplex mono laser printer, scanner, and copier for busy offices.",
    description:
      "Reliable high-volume branch printer with 50-sheet automatic document feeder, Gigabit Ethernet, AirPrint/Mopria support, and low-cost high-yield toner cartridges.",
    highlights: [
      "40 pages/min print speed with auto 2-sided printing",
      "50-sheet single-pass duplex ADF scanner",
      "Gigabit Ethernet, Wi-Fi Direct, and PIN-release security",
    ],
    specs: [
      { label: "Functions", value: "Print, Scan, Copy (Duplex)" },
      { label: "Print Speed", value: "Up to 40 ppm (A4)" },
      { label: "Monthly Duty", value: "Up to 80,000 pages" },
      { label: "Paper Input", value: "250-sheet tray + 100-sheet multipurpose" },
    ],
    image: "/store/cat-office.svg",
    gallery: ["/store/cat-office.svg"],
    featured: false,
  },
  {
    id: "neural-som-dev-kit",
    slug: "neural-som-dev-kit",
    sku: "CX-SOM-40N",
    name: "Embedded AI Compute SoM & Sensor Kit",
    brand: "CreativeX Labs",
    categorySlug: "components-accessories",
    featuredGroup: "accessories",
    badge: "Hot",
    priceLkr: 36500,
    stockStatus: "low_stock",
    warranty: "1-Year Replacement Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "40 TOPS compact embedded system-on-module with GPIO breakout, CAN bus, and industrial sensors.",
    description:
      "Ideal for university robotics labs, R&D prototyping, and OEM product teams integrating computer vision or predictive maintenance into custom enclosures.",
    highlights: [
      "40 TOPS NPU module with 8 GB LPDDR5 onboard",
      "40-pin GPIO, Dual MIPI-CSI camera, CAN-FD, UART & I2C",
      "Includes aluminum passive heatsink & industrial temp sensor pack",
    ],
    specs: [
      { label: "AI Compute", value: "40 TOPS INT8" },
      { label: "Memory", value: "8 GB LPDDR5" },
      { label: "Expansion", value: "M.2 Key M, MIPI-CSI ×2, CAN-FD" },
      { label: "Power Draw", value: "7W – 15W Configurable" },
    ],
    image: "/store/cat-components.png",
    gallery: ["/store/cat-components.png"],
    featured: true,
  },
  {
    id: "creativeos-business-license",
    slug: "creativeos-business-license",
    sku: "CX-SW-ERP1",
    name: "CreativeOS Enterprise Automation License (1-Year)",
    brand: "CreativeX Software",
    categorySlug: "software-licenses",
    featuredGroup: "accessories",
    badge: "Bestseller",
    priceLkr: 165000,
    compareAtPriceLkr: 195000,
    stockStatus: "in_stock",
    warranty: "Includes 12-Month SLA & Onboarding",
    deliveryEstimate: "Instant digital key + 24h onboarding",
    shortDescription:
      "Annual multi-branch license for CreativeOS ERP, inventory telemetry, and AI workflow agents.",
    description:
      "Unify inventory, POS billing, IoT sensor alerts, and automated procurement approvals in one clean cloud or on-premise platform built by CreativeX Technology in Sri Lanka.",
    highlights: [
      "Up to 25 staff seats & 3 warehouse/retail locations",
      "Native webhooks for IoTLink gateways & CreativeX POS",
      "Dedicated Sri Lankan engineering support & quarterly updates",
    ],
    specs: [
      { label: "License Term", value: "12 Months (Renewable)" },
      { label: "User Seats", value: "Up to 25 Active Users" },
      { label: "Deployment", value: "Managed Cloud or On-Premise Docker" },
      { label: "Support SLA", value: "Priority Business Hours + Emergency Line" },
    ],
    image: "/store/cat-software.png",
    gallery: ["/store/cat-software.png"],
    featured: true,
  },
  {
    id: "cx-nfc-classic-white",
    slug: "cx-nfc-classic-white",
    sku: "CX-NFC-WHT",
    name: "Classic White XCard",
    cardSubtitle: "Smart Business Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Bestseller",
    priceLkr: 3590,
    compareAtPriceLkr: 4490,
    stockStatus: "in_stock",
    warranty: "2-Year Chip Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Clean matte white PVC smart business card with your name, designation, NFC tap & QR back.",
    description:
      "Card prints your name, job title, and company name in black on a matte white background. This card type cannot be customized. Each card includes a personal XCard digital profile where you can add your contact details, social media links, and images. For customization options, choose the Custom Branded XCard.",
    highlights: [
      "Clean fixed layout with your name, role & company",
      "Durable matte waterproof PVC card with NXP NTAG215 chip",
      "Dynamic QR code backup — works on all iOS & Android phones",
    ],
    collectionHighlights: ["Fixed Design", "Plastic (PVC) Card"],
    specs: [
      { label: "Material", value: "Matte White Waterproof PVC" },
      { label: "Design Style", value: "Fixed Minimalist Typography" },
      { label: "Chip", value: "NXP NTAG215 (App-Free)" },
      { label: "Dimensions", value: "85.6 × 54 mm (ISO CR80)" },
    ],
    image: "/store/xcard-classic-white.png",
    darkVisual: "/store/xcard-classic-white.png",
    gallery: ["/store/xcard-classic-white.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-classic-black",
    slug: "cx-nfc-classic-black",
    sku: "CX-NFC-BLK",
    name: "Classic Black XCard",
    cardSubtitle: "Smart Business Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Hot",
    priceLkr: 3990,
    compareAtPriceLkr: 4990,
    stockStatus: "in_stock",
    warranty: "2-Year Chip Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Stealth matte obsidian PVC smart business card with crisp white print, NFC tap & QR back.",
    description:
      "Card prints your name, job title, and company name in crisp white on a matte black background. This card type cannot be customized. Each card includes a personal XCard digital profile where you can add your contact details, social media links, and images. For customization options, choose the Custom Branded XCard.",
    highlights: [
      "Clean fixed layout in stealth matte obsidian finish",
      "Scratch-resistant matte black PVC with embedded NFC chip",
      "Instant vCard save & real-time profile updates",
    ],
    collectionHighlights: ["Fixed Design", "Matte Black PVC Card"],
    specs: [
      { label: "Material", value: "Stealth Matte Black PVC" },
      { label: "Design Style", value: "Fixed Minimalist Typography" },
      { label: "Chip", value: "NXP NTAG215 (App-Free)" },
      { label: "Dimensions", value: "85.6 × 54 mm (ISO CR80)" },
    ],
    image: "/store/xcard-classic-black.png",
    darkVisual: "/store/xcard-classic-black.png",
    gallery: ["/store/xcard-classic-black.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-company-card",
    slug: "cx-nfc-company-card",
    sku: "CX-NFC-CMP",
    name: "Company XCard",
    cardSubtitle: "Smart Business Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    priceLkr: 5490,
    stockStatus: "in_stock",
    warranty: "2-Year Chip & Print Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Corporate matte obsidian PVC smart card with centered company logo, embedded NFC & reverse QR.",
    description:
      "Built for organizations and founders who want clean, high-impact logo-first branding. Tap once to open your company profile, contact details, and booking links on any smartphone.",
    highlights: [
      "Centered company logo printing on matte obsidian PVC",
      "Built-in NXP NTAG215 NFC chip + dynamic reverse QR code",
      "Unlimited profile & company link updates without reprinting",
    ],
    collectionHighlights: ["Fixed Design", "Plastic (PVC) Card"],
    specs: [
      { label: "Material", value: "Stealth Matte Black PVC" },
      { label: "Design Style", value: "Centered Company Logo Layout" },
      { label: "Chip", value: "NXP NTAG215 (App-Free)" },
      { label: "Dimensions", value: "85.6 × 54 mm (ISO CR80)" },
    ],
    image: "/store/xcard-company-card.png",
    darkVisual: "/store/xcard-company-card.png",
    gallery: ["/store/xcard-company-card.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-matte-metal",
    slug: "cx-nfc-matte-metal",
    sku: "CX-NFC-MTL",
    name: "Matte Obsidian Metal XCard",
    cardSubtitle: "Luxury Metal Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Bestseller",
    priceLkr: 12500,
    compareAtPriceLkr: 14900,
    stockStatus: "in_stock",
    warranty: "Lifetime Chip Guarantee",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "Precision laser-etched matte black stainless steel smart card with embedded NFC + backup QR.",
    description:
      "Crafted from brushed stainless steel with a durable matte obsidian finish. Tap against any modern iPhone or Android smartphone to share your digital profile, portfolio, and vCard with zero app required.",
    highlights: [
      "NXP NTAG215 dual-frequency NFC chip + precision laser-etched QR code",
      "Works on iPhone (iOS 13+) and Android with no recipient app needed",
      "Unlimited real-time profile, link, and contact updates anytime",
    ],
    collectionHighlights: ["Custom Laser Etched", "Brushed Stainless Steel"],
    specs: [
      { label: "Material", value: "Brushed Matte Stainless Steel" },
      { label: "Chip", value: "NXP NTAG215 (504 Bytes)" },
      { label: "Dimensions", value: "85.6 × 54 mm (ISO CR80)" },
      { label: "Compatibility", value: "iPhone & NFC Android + QR Fallback" },
      { label: "Customization", value: "Custom Name, Role & Company Laser Etch" },
    ],
    image: "/store/xcard-metal.png",
    darkVisual: "/store/xcard-metal.png",
    gallery: ["/store/xcard-metal.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-custom-pvc",
    slug: "cx-nfc-custom-pvc",
    sku: "CX-NFC-PVC",
    name: "Custom Branded XCard",
    cardSubtitle: "Smart Business Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "New",
    priceLkr: 5900,
    compareAtPriceLkr: 6900,
    stockStatus: "in_stock",
    warranty: "2-Year Chip & Print Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Full-color matte laminated PVC smart card with custom branding, NFC tap, and dynamic QR.",
    description:
      "Choose between Gloss or Matte card materials and design your card your way. Print any design in any color to match your personal or business style. You can also choose your preferred XCard digital profile type — Personal or Company — based on your needs.",
    highlights: [
      "Edge-to-edge Gloss or Matte UV print in any design or brand color",
      "Choose Personal or Company XCard digital profile based on your needs",
      "Includes dynamic QR code on back for non-NFC devices",
    ],
    collectionHighlights: ["Fully Customizable Design", "Plastic (PVC) Card"],
    specs: [
      { label: "Material", value: "Matte Laminated Waterproof PVC" },
      { label: "Chip", value: "NXP NTAG215 High-Sensitivity Antenna" },
      { label: "Dimensions", value: "85.6 × 54 × 0.84 mm" },
      { label: "Compatibility", value: "Universal iOS & Android (App-Free)" },
    ],
    image: "/store/xcard-custom-pvc.png",
    darkVisual: "/store/xcard-custom-pvc.png",
    gallery: ["/store/xcard-custom-pvc.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-bamboo-eco",
    slug: "cx-nfc-bamboo-eco",
    sku: "CX-NFC-BMB",
    name: "Natural Bamboo XCard",
    cardSubtitle: "Eco Smart Card",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    priceLkr: 7190,
    compareAtPriceLkr: 8990,
    stockStatus: "in_stock",
    warranty: "2-Year Chip Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "Sustainably sourced natural bamboo smart card with crisp laser engraving and concealed NFC inlay.",
    description:
      "Tactile, zero-plastic networking card crafted from sustainably harvested bamboo. Every card has a distinct natural wood grain combined with instant tap-to-connect functionality.",
    highlights: [
      "100% natural sustainably sourced bamboo finish",
      "Deep contrast laser engraving for logos, names, and QR codes",
      "Zero paper waste — update job title or company anytime online",
    ],
    collectionHighlights: ["Custom Laser Engraving", "Natural Bamboo Wood"],
    specs: [
      { label: "Material", value: "Natural Treated Bamboo" },
      { label: "Chip", value: "NXP NTAG215 Concealed Inlay" },
      { label: "Finish", value: "Smooth Matte Seal + Laser Engraving" },
      { label: "Compatibility", value: "Universal iOS & Android" },
    ],
    image: "/store/xcard-bamboo.png",
    darkVisual: "/store/xcard-bamboo.png",
    gallery: ["/store/xcard-bamboo.png", "/store/xcard-tap-demo.jpg"],
    featured: true,
  },
  {
    id: "cx-nfc-review-stand-white",
    slug: "cx-nfc-review-stand-white",
    sku: "CX-NFC-RVW",
    name: "XCard Review Stand White",
    cardSubtitle: "Get reviews for your business",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "New",
    priceLkr: 4990,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Weighted matte white acrylic NFC + QR tabletop stand built to collect instant customer reviews.",
    description:
      "Built for retail counters, cafes, clinics, and hotel receptions across Sri Lanka. Customers tap their phone or scan the QR code to open your Google Review form or feedback link in two seconds.",
    highlights: [
      "Collect Reviews Effortlessly",
      "Perfect for reception or cashier areas",
      "Available in White and Black Colors",
    ],
    collectionHighlights: [
      "Collect Reviews Effortlessly",
      "Perfect for reception or cashier areas",
      "Available in White and Black Colors",
    ],
    specs: [
      { label: "Material", value: "Matte White Cast Acrylic + Weighted Base" },
      { label: "Use Cases", value: "Google Reviews, Menus, Feedback Links" },
      { label: "Dimensions", value: "110 × 155 mm Upright Plaque" },
      { label: "Reprogrammable", value: "Yes — update target URL anytime" },
    ],
    image: "/store/xcard-review-stand-white.png",
    darkVisual: "/store/xcard-review-stand-white.png",
    gallery: [
      "/store/xcard-review-stand-white.png",
      "/store/xcard-stand-detail.png",
      "/store/xcard-stand-tap-scan.png",
    ],
    featured: true,
  },
  {
    id: "cx-nfc-review-stand",
    slug: "cx-nfc-review-stand",
    sku: "CX-NFC-REV",
    name: "XCard Review Stand Black",
    cardSubtitle: "Get reviews for your business",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Hot",
    priceLkr: 3490,
    compareAtPriceLkr: 4990,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Weighted matte black acrylic NFC + QR tabletop stand for instant Google Reviews, Wi-Fi, or menus.",
    description:
      "Built for retail counters, cafes, clinics, and hotel receptions across Sri Lanka. Customers tap their phone or scan the QR code to open your Google Review form, digital menu, or Wi-Fi login in two seconds.",
    highlights: [
      "Collect Reviews Effortlessly",
      "Perfect for reception or cashier areas",
      "Available in White and Black Colors",
    ],
    collectionHighlights: [
      "Collect Reviews Effortlessly",
      "Perfect for reception or cashier areas",
      "Available in White and Black Colors",
    ],
    specs: [
      { label: "Material", value: "Matte Black Cast Acrylic + Weighted Base" },
      { label: "Use Cases", value: "Google Reviews, Menus, Wi-Fi, Payment Links" },
      { label: "Dimensions", value: "110 × 155 mm Upright Plaque" },
      { label: "Reprogrammable", value: "Yes — update target URL anytime" },
    ],
    image: "/store/xcard-review-stand.png",
    darkVisual: "/store/xcard-review-stand.png",
    gallery: [
      "/store/xcard-review-stand.png",
      "/store/xcard-stand-detail.png",
      "/store/xcard-stand-tap-scan.png",
    ],
    featured: true,
  },
  {
    id: "cx-nfc-review-sticker",
    slug: "cx-nfc-review-sticker",
    sku: "CX-NFC-RVS",
    name: "XCard Review Card / Sticker",
    cardSubtitle: "Get reviews for your business",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    priceLkr: 3990,
    stockStatus: "in_stock",
    warranty: "2-Year Chip Warranty",
    deliveryEstimate: "1–2 business days islandwide",
    shortDescription:
      "Fixed-design NFC & QR review card or 3M adhesive sticker customized with your business logo.",
    description:
      "The Reviewy Card and Sticker come with a fixed design where you can add your business logo. The Reviewy Sticker includes a durable 3M adhesive backing, making it easy to place on tables, counters, or reception areas at your business. Both options make collecting customer reviews simple and professional.",
    highlights: [
      "Collect Reviews Effortlessly",
      "Carry with You or Stick Anywhere",
      "Comes with a durable 3M adhesive back",
    ],
    collectionHighlights: [
      "Collect Reviews Effortlessly",
      "Carry with You or Stick Anywhere",
      "Comes with a durable 3M adhesive back",
    ],
    specs: [
      { label: "Backing", value: "Genuine 3M 9448A Adhesive Sticker or PVC Card" },
      { label: "Chip", value: "NXP NTAG215 + Printed QR Code" },
      { label: "Use Cases", value: "Google Reviews, Tripadvisor, Trustpilot" },
      { label: "Compatibility", value: "Universal iOS & Android" },
    ],
    image: "/store/xcard-review-sticker.png",
    darkVisual: "/store/xcard-review-sticker.png",
    gallery: [
      "/store/xcard-review-sticker.png",
      "/store/xcard-review-google.png",
      "/store/xcard-review-tripadvisor.png",
      "/store/xcard-review-trustpilot.png",
    ],
    featured: false,
  },
  {
    id: "cx-nfc-white-stand-custom",
    slug: "cx-nfc-white-stand-custom",
    sku: "CX-NFC-WSC",
    name: "XCard White Stand (Custom)",
    cardSubtitle: "NFC Stand for any business need",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    priceLkr: 5990,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "Custom-printed white acrylic NFC + QR tabletop stand tailored to your logo and destination link.",
    description:
      "The XCard Stand is an NFC-enabled stand that lets you link any custom URL for instant access to Wi-Fi, menus, reviews, contact info, and more with just a tap or scan. It's fully customizable, available in matte white and matte black finishes.",
    highlights: [
      "Fully Customizable Design",
      "Custom Link",
      "Crisp UV-printed logo & dynamic QR code",
    ],
    collectionHighlights: [
      "Fully Customizable Design",
      "Custom Link",
    ],
    specs: [
      { label: "Material", value: "Matte White Cast Acrylic (Custom Print)" },
      { label: "Link Target", value: "Any Custom URL, Menu, Wi-Fi, or Payment Page" },
      { label: "Dimensions", value: "130 × 80 × 55 mm Upright L-Stand" },
      { label: "Reprogrammable", value: "Yes — update destination URL anytime" },
    ],
    image: "/store/xcard-white-stand-custom.png",
    darkVisual: "/store/xcard-white-stand-custom.png",
    gallery: [
      "/store/xcard-white-stand-custom.png",
      "/store/xcard-custom-stand-specs.png",
      "/store/xcard-stand-tap-scan.png",
    ],
    featured: false,
  },
  {
    id: "cx-nfc-black-stand-custom",
    slug: "cx-nfc-black-stand-custom",
    sku: "CX-NFC-BSC",
    name: "XCard Black Stand (Custom)",
    cardSubtitle: "NFC Stand for any business need",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "New",
    priceLkr: 4490,
    compareAtPriceLkr: 5990,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware Warranty",
    deliveryEstimate: "2–3 business days islandwide",
    shortDescription:
      "Custom-printed matte black acrylic NFC + QR tabletop stand tailored to any business link.",
    description:
      "The XCard Stand is an NFC-enabled stand that lets you link any custom URL for instant access to Wi-Fi, menus, reviews, contact info, and more with just a tap or scan. It's fully customizable, available in matte white and matte black finishes.",
    highlights: [
      "Fully Customizable Design",
      "Custom Link",
      "Matte Black Acrylic with Weighted Base",
    ],
    collectionHighlights: [
      "Fully Customizable Design",
      "Custom Link",
    ],
    specs: [
      { label: "Material", value: "Matte Black Cast Acrylic (Custom Print)" },
      { label: "Link Target", value: "Any Custom URL, Menu, Wi-Fi, or Payment Page" },
      { label: "Dimensions", value: "130 × 80 × 55 mm Upright L-Stand" },
      { label: "Reprogrammable", value: "Yes — update destination URL anytime" },
    ],
    image: "/store/xcard-black-stand-custom.png",
    darkVisual: "/store/xcard-black-stand-custom.png",
    gallery: [
      "/store/xcard-black-stand-custom.png",
      "/store/xcard-custom-stand-specs.png",
      "/store/xcard-stand-tap-scan.png",
    ],
    featured: false,
  },
  {
    id: "cx-nfc-team-pack",
    slug: "cx-nfc-team-pack",
    sku: "CX-NFC-TM10",
    name: "XCard Teams Bundle (10x)",
    cardSubtitle: "Corporate Team Pack",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    priceLkr: 49000,
    compareAtPriceLkr: 59000,
    stockStatus: "in_stock",
    warranty: "2-Year Warranty + 12-Month Team Portal",
    deliveryEstimate: "3–5 business days islandwide",
    shortDescription:
      "10 custom-branded NFC smart cards with centralized employee directory, analytics, and lead export.",
    description:
      "Designed for sales teams, real estate agencies, and corporate enterprises. Manage employee profiles centrally, reassign cards when staff roles change, and track tap analytics from one dashboard.",
    highlights: [
      "10 custom-branded PVC or mixed-finish NFC cards included",
      "Centralized team dashboard to lock brand templates & edit staff info",
      "Tap analytics & instant CRM/CSV lead capture export",
    ],
    collectionHighlights: ["10 Custom Branded Cards", "Central Team Dashboard"],
    specs: [
      { label: "Pack Quantity", value: "10 Custom Branded Smart Cards" },
      { label: "Management", value: "Centralized Team Admin Dashboard" },
      { label: "Analytics", value: "Tap Counts, Link Clicks & Lead Capture" },
      { label: "Onboarding", value: "Dedicated Colombo Setup Assistance" },
    ],
    image: "/store/xcard-team-pack.png",
    darkVisual: "/store/xcard-team-pack.png",
    gallery: ["/store/xcard-team-pack.png", "/store/xcard-tap-demo.jpg"],
    featured: false,
  },
  {
    id: "cx-nfc-white-bundle",
    slug: "cx-nfc-white-bundle",
    sku: "CX-NFC-BND-WHT",
    name: "XCard White Stand + Classic White Bundle",
    cardSubtitle: "Custom White NFC Stand + Classic White XCard",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Hot",
    priceLkr: 5550,
    compareAtPriceLkr: 10480,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware & Chip Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Bundle offer: XCard White Stand (Custom) + Classic White XCard Smart Business Card — Save 47%.",
    description:
      "Get the XCard White Stand (Custom) for your counter or desk together with the Classic White XCard Smart Business Card in one value bundle. Includes a personal XCard digital profile, instant NFC tap, and dynamic QR backup.",
    highlights: [
      "1 × XCard White Stand (Custom) — NFC Stand for any business need",
      "1 × Classic White XCard — Smart Business Card (Matte White PVC)",
      "Save 47% compared to buying separately · Islandwide delivery",
    ],
    collectionHighlights: [
      "White Custom NFC Stand + Classic White Card",
      "Save 47% Bundle Offer",
    ],
    specs: [
      { label: "Included Stand", value: "XCard White Stand (Custom)" },
      { label: "Included Card", value: "Classic White XCard (PVC)" },
      { label: "Compatibility", value: "iPhone & Android (No App Needed)" },
      { label: "Savings", value: "47% Off Combined Price" },
    ],
    image: "/store/xcard-white-stand-custom-light.png",
    darkVisual: "/store/xcard-white-stand-custom.png",
    gallery: [
      "/store/xcard-white-stand-custom-light.png",
      "/store/xcard-classic-white-light.png",
    ],
    featured: true,
  },
  {
    id: "cx-nfc-black-bundle",
    slug: "cx-nfc-black-bundle",
    sku: "CX-NFC-BND-BLK",
    name: "XCard Black Stand + Classic Black Bundle",
    cardSubtitle: "Custom Black NFC Stand + Classic Black XCard",
    brand: "CreativeX Identity",
    categorySlug: "nfc-business-cards",
    featuredGroup: "nfc",
    badge: "Hot",
    priceLkr: 7250,
    compareAtPriceLkr: 10980,
    stockStatus: "in_stock",
    warranty: "2-Year Hardware & Chip Warranty",
    deliveryEstimate: "1–3 business days islandwide",
    shortDescription:
      "Bundle offer: XCard Black Stand (Custom) + Classic Black XCard Smart Business Card — Save 34%.",
    description:
      "Get the XCard Black Stand (Custom) for your reception or counter together with the Classic Black XCard Smart Business Card in one sleek monochrome bundle. Includes a personal XCard digital profile, instant NFC tap, and dynamic QR backup.",
    highlights: [
      "1 × XCard Black Stand (Custom) — NFC Stand for any business need",
      "1 × Classic Black XCard — Smart Business Card (Matte Black PVC)",
      "Save 34% compared to buying separately · Islandwide delivery",
    ],
    collectionHighlights: [
      "Black Custom NFC Stand + Classic Black Card",
      "Save 34% Bundle Offer",
    ],
    specs: [
      { label: "Included Stand", value: "XCard Black Stand (Custom)" },
      { label: "Included Card", value: "Classic Black XCard (Matte PVC)" },
      { label: "Compatibility", value: "iPhone & Android (No App Needed)" },
      { label: "Savings", value: "34% Off Combined Price" },
    ],
    image: "/store/xcard-black-stand-custom-light.png",
    darkVisual: "/store/xcard-black-stand-custom.png",
    gallery: [
      "/store/xcard-black-stand-custom-light.png",
      "/store/xcard-classic-black-light.png",
    ],
    featured: true,
  },
];

let _clientCatalogReady = false;

export function markClientCatalogReady(): void {
  _clientCatalogReady = true;
}

export function getAllProducts(includeHidden = false): StoreProduct[] {
  let list: StoreProduct[] = STORE_PRODUCTS;
  if (typeof window !== "undefined" && _clientCatalogReady) {
    try {
      const raw = window.localStorage.getItem("cx_admin_store_products_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const stored = parsed as StoreProduct[];
          const staticById = new Map(STORE_PRODUCTS.map((p) => [p.id, p]));
          const legacyDescriptions = new Set([
            "Minimalist matte white ISO PVC card engineered for immediate professional networking. Features your name and role on the front with a high-contrast dynamic QR code on the reverse.",
            "Executive matte black PVC smart card designed for clean monochrome impact. Tap once to share your CreativeX digital profile or scan the reverse QR code.",
            "Replace hundreds of disposable paper cards with one waterproof, scratch-resistant PVC smart card tailored to your exact brand guidelines and CreativeX digital profile.",
          ]);
          const mergedStored = stored.map((p) => {
            const fresh = staticById.get(p.id);
            if (fresh && legacyDescriptions.has(p.description)) {
              return {
                ...p,
                description: fresh.description,
                highlights: fresh.highlights,
                collectionHighlights: fresh.collectionHighlights,
              };
            }
            return p;
          });
          const storedIds = new Set(mergedStored.map((p) => p.id));
          const missingStatic = STORE_PRODUCTS.filter((p) => !storedIds.has(p.id));
          list = [...mergedStored, ...missingStatic];
        }
      }
    } catch {
      // ignore invalid storage
    }
  }
  if (includeHidden) return list;
  const hiddenCategorySlugs = new Set(
    getAllCategories(true)
      .filter((c) => c.hidden)
      .map((c) => c.slug)
  );
  return list.filter(
    (p) => !p.hidden && !hiddenCategorySlugs.has(p.categorySlug)
  );
}

export function getFeaturedProducts(
  group: FeaturedFilterGroup = "all"
): StoreProduct[] {
  const all = getAllProducts();
  const featured = all.filter(
    (p) => p.featured && p.categorySlug !== "nfc-business-cards"
  );
  if (group === "all") return featured;
  return all.filter((p) => p.featuredGroup === group);
}

export function getProductBySlug(slug: string): StoreProduct | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getProductById(id: string): StoreProduct | undefined {
  return getAllProducts().find((p) => p.id === id);
}

export function getAllCategories(includeHidden = false): StoreCategory[] {
  let list: StoreCategory[] = STORE_CATEGORIES;
  if (typeof window !== "undefined" && _clientCatalogReady) {
    try {
      const raw = window.localStorage.getItem("cx_admin_store_categories_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = parsed as StoreCategory[];
        }
      }
    } catch {
      // ignore invalid storage
    }
  }
  return includeHidden ? list : list.filter((c) => !c.hidden);
}

export function getCategoryBySlug(slug: string): StoreCategory | undefined {
  return getAllCategories(true).find((c) => c.slug === slug);
}

export function getProductsByCategory(categorySlug: string): StoreProduct[] {
  return getAllProducts().filter((p) => p.categorySlug === categorySlug);
}

export function getAllBrands(): string[] {
  return Array.from(
    new Set(
      getAllProducts()
        .filter((p) => p.categorySlug !== "nfc-business-cards")
        .map((p) => p.brand)
    )
  ).sort();
}

export function getRelatedProducts(
  product: StoreProduct,
  limit = 4
): StoreProduct[] {
  const all = getAllProducts();
  const sameCategory = all.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const sameGroup = all.filter(
    (p) =>
      p.id !== product.id &&
      p.categorySlug !== product.categorySlug &&
      p.featuredGroup === product.featuredGroup
  );
  const fallback = all.filter(
    (p) =>
      p.id !== product.id &&
      p.categorySlug !== product.categorySlug &&
      p.featuredGroup !== product.featuredGroup
  );
  return [...sameCategory, ...sameGroup, ...fallback].slice(0, limit);
}

export type CatalogSort = "featured" | "price-asc" | "price-desc" | "newest";

export interface CatalogFilterParams {
  q?: string;
  category?: string;
  brand?: string;
  badge?: string;
  sort?: CatalogSort;
  inStockOnly?: boolean;
  includeNfc?: boolean;
}

export function searchAndFilterProducts(
  params: CatalogFilterParams
): StoreProduct[] {
  const query = (params.q ?? "").trim().toLowerCase();
  const category = (params.category ?? "").trim();
  const brand = (params.brand ?? "").trim();
  const badge = (params.badge ?? "").trim().toLowerCase();

  const filtered = getAllProducts().filter((product) => {
    if (!params.includeNfc && product.categorySlug === "nfc-business-cards") {
      return false;
    }
    if (category && product.categorySlug !== category) return false;
    if (brand && product.brand !== brand) return false;
    if (badge && (product.badge ?? "").toLowerCase() !== badge) return false;
    if (params.inStockOnly && product.stockStatus === "pre_order") return false;
    if (query) {
      const catName =
        getCategoryBySlug(product.categorySlug)?.name.toLowerCase() ?? "";
      const haystack = [
        product.name,
        product.brand,
        product.sku,
        product.shortDescription,
        catName,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (params.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.priceLkr - b.priceLkr);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.priceLkr - a.priceLkr);
      break;
    case "newest":
      sorted.sort((a, b) => {
        const aNew = a.badge === "New" ? 1 : 0;
        const bNew = b.badge === "New" ? 1 : 0;
        return bNew - aNew;
      });
      break;
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}
