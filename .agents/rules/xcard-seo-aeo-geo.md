---
trigger: model_decision
description: "Apply SEO, AEO, and GEO standards whenever creating or editing Creative Store / XCard pages, metadata, product schemas, robots.txt, or llms.txt."
---

# XCard (Creative Store) SEO, AEO & GEO Rules

## Entity & Brand Consistency
- Canonical entity string: "XCard by Creative Store (a product of CreativeX Technology (Pvt) Ltd, Colombo, Sri Lanka)".
- Always display prices in LKR with one-time hardware fee vs. free lifetime base profile clearly separated.
- Target Sri Lankan buyer intent ("NFC business card Sri Lanka", "NFC visiting card", "Google review stand Sri Lanka", island-wide delivery).

## Technical SEO
- All product, category, comparison, and B2B pages MUST render full semantic HTML server-side (SSR/SSG) — never hide core copy, prices, or headings behind client-side-only JS.
- Use clean URL slugs (e.g., `/xcard/nfc-business-card-sri-lanka`, `/xcard/google-review-stand`, `/xcard/for-teams`).
- Include unique `<title>` (≤60 chars), `<meta name="description">` (≤155 chars), canonical URL, and OpenGraph tags on every route.

## AEO (Answer Engine Optimization)
- On product and guide pages, add question-phrased `<h2>`/`<h3>` headings followed immediately by a 40–60 word direct factual "Answer Capsule" paragraph (no fluff).
- Output valid JSON-LD `<script type="application/ld+json">` with `Product` + `Offer` (`priceCurrency: "LKR"`, `availability`, `areaServed: "Sri Lanka"`) and `FAQPage` schema on every product page, plus `Organization` with `sameAs` links site-wide.

## GEO (Generative Engine Optimization)
- Maintain `/public/llms.txt` in clean Markdown summarizing all XCard SKUs, exact LKR prices, materials (PVC, Metal, Wood), delivery SLAs, team minimums, and WhatsApp/CRM integrations (OmniConnect / Smart BIZZ).
- Ensure `/public/robots.txt` explicitly allows `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, and `Google-Extended` on public catalog and guide routes.
