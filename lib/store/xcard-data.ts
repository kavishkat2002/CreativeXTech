export interface XCardFaqItem {
  q: string;
  a: string;
  bullets?: string[];
  outro?: string;
}

export const XCARD_FAQS: XCardFaqItem[] = [
  {
    q: "What is XCard?",
    a: "XCard is CreativeX Technology's smart NFC & QR digital business card engineered to last a lifetime. One physical card lets you share contact details, social profiles, portfolios, and company links instantly.",
  },
  {
    q: "Does the other person need an app or an XCard to receive my details?",
    a: "No. Recipients do not need any special app or card. When you tap or scan, your digital profile opens directly in their phone's web browser where they can save your contact in one click.",
  },
  {
    q: "Which smartphones are compatible with XCard?",
    a: "XCard works seamlessly with all NFC-enabled Android smartphones and all iPhones from iPhone 7 / iOS 13 onwards. Older phones without NFC can scan the built-in backup QR code on the back of your card.",
  },
  {
    q: "Can I update my contact information after ordering?",
    a: "Yes. You can update your phone number, email, job title, company details, and links anytime in real time without changing or reprinting your physical XCard.",
  },
  {
    q: "How fast is customization and delivery in Sri Lanka?",
    a: "Custom PVC and Bamboo XCards typically ship within 1–3 business days islandwide, while custom laser-etched Matte Obsidian Metal cards dispatch within 2–3 business days from Colombo.",
  },
  {
    q: "Are there any monthly subscription fees for XCard or Review Stands?",
    a: "No. Standard XCard digital profiles and Google Review Stands have zero mandatory monthly subscription fees. You pay once for the physical card or stand and update your links, phone numbers, and company details anytime.",
  },
  {
    q: "Which XCard material should I choose — Classic PVC, Custom PVC, Bamboo, or Metal?",
    a: "Choose Classic White or Black PVC (from LKR 3,590) for fast everyday networking, Custom Branded PVC (LKR 5,900) for full-color company branding, Natural Laser Bamboo (LKR 7,190) for eco-conscious brands, or Matte Obsidian Metal (LKR 12,500) for executives.",
  },
  {
    q: "How does XCard compare to traditional paper business cards in Sri Lanka?",
    a: "One reusable XCard replaces hundreds of disposable paper cards, updates contact details in real time without reprinting, and saves your vCard straight into a client's iPhone or Android contacts in a single tap.",
  },
];

export const XCARD_TEAMS_FAQS: XCardFaqItem[] = [
  {
    q: "Why should I choose XCard for Teams instead of a regular XCard?",
    a: "XCard for Teams is designed for businesses and teams that need easy management of smart business cards. With it, you can:",
    bullets: [
      "Manage and update all team cards from one simple dashboard.",
      "Change employee details anytime without needing to reprint cards.",
      "Ensure consistent branding across all cards.",
      "Track card usage with real-time analytics.",
      "Assign roles and control access for team members.",
      "Use eco-friendly cards that help reduce paper waste.",
      "Order a minimum of 5 cards, perfect for teams.",
    ],
    outro: "XCard for Teams helps your business connect smarter and stay organized.",
  },
  {
    q: "Can we customize the XCard for Teams Card design?",
    a: "Yes. Every physical XCard can carry your exact brand colors, company logo, typography, and layout, paired with matching corporate digital profile templates locked centrally by your admin.",
  },
  {
    q: "What materials are available for XCard for Teams Cards?",
    a: "Teams can choose Standard Gloss PVC, Signature Matte PVC, Eco-Friendly Laser Bamboo, or Brushed Metal Stainless Steel — or mix finishes across executives, sales reps, and field staff.",
  },
  {
    q: "Can we reuse XCard for Teams Cards when employees leave?",
    a: "Yes. Simply unassign the card from the former employee in your XCard Teams dashboard and reassign it to a new team member in seconds — zero reprinting cost or card waste.",
  },
  {
    q: "Can we request customizations for the XCard for Teams solution?",
    a: "Yes. CreativeX builds custom CRM webhooks, directory sync, role hierarchies, custom domain hosting, and white-label team workflows tailored for your organization.",
  },
];

export const XCARD_CUSTOM_SOLUTIONS_FAQS: XCardFaqItem[] = [
  {
    q: "Do I need technical knowledge to start a custom NFC project?",
    a: "No. Just tell us what you want to happen when a customer, guest, or student taps — our team handles the hardware, printing, programming, and setup end to end.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "Custom cards and badges start from 25 units, and custom-branded wristbands or smart stickers start from 100 units. We can also prepare a working sample first.",
  },
  {
    q: "Can it connect with our existing website, POS, or software?",
    a: "Yes. Every NFC product can open any web link, digital menu, check-in page, or connect directly with your existing POS, hotel, school, or CRM system.",
  },
  {
    q: "How fast can we receive a sample and full order?",
    a: "Working branded samples are typically ready within 5–7 business days, with fast islandwide delivery across Sri Lanka and international shipping available.",
  },
];
