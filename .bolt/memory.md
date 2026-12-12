# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel. Hotel website for "Sharma Hotel Chail Inn" (Chail, Himachal Pradesh) — marketing/booking-oriented site for hotel guests.
- Pages: Home, About, Rooms, Dining, Facilities, Gallery, Chail, Blog, Contact — separate routes with substantial content, testimonials, booking CTAs.
- Booking flow relies on `#booking` anchors/sections and WhatsApp/Call contact actions.
- Brand renamed site-wide from "Sharma Hotel Chail" to "Sharma Hotel Chail Inn" (titles, descriptions, buttons, map, WhatsApp messages, gallery captions).
- Domain: `www.sharmahotelchailinn.com` — canonical links, sitemap, robots.txt all point there.
- Primary goal: rank for "best hotel in Chail" and drive organic traffic; SEO is the owner's top priority alongside UI polish.

## Brand personality & voice

- Warm, hospitable, "premium hotel" feel; owner communicates in casual Hinglish but site copy is customer-facing hotel language.
- Gold + dark charcoal theme conveys luxury/traditional hospitality; owner values luxury look-and-feel, scroll delight, motion-rich UX.

## Visual design & UX direction

- Gold + dark charcoal/pine theme; gold for accents, buttons, glows, marquee, shimmer.
- Hero: 4-photo cross-fade slideshow, gold dot indicators, gold shimmer title, gold gradient button hover.
- Scroll: reveal animations, hover gold glow + title slide on cards, parallax touches, gold marquee strip after hero.
- Background effects: grain texture on footer/welcome sections, pulsing golden glow at footer top, slow zoom-in on page heroes with gradient merge.
- PageHero + SectionHeading components; Navbar floating glass-blur pill, gold pill Book button; real WhatsApp/Call icons everywhere (hero, floating actions, mobile bottom bar, footer, navbar menu).
- Every page has a large photo hero and animations.
- Blog FAQs render as expand/collapse accordions with FAQ structured data (targeting Google "People Also Ask").

## Decisions, constraints & rationale

- Framework: Vite + React (TanStack Start), deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS, CVE-2026-102989 / GHSA-qx66-fv34-fjm8). Upgraded to fixed versions; do not override via env flags — prefer upgrades. After a security block, clear build cache and fresh redeploy.
- Navbar buttons map to dedicated routes, not single-page anchors, for SEO and content depth.
- Blog system: **6 SEO guides** — Places to Visit in Chail (with timings/distances, 2-day itinerary); Best Time to Visit (month-by-month table, per-traveller advice); How to Reach from Delhi & Chandigarh (routes, fuel stops, toy train); **15 Things to Do in Chail**; **Chail in December & January (snowfall guide)**; **Where to Stay in Chail (price guide)**. Each has Article structured data, FAQ section + FAQPage schema, and end-of-article booking box.
- Owner wants rich/expert-level content per guide (explicit request) and **all pages in sitemap.xml**.
- Sitemap now has 16 URLs: 9 main pages + blog + 6 guides. Pattern: whenever a new article is added, add its URL to sitemap.xml.
- Home title targets "**Best Hotel in Chail** for Mountain View Stay"; meta descriptions keyword-optimized across pages.
- Recharts present (legacy 2.x deprecated) — consider removal or v3 bump later.

## Open questions & assumptions

- Old domain `sharmahotelchail.com` → new domain redirect must be set up at hosting level when the new domain goes live; code uses only the new domain.
- Owner must submit `www.sharmahotelchailinn.com/sitemap.xml` in Google Search Console once domain is live; indexing will follow over weeks.
- Booking remains contact-based (WhatsApp/call); no online payment/booking engine yet.
- Whether to extend slideshow/scroll treatment to all page heroes or keep home-only intensity.
- Full-screen parallax and room-cards slider offered but unconfirmed.
- More guides/content offered as follow-up; owner hasn't confirmed additional topics yet.
- No authentication or secure-storage requirements identified so far.