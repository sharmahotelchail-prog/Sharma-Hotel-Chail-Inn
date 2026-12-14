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
- Owner pushes hard for a "premium/luxury" first impression and reacts negatively to heavy/boxy or overly bright UI (recently rejected the rounded boxed navbar look via screenshot).

## Visual design & UX direction

- **Premium theme (token-based, central theme file):** deep warm charcoal (espresso) + champagne gold + soft ivory. Palette tweaks are one-line token changes.
- Typography: Playfair Display for headings; refined hierarchy emphasized in card redesigns.
- **Navbar (redesigned after owner rejection):** dropped the rounded dark box with bright outline in favor of a clean full-width luxury bar on warm charcoal, smaller balanced logo lockup, refined typography, simple menu button. (Older floating glass-blur pill navbar was replaced — avoid reintroducing heavy boxed nav styles.)
- **Room listing cards (redesigned):** image category badge, elegant heading hierarchy, gold pricing rail, "From/Rates" layout, clean amenity rows, balanced action buttons.
- Cards elsewhere: larger rounded corners + resting shadows; booking form as rounded card with rounded inputs, gold focus glow; WhatsApp send button as rounded pill with hover lift.
- Hero: 4-photo cross-fade slideshow, gold dot indicators, gold shimmer title, gold gradient button hover; gold marquee strip after hero.
- Scroll: reveal animations, hover gold glow + title slide on cards, parallax touches; grain texture on footer/welcome sections, pulsing golden glow at footer top, slow zoom-in on page heroes.
- PageHero + SectionHeading components; real WhatsApp/Call icons across hero, floating actions, mobile bottom bar, footer.
- Blog FAQs render as expand/collapse accordions with FAQ structured data (targeting "People Also Ask").
- **UI/UX polish:** floating WhatsApp button on highest-priority z-index layer; hero CTAs stack full-width and touch-friendly on mobile; content clears sticky mobile bar (safe-area aware); tablet breakpoint at `xl` so navbar uses clean menu mode; shared button/spacing/focus/overflow polish site-wide. Build passes.

## Decisions, constraints & rationale

- Framework: Vite + React, deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS CVE). Fixed versions in use; prefer upgrades over env-flag overrides. After a security block, clear build cache and fresh redeploy.
- Navbar links map to dedicated routes, not single-page anchors, for SEO and content depth.
- Blog: 6 SEO guides (Places to Visit; Best Time; How to Reach from Delhi & Chandigarh; 15 Things to Do; December & January; Where to Stay), each with Article structured data, FAQ + FAQPage schema, end-of-article booking box.
- All pages in sitemap.xml — 16 URLs; new articles must be added to sitemap.xml.
- Home title targets "Best Hotel in Chail for Mountain View Stay"; keyword-optimized metas across pages.
- Mobile-first polish is an explicit owner priority: sticky bottom bar (Call / WhatsApp / gold Book Now) with safe-area support.
- Lint has a few pre-existing non-blocking formatting warnings.
- Recharts present (legacy 2.x deprecated) — consider removal or v3 bump later.
- No authentication or secure-storage requirements identified so far.

## Open questions & assumptions

- Old domain `sharmahotelchail.com` → new domain redirect must be set up at hosting level when the new domain goes live; code uses only the new domain.
- Owner must submit the sitemap in Google Search Console once the domain is live; indexing will take weeks.
- Booking remains contact-based (WhatsApp/call); no online payment/booking engine yet.
- Owner asked for balance tweak option (lighter/darker gold-dark ratio) — awaiting feedback.
- Whether to extend slideshow/scroll treatment to all page heroes or keep home-only intensity — unconfirmed.
- Full-screen parallax and room-cards slider offered but unconfirmed.
- More guides/content offered as follow-up; owner hasn't confirmed additional topics yet.
- Recent navbar + room-card redesign awaits owner screenshot/live review — owner may request further tweaks given past sensitivity to navbar styling.