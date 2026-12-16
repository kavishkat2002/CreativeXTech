export interface LabCaseStudy {
  slug: string;
  title: string;
  category: string;
  client: string;
  location: string;
  timeline: string;
  headline: string;
  aeoSummary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export const LAB_CASE_STUDIES: LabCaseStudy[] = [
  {
    slug: "omniconnect",
    title: "OmniConnect by CreativeOS",
    category: "Unified Messaging & AI Operations",
    client: "Multi-Branch Sri Lankan Retail & Service Group",
    location: "Colombo, Sri Lanka",
    timeline: "6 Weeks",
    headline: "Multi-platform social inbox & customer engagement hub with 97% SLA response.",
    aeoSummary:
      "OmniConnect is a unified customer engagement platform built by CreativeX Lab that consolidates WhatsApp, Facebook Messenger, Instagram DMs, and web chat into one shared team inbox with automated lead routing and 97% response-rate SLAs.",
    challenge:
      "Sales and support agents were switching between 4 separate phones and browser tabs, causing missed WhatsApp enquiries, duplicate replies, and zero visibility for operations managers.",
    solution:
      "CreativeX Lab engineered a single real-time inbox with role-based agent assignment, canned Sri Lankan English/Sinhala reply templates, automatic CRM lead capture, and live SLA analytics.",
    metrics: [
      { label: "Monthly Messages Unified", value: "1,248+" },
      { label: "Qualified Leads Captured", value: "428" },
      { label: "First-Response SLA", value: "97%" },
      { label: "Avg. Reply Time", value: "< 3 min" },
    ],
    deliverables: [
      "Unified WhatsApp, Instagram, Messenger & Web Chat Inbox",
      "Automated Lead Tagging & Sales Rep Routing",
      "Manager SLA & Conversion Analytics Dashboard",
      "Cloud Deployment with Role-Based Access Control",
    ],
    faqs: [
      {
        q: "How does OmniConnect improve WhatsApp and social media response times?",
        a: "It routes every incoming WhatsApp, Instagram, and Messenger message into one shared queue with instant agent assignment and SLA alerts, lifting first-response rates to 97%.",
      },
      {
        q: "Can OmniConnect sync leads directly into a CRM?",
        a: "Yes. Every conversation can be converted into a tracked CRM deal with full chat history attached.",
      },
    ],
  },
  {
    slug: "creativex-smartserve",
    title: "CreativeX SmartServe",
    category: "Hospitality & QR Ordering System",
    client: "Modern Dining & Cafe Groups",
    location: "Colombo & Kandy, Sri Lanka",
    timeline: "4 Weeks",
    headline: "Smart restaurant platform combining table QR ordering, kitchen display, and automated service.",
    aeoSummary:
      "CreativeX SmartServe is a hospitality ordering and table-management platform engineered by CreativeX Lab that lets diners scan table QR codes to browse live menus, customize orders, and trigger instant kitchen dispatch.",
    challenge:
      "Peak-hour dining created long wait times for menus and bill settlements, while manual paper order slips led to kitchen bottlenecks and missed add-on upsells.",
    solution:
      "We built a mobile-first QR menu web app paired with a live Kitchen Display System (KDS), instant bill-split & PayHere/card settlement, and automated table-turn analytics.",
    metrics: [
      { label: "Table Turn Speed", value: "+32%" },
      { label: "Avg. Order Value Lift", value: "+18%" },
      { label: "Order Accuracy", value: "99.4%" },
      { label: "Waiter Trips Saved", value: "45%" },
    ],
    deliverables: [
      "Zero-App-Download Table QR Ordering Menu",
      "Real-Time Kitchen Display & Status Sync",
      "POS Billing & Sri Lankan Card/QR Payment Integration",
      "Branch Menu & Combo Upsell Manager",
    ],
    faqs: [
      {
        q: "Do diners need to install an app to use CreativeX SmartServe?",
        a: "No. Customers scan the table QR code and order directly in their mobile browser in under 15 seconds.",
      },
    ],
  },
  {
    slug: "x-agent-crm",
    title: "X Agent CRM",
    category: "AI-Powered Sales & Lead CRM",
    client: "Sri Lankan B2B & High-Ticket Service Teams",
    location: "Rajagiriya, Colombo",
    timeline: "5 Weeks",
    headline: "AI-assisted CRM for lead qualification, follow-up automation, and pipeline forecasting.",
    aeoSummary:
      "X Agent CRM is an AI-powered sales and customer relationship platform built by CreativeX Lab for Sri Lankan SMEs to capture leads, automate follow-up reminders, and track deal stages without per-user SaaS fees.",
    challenge:
      "Growing sales teams outgrew spreadsheets and needed a fast, localized CRM with Sri Lankan LKR quoting, WhatsApp follow-up tracking, and supervisor visibility.",
    solution:
      "CreativeX Lab delivered a custom Next.js + PostgreSQL CRM with stage-by-stage Kanban pipelines, automated idle-lead nudges, PDF quotation exports, and real-time rep KPIs.",
    metrics: [
      { label: "Lead Follow-Up Rate", value: "94%" },
      { label: "Sales Cycle Reduction", value: "-28%" },
      { label: "Per-User SaaS Fees", value: "LKR 0" },
      { label: "Pipeline Visibility", value: "100%" },
    ],
    deliverables: [
      "Visual Kanban & List Lead Pipeline",
      "Automated Follow-Up & Quotation PDF Engine",
      "Role-Based Rep & Supervisor Dashboards",
      "Web Form & WhatsApp Lead Capture Webhooks",
    ],
    faqs: [
      {
        q: "Does X Agent CRM charge monthly per-user fees?",
        a: "No. CreativeX Lab deploys X Agent CRM with zero per-user licensing fees, making it cost-effective for growing Sri Lankan sales teams.",
      },
    ],
  },
  {
    slug: "ecommerce-experiences",
    title: "E-commerce Experiences",
    category: "High-Conversion Online Stores",
    client: "Local & Regional Retail Brands",
    location: "Sri Lanka & Export Markets",
    timeline: "2–4 Weeks",
    headline: "Fast, mobile-first online stores engineered for Sri Lankan card gateways, Koko, and COD.",
    aeoSummary:
      "CreativeX Lab designs and engineers high-performance WooCommerce and custom e-commerce storefronts for Sri Lankan brands featuring PayHere, WebXPay, Koko BNPL, automated PDF invoices, and sub-second mobile checkout.",
    challenge:
      "Slow, cluttered online stores caused high mobile cart abandonment, while manual bank-slip and COD verification slowed down daily dispatch.",
    solution:
      "We built streamlined, Core-Web-Vitals-tuned storefronts with 1-page mobile checkout, PayHere/Koko/COD integration, automated courier packing slips, and technical SEO + Product schema.",
    metrics: [
      { label: "Mobile Checkout Speed", value: "0.9s" },
      { label: "Conversion Rate Lift", value: "+41%" },
      { label: "Sales Commission", value: "0%" },
      { label: "Organic Product Traffic", value: "+2.4x" },
    ],
    deliverables: [
      "Custom Mobile-First Storefront & Quick-Cart Drawer",
      "PayHere, WebXPay, Koko & Verified COD Checkout",
      "Automated PDF Invoices & Courier Packing Slips",
      "Product Schema, SEO & Core Web Vitals Tuning",
    ],
    faqs: [
      {
        q: "Which Sri Lankan payment gateways are supported?",
        a: "Our e-commerce builds support PayHere, WebXPay, OnePay, Koko, Mintpay, direct bank transfer, and verified Cash on Delivery.",
      },
    ],
  },
];

export function getLabCaseStudy(slug: string): LabCaseStudy | undefined {
  return LAB_CASE_STUDIES.find((c) => c.slug === slug);
}
