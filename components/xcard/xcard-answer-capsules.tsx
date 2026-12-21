/**
 * Server-rendered AEO "Answer Capsule" Q&A section for XCard by Creative Store.
 * Always rendered in initial HTML (never hidden behind collapsed JS state) so
 * search engines, Google Featured Snippets, and AI answer engines can extract
 * direct, factual 40–60 word answers.
 */

export interface AnswerCapsule {
  question: string;
  answer: string;
}

export const XCARD_ANSWER_CAPSULES: AnswerCapsule[] = [
  {
    question: "How much does an XCard NFC business card cost in Sri Lanka?",
    answer:
      "XCard by Creative Store (a product of CreativeX Technology (Pvt) Ltd, Colombo, Sri Lanka) starts at a one-time hardware fee of LKR 3,590 for Classic White PVC, LKR 3,990 for Classic Black PVC, LKR 5,900 for Custom Branded PVC, LKR 7,190 for Natural Bamboo, and LKR 12,500 for Matte Obsidian Metal. Every card includes a free lifetime base digital profile with zero monthly subscription fees.",
  },
  {
    question: "Does the other person need an app to scan an XCard NFC visiting card?",
    answer:
      "No. Recipients do not need to install any mobile app or own an XCard to receive your contact details. Tapping your XCard against their smartphone—or scanning the built-in backup QR code—opens your digital profile directly in Safari or Chrome, where they can save your vCard, WhatsApp, email, and social links in one click.",
  },
  {
    question: "Which iPhones and Android smartphones are compatible with XCard?",
    answer:
      "XCard works natively with all NFC-enabled Android smartphones (including Samsung, Xiaomi, Redmi, Pixel, and OnePlus) and all iPhones from iPhone 7 / iOS 13 onwards (with background tap reading on iPhone XS and newer). For older phones or devices with NFC disabled, every XCard includes a precision-printed or laser-etched backup QR code on the reverse side.",
  },
  {
    question: "How fast is XCard island-wide delivery across Sri Lanka?",
    answer:
      "All XCard NFC business cards and Google Review Stands are produced and dispatched from Colombo, Sri Lanka. Standard island-wide delivery takes 1–3 business days for Classic PVC, Custom Branded PVC, Natural Bamboo, and Review Stands, and 2–3 business days for custom laser-etched Matte Obsidian Metal cards, covering Colombo, Kandy, Galle, Negombo, and nationwide addresses.",
  },
  {
    question: "How do XCard Google Review Stands work for Sri Lankan businesses?",
    answer:
      "XCard Google Review Stands (LKR 3,490 for Black, LKR 4,990 for White, and LKR 3,990 for 3M Review Stickers) use an embedded NFC chip and backup QR code linked directly to your Google Business Profile review URL. Placed at reception desks or cafe counters, customers tap once to leave a verified review with zero monthly fees.",
  },
  {
    question: "How does XCard for Teams support corporate cards and CRM workflows?",
    answer:
      "XCard for Teams (minimum 5 cards; 10-card bundle from LKR 49,000 one-time) provides a centralized admin dashboard to update employee details, track tap analytics, and reassign cards to new hires with zero reprints. Custom enterprise deployments can connect lead capture into CreativeX's OmniConnect and Smart BIZZ WhatsApp/CRM workflows.",
    // TODO: Confirm exact OmniConnect / Smart BIZZ webhook tier pricing and SLA details if offered as a paid add-on.
  },
];

export function XCardAnswerCapsules() {
  return (
    <section
      aria-labelledby="xcard-aeo-heading"
      className="border-t border-white/10 bg-[#0b0c0b] px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Quick Answers · XCard Sri Lanka
          </p>
          <h2
            id="xcard-aeo-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Everything You Need to Know About XCard NFC Business Cards in Sri Lanka
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            XCard by Creative Store (a product of CreativeX Technology (Pvt) Ltd, Colombo, Sri Lanka) — transparent LKR hardware pricing, lifetime free base profile, and island-wide delivery.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {XCARD_ANSWER_CAPSULES.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-6 transition-colors hover:border-white/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold leading-snug text-white transition-colors group-hover:text-emerald-400">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg leading-none text-zinc-400 transition-transform duration-200 group-open:rotate-45 group-open:text-emerald-400"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-zinc-300">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
