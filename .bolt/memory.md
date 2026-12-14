# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel. Hotel website for "Sharma Hotel Chail Inn" (Chail, Himachal Pradesh) — marketing/booking-oriented site for hotel guests.
- Pages: Home, About, Rooms, Dining, Facilities, Gallery, Chail, Blog, Contact — separate routes with substantial content, testimonials, booking CTAs.
- Booking flow relies on `#booking` anchors/sections and WhatsApp/Call contact actions.
- Brand renamed site-wide to "Sharma Hotel Chail Inn" — including navbar/footer.
- Domain: `www.sharmahotelchailinn.com` — canonical links, sitemap, robots.txt all point there.
- Primary goal: rank for "best hotel in Chail" and drive organic traffic; SEO is the owner's top priority, alongside UI polish.

## Brand personality & voice

- Warm, hospitable, "premium hotel" feel; owner communicates in casual Hinglish but site copy is customer-facing hotel language.
- Owner repeatedly pushes for a "premium/luxury" first impression; values motion-rich UX and mobile polish.

## Visual design & UX direction

- **Premium theme (token-based, central theme file):** deep warm charcoal (espresso) + champagne gold + soft ivory. Theme applies site-wide via tokens; palette tweaks are one-line token changes.
- Typography: Playfair Display for headings.
- Cards: larger rounded corners + resting shadows. Booking form styled as rounded card; inputs rounded with gold focus glow; WhatsApp send button rounded pill with hover lift.
- Hero: 4-photo cross-fade slideshow, gold dot indicators, gold shimmer title, gold gradient button hover; gold marquee strip after hero.
- Scroll: reveal animations, hover gold glow + title slide on cards, parallax touches; grain texture on footer/welcome sections, pulsing golden glow at footer top, slow zoom-in on page heroes with gradient merge.
- PageHero + SectionHeading components; Navbar floating glass-blur pill with gold pill Book button; real WhatsApp/Call icons across hero, floating actions, mobile bottom bar, footer, navbar menu.
- Blog FAQs render as expand/collapse accordions with FAQ structured data (targeting "People Also Ask").
- **UI/UX polish pass (latest):** floating WhatsApp button locked to a dedicated highest-priority z-index layer, verified above all content on desktop and mobile; hero CTAs stack full-width and touch-friendly on mobile; page content clears the sticky mobile bar (safe-area aware); tablet breakpoint moved to `xl` so navbar uses clean menu mode instead of force-fit; shared button, spacing, focus-state, overflow and touch-interaction polish applied site-wide. Build passes.

## Decisions, constraints & rationale

- Framework: Vite + React, deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS, CVE-2026-102989 / GHSA-qx66-fv34-fjm8). Fixed versions in use; do not override via env flags — prefer upgrades. After a security block, clear build cache and fresh redeploy.
- Navbar buttons map to dedicated routes, not single-page anchors, for SEO and content depth.
- Blog system: **6 SEO guides** — Places to Visit; Best Time to Visit; How to Reach from Delhi & Chandigarh; 15 Things to Do; Chail in December & January; Where to Stay. Each has Article structured data, FAQ section + FAQPage schema, end-of-article booking box.
- All pages in sitemap.xml — 16 URLs (9 main pages + blog + 6 guides). New articles must be added to sitemap.xml.
- Home title targets "**Best Hotel in Chail** for Mountain View Stay"; meta descriptions keyword-optimized across pages.
- Mobile-first polish is an explicit owner priority: sticky bottom bar (Call / WhatsApp / Book Now) with safe-area support; Book Now highlighted as gold button.
- Lint has a few pre-existing non-blocking formatting warnings.
- Recharts present (legacy 2.x deprecated) — consider removal or v3 bump later.
- No authentication or secure-storage requirements identified so far.

## Open questions & assumptions

- Old domain `sharmahotelchail.com` → new domain redirect must be set up at hosting level when the new domain goes live; code uses only the new domain.
- Owner must submit `www.sharmahotelchailinn.com/sitemap.xml` in Google Search Console once domain is live; indexing will follow over weeks.
- Booking remains contact-based (WhatsApp/call); no online payment/booking engine yet.
- Owner asked for balance tweak option (lighter/darker gold-dark ratio) — awaiting feedback after preview review.
- Whether to extend slideshow/scroll treatment to all page heroes or keep home-only intensity — unconfirmed.
- Full-screen parallax and room-cards slider offered but unconfirmed.
- More guides/content offered as follow-up; owner hasn't confirmed additional topics yet.
- WhatsApp button visibility verified at code level (z-index layer); no live screenshot verification yet — owner may want visual confirmation.