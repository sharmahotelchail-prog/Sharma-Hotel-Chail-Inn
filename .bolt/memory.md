# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel. Hotel website for "Sharma Hotel Chail Inn" (Chail, Himachal Pradesh) — marketing/booking-oriented site for hotel guests.
- Pages: Home, About, Rooms, Dining, Facilities, Gallery, Chail, Blog, Contact — separate routes with substantial content, testimonials, and booking CTAs.
- Booking flow relies on `#booking` anchors/sections and WhatsApp/Call contact actions.
- **Brand renamed site-wide from "Sharma Hotel Chail" to "Sharma Hotel Chail Inn"** — applied to titles, descriptions, buttons, map, WhatsApp messages, gallery captions.
- **Domain changed to `www.sharmahotelchailinn.com`** — canonical links, sitemap, robots.txt all point there now.
- Primary goal: rank for "best hotel in Chail" and drive organic traffic; SEO is the owner's top priority alongside UI polish.

## Brand personality & voice

- Warm, hospitable, "premium hotel" feel; owner communicates in casual Hinglish but site copy is customer-facing hotel language.
- Gold + dark charcoal theme conveys luxury/traditional hospitality.
- Owner values luxury look-and-feel, scroll delight, motion-rich UX — design polish is an explicit ongoing priority.

## Visual design & UX direction

- Gold + dark charcoal/pine color theme applied consistently; gold for accents, buttons, glows, marquee, shimmer.
- Hero: automatic 4-photo slideshow with cross-fade, gold dot indicators, slow gold shimmer title, upward-filling gold gradient button hover.
- Scroll: reveal animations, hover gold glow + title slide on cards, parallax touches, gold marquee strip after hero (pauses on hover).
- Background effects: grain texture (premium matte) on footer/welcome sections, pulsing golden glow at footer top, slow zoom-in on page hero photos with gradient merge.
- PageHero + SectionHeading components with scroll effects; Navbar floating glass-blur pill on scroll, gold pill Book button with hover glow.
- Real brand icons (WhatsApp/Call) everywhere: hero, floating actions, mobile bottom bar, footer, navbar menu.
- Every page has a large photo hero and animations, not just home.
- SEO-friendly UI: per-page titles, meta descriptions, canonical URLs, sitemap.xml (now 9 pages incl. blog), robots.txt.

## Decisions, constraints & rationale

- Framework: Vite + React (TanStack Start), deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS, CVE-2026-102989 / GHSA-qx66-fv34-fjm8). Upgraded to fixed versions; build verified. Do not override via env flags — prefer upgrades.
- After a Vercel security block, build cache clears; fresh redeploy needed once changes pushed.
- Navbar buttons map to dedicated routes, not single-page anchors, for SEO and content depth.
- Blog system added: 3 SEO articles (Places to Visit in Chail; Best Time to Visit; How to Reach Chail from Delhi & Chandigarh) with Article structured data and end-of-article booking box; Blog link in Navbar. Pattern established for adding more guides to grow traffic.
- Home title targets "**Best Hotel in Chail** for Mountain View Stay"; meta descriptions keyword-optimized across pages.
- Recharts present (legacy, 2.x deprecated) — consider removal or v3 bump later.

## Open questions & assumptions

- Old domain `sharmahotelchail.com` → new domain redirect must be set up at hosting level when the new domain goes live; code now uses only the new domain.
- Owner must submit `www.sharmahotelchailinn.com/sitemap.xml` in Google Search Console once domain is live.
- Booking remains contact-based (WhatsApp/call); no online payment/booking engine yet.
- Whether to extend slideshow/scroll treatment to all page heroes or keep home-only intensity.
- Whether full-screen parallax and room-cards slider are wanted (offered, unconfirmed).
- More blog articles/deep content offered as follow-up; not yet confirmed.
- No authentication or secure-storage requirements identified so far.