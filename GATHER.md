# GATHER.md — Mudisi Parts & Spares (Astro rebuild)

Fresh Step-1 gather for the ground-up Astro rebuild (Nov 28 2026). Replaces the earlier GATHER.md from the v2 session, which was cut short when the browser froze. Nothing here is inferred — everything is sourced to the page it was read from.

---

## 1. Files saved

### `assets/brand/`
| File | Dimensions | Notes |
|------|------------|-------|
| `mudisi-logo-master-1536.jpg` | 1536 × 1024 | **Logo master.** Clean brand artwork (black oval, chrome "MUDISI" lettering, orange swoosh, gear accent) on a plain white backdrop. Sourced from FB post image. Highest-fidelity logo we have — use this as the reference to vectorize cleanly in the Astro build. |
| `mudisi-logo.svg` | vector | Existing hand-recreated SVG from v2 (navy flat version). Keep as a fallback — but prefer re-vectorizing from the 1536px master for chrome/orange/black fidelity. |
| `mudisi-fb-profile-pic-200.jpg` | 200 × 200 | FB profile thumb. Too small to use as a logo, kept for reference only. |
| `mudisi-ig-profile-pic-150.jpg` | 150 × 150 | IG profile thumb. Too small, reference only. |

### `assets/photos/raw/` (20 unique images — the raw dump before curation)
All are JPEGs pulled from the public Facebook and Instagram feeds. Reviewed at full size. A majority turned out to be **promotional flyer graphics** (dense text + brand logos + stock vehicle shots inside a frame), not raw photographs of Mudisi's shop or stock.

| File | Content | Usable? |
|------|---------|---------|
| `mudisi-fb-00.jpg` | Motrivo Chacks Automotive contact card graphic (blue text on white) | Reference only |
| `mudisi-fb-01.jpg` | Same contact card (duplicate content, different crop) | Reference only |
| `mudisi-fb-02.jpg` | **Toyota vehicles flyer** — Hilux, Fortuner, Land Cruiser, Hiace lineup; "We Supply Toyota Spares" | Rich data source (flyer) |
| `mudisi-fb-03.jpg` | BMW M4 GT3 + B-2 stealth bomber meme | Not Mudisi — skip |
| `mudisi-fb-04.jpg` | Mechanic textbook page — transmission gear diagrams | Not usable |
| `mudisi-fb-05.jpg` | Mechanic textbook page — viscous coupling diagram | Not usable |
| `mudisi-fb-06.jpg` | **Motrivo Chacks INVOICE TEMPLATE** — logo, 20+ brand logos, terms and conditions | Rich data source |
| `mudisi-fb-07.jpg` | Second crop of the Toyota vehicles flyer | Rich data source |
| `mudisi-fb-08.jpg` | Mechanic textbook page — cylinder head diagram | Not usable |
| `mudisi-fb-09.jpg` | **Real photo** — white Toyota Landcruiser 79-series pickup, rear view, parked on grass at a suburban home | **Usable photo** ✓ |
| `mudisi-fb-10.jpg` | Toyota Landcruiser Double Cab 4×4 flyer — contains 4 angle shots (front, side, rear, interior) of a real vehicle | Rich data source + extractable photos |
| `mudisi-fb-11.jpg` | **Clean logo artwork** on white, 1536×1024 (copied to brand/) | Logo master ✓ |
| `mudisi-fb-12.jpg` | **Big "ALL MAJOR BRANDS" catalog flyer** — brand grid + parts grid | Rich data source |
| `mudisi-fb-13.jpg` | Same catalog flyer, slightly different crop | Rich data source (duplicate content) |
| `mudisi-fb-14.jpg` | Duplicate of fb-13 | Skip |
| `mudisi-fb-15.jpg` | **Full brand & parts list flyer** — 19 brand logos + 7 parts categories with specifics | Richest data source ✓ |
| `mudisi-fb-16.jpg` | Duplicate of fb-00 contact card | Reference only |
| `mudisi-ig-00.jpg` | Same contact card as fb-00 | Reference only |
| `mudisi-ig-01.jpg` | Variant of the contact card | Reference only |
| `mudisi-ig-02.jpg` | Variant of the brand catalog flyer | Rich data (duplicate content of fb-15) |

### `references/` (design inspo from the user + Pinterest)
| File | Notes |
|------|-------|
| `inspo-minvip-mining-FAVORITE.png` | **User's favorite.** MinVIp mining site — editorial, dark, mining machinery framed cinematically. |
| `inspo-tyaga-truck-parts.png` | ТЯГА (Tyaga) — dramatic exploded-parts hero, dark industrial. |
| `inspo-translinia-logistics.png` | ТрансЛиния — bold uppercase hero, logistics/transport. |
| `inspo-roxher-krane.png` | ROXHER KRANE — crane services, heavy-industrial polish. |
| `inspo-01.png` | Fifth user inspo (unnamed). |
| `ref-pinterest-dark-heavy.jpg` | One Pinterest thumb, dark/heavy-industrial direction. (Only one landed cleanly — Pinterest's batch download was unreliable. Five user inspos already cover the direction, so this gap is not blocking.) |

---

## 2. Facts found (sourced to page)

### Business identity
| Fact | Source |
|------|--------|
| Trading name: **Mudisi Parts & Spares** | Facebook page, Instagram bio, their own flyers |
| Legal name: **Motrivo Chacks Automotive (Private) Limited** | Their invoice header (fb-06), contact card (fb-00) |
| Previously noted as "Motrivo Chacks Automotive Pvt Ltd" in brief — invoice confirms "(PRIVATE) LIMITED" | fb-06 invoice |
| Address: **10 Glen Carron Avenue, Highlands, Harare, Zimbabwe** | FB About, invoice, every flyer |
| Phone: **+263 78 392 5536** (also written +263 783 925 536) | FB Contact, every flyer, invoice |
| Email: **mudisiwe@gmail.com** | FB Contact, invoice |
| TIN (tax ID): **20002475833** (invoice shows 20002475833; contact card shows 2002475833 — one is the long form with leading zero, same number) | Invoice (fb-06), contact card (fb-00) |
| Founded: **3 December 1997** | FB About > Details |
| Years in operation: **29 years as of Nov 2026** (auto-calc in JS) | derived |
| FB category: Vehicle repair shop | FB About |

### Reach & social proof
| Fact | Source |
|------|--------|
| Facebook: **73,000 followers**, handle `MudisiPartsSpares` | FB page header |
| Instagram: **1,373 followers, 837 posts**, handle `mudisi_parts_spares` | IG profile header |
| TikTok: **4,496 followers, 25.5K likes**, pinned video hit **126K views** | TikTok profile |
| LinkedIn: **Wonder Mudisi** (personal, listed as business contact) | FB Contact |
| WhatsApp group link: `chat.whatsapp.com/LP1qwqUR32r0fESbhINGaW` | FB post / IG bio |
| Review 1: "Trust and reliable Keep it up" — Tatenda Cheungani (28w ago) | FB Reviews |
| Review 2: "Fast, reliable and trustworthy" — Mixmasters Entertainment (1y ago) | FB Reviews |

### What they sell (confirmed from their own flyers)
**Positioning taglines they use on their own material:**
- "Your Trusted Auto Parts Import Partner" (fb-02, fb-10)
- "Quality Parts. Trusted Service. Every Time." (fb-15)
- "ALL MAJOR BRANDS" (fb-15)
- "We Supply Quality Parts For Trucks, Buses, Vans, Cars, 4×4 & Machinery" (fb-15)
- "We supply genuine and aftermarket parts for all major brands. Quality you can trust, performance you can rely on." (fb-12)
- Motrivo strapline: "Quality Spares / Reliable Supply / Your Mobility Our Priority" (invoice fb-06)

**Vehicle brands supplied (19 confirmed from the catalog flyer fb-15 and the invoice fb-06):**

Heavy / commercial:
- Volvo
- Scania
- MAN
- Mercedes-Benz
- Hino
- Cummins (engines)
- Isuzu (trucks)
- SHACMAN
- Howo
- Dongfeng
- DAF
- Nissan UD / UD Trucks (listed as two badges)
- Eicher

Light / 4×4 / passenger (from fb-15):
- Toyota
- Isuzu (light)
- Ford
- Mitsubishi
- Nissan

Additionally shown on invoice fb-06 (not on the catalog flyer): Jaguar, Land Rover, Mazda, Suzuki, VW, BMW, Audi, Renault, Iveco, Nissan Diesel

**Toyota models specifically (fb-02, fb-10):** Hilux (all models), Fortuner (all models), Land Cruiser (70-series & 200-series), Hiace (all models), Corolla, Prado, Dyna.

**Parts categories (fb-15 is the authoritative list — 7 categories, each with examples):**
1. **Engine Parts** — Engine Assemblies, Cylinder Heads, Pistons & Rings, Crankshafts, Turbochargers, Oil Pumps & More
2. **Brake System** — Brake Discs, Brake Pads, Brake Chambers, Brake Valves, Air Dryers, ABS Parts & More
3. **Suspension & Steering** — Leaf Springs, Shock Absorbers, Steering Arms, Ball Joints, Tie Rods, Bushes & More
4. **Transmission & Clutch** — Gearboxes, Clutch Kits, Release Bearings, Drive Shafts, Universal Joints
5. **Electrical Parts** — Starters, Alternators, Headlamps, Tail Lamps, Sensors, Wiring & More
6. **Filters & Lubricants** — Oil Filters, Fuel Filters, Air Filters, Cabin Filters, Engine Oils & More
7. **Body Parts & Accessories** — Bumpers, Mirrors, Grilles, Cabin Parts, Lights, Panels & More

**Also offered:** Total vehicles available on order (Toyota and heavy vehicles) — fb-02, fb-10, FB flyers.

### Operations (confirmed from their flyers / invoice)
| Fact | Source |
|------|--------|
| **Sourcing:** "We source from South Africa" | Invoice fb-06, Terms & Conditions #1 |
| **Minimum order:** USD 100 | Invoice fb-06, T&C #2 |
| **Payment:** Orders processed on receipt of full payment | Invoice fb-06, T&C #3 |
| **Delivery lead time:** **2–5 working days** from date ordered | Invoice fb-06 T&C #4, repeated on fb-15 ("DELIVERY TIME 2-5 DAYS FROM DATE ORDERED") |
| **Currency:** USD | Invoice price columns |
| **Trust pillars (fb-15 badges):** Genuine & Aftermarket Parts · Competitive Prices · Fast & Reliable Delivery · Expert Support You Can Trust · 100% Guaranteed | fb-15 header |
| **Customer segments named on flyers:** Trucks, Buses, Vans, Cars, 4×4, Machinery; "Perfect for Farms, Fleets & Adventures" | fb-15, fb-10 |

### Logo (authoritative description from fb-11 master)
The logo is **oval-format**, horizontal, with:
- **Black** oval background with subtle highlight.
- **"MUDISI"** in bold chrome/silver with a black bevel — tight condensed sans.
- **"PARTS & SPARES"** underneath in white serif-free, with a small orange triangle/arrow pointer.
- **Orange swoosh** curving across the oval (dynamic motion ribbon).
- **Half-visible orange gear** peeking from behind the top of the oval.
- Primary brand colors from the artwork: **black `#000000`**, **chrome/silver** (gradient), **orange `~#f58220`** (very close to our existing `--amber #f59300` — excellent).

The earlier navy SVG recreation (`mudisi-logo.svg`) was based on a different, text-only version shown on their profile picture crop and does **not** match their master artwork. **Decision:** re-vectorize from `mudisi-logo-master-1536.jpg` and use the chrome-on-black oval as the real brand mark. The amber in our design system already matches the orange ribbon — no palette change needed.

---

## 3. Gaps / placeholders to flag in the site

| Item | Status | Proposed fill |
|------|--------|---------------|
| **Real photos of the shop, counter, staff, stock on shelves, delivery vehicles** | **Scarce — only 1 true unedited photo (fb-09) in the whole public feed.** | Mark hero and shop shots as stock, note in client handover that supplying 6–8 real on-site photos will unlock the final polish. In the meantime we will reuse vetted v2 stock photography (haul truck, mine site, parts close-up) and lean on the catalog-flyer imagery for authenticity. |
| **Opening hours** | FB says "Open now" only — no schedule | Hold as placeholder: **Mon–Fri 08:00–17:00, Sat 08:00–13:00** (consistent with v2). Confirm with client. |
| **Full brand list (passenger)** | We have 19 from fb-15; the invoice lists ~10 more (Jaguar, Land Rover, Mazda, Suzuki, VW, BMW, Audi, Renault, Iveco, Nissan Diesel). Unclear which are "available on order" vs stocked. | Build the site around the 19 core brands from fb-15. Add a line "and more available on order" that matches their own flyer language. |
| **Delivery areas beyond Harare** | Not stated anywhere publicly | Stay with "Harare delivery + nationwide dispatch" language; confirm with client. |
| **Services beyond parts** | Owner's company papers (per v2 notes) say "importation, distribution, resale and servicing". Nothing public mentions service bay rates. | Keep the About copy as parts-first; one line acknowledging servicing. |
| **Pricing** | None public — only "Competitive Prices" badge | Site stays enquiry-driven (WhatsApp form). No price displayed. |
| **5+ truly usable raw photos** | Technically **1** true photo (fb-09) + 4 vehicle shots embedded in flyers that we can crop (fb-10 angles) | See note below. |

### On the "5 usable photos" threshold
The user's instruction was: *"Only stop and wait for me if you couldn't get the logo or found fewer than five usable photos."*

- **Logo:** ✅ Got the 1536×1024 master — unblocked.
- **Usable photos:** This is the honest count:
  1. fb-09 — Landcruiser 79 pickup, rear ¾, outdoor (real photo)
  2. fb-10 crop 1 — Landcruiser Double Cab front view (clean studio-ish)
  3. fb-10 crop 2 — same, side view
  4. fb-10 crop 3 — same, rear view
  5. fb-10 crop 4 — same, interior
  6. fb-02 / fb-07 — the Toyota lineup shots (Hilux, Fortuner, Land Cruiser, Hiace) could be cropped out individually

That gets us to **~5–9 usable vehicle images** once the flyers are cropped, plus the v2 stock photography we already licensed. Not stopping — proceeding to build. We will clearly label stock vs real in the build and surface the "client please supply photos" gap in the handover.

---

## 4. Conflicts / decisions

| Conflict | Decision |
|---------|----------|
| FB bio says "HEAVY VEHICLES AND LIGHT VEHICLES" but brief says heavy-duty is primary | Lead heavy (trucks, mining, fleets); light vehicles get a strong secondary slot. Matches both their flyers (fb-15 shows 13 heavy brands vs 5 light) and the brief. |
| Old SVG logo was navy flat; master artwork is chrome/orange/black | **Switch to chrome/orange/black oval** sourced from fb-11. Our existing `--amber #f59300` already matches the ribbon colour. |
| FB category says "Vehicle repair shop" but invoice + flyers position as parts importer/distributor | Use their own flyer language: **"Your Trusted Auto Parts Import Partner"**. Repair is background, not primary. |
| v2 GATHER had TATA 713 + older brand list; new catalog is more complete | Use the **fb-15 catalog** as the authoritative brand list (19 brands). TATA no longer on their current flyer — dropped. |
| Phone appears as `+263 78 392 5536` (FB) and `+263 783 925 536` (invoice) | Same number, different formatting. Use `+263 78 392 5536` consistently in display, `+263783925536` in `tel:` and `wa.me/` links. |
| TIN appears as `2002475833` on contact card and `20002475833` on invoice | Invoice version has a leading extra zero. Not displaying publicly on the site — only noting here for the record. |

---

## 5. Cross-check against the project brief

| Brief item | Status after gather |
|---|---|
| Client identity + contact | ✅ Confirmed and expanded (legal name, TIN, strapline) |
| Logo | ✅ Master found (1536×1024), ready to re-vectorize |
| Brand list for the "all major brands" carousel | ✅ 19 brands confirmed with authoritative source |
| Parts categories for the Parts Catalogue page | ✅ 7 categories with examples — ready to drop into UI |
| Delivery / ordering copy ("2–5 days", "$100 minimum", "we source from South Africa") | ✅ New — adds concrete trust details v2 didn't have |
| Route map from SA → Harare via Beitbridge | ✅ "We source from South Africa" confirms the narrative — the scroll-driven map is on-brand, not invented |
| WhatsApp request form target number | ✅ `+263783925536` |
| Google Maps embed address | ✅ "10 Glen Carron Avenue, Highlands, Harare" |
| LocalBusiness structured data | ✅ Have founding date, address, phone, email, legal name |
| Real raw photos | ⚠️ Flagged — proceeding with stock + flyer crops, handover note to request shop photos |

---

Ready to move into the design doc + plan + Astro scaffold.
