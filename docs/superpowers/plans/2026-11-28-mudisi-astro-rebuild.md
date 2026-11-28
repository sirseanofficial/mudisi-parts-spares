# Mudisi Parts & Spares Astro Rebuild — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Mudisi Parts & Spares as a premium 3-page Astro site deployed to `mudisi.novantis.co.zw`, with six signature interaction moments, mobile-first polish, and no placeholders.

**Architecture:** Astro 5 static output, zero client-side framework runtime, vanilla JS islands for behavior (form, scroll motion, marquee), `astro:assets` Image pipeline for WebP, self-hosted fonts via `@fontsource`, Cloudflare Workers static-asset deploy via existing `wrangler.jsonc`.

**Tech Stack:** Astro 5, TypeScript, Cloudflare Workers (static assets), `@fontsource/barlow-condensed` + `@fontsource/inter`, vanilla JS + CSS scroll-driven animations.

**Spec:** `docs/superpowers/specs/2026-11-28-mudisi-astro-rebuild-design.md` (and `GATHER.md` for business facts, brand list, and parts catalogue).

## Global Constraints

- **Node:** v26 (user-installed). No deps that need SSE4.2.
- **Package manager:** npm (matches v2 setup).
- **Astro output:** `static`, directory `./dist`.
- **Deploy:** `npx wrangler deploy` against existing `wrangler.jsonc` (update `assets.directory` from `./` to `./dist`; keep `name: mudisi-parts-spares`, custom domain, compatibility date).
- **No client framework runtime** (no React, no Vue). Vanilla JS islands only.
- **Fonts:** self-hosted via `@fontsource/barlow-condensed` (800) + `@fontsource/inter` (400, 500, 700).
- **Image pipeline:** `astro:assets` Image for all photos. WebP + srcset. No raw `<img>` for content photos.
- **Palette (CSS variables):** `--void #07090f`, `--coal #0d1420`, `--coal-2 #141c2c`, `--amber #f59300`, `--amber-glow rgba(245,147,0,.2)`, `--chrome` linear-gradient `#e8e8ea → #a0a0a6 → #e8e8ea`, `--text #e7eaf0`, `--text-dim #8b94a4`.
- **Type scale:** H1 clamp(48px,8vw,120px); H2 clamp(36px,5vw,72px); body 16–18px.
- **Motion:** every scroll-driven / entrance animation MUST be wrapped in `@media (prefers-reduced-motion: no-preference)` or feature-detected JS that bails when `matchMedia('(prefers-reduced-motion: reduce)').matches`.
- **Business facts** (use verbatim from GATHER.md): phone `+263 78 392 5536` → `tel:+263783925536`, WhatsApp `wa.me/263783925536`, email `mudisiwe@gmail.com`, address `10 Glen Carron Avenue, Highlands, Harare`, founded `1997-12-03`, legal name `Motrivo Chacks Automotive (Private) Limited`, 19 brands as listed in `src/data/brands.ts`, 7 parts categories as listed in `src/data/categories.ts`.
- **Commits:** one commit per task minimum; tag with Co-Authored-By trailer from Claude.
- **No placeholder text** (no "Lorem ipsum", no `TODO` in source) in the final build.

## Review Focus

Behaviors the plan's per-task tests do not directly cover but a real visitor will hit. Each is pinned to its owning task via a verification step.

1. **`prefers-reduced-motion`** — every scroll-driven animation must become static. Owned by every motion-bearing task; verified by DevTools reduce-motion emulation in Task 12.
2. **375px viewport** — nav, hero, form, marquee, route map all must be usable without horizontal scroll. Owned by every UI task; verified by 375px screenshot in Task 12.
3. **Keyboard-only navigation** — nav links, form steps, category expanders must be focusable and operable without a mouse. Owned by Task 9 (categories) and Task 10 (form); verified by tab-walk in Task 12.
4. **WhatsApp link correctness under odd inputs** — part descriptions with ampersands, line breaks, and emoji must survive `encodeURIComponent`. Owned by Task 10; verified by unit-style assertion in Task 10 Step 4.
5. **Image missing / network slow** — every `astro:assets` Image must have a defined `width`/`height` to prevent CLS; every `<img>` must have `alt`. Owned by every image-bearing task; verified by Lighthouse score in Task 12.

---

## File Structure

```
mudisi-parts-spares/
├── astro.config.mjs                    # Task 1
├── tsconfig.json                       # Task 1
├── package.json                        # Task 1
├── wrangler.jsonc                      # Task 1 (update)
├── public/
│   ├── favicon.svg                     # Task 2
│   └── og-image.jpg                    # Task 12
├── src/
│   ├── env.d.ts                        # Task 1
│   ├── pages/
│   │   ├── index.astro                 # Task 2 (skeleton) → populated by Tasks 3–8
│   │   ├── parts.astro                 # Task 9
│   │   └── request.astro               # Task 10
│   ├── layouts/
│   │   └── BaseLayout.astro            # Task 2
│   ├── components/
│   │   ├── Header.astro                # Task 2
│   │   ├── Footer.astro                # Task 2
│   │   ├── home/
│   │   │   ├── Hero.astro              # Task 3
│   │   │   ├── StatsStrip.astro        # Task 4
│   │   │   ├── IdentitySplit.astro     # Task 4
│   │   │   ├── BrandsMarquee.astro     # Task 5
│   │   │   ├── PartsPreview.astro      # Task 6
│   │   │   ├── FleetCTA.astro          # Task 6
│   │   │   ├── RouteMap.astro          # Task 7
│   │   │   └── VisitSection.astro      # Task 8
│   │   ├── parts/
│   │   │   ├── CategoryGrid.astro      # Task 9
│   │   │   └── BrandsGrid.astro        # Task 9
│   │   └── request/
│   │       └── RequestForm.astro       # Task 10
│   ├── data/
│   │   ├── business.ts                 # Task 1
│   │   ├── brands.ts                   # Task 1
│   │   ├── categories.ts               # Task 1
│   │   ├── inventory.ts                # Task 1
│   │   └── stats.ts                    # Task 1
│   ├── scripts/
│   │   ├── stats-counter.ts            # Task 4
│   │   ├── marquee.ts                  # Task 5
│   │   ├── route-map.ts                # Task 7
│   │   └── request-form.ts             # Task 10
│   ├── styles/
│   │   ├── tokens.css                  # Task 2
│   │   └── global.css                  # Task 2
│   └── assets/
│       ├── brand/
│       │   └── mudisi-logo.svg         # Task 2 (new vector from master)
│       └── photos/
│           └── (curated from /assets/photos/raw via Task 2)
└── docs/superpowers/
    ├── specs/2026-11-28-mudisi-astro-rebuild-design.md
    └── plans/2026-11-28-mudisi-astro-rebuild.md
```

---

### Task 1: Scaffold Astro project + data layer

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/env.d.ts`
- Create: `src/data/business.ts`, `src/data/brands.ts`, `src/data/categories.ts`, `src/data/inventory.ts`, `src/data/stats.ts`
- Modify: `wrangler.jsonc` (change `assets.directory` from `./` to `./dist`; keep everything else)
- Delete: root `index.html`, `parts.html`, `request.html`, `css/`, `js/`, `favicon.ico` — the v1/v2 artefacts are being replaced wholesale. (Keep `GATHER.md`, `assets/`, `docs/`, `wrangler.jsonc`, `.assetsignore`, `README*`.)

**Interfaces:**
- Produces:
  - `business.ts` → `export const business = { legalName, tradingName, phoneDisplay, phoneDial, whatsappLink, whatsappGroupLink, email, address, founded, hours: { weekdays, saturday }, socials: { facebook, instagram, tiktok }, tin }` (all strings, `founded` as `'1997-12-03'`).
  - `brands.ts` → `export const brands: Brand[]` where `Brand = { name: string, slug: string, tier: 'heavy' | 'light' }`. 19 entries matching GATHER.md §2 brand list.
  - `categories.ts` → `export const categories: Category[]` where `Category = { name: string, slug: string, icon: string, examples: string[] }`. 7 entries matching GATHER.md §2 parts categories.
  - `inventory.ts` → `export const toyotaModels: string[]`, `export const heavyModels: Record<string, string[]>` (brand → models) for the request form dropdowns.
  - `stats.ts` → `export function getStats(now: Date = new Date()): Stat[]` returning 4 `{ label, value, suffix }` entries with `years` computed as `now.getFullYear() - 1997` (29 in 2026, 30 from 2027-12-03).

- [ ] **Step 1: `npm init -y` and install deps**

```bash
npm init -y
npm install astro@^5
npm install -D @astrojs/check typescript @fontsource/barlow-condensed @fontsource/inter
```

- [ ] **Step 2: Write `astro.config.mjs`**

Minimal config: `output: 'static'`, `outDir: './dist'`, `site: 'https://mudisi.novantis.co.zw'`, image service default (Sharp).

- [ ] **Step 3: Write `tsconfig.json`**

Extend `astro/tsconfigs/strict`.

- [ ] **Step 4: Write the 5 data files under `src/data/`**

Pull exact values from GATHER.md §2. `stats.ts` exports a function (years in operation is time-sensitive).

- [ ] **Step 5: Update `wrangler.jsonc`**

Change `assets.directory` to `./dist`. Leave `name`, `compatibility_date`, `main` (if present — remove if nothing to route), and any route config untouched.

- [ ] **Step 6: Delete v2 artefacts**

```bash
rm -f index.html parts.html request.html favicon.ico
rm -rf css js
```

- [ ] **Step 7: Verify build succeeds (empty site is OK)**

Create a stub `src/pages/index.astro` with just `<h1>Mudisi</h1>` so build doesn't fail.
Run: `npx astro build`
Expected: `dist/index.html` exists with `<h1>Mudisi</h1>`.

- [ ] **Step 8: Commit**

```bash
git add -- package.json package-lock.json astro.config.mjs tsconfig.json src/ wrangler.jsonc .gitignore
git rm -f index.html parts.html request.html favicon.ico
git rm -rf css js
git commit -m "scaffold: Astro 5 project, data layer, Cloudflare static deploy"
```

---

### Task 2: Base layout, header, footer, tokens, fonts, logo

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/Header.astro`, `src/components/Footer.astro`
- Create: `src/styles/tokens.css`, `src/styles/global.css`
- Create: `src/assets/brand/mudisi-logo.svg` (re-vectorized from `assets/brand/mudisi-logo-master-1536.jpg`)
- Create: `public/favicon.svg`
- Modify: `src/pages/index.astro` (wrap in BaseLayout, prove header/footer render)

**Interfaces:**
- Consumes: `business.ts`, `brands.ts` (for footer).
- Produces:
  - `BaseLayout` component with prop `{ title: string, description: string, ogImage?: string }`. Sets `<title>`, meta, OG, LocalBusiness JSON-LD, font preloads, loads tokens.css + global.css, mounts `<Header />` and `<Footer />`.
  - `Header` component: sticky, dark glass, scroll-shadow on scroll. Nav links `/`, `/parts`, `/request`. Amber CTA button on right.
  - `Footer` component: three columns — contact, hours, socials; brand mark and strapline; hazard-stripe hairline on top edge.

- [ ] **Step 1: Re-vectorize logo**

Open `assets/brand/mudisi-logo-master-1536.jpg`, trace the oval + chrome "MUDISI" + "PARTS & SPARES" + orange swoosh + orange gear into `src/assets/brand/mudisi-logo.svg`. Use SVG `<defs>` with linear gradients for chrome (`#e8e8ea → #a0a0a6 → #e8e8ea`) and orange (`#f59300`). Viewbox ~400×260. Also export `src/assets/brand/mudisi-logo-mark.svg` (just the gear-and-M monogram) for compact header use.

- [ ] **Step 2: Write `tokens.css`**

All CSS custom properties from Global Constraints (`--void`, `--coal`, `--coal-2`, `--amber`, `--chrome`, type scale vars, spacing vars, motion vars).

- [ ] **Step 3: Write `global.css`**

Reset, body defaults (dark bg, Inter), display heading font (Barlow Condensed 800), focus-visible rings in amber, reduced-motion kill switch, `.container` with `--pad`.

- [ ] **Step 4: Write `BaseLayout.astro`**

`<html lang="en">`, `<head>` with meta viewport, title, description, canonical, OG tags, Twitter tags, `<script type="application/ld+json">` with LocalBusiness schema populated from `business.ts` (founded, address, phone, email, legal name, geo if known). Import `@fontsource/barlow-condensed/800.css` and `@fontsource/inter/400.css|500.css|700.css`. Import tokens and global. Mount Header + slot + Footer.

- [ ] **Step 5: Write `Header.astro`**

Logo mark on left, three nav links centered (on desktop) or in a hamburger (on mobile ≤768px), amber CTA "Request a part" on right. Sticky with `position: sticky; top: 0`. Add a `scroll-shadow` class via IntersectionObserver on a sentinel div.

- [ ] **Step 6: Write `Footer.astro`**

Three-column desktop, stacked mobile. Column 1: contact (phone, email, WhatsApp). Column 2: hours, address. Column 3: socials (FB, IG, TikTok). Bottom row: logo mark, strapline "Your Trusted Auto Parts Import Partner", copyright. Hazard-stripe hairline (amber + black 45° stripe, 4px tall) above the row.

- [ ] **Step 7: Wire into index.astro**

Replace stub with `<BaseLayout title="Mudisi Parts & Spares — Heavy Vehicle Parts in Harare" description="..."><h1>Home</h1></BaseLayout>`.

- [ ] **Step 8: Run dev server and verify**

Run: `npx astro dev`
Expected: Open `http://localhost:4321`. Header shows logo + nav + CTA. Footer shows all contact/hours/socials. Both render at 375px without horizontal scroll. Reduced-motion toggle in DevTools stops header scroll-shadow transition.

- [ ] **Step 9: Commit**

```bash
git add src/ public/
git commit -m "feat: base layout, header, footer, design tokens, logo vector"
```

---

### Task 3: Hero section (Signature moment #1)

**Files:**
- Create: `src/components/home/Hero.astro`
- Modify: `src/pages/index.astro` (mount Hero after Header)
- Add: curated hero image to `src/assets/photos/` (choose from `assets/photos/raw/` or reuse v2 stock `assets/photos/hero-mining-truck.jpg`)

**Interfaces:**
- Consumes: `business.ts` for the "since 1997" micro-tag.
- Produces: `<Hero />` — full-viewport-height section, dark gradient over image, oversized Barlow Condensed headline, subtle parallax on the image (transform on scroll), scroll-indicator at bottom.

- [ ] **Step 1: Write the Hero component**

Structure:
```astro
<section class="hero">
  <Image src={heroImg} alt="..." width={2400} height={1600} loading="eager" fetchpriority="high" class="hero-img" />
  <div class="hero-grain"></div>
  <div class="hero-content">
    <p class="hero-eyebrow">SINCE 1997 · HARARE</p>
    <h1 class="hero-title">HEAVY-DUTY<br/>PARTS. <span class="chrome">DELIVERED.</span></h1>
    <p class="hero-sub">Genuine and aftermarket parts for every major truck, bus, and 4×4 — sourced from South Africa, in your workshop in 2–5 days.</p>
    <div class="hero-ctas"><a class="btn-amber" href="/request">Request a part</a><a class="btn-ghost" href="/parts">Browse catalogue →</a></div>
  </div>
  <div class="hero-scroll-ind" aria-hidden="true"></div>
</section>
```

- [ ] **Step 2: Parallax script (inline, feature-detected)**

Script in the component that translates `.hero-img` by `scrollY * 0.3px` on scroll, bailed by `prefers-reduced-motion`. Use `requestAnimationFrame`.

- [ ] **Step 3: Styles**

Full-viewport height on mobile capped at `100svh`; headline uses display font + chrome gradient on the "DELIVERED." word (background-clip: text); hazard stripe hairline across bottom edge.

- [ ] **Step 4: Verify in browser**

Run dev server. Open `/`. Hero fills screen. Headline reads "HEAVY-DUTY PARTS. DELIVERED." Scroll — image parallax visible. Toggle reduce-motion — parallax stops. 375px — headline wraps, no horizontal scroll.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/Hero.astro src/pages/index.astro src/assets/photos/
git commit -m "feat(home): cinematic hero with parallax (signature #1)"
```

**Section review checkpoint — pause for user screenshot review before Task 4.**

---

### Task 4: Stats strip + Identity split

**Files:**
- Create: `src/components/home/StatsStrip.astro`
- Create: `src/components/home/IdentitySplit.astro`
- Create: `src/scripts/stats-counter.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `stats.ts` for the 4 numbers (29 years computed at build time).
- Produces:
  - `<StatsStrip />` — four-column strip under the hero, each with huge Barlow Condensed number (chrome gradient) + label. Numbers count up when the strip enters viewport.
  - `<IdentitySplit />` — 50/50 split (image left, prose right on desktop; stacked on mobile). Image is a real photo from `assets/photos/raw/mudisi-fb-09.jpg` (the Landcruiser) or reused v2 stock. Prose is ~80-word About blurb.

- [ ] **Step 1: Write `stats-counter.ts`**

Export `initStatsCounter(root: Element): void`. Uses IntersectionObserver with `threshold: 0.4`. On enter, animate each `[data-count-to]` element from 0 to its target over 1200ms with `easeOutExpo`. Bails if `prefers-reduced-motion: reduce` — in that case sets final value immediately. Returns no cleanup (observer disconnects after first trigger).

- [ ] **Step 2: Write `StatsStrip.astro`**

Four tiles, each with `<span class="stat-num" data-count-to={value}>0</span><span class="stat-suf">{suffix}</span><p class="stat-lbl">{label}</p>`. Script tag: `import { initStatsCounter } from '../../scripts/stats-counter.ts'; initStatsCounter(document.querySelector('.stats-strip'));`.

- [ ] **Step 3: Write `IdentitySplit.astro`**

50/50 flex, image via `astro:assets` Image, prose column with eyebrow ("WHO WE ARE") + H2 + two paragraphs + "Read more →" link to `/parts`.

- [ ] **Step 4: Mount in index.astro**

```astro
<Hero />
<StatsStrip />
<IdentitySplit />
```

- [ ] **Step 5: Verify**

Dev server. Scroll past hero — numbers tick up from 0 to 29, 73, 19, 5. Reduce-motion — numbers appear final-value instantly. IdentitySplit: image + prose 50/50 on desktop, stacked at 375px with no horizontal scroll.

- [ ] **Step 6: Commit**

```bash
git add src/components/home/ src/scripts/stats-counter.ts src/pages/index.astro
git commit -m "feat(home): stats strip count-up + identity split"
```

**Section review checkpoint.**

---

### Task 5: Brands marquee (Signature moment #5)

**Files:**
- Create: `src/components/home/BrandsMarquee.astro`
- Create: `src/scripts/marquee.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `brands.ts`.
- Produces: `<BrandsMarquee />` — infinite horizontal scroller with 19 brand name-plates (text-only, chrome-gradient Barlow Condensed) separated by amber `+` glyphs. Pauses on hover.

- [ ] **Step 1: Write `marquee.ts`**

`initMarquee(root: Element, { speedPxPerSec = 60 }: Options): void`. Duplicates children to make a seamless loop, uses CSS `transform: translateX()` driven by `requestAnimationFrame`. Pauses when `root.matches(':hover')` or `prefers-reduced-motion: reduce` (in reduced-motion, show the brand plates as a static horizontal-scrolling list with native overflow instead).

- [ ] **Step 2: Write the component**

Section with `--coal-2` background and amber hairlines top/bottom (hazard stripe). Each brand plate is `<span class="brand-plate">{name}</span>` with amber `+` separators. Script tag initializes marquee on mount.

- [ ] **Step 3: Verify**

Dev server. Scroll to marquee. Plates scroll right-to-left seamlessly, hovering pauses. Reduce-motion — becomes a horizontal-scroll strip, no auto-motion. All 19 brand names visible. 375px — fits.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/BrandsMarquee.astro src/scripts/marquee.ts src/pages/index.astro
git commit -m "feat(home): brands marquee (signature #5)"
```

**Section review checkpoint.**

---

### Task 6: Parts preview grid + Fleet CTA

**Files:**
- Create: `src/components/home/PartsPreview.astro`
- Create: `src/components/home/FleetCTA.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `categories.ts` (first 6 of 7 for home preview — drop "Filters & Lubricants" from home, keep on /parts).
- Produces:
  - `<PartsPreview />` — 6-tile grid (3×2 desktop, 2×3 tablet, 1×6 mobile), 1px gap between tiles for the industrial-mosaic feel. Each tile: icon + category name + "N+ items →". Links to `/parts#slug`.
  - `<FleetCTA />` — full-bleed amber section ("For fleet operators"), big headline + sub + amber-on-dark CTA "Request a quote".

- [ ] **Step 1: Write `PartsPreview.astro`**

Section header "PARTS CATALOGUE / What we stock". 6 tiles with hover state (amber accent slides in from bottom). Tiles are `<a href={'/parts#' + slug}>`.

- [ ] **Step 2: Write `FleetCTA.astro`**

Full-bleed section, `background: var(--amber)`, dark text (`--void`), big Barlow Condensed H2 ("HAVE A FLEET? WE'VE GOT THE PARTS."), sub ("Volvo, Scania, MAN, SHACMAN, Howo, DAF — 2–5 day delivery from South Africa."), dark CTA.

- [ ] **Step 3: Mount in index.astro**

```astro
<BrandsMarquee />
<PartsPreview />
<FleetCTA />
```

- [ ] **Step 4: Verify**

Dev server. Grid shows 6 categories with 1px gap, tiles hover-respond. FleetCTA is an amber slam between sections. 375px — grid becomes single column, fleet CTA still readable.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/ src/pages/index.astro
git commit -m "feat(home): parts preview grid + amber fleet CTA"
```

**Section review checkpoint.**

---

### Task 7: Scroll-driven SA→Harare route map (Signature moment #2)

**Files:**
- Create: `src/components/home/RouteMap.astro`
- Create: `src/scripts/route-map.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: none (self-contained with inline SVG).
- Produces: `<RouteMap />` — section with inline SVG of Southern Africa's eastern seaboard (South Africa, Zimbabwe, Botswana outlines; Johannesburg, Beitbridge, Harare as waypoints). Scroll progress through the section (0→1) animates: (a) `stroke-dashoffset` of the route path so the line draws from Jo'burg to Harare; (b) three waypoint pins fade/scale in at their activation thresholds; (c) copy on left side reveals in sync. Reduced-motion: static rendered state showing the full route.

- [ ] **Step 1: Craft the SVG**

ViewBox approx 800×1000. Hand-draw simplified polygon outlines for South Africa, Zimbabwe, Botswana based on real geography (Mozambique coastline on the right edge). Three circle waypoints at approximate lat/lng positions (Johannesburg −26.2°, 28.0°; Beitbridge −22.2°, 30.0°; Harare −17.8°, 31.0°) — map lat/lng to SVG coords linearly. Route path is a smooth bezier from Jo'burg → Beitbridge → Harare. Border outlines in `--text-dim` at low opacity; route path in `--amber` stroke width 4; waypoint pins as amber circles with chrome inner dot.

- [ ] **Step 2: Write `route-map.ts`**

`initRouteMap(root: Element): void`. Uses IntersectionObserver to detect when section is in viewport, then a scroll listener tied to `requestAnimationFrame` computes progress `p = clamp((scrollY - sectionTop + viewportH) / (sectionHeight + viewportH), 0, 1)`. Updates `path.style.strokeDashoffset = (1 - p) * pathLength`. Updates waypoint pins' CSS custom property `--reveal` based on `p > 0.33`, `p > 0.66`, `p > 1.0`. Bails cleanly on reduced-motion by setting `strokeDashoffset: 0` and all pins fully revealed.

- [ ] **Step 3: Write component layout**

Two-column desktop: left column has sticky copy ("WHERE YOUR PARTS COME FROM / 2,500 km. One handshake per shipment.") + three progressive labels ("1. Sourced from South Africa / 2. Across the border at Beitbridge / 3. On your workbench in Harare — 2–5 days"); right column has the SVG map. On mobile, map on top, copy below, map still scroll-driven.

- [ ] **Step 4: Verify**

Dev server. Scroll into route map section. Route draws from top to bottom as you scroll. Three labels fade in in sequence. Reduced-motion toggle — map shows full route and all pins immediately. 375px — map scales, labels stack below.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/RouteMap.astro src/scripts/route-map.ts src/pages/index.astro
git commit -m "feat(home): scroll-driven SA→Harare route map (signature #2)"
```

**Section review checkpoint — this is the most technically demanding section; show user before continuing.**

---

### Task 8: Visit section with Google Maps

**Files:**
- Create: `src/components/home/VisitSection.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `business.ts`.
- Produces: `<VisitSection />` — two-column: left is the address card (phone, email, hours, "Get directions →"); right is an iframe Google Maps embed for `10 Glen Carron Avenue, Highlands, Harare` using the public `maps.google.com/maps?q=...&output=embed` form (no API key needed).

- [ ] **Step 1: Write component**

Address card uses the same chrome-divider styling as Footer. Map iframe with `loading="lazy"`, no scroll zoom, dark border, `aspect-ratio: 16/10`.

- [ ] **Step 2: Mount + verify**

Dev server. Scroll past route map. Visit section renders. Map loads real Highlands Harare location. 375px — stacks vertically, map maintains aspect ratio.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/VisitSection.astro src/pages/index.astro
git commit -m "feat(home): visit section with Google Maps embed"
```

**Home page complete — section review checkpoint.**

---

### Task 9: Parts Catalogue page (Signature moment #4 — interactive categories)

**Files:**
- Create: `src/pages/parts.astro`
- Create: `src/components/parts/CategoryGrid.astro`
- Create: `src/components/parts/BrandsGrid.astro`

**Interfaces:**
- Consumes: `categories.ts` (all 7), `brands.ts` (all 19).
- Produces:
  - `<CategoryGrid />` — 7 cards with icon + name + expandable example-items list. Cards use `<details><summary>` for progressive disclosure (keyboard-accessible, works without JS). Expanded state is persistent (anchor `#slug` auto-opens matching card).
  - `<BrandsGrid />` — 19-brand grid of chrome-text tiles (same style as marquee plates). 5-wide desktop, 3-wide tablet, 2-wide mobile.
  - `parts.astro` — hero strip ("PARTS CATALOGUE / Everything we stock, from SHACMAN to Toyota") + CategoryGrid + BrandsGrid + amber CTA band linking to `/request`.

- [ ] **Step 1: Write CategoryGrid**

Each card is `<details class="cat-card" id={slug}><summary>...</summary><ul>{examples}</ul></details>`. Anchor auto-open via inline script: `document.querySelectorAll('details[id]').forEach(d => { if (location.hash === '#' + d.id) d.open = true; });`. Also opens via anchor click.

- [ ] **Step 2: Write BrandsGrid**

19 tiles, chrome-gradient Barlow Condensed text, hover reveals amber hairline bottom. Grouped by tier badge (heavy = dark card, light = slightly lighter card) with a small eyebrow label per group.

- [ ] **Step 3: Write parts.astro**

Compose hero strip + CategoryGrid + BrandsGrid + CTA. Use BaseLayout.

- [ ] **Step 4: Verify**

Dev server at `/parts`. 7 category cards expand/collapse. Deep link `/parts#brake-system` opens the brake system card. 19 brands render in grid. Tab-key walks through all summaries. 375px — single-column cards, 2-wide brands.

- [ ] **Step 5: Commit**

```bash
git add src/pages/parts.astro src/components/parts/
git commit -m "feat(parts): catalogue page with interactive categories (signature #4)"
```

**Section review checkpoint.**

---

### Task 10: Request page — multi-step WhatsApp form (Signature moment #3)

**Files:**
- Create: `src/pages/request.astro`
- Create: `src/components/request/RequestForm.astro`
- Create: `src/scripts/request-form.ts`

**Interfaces:**
- Consumes: `brands.ts`, `categories.ts`, `inventory.ts`, `business.ts`.
- Produces:
  - `<RequestForm />` — 4-step wizard with sticky progress bar. Step 1: Vehicle (brand select → model select). Step 2: Part (category select → item text/select → notes). Step 3: Your details (name, phone, email optional). Step 4: Review (summary) → submit opens WhatsApp.
  - `request-form.ts` export: `function buildWhatsAppUrl(state: FormState, phone: string): string` that returns `wa.me/${digits(phone)}?text=${encodeURIComponent(msg)}` — exposed for tests. `initRequestForm(root: Element): void` for mount.
  - `FormState = { vehicleBrand, vehicleModel, category, item, notes, name, phone, email }`.
  - `request.astro` composes: hero strip + RequestForm + contact sidebar + VisitSection reuse.

- [ ] **Step 1: Write `request-form.ts` and its test (inline runnable)**

Write `buildWhatsAppUrl(state, phone)` first. Pure function. Message template:
```
Hi Mudisi — I'd like to request a part.

Vehicle: {brand} {model}
Part: {category} / {item}
{notes ? 'Notes: ' + notes : ''}

My details:
{name}
{phone}
{email ? 'Email: ' + email : ''}
```
Then `initRequestForm` handles step navigation, validation, sessionStorage persistence under key `'mudisi:request'`, and on submit calls `window.location.href = buildWhatsAppUrl(state, business.phoneDial)`.

- [ ] **Step 2: Add an assertion script that runs in dev to pin the WhatsApp URL shape**

Create `src/scripts/request-form.test.ts` as a tiny self-contained script with 3 assertions:
  1. `buildWhatsAppUrl({ vehicleBrand:'Toyota', vehicleModel:'Hilux', category:'Engine Parts', item:'Pistons & Rings', notes:'', name:'Test', phone:'+263 77 123 4567', email:'' }, '+263 78 392 5536')` → URL starts with `https://wa.me/263783925536?text=` and decoded body contains `Toyota Hilux` and `Engine Parts / Pistons & Rings`.
  2. Odd input with `&`, newline, and emoji in notes survives round-trip through `decodeURIComponent`.
  3. Empty email/notes don't produce `undefined` or stray colons.

Run: `npx tsx src/scripts/request-form.test.ts` → expect "3/3 passed" line printed.

(Install `tsx` as a dev dep if not present: `npm install -D tsx`.)

- [ ] **Step 3: Write the component**

Single Astro component with 4 `<fieldset>` blocks hidden/shown via `.step[data-step].active`. Sticky top progress bar is 4 pill segments that fill amber as steps complete. Validation: step 1 needs brand+model; step 2 needs category+item; step 3 needs name+phone (phone pattern `^[\d\s\+\-\(\)]{8,}$`); step 4 is review-only. Back/Next buttons; final step button is amber "Send via WhatsApp".

- [ ] **Step 4: Verify the component in browser**

Dev server at `/request`. Walk through 4 steps. Back/Next work. Validation blocks invalid Next. Review step shows the collected summary. Submit opens `wa.me/263783925536?text=...` in a new tab — paste URL, decode, confirm all fields present. Reload mid-flow — form restores from sessionStorage.

- [ ] **Step 5: Commit**

```bash
git add src/pages/request.astro src/components/request/ src/scripts/request-form*.ts package.json
git commit -m "feat(request): multi-step WhatsApp request form (signature #3)"
```

**Section review checkpoint.**

---

### Task 11: Industrial craft polish (Signature moment #6)

**Files:**
- Modify: `src/styles/global.css` (hazard stripes, chrome dividers, scroll polish)
- Modify: `src/components/Header.astro` (amber accent on scroll)
- Modify: section components as needed

**Interfaces:**
- Produces: a set of reusable utility classes and refined styles that give every section the industrial feel:
  - `.hazard-stripe` — 4px amber+black 45° stripe band for section seams.
  - `.chrome-text` — chrome gradient `background-clip: text`.
  - `.chrome-divider` — 1px chrome-gradient hairline.
  - Refined focus-visible — 2px amber outline, 2px offset.
  - Scroll-behavior smooth with reduced-motion opt-out.

- [ ] **Step 1: Add utility classes to global.css**

- [ ] **Step 2: Add hazard-stripe seams between major sections on home + parts + request**

Insert `<div class="hazard-stripe"></div>` between: Hero↔Stats, IdentitySplit↔BrandsMarquee, PartsPreview↔FleetCTA, RouteMap↔VisitSection.

- [ ] **Step 3: Header refinement**

On scroll past 40px, add `.is-scrolled` → background becomes more opaque, amber hairline appears at bottom.

- [ ] **Step 4: Verify**

Dev server. Scroll through home — hazard stripes break up sections crisply. Scroll past hero — header darkens with amber line. 375px — stripes still visible.

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css src/components/
git commit -m "polish: industrial craft details — hazard stripes, chrome dividers (signature #6)"
```

---

### Task 12: SEO, structured data, OG image, Lighthouse + screenshot pass

**Files:**
- Create: `public/og-image.jpg` (1200×630, hero crop with logo mark and "HEAVY-DUTY PARTS. DELIVERED." headline overlaid)
- Create: `public/robots.txt`, `public/sitemap-index.xml` (or use `@astrojs/sitemap` integration)
- Verify: `BaseLayout.astro` JSON-LD

**Interfaces:**
- Produces: production-ready meta, OG card, structured data, Lighthouse pass.

- [ ] **Step 1: Generate OG image**

1200×630 JPG. Dark base, hero photo with heavy gradient overlay, chrome-gradient "MUDISI" lettering, amber tagline "HEAVY-DUTY PARTS. DELIVERED." Export to `public/og-image.jpg` at ≤200KB.

- [ ] **Step 2: Add sitemap**

```bash
npm install @astrojs/sitemap
```
Add integration to astro.config. `npx astro build` emits sitemap.

- [ ] **Step 3: Write robots.txt**

```
User-agent: *
Allow: /
Sitemap: https://mudisi.novantis.co.zw/sitemap-index.xml
```

- [ ] **Step 4: Validate LocalBusiness JSON-LD**

Run: `npx astro build && cat dist/index.html | grep -A 40 ld+json`
Expected: valid JSON-LD block with `@type: "AutoPartsStore"`, address, phone, email, founded, legal name.

Paste into Google's Rich Results Test or https://validator.schema.org/ — expect no errors.

- [ ] **Step 5: Lighthouse pass**

Run: `npx astro build && npx astro preview`
Open preview URL in Chrome, run Lighthouse mobile audit on `/`, `/parts`, `/request`.
Expected: Performance ≥85, Accessibility ≥90, Best Practices ≥90, SEO ≥95.
Fix any flagged issues (likely: missing alt text, color contrast on sub-text, CLS from images without width/height).

- [ ] **Step 6: Screenshot critique pass**

Open preview at 375px (iPhone SE emulation) and 1440px (desktop) for all 3 pages. Capture screenshots. Walk through each with fresh eyes — list any visual regressions or feel-wrong moments. Fix in-place.

- [ ] **Step 7: Reduced-motion full-site walk**

DevTools → Rendering → `prefers-reduced-motion: reduce`. Walk every page. Confirm: hero parallax off, stats numbers appear final, marquee becomes static-scrollable, route map shows full route, header scroll-shadow transitions still happen (opacity transitions are OK under reduced-motion per MDN).

- [ ] **Step 8: Commit**

```bash
git add public/ astro.config.mjs src/
git commit -m "polish: SEO, structured data, OG image, lighthouse pass"
```

---

### Task 13: Deploy to Cloudflare + final verification

**Files:**
- Verify: `wrangler.jsonc` points at `./dist`.

**Interfaces:**
- Produces: live site at `https://mudisi.novantis.co.zw` with the new build.

- [ ] **Step 1: Final build**

Run: `npx astro build`
Expected: no errors, dist/ populated with all pages and assets.

- [ ] **Step 2: Deploy**

Run: `npx wrangler deploy`
Expected: deploy succeeds, URL printed.

- [ ] **Step 3: Verify live**

Open `https://mudisi.novantis.co.zw` and `https://mudisi-parts-spares.seantnyanhanga.workers.dev`. Walk all 3 pages. Confirm: WhatsApp link works (click → opens WhatsApp web/app with pre-filled message), Google Maps shows Highlands, favicon loads, no 404s in network tab.

- [ ] **Step 4: Final commit + tag**

```bash
git add -A
git commit -m "release: Astro rebuild v3 live at mudisi.novantis.co.zw"
git tag v3.0.0
```

Report back to user with the live URL and a one-line summary.

---

## Self-review notes

- **Spec coverage:** All 6 signature moments mapped to tasks (3, 7, 10, 9, 5, 11). All 3 pages have tasks (2+3–8 for home, 9 for parts, 10 for request). All GATHER business facts flow through `src/data/` into components. Deploy covered by Task 13.
- **Review Focus:** Each of the 5 focus items pinned (#1 motion → every motion task plus Task 12 Step 7; #2 375px → every UI task plus Task 12 Step 6; #3 keyboard → Task 9 uses `<details>` which is native keyboard-accessible, Task 10 form uses native inputs, verified in Task 12; #4 WhatsApp URL odd inputs → Task 10 Step 2 assertion script; #5 CLS → `astro:assets` Image enforces dimensions, verified via Task 12 Lighthouse).
- **Proportion:** Plan is ~ scaled to the build (3 pages, 6 signature moments, ~15 components). Each task is 1 commit of 1–3 hours' work. Not transcribing code — signatures, interfaces, and the one non-obvious algorithm (route-map scroll progress) are specified.
- **Dependencies:** Task 1 blocks all. Task 2 blocks 3–11. Tasks 3–8 run sequentially (each extends index.astro). Task 9 and 10 can run in parallel after Task 2. Task 11 depends on 3–10. Task 12 depends on 11. Task 13 depends on 12.

## Execution

User's workflow preference from original brief: "build section-by-section with review after each". That is **native execution with checkpoint reviews at every "section review checkpoint" marker** (end of each of Tasks 3, 4, 5, 6, 7, 8, 9, 10).

I will proceed in native mode (this session), pausing for user review after each checkpoint.
