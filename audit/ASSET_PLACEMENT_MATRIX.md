# REPORT 2 — ASSET PLACEMENT MATRIX
### The Leonida Experience · Artwork Audit
**Audit date:** 25 November 2026

---

## 0. THREE CONSTRAINTS THAT GOVERN EVERY ROW BELOW

**Constraint 1 — Resolution.** Every asset is 256×144. Nothing here can be a hero background, a full-bleed section image, or a large location scene. See REPORT 3 §4. This matrix therefore assigns images to **small surfaces** (≤256 CSS px), to **reference duty**, or to **procedural reconstruction** — never to full-bleed placement. Where a section wants a big image, the matrix specifies a **rebuilt** composition, not the raster.

**Constraint 2 — The site contradicts itself.** The live site promises "no official assets" in three places. Every file in the archive is official Rockstar artwork. **Report 1 §5** lays out three postures. This matrix is written for the recommended **Option A + B hybrid**: original art carries the experience; a single, clearly-labelled **Archive** strip carries the thumbnails. Rows marked **[B-only]** must not ship under Option A.

**Constraint 3 — The game is out.** GTA VI launched **19 November 2026** — six days ago (Rockstar Newswire, 6 Nov 2025 announcement; launch post 19 Nov 2026). The current site is built for *anticipation*: a "Hype Meter", a timeline ending in "TBA", "LAUNCH — the state line opens" as a future event, and copy like "a state that is not even out yet". **Every one of those is now factually wrong.** This is the single largest editorial defect in the project and it runs through four sections. The matrix reorganises the affected sections around **arrival and retrospective** rather than hype.

---

## 1. SECTION-BY-SECTION ASSIGNMENT MAP

Planned sections (from the brief) vs. what the site actually has today (from `src/App.tsx` / `siteContent.ts`). Gaps are called out because a placement plan that ignores them is fiction.

| # | Brief's section | Exists today? | Current ID | Change required |
|---|---|---|---|---|
| 1 | Hero — Enter Leonida | ✅ | `hero` | Keep; rebuild background procedurally |
| 2 | Welcome to Leonida | ✅ | `welcome` | Keep; rename its six regions to the **six official names** |
| 3 | **Leonida World Explorer** | ⚠️ partial | `welcome` (map) | Currently a 2D fan map with **invented** regions ("The Beaches", "The Swamps", "Small Towns") — needs the real six |
| 4 | Jason and Lucia | ✅ | `duo` | Keep; re-label stats as explicitly invented (they are) |
| 5 | **Supporting Characters** | ❌ **absent** | — | **New section needed.** Five official characters exist in the archive and have nowhere to go |
| 6 | **Vehicles and Wildlife** | ❌ **absent** | — | **New section needed.** Major asset group with no home |
| 7 | Leonida Timeline | ✅ | `timeline` | Keep; fill in the now-known launch date |
| 8 | **Hype Meter** | ✅ | `hype` | **Premise broken** — game is out. Convert to "Arrival Index" or retire |
| 9 | GTA VI Quiz | ✅ | `quiz` | Keep; ensure answers reference confirmed facts |
| 10 | **The Leonida Dispatch** | ❌ **absent** | — | **New section needed** — the editorial core |
| 11 | Fan Corner | ✅ | `fan` | Keep |
| 12 | Footer | ✅ | `footer` | Keep; fix the "no official artwork" claim if B is adopted |

**Net:** 4 of 12 planned sections do not exist. The three new ones (Supporting Characters, Vehicles & Wildlife, Dispatch) are precisely where the archive's richest content belongs. **This is not a redesign — it is an expansion.**

---

## 2. MASTER PLACEMENT MATRIX

Every asset, one row, one intentional decision. `—` = deliberately unused and why.

### 2.1 Hero

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-003** sky gradient | **Hero background** (source of truth) | Extracted 6-stop ramp → CSS `linear-gradient` + radial bloom | 16:9 → any | Full-bleed, `background-attachment: fixed` avoided (jank); use a fixed-position gradient layer behind content | Same gradient, re-angled to 170° for portrait | None — gradient is resolution-free | Ink cream `#FFF1DC` type over the upper third | Slow 40 s hue drift (±4°) + grain overlay at 12 fps | No | **No — this is the rebuild** |
| **LEO-004** palms + sky | **Hero foreground silhouette layer** | Reference → rebuilt as SVG palm silhouettes on separate z-plane | 16:9 | 3 layers: sky (LEO-003 ramp), palms at z-2 with 0.15 parallax, type at z0 | Palms crop to right third only; sky fills | Keep the **left two-thirds sky** — that is the copy zone | Type sits in empty sky, palms occlude nothing | Scroll parallax 0.15× + 2° sway on a 9 s sine | Pointer-reactive parallax (±8 px) | Yes, or rebuild |
| **LEO-011** Vice City beach | **Hero composition blueprint** | Reference only — do not ship | — | Steal its proportions: horizon at 46 %, 70 % empty frame | Same lesson: leave the top 40 % empty | — | — | — | — | — |
| **LEO-001** cover mosaic | **[B-only]** Archive strip | Thumbnail tile | 16:9 | 160 px tile | 128 px tile | none | Caption "Official cover" | Hover: 1.03× scale | Yes — opens lightbox at 256 px | No (would need R1) |
| **LEO-002** logo | — **UNUSED** | — | — | — | — | — | — | — | — | — |

> **Why LEO-002 is explicitly unused:** placing the official GTA VI logo in an unofficial fan hero is the single highest-risk trademark move available, and the site's own footer forbids it. If a logo is needed, reconstruct the wordmark in **Pricedown** (the actual series face) with a hand-drawn SVG gradient numeral — original work, infinitely scalable, no trademark copy.

### 2.2 Welcome to Leonida

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-007** Grassrivers airboat | Region card — **Grassrivers** | Rebuilt 3D scene + thumbnail chip [B] | 16:9 | Left-half scene; copy right | Stacked; image 100 % width at ≤320 px | Airboat right-of-centre retained | Scrim 35 % bottom for the region label | Card hover: reed instances sway | Yes — card opens region detail | Yes for R1; rebuild otherwise |
| **LEO-006** Ambrosia monster truck | Region card — **Ambrosia** | Reference | 16:9 | — | — | — | — | — | — | — |
| **LEO-009** Mount Kalaga sign | Region card — **Mount Kalaga** | Reference → 3D billboard | 16:9 | Sign as a 3D roadside object in the park scene | Sign only, tight crop | Keep statue + sign together | Label in the sky area (upper-right, L 168) | Billboard faces camera on scroll | Optional | — |
| **LEO-010** Port Gellhorn motel/dino | Region card — **Port Gellhorn** | Reference → 3D set piece | 16:9 | Dinosaur silhouette against dusk | Centre-crop the dinosaur | Keep dino, drop palms | Label upper-left | Silhouette parallax | Yes — hover glow on neon sign | — |
| **LEO-008** Keys sunglasses | Region card — **Leonida Keys** | Reference → near-plane object | 16:9 | Sunglasses as a foreground depth gag | Drop the gag; show water only | Bottom-centre object retained | Label in lower-left sand (L 185) | Depth gag: object at z-1 blurs on scroll | No | — |
| **LEO-005** frond canopy | **Section divider overlay** | Rebuilt SVG canopy | portrait-intent | Top-corner canopy vignette | Full top overlay, 35 vh | Use only the dense top band | — | Slow drift | No | — |
| **LEO-003/004** | *(used in Hero — not repeated here)* | | | | | | | | | |

> **Content correction needed:** the site's six regions are currently *invented* ("The Beaches", "The Swamps", "Small Towns", "The Keys", "The Highways", "Vice City"). Rockstar's six are **Vice City, Leonida Keys, Grassrivers, Ambrosia, Mount Kalaga National Park, Port Gellhorn**. Swapping them is the highest-value content change in the project — it converts fan invention into documented fact, and the archive already contains a matched postcard + background pair for each.

### 2.3 Leonida World Explorer (interactive)

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-020…025** all six postcards | **Interactive postcard deck** | 3D-tilted card stack | 4:3 / 16:9 mixed | Fanned deck, 6 cards; hover lifts and tilts in 3D | Horizontal scroll-snap carousel, one card at a time | LEO-025 presented **larger and straight-on** as the focal card | Region name + "Visit Leonida" stamp | Flip on select; 3D tilt follows pointer (±12°) | **Yes — primary interaction** | No (thumbnail only) |
| **LEO-025** Vice City postcard | **Focal card** | Larger straight-on card | 4:3 | 1.4× the size of the other five | Full-width card | none | — | Leads the deck; others fan behind it | Yes | No |
| **LEO-011…007** backgrounds | **Region detail backgrounds** | Rebuilt procedural scenes | 16:9 | Full-bleed **within the modal only**, at blur/low-detail | Same, lower tier | — | Heavy scrim (60 %) — it is a backdrop, not content | Cross-fade on region change | No | Rebuild |

> **Design note — the six must not be six identical cards.** See REPORT 7 §8 for the differentiated treatment (each region gets its own motion signature, palette accent, and layout rhythm). The postcards supply the *chrome*; the differentiation is design, not imagery.

### 2.4 Jason and Lucia

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-028** duo embrace | **Primary character presentation reference** | Rebuilt: original two-shot composition or 3D | 16:9 | Left 55 % portrait panel, right 45 % copy | Portrait panel 16:10, copy below | Two-shot centred; faces upper third | Type in the lower third over a 40 % scrim | Slow Ken-Burns 1.0→1.04 over 18 s | Hover: light shifts (matches existing `footnote: "Hover a card to shift the light"`) | Yes |
| **LEO-029** duo rooftop | **"Tension" register panel** | Rebuilt | 16:9 | Second panel in a horizontal duo gauntlet | Stacked | Weapons' diagonals retained | Scrim 50 % | Scroll-linked light sweep | No | Yes |
| **LEO-030** duo on car | **"Freedom / road" register panel** | Rebuilt | 16:9 | Third panel | Stacked | Car mass lower-right retained | Copy upper-left (L 118) | Parallax 0.2× | No | Yes |
| **LEO-027** Cal Hampton | **Supporting cast card** | Thumbnail chip [B] + reference | 16:9 | 224 px card | 160 px | Figure right-of-centre | Name lower-left | Hover lift | Yes | No |
| **LEO-026** Boobie Ike | **Supporting cast card** | Thumbnail chip [B] + reference | 16:9 | 224 px card | 160 px | Figure centre | Name over dark left band | Hover lift | Yes | No |
| **LEO-019** Raul | **Supporting cast card** | Thumbnail chip [B] | 16:9 | 224 px card | 160 px | Rifle diagonal | Name upper-left (dark) | Hover lift | Yes | No |
| **LEO-015** Boobie shard | **Character quote backdrop** | Low-opacity texture | 16:9 | 18 % opacity behind Boobie's quote | 12 % | — | — | — | No | No |
| **LEO-017** girl shard | **Supporting cast card — Real Dimez** | Thumbnail chip [B] | 16:9 | 224 px | 160 px | Face left-edge retained | Name over jersey | Hover lift | Yes | No |

> **Honesty requirement:** the existing `duo` section invents statistics ("DRIVING 88 / CHAOS 41"). That is fine *if* labelled — and it currently is (`statsNote: "Fan-invented, out of 100."`). Preserve that label. Do not let invented stats drift into a section that otherwise cites real Rockstar character copy.

### 2.5 Supporting Characters *(new section)*

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-027** Cal Hampton | Card 01 | chip + short bio | 16:9 | 3-up grid, 224 px art | 1-up, full-width art | left-third water kept as copy space | Name + role tag | Staggered reveal 60 ms | Yes — expands to bio | No |
| **LEO-015 / LEO-026** Boobie Ike | Card 02 | chip (026 preferred — full figure) | 16:9 | ″ | ″ | face upper-right | Name left band | ″ | Yes | No |
| **LEO-019** Raul Bautista | Card 03 | chip | 16:9 | ″ | ″ | rifle diagonal | Name upper-left | ″ | Yes | No |
| **LEO-017** Real Dimez (Bae-Luxe & Roxy) | Card 04 | chip | 16:9 | ″ | ″ | single figure — note this is *one* of the duo | Name + "duo" tag | ″ | Yes | No |
| **LEO-018** helicopter | — **not here** (belongs to Vehicles) | | | | | | | | | |
| **LEO-012** alligator | — **not here** (belongs to Wildlife) | | | | | | | | | |

> **Asset gap:** the archive has art for **Cal Hampton, Boobie Ike, Raul Bautista** and **one** of Real Dimez — but **no art for Brian Heder, Dre'Quan Priest, or the second Real Dimez member**, all of whom Rockstar documents. The section should therefore present **4 cards with art + 3 text-only entries**, rather than omitting documented characters or padding with duplicates. Text-only entries get a typographic treatment (initial monogram in Pricedown on a gradient field) — which is also the honest visual grammar for "we have words, not pictures".

### 2.6 Vehicles and Wildlife *(new section)*

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-016** yellow supercar | **Vehicle hero tile** | 3D plane on a card, or chip | 16:9 | Left 50 %, 3D-tilt card | Full-width card | Car centre-left kept whole | "SCISSOR DOORS" spec label | 3D tilt ±14°, specular sweep | **Yes — rotate on drag** | No |
| **LEO-013** superbike | Vehicle tile 02 | chip | 16:9 | Grid 2×2 | Stacked | wheel bottom-left + rider | "STUNT RIDER" label | Hover: wheel-spin blur (CSS) | Yes | No |
| **LEO-014** speedboat | Vehicle tile 03 | chip | 16:9 | ″ | ″ | boat + spray diagonal | "OFFSHORE" label | Wake trail CSS | Yes | No |
| **LEO-018** helicopter | Vehicle tile 04 | chip **+ rebuilt low-poly 3D** | 16:9 | ″ | ″ | heli centred | "AIR SUPPORT" label | Idle rotor spin (12 fps, CSS) | Yes — slow auto-rotate | No |
| **LEO-012** alligator | **Wildlife hero tile** | chip, larger (2×1 span) | 16:9 | Spans two columns | Full-width | jaws centre | "APEX" label | Hover reveal: teeth detail (CSS mask) | Yes — hover reveal | No |
| **LEO-014** flamingo (in-frame) | **Wildlife accent** | Crop the upper-right of LEO-014 | ≈1:1 | 96 px accent chip | 72 px | Crop to the flamingo only | none | Flap loop (3 frames, CSS) | No | No |
| **LEO-008** plane (in-frame) | **Wildlife/sky accent** | Crop upper area | wide | 120 px chip | 88 px | Crop to plane + sky | none | Slow drift | No | No |
| **LEO-006** monster truck | **Vehicle tile 05** (bonus) | chip | 16:9 | Grid row 2 | Stacked | truck centred | "OFF-ROAD" | Hover: dust puff | Yes | No |

> **Factual discipline:** Rockstar officially shows alligator, flamingo, helicopter, speedboat, motorcycle, yellow sports car and monster-truck-style off-roader in its artwork. Large species counts circulating online ("170+") are press-reported, **not** a Rockstar-published list — see REPORT 4 §4. The section should say "as seen in official artwork", never "all confirmed species".

### 2.7 Leonida Timeline

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-004** palms sky | **Timeline rail backdrop** | Low-opacity band | 16:9 | 10 % opacity behind the rail | 6 % | — | Type must stay ≥7:1 contrast | Progress line draws on scroll | No | No |
| *(no other assets)* | — | — | — | — | — | — | — | — | — | — |

> **Content correction — urgent.** The timeline currently ends with `date: "LAUNCH", year: "TBA"` and `note: "Placeholder — no confirmed date is asserted here."` The launch date is **19 November 2026** and the game is **out**. Leaving "TBA" on a fan site six days after launch reads as abandoned. Also: `t3` says "WINDOW: MOVES" with year 2025 — the actual sequence is Fall 2025 → **26 May 2026** (announced 2 May 2025) → **19 November 2026** (announced 6 Nov 2025). See REPORT 4 §2 for the sourced chain.

### 2.8 Hype Meter

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| *(no imagery — deliberately)* | — | — | — | — | — | — | — | — | — | — |

> **Premise is broken.** "Hype" for an unreleased game is coherent; "hype" six days after launch is not. Three options, in order of preference:
> 1. **Convert to "ARRIVAL INDEX"** — same tactile dial, same satisfying press, but now tallying *first-week* moments (miles driven, sunsets watched, times the alligator got you). Keeps the interaction, fixes the tense.
> 2. **Convert to "LEONIDA BY NUMBERS"** — a stat rail (state size, regions, species seen, etc.) with the dial as decoration.
> 3. **Retire the section** and give its vertical space to the Dispatch.
>
> Keeping it as-is is the worst option: it is the most visibly stale thing on the site.

### 2.9 GTA VI Quiz

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-020…025** postcards | **Quiz result card art** | One postcard per rank | 16:9 | 200 px result card | 160 px | — | Rank label over the matte | Deck-flip on result | Yes | No |

> **Quiz audit note:** answers must now be verifiable post-launch facts (six region names, the two protagonists, the launch date, the platforms). Any question built on pre-launch rumour is a liability. See REPORT 6 §7 for a vetted question bank.

### 2.10 The Leonida Dispatch *(new section)*

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-028** duo embrace | Article 03 hero (character piece) | Large card | 16:9 | 55 % width card | Full-width | two-shot | Category tag top-left | Hover: slow 1.03× zoom | Yes — opens article | Yes |
| **LEO-017** girl shard | Article 02 hero (Vice City identity) | Large card | 16:9 | ″ | ″ | face left | ″ | ″ | Yes | Yes |
| **LEO-012** alligator | Article 05 hero (wildlife) | Card | 16:9 | 33 % width | Full-width | jaws | ″ | ″ | Yes | Yes |
| **LEO-018** helicopter | Article 06 hero (vehicles) | Card | 16:9 | 33 % | Full-width | centred | ″ | ″ | Yes | Yes |
| **LEO-021** Grassrivers postcard | Article 02 inline | Inline figure | 16:9 | 480 px | Full-width | — | Caption below | Reveal on scroll | No | No |
| **LEO-024** Port Gellhorn postcard | Article 02 inline | Inline figure | 16:9 | ″ | ″ | — | ″ | ″ | No | No |
| **LEO-001** cover mosaic | Article 04 hero (trailer details) | Card | 16:9 | 33 % | Full-width | — | ″ | ″ | Yes | Yes |

> **Resolution honesty inside articles:** article heroes want 800–1200 px. The archive gives 256. So article heroes are **rebuilt/commissioned**, with the thumbnails demoted to *inline "reference" figures* at 480 px with a visible "official artwork, thumbnail" caption. That is both honest and better-looking than a blurry full-bleed.

### 2.11 Fan Corner

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-002** logo | **"UNOFFICIAL" stamp, inverted** | Do **not** use. Replace with a typographic stamp | — | — | — | — | — | — | — | — |
| **LEO-025** Vice City postcard | Personal "postcard from Leonida" prop | 192 px card | 4:3 | 192 px, tilted 4° | 160 px | — | Handwritten-style caption | Slow 2° float loop | No | No |
| **LEO-003** sky ramp | Section background | Gradient | — | bottom 60 % of section | ″ | — | — | — | No | No |

> The section already declares `chips: ["NO ADS", "NO TRACKERS", "NO RUMOURS", "JUST THE HYPE"]`. "JUST THE HYPE" is now stale for the same reason as §2.8 — suggest "JUST THE LOVE" or "JUST THE STATE".

### 2.12 Footer

| Asset | Placement | Format | AR | Desktop | Mobile | Crop | Overlay | Animation | Interactive | Higher-res? |
|---|---|---|---|---|---|---|---|---|---|---|
| **LEO-003** sky ramp (reversed) | Footer gradient, bleeding down to black | Gradient | — | Full-width, 40 vh | 28 vh | — | Cream ink | — | No | No |

---

## 3. ASSETS WITH NO PLACEMENT — EXPLICIT "KEEP UNUSED"

The brief requires an explicit decision for every asset, including "do not use". These are deliberate exclusions with reasons — not oversights.

| Asset | Decision | Reason |
|---|---|---|
| **LEO-031** duplicate cover | **Do not ship** | Byte-identical to LEO-001. Retired from manifest; file preserved. |
| **LEO-002** official logo | **Do not ship** | Trademark risk; directly contradicts the site's stated "no official artwork, logo or promotional material" footer. Reconstruct with Pricedown + SVG numeral if a mark is needed. |
| **LEO-005** 9:16 frond canopy | **Do not ship as-is** | Labelled portrait, delivered 16:9 — the composition is letterboxed. Ship only as a *rebuilt* SVG canopy overlay (as assigned in §2.2). |
| **LEO-001** cover mosaic | **Do not ship as a section image** | 85.6 edge-energy at 256 px means the panel grid is illegible; enlarging it destroys the one thing that makes it interesting. Allowed **only** as a 160 px archive tile + a 33 % article card **[B-only]**. |
| **LEO-030** duo on car | **Reference only — no dedicated slot** | Its "freedom/road" register is redundant with LEO-028 (intimacy) + the Vehicles section. Placing all four duo artworks would make the character story repetitive. Documented as a candidate if a fourth character panel is ever added. |
| **LEO-006** monster truck | **Optional / conditional** | Assigned as "Vehicle tile 05 (bonus)" — ship only if the Vehicles grid needs a sixth cell. Otherwise reference-only. |
| **LEO-008** plane crop | **Optional accent** | Ship only if the Wildlife accent row needs a third item. |
| **LEO-023** Mount Kalaga postcard | **Archive strip only** | Its region is represented by LEO-009 (background) in the Explorer. Shipping both in the same section duplicates the region. |
| **LEO-022** Leonida Keys postcard | **Archive strip only** | Region represented by LEO-008 in the Explorer. |

**Coverage check:** 31 files → 29 usable in some role (thumbnail, reference, or thumbnail+reference) → 2 explicitly excluded (LEO-031 duplicate, LEO-002 logo) → plus 4 conditional. **Zero assets unaccounted for.**

---

## 4. THE COVER MOSAIC — EXACT GRID SPEC

Derived from NCC template matching (REPORT 3 §3). Because the shards are proven crops of LEO-001, the mosaic can be rebuilt as a **deterministic CSS grid** rather than re-designed. Coordinates are fractions of a 4-column × 3-row grid over the 16:9 cover.

| Grid cell | Column span | Row span | Shard | Asset ID | Notes |
|---|---|---|---|---|---|
| R1C1 | 1 | 1 | helicopter | LEO-018 | cleanest silhouette |
| R1C2–R1C3 | 2–3 | 1 | *(logo VI numeral zone)* | — | leave empty / place reconstructed numeral |
| R1C4 | 4 | 1 | boat + flamingo | LEO-014 | |
| R2C1 | 1 | 2 | *(palm strip, hidden behind logo)* | — | **unobtainable** — do not fake |
| R2C2–C3 | 2–3 | 2 | *(logo wordmark zone)* | — | |
| R2C4 | 4 | 2 | Raul | LEO-019 | |
| R3C1 | 1 | 3 | girl | LEO-017 | |
| R3C2 | 2 | 3 | alligator | LEO-012 | |
| R3C3 | 3 | 3 | yellow car | LEO-016 | |
| R3C4 | 4 | 3 | Boobie Ike + bike | LEO-015 / LEO-013 | the only cell holding two shards |

**Two honest caveats:**
1. The **hidden palm-frond strip** behind the logo is a tenth panel Rockstar confirmed exists but for which this archive holds **no shard**. Do not invent it. Leave the logo zone as a typographic void — that is the correct, honest answer.
2. The measured positions are from a 256 px source; at that scale ±2 % positional error is expected. The grid above is the *intended* arrangement. Verify against the 2560 px original if Option R1 is ever taken.

---

## 5. DESKTOP / MOBILE DIVERGENCE

The archive is 100 % landscape. Mobile is portrait. This is not a resize problem — it is a composition problem.

| Section | Desktop composition | Mobile composition | Strategy |
|---|---|---|---|
| Hero | Sky gradient full-bleed; palm silhouettes right; type left, 3 lines at 12 vw | Type 5 lines at 17 vw, palms reduced to a 30 % top-right corner motif | **Recompose, don't crop.** Gradient is free at any AR; palms are SVG and can be repositioned. |
| Welcome / Explorer | 6-up fanned card deck | Horizontal scroll-snap, 1 card at a time, 88 vw | Native scroll, no pin |
| Duo | Side-by-side portrait + copy | Portrait above, copy below | Stack |
| Supporting cast | 3-up grid | 1-up, art 100 % width | Stack, art at 320 px max |
| Vehicles/Wildlife | 2×2 + a 2-col feature | 1-up, feature first | Stack |
| Timeline | Horizontal rail | Vertical rail | Native reflow |
| Dispatch | 3-up cards | 1-up | Stack |
| **Never** | Full-bleed character art | Full-bleed character art | Not possible at 256 px in either orientation |

**Key rule:** because no asset can be full-bleed, mobile is *not* a degraded experience here — it is the same experience, and in several sections (postcard deck, thumbnails at 160 px) it is **closer to native resolution than desktop**. Design mobile first for once: the constraint and the target agree.

---

## 6. INTERACTION BUDGET

Not every image should be interactive. Assignments and the reason for each:

| Interaction | Assets | Why it earns its place | Cost |
|---|---|---|---|
| **3D tilt on pointer** | All 6 postcards; LEO-016 car | Postcards are physical objects — tilt is the *honest* affordance for a card. Car gets tilt because it is a flat plane with a specular surface. | Low — transform3d, no JS per-frame if using CSS vars |
| **Hover reveal** | LEO-012 alligator | The gator's jaw is the most dramatic detail in the archive; a reveal rewards attention without a click | Low |
| **Expand / lightbox** | LEO-001, LEO-012–019 (archive tiles) | These are thumbnails; enlarging to 256 px native is the *only* honest way to show them larger | Low |
| **Drag to rotate** | LEO-016 → rebuilt 3D car | Only if the car is rebuilt in 3D. Do not fake rotation on a 2D bitmap. | High |
| **Scroll-linked parallax** | LEO-004 palms (hero) | Depth cue that makes the hero feel like a space, not a picture | Low |
| **No interaction** | LEO-027, LEO-026, LEO-019, LEO-017 (cast cards) | Cards already lift on hover; adding tilt to 4 cards in a grid creates visual noise | — |
| **No interaction** | LEO-003 gradient | It is a background. Backgrounds that react to the pointer are a distraction. | — |

**Anti-pattern to avoid:** the current site already has `footnote: "Hover a card to shift the light. Tap to hold it."` — good instinct, keep that grammar and extend it, rather than adding a second competing interaction language.

---

## 7. ANIMATION OPPORTUNITIES PER ASSET

| Asset | Motion | Technique | Duration / easing | Reduced-motion |
|---|---|---|---|---|
| LEO-003 ramp | Slow hue drift ±4° | CSS `@keyframes` on a gradient layer | 40 s, linear, infinite | Static |
| LEO-004 palms | 0.15× scroll parallax + 2° sway | GSAP `ScrollTrigger` scrub + CSS sine | scrub lag 1; sway 9 s | Static, no parallax |
| Postcards | 3D tilt + lift | CSS `perspective` + `rotateX/Y` from pointer vars | 180 ms ease-out | No tilt; instant states |
| Postcard select | Flip to reveal region detail | CSS `rotateY(180deg)` + `backface-visibility` | 520 ms `cubic-bezier(.2,.8,.2,1)` | Cross-fade 80 ms |
| LEO-012 alligator | Jaw reveal | `clip-path` inset transition | 400 ms | Instant |
| LEO-018 helicopter | Rotor idle | CSS `rotate` on a pseudo-element | 900 ms linear infinite | Static |
| Cast cards | Staggered entrance | Framer Motion `whileInView`, 60 ms stagger | 400 ms, `ease-out` | Instant |
| Timeline rail | Progress draw | ScrollTrigger `scrub` on `scaleX` | 1:1 scrub | Static full-width |
| Archive mosaic | Hover 1.03× + brightness | CSS transform + filter | 200 ms | Instant |
| Duo portrait | Ken Burns 1.0→1.04 | CSS transform, 18 s | linear, alternate | Static |

---

## 8. HIGHER-RESOLUTION REQUIREMENTS — CONSOLIDATED

Which assets genuinely need re-sourcing, and what the site does if they are not:

| Priority | Assets | If resolved (R1) | If not resolved (current plan) |
|---|---|---|---|
| **P0 — blocks a section** | None | — | Every section works at thumbnail scale by design |
| **P1 — quality ceiling** | LEO-028, LEO-030, LEO-001, LEO-012, LEO-016, LEO-018 | Could become real 800 px+ editorial imagery; hero could ship the official cover | Rebuilt procedurally; thumbnails used as reference/inline only |
| **P2 — nice to have** | LEO-020…025 postcards | Postcards could be 600 px and genuinely beautiful | 192 px stamps + CSS chrome — reads as *intentional* miniature |
| **P3 — irrelevant** | LEO-003 | — | Already the best possible solution (gradient) |

**Standing rule:** never enlarge a thumbnail to fill a space. If a layout slot needs 800 px of image and the archive has 256 px, the honest options are (a) shrink the slot, (b) rebuild the image, (c) re-source it. There is no fourth option.

---

## 9. PLACEMENT COVERAGE AUDIT

| Category | Files | Placed | Archive-only | Reference-only | Unused |
|---|---|---|---|---|---|
| Main art | 2 | 1 | 0 | 0 | **1 (LEO-002 logo)** |
| Backgrounds | 9 | 6 | 0 | 3 | 0 |
| Shards | 8 | 8 | 0 | 0 | 0 |
| Postcards | 6 | 4 | 2 | 0 | 0 |
| Characters | 5 | 4 | 0 | 1 | 0 |
| Root duplicate | 1 | 0 | 0 | 0 | **1 (LEO-031)** |
| **Total** | **31** | **23** | **2** | **4** | **2** |

23 assets receive an active placement · 2 are archive-strip only · 4 are reference-only · 2 are deliberately unused (1 duplicate, 1 trademark). **Every file accounted for.**

---

**End of Report 2.**
