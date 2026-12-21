import type { LabFaqItem } from "@/lib/lab-seo";

export const ECOMMERCE_FAQS: Array<LabFaqItem & { id: string }> = [
  {
    id: "q1",
    question: "Q1: Can I manage products, inventory, and orders myself?",
    answer:
      "Yes. Every store includes a clean, intuitive store admin dashboard where your team can add or edit products, update stock levels, run discount codes, print invoices/packing slips, and update order statuses from desktop or phone — plus a guided handover session from CreativeX Lab.",
  },
  {
    id: "q2",
    question: "Q2: How do shipping and delivery fee calculations work?",
    answer:
      "We configure flexible shipping rules tailored to Sri Lankan and international logistics — including flat-rate islandwide delivery, Colombo vs. outstation district-wise rates, weight-based courier slabs, free-shipping cart thresholds, and local in-store pickup.",
  },
  {
    id: "q3",
    question: "Q3: Which payment gateways and checkout methods do you support?",
    answer:
      "We integrate Sri Lankan card and wallet gateways (PayHere, WebXPay, OnePay), Buy-Now-Pay-Later options (Koko, Mintpay), direct bank transfer with slip upload, Cash on Delivery (with COD verification controls), and international Stripe/PayPal gateways where applicable.",
  },
  {
    id: "q4",
    question: "Q4: Does CreativeX Lab charge any monthly commission on our sales?",
    answer:
      "Zero commission. You keep 100% of your store revenue (aside from standard processing fees charged directly by your chosen bank or payment gateway). You retain full ownership of your domain, product catalog, and customer database.",
  },
  {
    id: "q5",
    question: "Q5: Can we upgrade our store later with SMS alerts, courier APIs, or ERP sync?",
    answer:
      "Absolutely. Every CreativeX Lab e-commerce build uses modular architecture so you can start on Store Launch or Commerce Growth and add automated SMS notifications, domestic courier waybill APIs, POS/ERP inventory sync, or multi-currency checkout as order volume grows.",
  },
];

export const HOSTING_FAQS: Array<LabFaqItem & { id: string }> = [
  {
    id: "hq1",
    question: "Q1: Is 1st-year hosting really free when CreativeX Lab builds our website?",
    answer:
      "Yes. Every standard website built by CreativeX Lab includes our Cloud Launch Hosting plan (LKR 9,500/yr value) free for the first 12 months — complete with free SSL, business email, and weekly cloud backups. From year two onward, it renews transparently at the published annual rate.",
  },
  {
    id: "hq2",
    question: "Q2: Why do you host in Singapore and USA data centers for Sri Lankan websites?",
    answer:
      "Singapore Tier-3+ cloud nodes deliver ~35–45 ms sub-regional network latency to Sri Lankan ISPs (Dialog, SLT Fibre, Mobitel, Hutch) with superior international submarine cable redundancy, while USA nodes serve North American and European audiences with 99.9% uptime.",
  },
  {
    id: "hq3",
    question: "Q3: Which plan is recommended for WooCommerce online stores or LMS portals?",
    answer:
      "For corporate sites, blogs, and landing pages, Cloud Launch (LKR 9,500/yr) or Cloud Growth (LKR 14,500/yr with NVMe storage & daily backups) is ideal. For active WooCommerce stores, multi-instructor LMS academies, or high-concurrency traffic, we recommend Cloud Scale (LKR 26,500/yr) with 4 GB RAM and 2 vCPU cores.",
  },
  {
    id: "hq4",
    question: "Q4: Can CreativeX Lab migrate our existing WordPress website without downtime?",
    answer:
      "Yes. Our engineering team handles full zero-downtime migration — files, database, SSL certificates, DNS cutover, and business email routing — and verifies site performance before switching live traffic.",
  },
  {
    id: "hq5",
    question: "Q5: Can we upgrade from Cloud Launch to Cloud Growth or Cloud Scale anytime?",
    answer:
      "Anytime. Upgrades happen seamlessly in place without rebuilding your site or changing DNS — you simply pay the pro-rated difference for the remaining billing period.",
  },
];

export const SEO_FAQS: Array<LabFaqItem & { id: string }> = [
  {
    id: "sf1",
    question: "Q1: What is the difference between SEO and AEO (Answer Engine Optimization)?",
    answer:
      "Traditional SEO helps your pages rank in Google's classic search results and Google Maps. AEO structures your site's facts, entities, schema markup, and concise Q&A sections so AI systems — including Google AI Overviews, ChatGPT Search, and Perplexity — cite and recommend your business directly when buyers ask questions.",
  },
  {
    id: "sf2",
    question: "Q2: How soon will we see measurable ranking and traffic improvements?",
    answer:
      "Technical fixes, Google Business Profile improvements, and indexing pushes typically show early impression and long-tail ranking movement within 3–6 weeks. Competitive commercial keywords and compounding organic lead flow build momentum across months 3–6 and compound steadily over our 12-month roadmap.",
  },
  {
    id: "sf3",
    question: "Q3: Should we choose a One-Time SEO Setup or a Monthly SEO + AEO Plan?",
    answer:
      "Choose a One-Time Setup (LKR 22,500 or LKR 42,500) if you just launched a site and want clean technical foundations, Google Maps presence, and proper indexing. Choose a Monthly Plan when you want ongoing content production, authority link building, AEO answer expansion, and continuous ranking growth ahead of competitors.",
  },
  {
    id: "sf4",
    question: "Q4: How does the 90-Day Measurable Growth Guarantee work?",
    answer:
      "We establish transparent Google Search Console and ranking benchmarks on day one. If an active retainer sees zero measurable ranking, technical health, and organic impression progress within the first 90 days despite approved implementations, we provide a 50% service credit (and full unused-month cancellation flexibility on annual plans).",
  },
  {
    id: "sf5",
    question: "Q5: Do you work on WordPress, WooCommerce, Shopify, and custom Next.js sites?",
    answer:
      "Yes. Because CreativeX Lab is a full-stack engineering studio, our team implements technical SEO, Core Web Vitals fixes, and JSON-LD schema directly in WordPress, WooCommerce, Shopify, Laravel, or custom Next.js/React codebases — without waiting on third-party developers.",
  },
];

export const MAINTENANCE_FAQS: Array<LabFaqItem & { id: string }> = [
  {
    id: "m1",
    question: "Q1: My site is already hacked. Can you fix it?",
    answer:
      "Yes. Our Hacked Site Recovery (LKR 18,500 one-time) removes malware, backdoors, and spam injections, patches the entry point, restores clean files, and requests Google blacklist removal — typically within 24–48 hours. Enterprise Guard clients get this included free.",
  },
  {
    id: "m2",
    question: "Q2: Do these security measures slow down my site?",
    answer:
      "No. We use lightweight server-level and Cloudflare edge rules instead of heavy plugins, and every plan includes performance checks. Most clients see faster load times after hardening because bot traffic is blocked before it reaches your server.",
  },
  {
    id: "m3",
    question: "Q3: What is 2FA and why do I need it?",
    answer:
      "Two-Factor Authentication requires a second code (from an app or SMS) in addition to your password. It blocks over 99% of automated account takeover attempts, even if a password is leaked.",
  },
  {
    id: "m4",
    question: "Q4: Do unused content edit hours roll over?",
    answer:
      "Unused hours roll over for one month on annual plans. Larger feature work beyond your included hours is quoted separately at a discounted client rate.",
  },
  {
    id: "m5",
    question: "Q5: Can you maintain a website CreativeX Lab didn't build?",
    answer:
      "Absolutely. We start with a free health and security audit, fix any critical issues, then onboard your site onto the plan that fits — WordPress, WooCommerce, Shopify, or custom Next.js/Laravel.",
  },
];

export const BUSINESS_SYSTEMS_FAQS: Array<LabFaqItem & { id: string }> = [
  {
    id: "bs1",
    question: "Q1: Do we have to pay monthly per-user SaaS fees?",
    answer:
      "No. Unlike foreign SaaS tools that charge USD 15–40 per user every month, CreativeX Lab builds your system as a one-time project with zero per-user licensing fees. You only pay standard annual cloud hosting.",
  },
  {
    id: "bs2",
    question: "Q2: Can you migrate our existing Excel sheets and customer lists?",
    answer:
      "Yes. We clean and import your existing Excel/CSV customer records, product catalogs, and opening stock balances so your team starts with live data on day one.",
  },
  {
    id: "bs3",
    question: "Q3: Can the system connect to our website, WooCommerce store, or WhatsApp?",
    answer:
      "Yes. Website enquiries and online store orders can flow directly into your CRM or inventory dashboard, and customers can receive automated WhatsApp or SMS order/appointment updates.",
  },
  {
    id: "bs4",
    question: "Q4: Can we start with one module and add more later?",
    answer:
      "Absolutely. Many Sri Lankan SMEs start with SME Starter System (LKR 95,000) for CRM or Inventory, then add HR/Attendance, multi-branch stock, or accounting exports as the company grows.",
  },
];
