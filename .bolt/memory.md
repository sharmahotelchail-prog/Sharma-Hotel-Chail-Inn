# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel. Hotel website for "Sharma Hotel Chail" (Chail, Himachal Pradesh) — marketing/booking-oriented site for hotel guests.
- Pages: Home, About, Rooms, Dining, Facilities, Gallery, Chail (local attraction), Contact — each a separate route with substantial content, testimonials, and booking CTAs.
- Booking flow relies on `#booking` anchors/sections and WhatsApp/Call contact actions.

## Brand personality & voice

- Warm, hospitable, "premium hotel" feel; owner communicates in casual Hinglish but site copy is customer-facing hotel language.
- Gold + dark charcoal theme conveys luxury/traditional hospitality.
- Owner places high value on luxury look-and-feel, scroll delight, and motion-rich UX — design polish is an explicit ongoing priority.

## Visual design & UX direction

- Gold + dark charcoal/pine color theme, applied consistently across all pages; gold used for accents, buttons, glows, marquee, and shimmer.
- Hero: automatic 4-photo slideshow with cross-fade, gold dot indicators for manual switching, title with slow gold shimmer, button hover with upward-filling gold gradient.
- Scroll experience: reveal animations on sections, hover gold glow + title slide on highlight cards, parallax touches in sections, gold marquee strip after hero (pauses on hover; items like Mountain Views, Private Balconies, Family Rooms).
- Background effects: subtle grain texture (premium matte) on footer/welcome sections, slow-pulsing golden glow at footer top, slow zoom-in on page hero photos with gradient merge into page.
- PageHero + SectionHeading components with scroll effects and gold accents; Sections.tsx has scroll parallax and hover polish.
- Navbar: floating glass-blur pill on scroll, Book button as rounded gold pill with hover glow.
- Real brand icons for WhatsApp and Call used everywhere: hero buttons, floating action buttons, mobile bottom bar, footer, navbar menu.
- Each page: large photo hero section, rich content sections; animations expected on every page, not just home.
- SEO-friendly UI: per-page titles, meta descriptions, canonical URLs, sitemap.xml with all 8 pages.
- Recharts present in the stack (legacy from earlier dashboard iteration); consider removal or Recharts v3 bump later.

## Decisions, constraints & rationale

- Framework: Vite + React (TanStack Start), deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS, CVE-2026-102989 / GHSA-qx66-fv34-fjm8). TanStack packages upgraded to fixed versions (start-server-core 1.169.46); build verified locally. Do not override via env flags — prefer upgrades.
- After a Vercel security block, build cache clears; fresh redeploy needed once changes are pushed to GitHub.
- Navbar buttons mapped to dedicated routes rather than single-page anchors, for SEO and content depth per page.
- Design upgrade pass completed (slideshow hero, marquee, grain/glow backgrounds, glass navbar) — build passing; more dramatic effects (full-screen parallax, room-card slider) offered as follow-ups.
- Recharts 2.x is deprecated (npm warning); bump or drop later.

## Open questions & assumptions

- Booking appears contact-based (WhatsApp/call); no online payment/booking engine yet — confirm if needed.
- Whether to extend the slideshow/scroll treatment to all page heroes or keep home-only intensity.
- Whether full-screen parallax and a room-cards slider are wanted (offered, not yet confirmed).
- Whether the two companion TanStack packages should be exact-pinned or ranged to avoid drift.
- No authentication or secure-storage requirements identified so far.