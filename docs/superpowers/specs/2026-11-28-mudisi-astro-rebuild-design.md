# Mudisi Parts & Spares — Astro rebuild design

**Date:** 2026-11-28  
**Author:** Titus / Claude (Novantis)  
**Status:** Approved by user, proceeding to plan & build.

---

## Intent

Rebuild the Mudisi Parts & Spares preview site from scratch in Astro, targeting Awwwards-nominated industrial brand quality. The current v2 (plain HTML, deployed at `mudisi.novantis.co.zw`) is "simply decent" per the client. This rebuild must be a masterpiece that converts the prospect into a paying Novantis client.

Full context: `GATHER.md` (business facts, brand list, parts catalogue, sourcing/delivery, logo master).

## Goals

- Three-page site that reads as a premium industrial brand on both 375px and 1440px.
- Six signature interaction moments (below) that feel bespoke, not templated.
- Deploy to same subdomain (`mudisi.novantis.co.zw`) via existing Cloudflare Workers + wrangler setup.
- Lighthouse ≥85 all categories; `prefers-reduced-motion` respected; LocalBusiness JSON-LD; OG tags.

## Non-goals

- CMS, admin panel, authentication.
- Real inventory/stock API.
- Multi-language.
- Pricing on site (enquiry-driven).
- Blog / news.

## Anti-goals (would be failures even if "technically working")

- Looking like any template on ThemeForest.
- Any placeholder text in the final build (no "Lorem ipsum", no `TODO`, no broken images).
- Route map that is a decorative stroke rather than real South Africa → Harare geography.
- WhatsApp form that doesn't actually produce a usable `wa.me/` link with the collected part details.
- Fonts jumping / images shifting on load.

## Constraints

- **Stack:** Astro 5 + Cloudflare adapter → static output at `./dist` → deploy via existing `wrangler.jsonc` (no legacy Pages).
- **Node:** v26 (user's installed version).
- **No build-time dependencies on anything requiring SSE4.2** (user's laptop constraint).
- **Logo:** re-vectorized from `assets/brand/mudisi-logo-master-1536.jpg` (black oval, chrome "MUDISI", orange swoosh, orange gear).
- **Palette:** `--void #07090f`, `--coal #0d1420`, `--amber #f59300` (already matches logo orange), add `--chrome` gradient for logo mark and section accents.
- **Fonts:** Barlow Condensed 800 (display) + Inter (body), self-hosted via `@fontsource` packages to avoid CLS and 3rd-party calls.
- **Images:** `astro:assets` Image component → WebP + responsive srcset.
- **Motion:** Vanilla IntersectionObserver + CSS scroll-driven animations where the browser supports them; honor `prefers-reduced-motion` universally (no library bolt-on).
- **No client-side framework runtime** (React/Vue/etc.) — keep bundle lean; use `<script>` islands only where behavior is needed (form, route map, marquee, scroll triggers).

## Approaches considered

### A — Astro + static islands of vanilla JS (CHOSEN)
- Three `.astro` pages, componentized, zero runtime framework.
- Scroll motion via IntersectionObserver + CSS; route map via inline SVG + `requestAnimationFrame` driven by scroll.
- Multi-step form as a single component with client-side JS state, sessionStorage persistence, `wa.me/` deep link on submit.
- **Pro:** Fastest ship time, smallest bundle, matches v2's deploy pipeline (wrangler + static), easy for me to reason about.
- **Con:** Hand-rolled motion vs a motion library.

### B — Astro + React islands for complex components
- Use React for the stepper form and the route map.
- **Pro:** Familiar React state/lifecycle.
- **Con:** Adds React runtime (~45KB) for behavior we can build in <5KB of vanilla. The form has 4 fields and 4 steps; using React for it is premature.
- **Rejected.**

### C — Astro + GSAP + Lenis for all scroll motion
- Opinionated motion library stack.
- **Pro:** Polished scroll-driven animation out of the box.
- **Con:** ~35KB of JS before any of our code. We only need scroll-driven animation in one place (route map); vanilla is more than enough.
- **Rejected for the global motion; GSAP stays available as a targeted fallback for the route map on older Safari if CSS scroll-driven animations don't land.**

## The design

### Pages
1. **`/` — Home.** Cinematic hero → numbers strip (29 years, 73K followers, 19+ brands, 2–5 day delivery) → 50/50 identity split (image + "Who we are" prose) → brands marquee → parts preview grid (6 of 7 categories as 1px-gap tiles) → scroll-driven SA→Harare route map → amber fleet CTA → visit section.
2. **`/parts` — Parts Catalogue.** All 7 category cards with examples (expand to show item list on click) → 19-brand grid (logo tiles) → amber "Request a part" CTA.
3. **`/request` — Request a Part.** 4-step form (vehicle brand/model → part category/item → contact → review) with sticky progress bar; submit opens WhatsApp with pre-filled message to `+263783925536`. Contact sidebar (phone, email, WhatsApp group, address). Visit section.

### Shared chrome
- **Header:** sticky, translucent-dark glass with amber hairline on scroll. Logo mark + three nav links + amber "Request a part" CTA.
- **Footer:** two-column — contact block + hours + socials on left; brand mark + strapline + Google Maps embed link on right; hazard-stripe hairline above.
- **Base layout:** `<meta>`, OG tags, LocalBusiness JSON-LD (uses `founded: 1997-12-03`, address, phone, email, legal name from GATHER), prefers-reduced-motion CSS, font preloads.

### Six signature moments (from brief)
1. **Cinematic hero** — full-bleed truck/mining image, Barlow Condensed display headline, subtle parallax on scroll, hazard-stripe accent, scroll indicator.
2. **Scroll-driven SA→Harare route map** — inline SVG of real Southern Africa geography (hand-drawn SVG path based on actual lat/lng; Johannesburg → Beitbridge → Harare). Scroll position drives path `stroke-dashoffset` and reveals three waypoint pins with labels ("Sourced from South Africa", "Border: Beitbridge", "Delivered in Harare — 2–5 days"). Static fallback for reduced-motion.
3. **Multi-step WhatsApp request form** — 4 steps with sticky progress bar, keyboard-navigable, `sessionStorage` persistence, builds a `wa.me/` deep link on submit.
4. **Interactive parts categories** — 7 tiles with hover/tap expansion to reveal the example-items list from GATHER (`Brake Discs, Brake Pads…` for Brake System, etc.). Keyboard accessible.
5. **Count-up stats + brands marquee** — IntersectionObserver-triggered count-up ("29 Years", "73K+ Followers", "19 Brands", "2–5 Day Delivery"); infinite marquee of 19 brand name-plates below.
6. **Industrial craft details** — hazard stripes between sections, dark steel surfaces, chrome gradient on numbers/dividers, sticky header with amber accent on scroll.

### Design system (locked)
- **Colors:** `--void #07090f`, `--coal #0d1420`, `--coal-2 #141c2c`, `--amber #f59300`, `--amber-glow rgba(245,147,0,.2)`, `--chrome` linear gradient (`#e8e8ea → #a0a0a6 → #e8e8ea`), `--text #e7eaf0`, `--text-dim #8b94a4`.
- **Type scale:** Barlow Condensed 800 for H1 (clamp 48–120px), H2 (clamp 36–72px); Inter for body (16–18px) and UI (14px).
- **Grid:** 12-col with `--pad: clamp(24px, 4vw, 64px)`.
- **Radii:** 4px (buttons), 2px (tiles), 0px (full-bleed). No big rounded corners — industrial feel.
- **Motion defaults:** `--ease-out: cubic-bezier(.16,1,.3,1)`, `--dur: 480ms`. All disabled when `prefers-reduced-motion`.

### Data layer
- `src/data/business.ts` — contact, address, hours, founded date, legal name, TIN, WhatsApp link, social handles.
- `src/data/brands.ts` — 19 brands with `{ name, slug, tier: 'heavy'|'light', hasLogo }`.
- `src/data/categories.ts` — 7 parts categories with examples arrays from GATHER.
- `src/data/inventory.ts` — Toyota models, heavy models for Request form dropdowns.
- `src/data/stats.ts` — the 4 numbers for the stats strip (29 years derived from founded date at build time).

### Deploy pipeline
- `astro build` → outputs to `./dist` (static).
- `wrangler.jsonc` already points `assets.directory` at the output; update it from current `./` to `./dist`.
- Deploy: `npx wrangler deploy`.
- Custom domain `mudisi.novantis.co.zw` already connected in Cloudflare dashboard — no change.

### What's left to the builder (me)
- Exact prose copy for hero headline, identity split, fleet CTA (draft during build, refine during screenshot pass).
- Which 6 of 7 parts categories to show on home preview (likely drop "Filters & Lubricants" to home → keep on /parts).
- Exact SVG shape of the SA map (hand-draw during route-map task).

## Definition of done

- All 3 pages render at 375px and 1440px with no visual regressions.
- `prefers-reduced-motion` disables all scroll-driven motion cleanly.
- Lighthouse ≥85 on all four categories, mobile emulation.
- No placeholder text, no `TODO` strings in source, no broken images.
- Google Maps embed loads correct address.
- WhatsApp form produces a correctly URL-encoded `wa.me/263783925536?text=...` link with all step-collected data.
- LocalBusiness JSON-LD validates (schema.org structured data test).
- Deployed to `mudisi.novantis.co.zw` and reviewed by user.
