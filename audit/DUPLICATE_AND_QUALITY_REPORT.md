# REPORT 3 — DUPLICATE & QUALITY REPORT
### The Leonida Experience · Artwork Audit
**Audit date:** 25 November 2026 · **Archive:** `Art works.zip` (31 entries)

**Method.** Three passes, all reproducible:
1. **Exact identity** — full-file MD5 of every decoded file.
2. **Perceptual identity** — dHash-64 (grayscale 9×8 gradient hash, Hamming distance). Distance 0 = perceptual clone; ≤8 = near-clone; 9–16 = same family; >16 = distinct image.
3. **Derivation proof** — normalised cross-correlation (NCC) template matching of every cover shard against the official cover mosaic at 9 scales × a 2 px scan grid, to prove whether a shard is a real crop of the cover or an independent artwork.

---

## 1. EXACT DUPLICATES

### 1.1 The only exact duplicate

| Field | File A | File B |
|---|---|---|
| Path | `Art works/igallery_gta-6-artworks_gta-6-cover-art-official-landscape-144.avif` *(archive root)* | `Art works/main art works/igallery_gta-6-artworks_gta-6-cover-art-official-landscape-144.avif` |
| Asset ID | LEO-031 | LEO-001 |
| Bytes | 19,196 | 19,196 |
| MD5 | `4a0585c415…` | `4a0585c415…` |
| dHash distance | **0** | **0** |
| Dimensions | 256 × 144 | 256 × 144 |

**Verdict — verified byte-identical, not a re-encode.** This is a packaging artefact: the cover art was left loose at the archive root *and* filed in `main art works/`.

**Preferred version: LEO-001** (`main art works/`). Reason: it sits in a semantically correct directory with the logo asset, so path-based tooling and future maintenance stay coherent. **Retire LEO-031 from all manifests** — but per the audit rules, **do not delete the file**.

**No other exact duplicates exist.** All remaining 29 files are unique.

---

## 2. NEAR DUPLICATES & SAME-FAMILY GROUPS

dHash distances across the whole set. The nearest non-zero pair in the archive is **16** — meaning the entire set is otherwise visually distinct. Grouping below is therefore *semantic* (same subject/artwork lineage), not perceptual-clone.

### Group D1 — Official cover mosaic

| ID | Role | dHash vs LEO-001 |
|---|---|---|
| LEO-001 | Master cover (preferred) | — |
| LEO-031 | Exact duplicate | 0 |

### Group D2 — "Artwork 1" sky (three aspect cuts)

| ID | Variant | dHash vs LEO-003 | vs LEO-004 |
|---|---|---|---|
| LEO-003 | Bare sky gradient, no foreground | — | 26 |
| LEO-004 | Same sky + 6 palm silhouettes | 26 | — |
| LEO-005 | Same sky + dense top-corner frond canopy | 33 | 37 |

**These are not duplicates — they are three different compositions** sharing one sky. Distances of 26–37 are far above clip level.

**Important technical note:** LEO-005 is labelled `9-16` but is delivered as a **256×144 (16:9) file**. The artwork content is composed for portrait but the file is landscape — the vertical composition has been letterboxed/padded into a landscape frame. It is therefore **not usable as a portrait asset** without re-cropping away ~half the width.

**Preferred: LEO-004** for any horizontal use (it is the only variant with a usable left-hand sky safe area). **LEO-003** for gradient extraction (see §5). **LEO-005** only if a portrait poster is being rebuilt from scratch.

### Group D3 — Jason & Lucia lineage (four distinct artworks, one subject family)

| ID | Composition | dHash vs LEO-028 |
|---|---|---|
| LEO-028 | Close embrace, foreheads touching, sunset water | — |
| LEO-029 | Rooftop, armed, helicopter searchlight, night skyline | 33 |
| LEO-030 | Seated on muscle-car hood, palms, low-rise blocks | 30 |
| LEO-001 | Duo as one panel inside the cover mosaic | 32 |

**Verdict: four genuinely different artworks, all worth keeping.** They are not resolution variants of one another. Each carries a distinct emotional register — intimacy (028), threat (029), freedom/road (030), iconography (001).

**Preferred for a single "hero duo" moment: LEO-028.** It has the tightest two-shot, the most even luminance (so it needs the least scrim), and the warmest palette — the most emotionally legible frame in the archive. LEO-030 is the best *narrative* frame (car + couple + neighbourhood). LEO-029 is the best *tension* frame.

### Group D4 — Visit Leonida postcards

All six are distinct. Nearest pair is **LEO-020 ↔ LEO-021** at distance 16 (both dark, warm, low-contrast aerials) — still clearly different subjects. Notably **LEO-025 (Vice City) is the odd one out**: 192×144, 4:3, straight-on, bright, and the only card not rotated inside its matte.

**No deduplication warranted. But note the series is visually inconsistent** — one card breaks the grid. See §3.4.

---

## 3. DERIVATION ANALYSIS — SHARDS ARE REAL COVER CROPS

Template matching all 8 shards against LEO-001 (normalised to 384×216) returned strong, unambiguous hits. This proves the shard set is a **decomposition of the official cover**, not eight independent artworks — a critical fact for the placement matrix, because it means the shards can be re-composed back into the original mosaic.

| Shard | NCC *r* | Scale (× cover width) | Position (fraction of cover) | Confidence | Visual role in cover |
|---|---|---|---|---|---|
| LEO-017 girl | **0.805** | 0.19 | x 0.01–0.20, y 0.61–0.80 | **High** | Lower-left panel |
| LEO-018 helicopter | **0.739** | 0.19 | x 0.01–0.20, y 0.14–0.33 | **High** | Upper-left panel |
| LEO-016 car | **0.718** | 0.22 | x 0.20–0.42, y 0.66–0.88 | **High** | Lower-left-centre |
| LEO-014 boat | **0.681** | 0.26 | x 0.51–0.77, y 0.08–0.35 | **High** | Upper-centre-right |
| LEO-012 alligator | **0.669** | 0.19 | x 0.42–0.61, y 0.71–0.90 | **Medium-High** | Bottom-centre |
| LEO-015 boobie | 0.617 | 0.10 | x 0.15–0.25, y 0.90–1.00 | **Low** | *Measured hit is implausible*; visual inspection places Boobie at **bottom-right, x ≈ 0.75–1.00, y ≈ 0.68–1.00** |
| LEO-013 bike | 0.589 | 0.19 | x 0.79–0.98, y 0.66–0.85 | Medium | Lower-right |
| LEO-019 raul | 0.573 | 0.19 | x 0.80–0.99, y 0.19–0.38 | Medium | Upper-right |

**Interpretation.** Seven of eight shards are confidently placed. LEO-015's low score is a *matcher* failure, not an evidence failure: at 0.10 scale the correlation is dominated by the flat dark background, and it latched onto the wrong panel. Human inspection of the mosaic resolves it unambiguously — Boobie occupies the bottom-right corner, adjacent to the bike.

**Why this matters for implementation.** Because the shards tile the cover, a developer can rebuild the mosaic as a **CSS grid of eight `<img>` tiles at a documented set of grid coordinates** — the layout is known data, not something to re-invent. See REPORT 2 §4 for the exact grid spec.

**Corollary:** the shards are **crops, not stand-alone artworks** — so any use of a shard outside the mosaic is a *re-composition*. That is legitimate creatively, but it should be a deliberate choice, not a default. The one shard that reads perfectly as a stand-alone image is **LEO-018 (helicopter)** — clean silhouette, centred, unambiguous.

### 3.1 Same-artwork, different resolution

**None exist in this archive.** Unlike a normal asset drop, there is no 1×/2×/4× ladder — every file is at the same 256×144 thumbnail tier. There is therefore **no "prefer the larger version" decision to make anywhere.** The only resolution variance is LEO-025 at 192×144.

### 3.2 Same-artwork, different aspect ratio

Only one true case: **Group D2** (LEO-003/004/005). Everything else is 16:9. There is **no portrait or square variant of any character or location artwork**, which is a genuine constraint on mobile design — mobile hero and mobile cards must be composed by *cropping within a landscape source*, or by procedural means.

### 3.3 Similar compositions (visual-rhythm hazard, not duplicates)

Two trios risk looking repetitive if placed adjacently:

- **Wide-sunset-background trio:** LEO-004, LEO-006, LEO-011 all read as "small subject, huge orange/pink sky, horizon low". Placing them consecutively will make the page feel like one image on loop. **Separate them with a dark or high-detail asset** (LEO-015, LEO-012, LEO-026).
- **Postcard series (all six):** identical deckle-frame treatment on a dark matte. That repetition is *intentional and good* inside a postcard component — but it means the postcards cannot also be used as standalone section imagery without the page reading as a stamp album.

### 3.4 Series inconsistency

LEO-025 (Vice City postcard) breaks the set on four axes: aspect (4:3 not 16:9), rotation (0° not 3–6°), brightness (L 148 vs 77–111 for the rest), and width (192 px, 75 % of the others). In a uniform postcard UI it will look like the odd one out. **Mitigation: make it the deliberate focal card** — the "hero" card of the six, presented straight-on and larger, with the other five fanned behind it. That turns the inconsistency into hierarchy.

---

## 4. LOW-RESOLUTION REGISTER

**All 31 assets are low-resolution.** Ranking by *severity for the uses a site like this would want*, computed as the linear upscale factor required to fill the placement.

| Placement target | Required source px (desktop, 2× DPR) | Available | Upscale factor | Verdict |
|---|---|---|---|---|
| Full-bleed hero 1440 CSS | 2880 × 1620 | 256 × 144 | **11.25×** | Impossible |
| Full-bleed section bg 1280 CSS | 2560 × 1440 | 256 × 144 | **10.0×** | Impossible |
| Half-width feature at 720 CSS | 1440 × 810 | 256 × 144 | **5.6×** | Unacceptable |
| Card image at 380 CSS | 760 × 428 | 256 × 144 | **3.0×** | Visibly soft — avoid |
| Card image at 256 CSS | 512 × 288 | 256 × 144 | **2.0×** | Borderline |
| Thumbnail chip at 160 CSS (1.5× DPR) | 240 × 135 | 256 × 144 | **0.94×** | ✅ **Native — correct use** |
| Mosaic tile at 200 CSS (1× DPR) | 200 × 113 | 256 × 144 | 0.78× | ✅ Native |
| Postage-stamp UI at 96 CSS (3× DPR) | 288 × 162 | 256 × 144 | 1.12× | ✅ Acceptable |

### 4.1 Assets that must never be enlarged

**29 of 31.** Specifically every file with high edge-energy, because that is exactly the detail that turns to mush: **LEO-001/031 (E 85.6), LEO-013 (74.7), LEO-015 (73.2), LEO-019 (68.3), LEO-012 (68.1), LEO-017 (67.8), LEO-018 (67.2), LEO-014 (66.2), LEO-025 (65.8), LEO-016 (65.5)**.

### 4.2 The two exceptions

| ID | Why it tolerates enlargement | Practical limit |
|---|---|---|
| **LEO-003** (bare sky gradient) | E = **23.4**, the lowest in the archive. It contains no high-frequency information — a 4-stop vertical colour ramp with soft cloud banding. Upscaling a smooth gradient produces *no visible artefacts*; banding can be smoothed further with a 1 % dither. | Comfortable to ~1024 px wide. Beyond that, **stop scaling the raster and reproduce the ramp as a CSS/WebGL gradient** — that is infinite resolution at zero bytes. |
| **LEO-002** (logo lockup) | Flat graphic on 71 % pure black. No photographic detail to destroy. | ~300 px. But see the licence flag — shipping the logo is a positioning decision, not a quality one. |

### 4.3 Honest note on super-resolution

AI upscaling these files would produce *plausible* pixels, not recovered ones — invented detail dressed as the original artwork. For official Rockstar art that is both a quality failure (the upscaler will hallucinate palm fronds, faces, and lettering) and an integrity failure (it misrepresents a published artwork). **Do not upscale. Re-source or re-build.**

---

## 5. REMEDIATION PLAN — FOR EVERY ASSET THAT IS TOO SMALL

The brief requires a concrete recommendation per shortfall. There are four legitimate routes; each asset is assigned exactly one.

| Route | Code | Meaning |
|---|---|---|
| Re-source from publisher | **R1** | Obtain the genuine higher-res original from Rockstar's media hub (`rockstargames.com/VI/media/artwork-wallpapers`, 2560×1440 / 2560×1080 / 1920×1920 / 1920×2124 cuts). Requires the licence decision in Report 1 §5. |
| Re-build procedurally | **R2** | Discard the raster; author the image as CSS gradient / SVG / Three.js geometry. Infinite resolution, tiny payload, and it is *original* work. |
| Reference only | **R3** | Do not ship. Use as art-direction reference for original commissioned/generated compositions. |
| Thumbnail only | **R4** | Ship at ≤256 CSS px where the resolution is genuinely sufficient. |

| ID | Asset | Route | Specific action |
|---|---|---|---|
| LEO-001 | Cover mosaic | **R3 → R2** | Use as the layout blueprint, then rebuild the 8-panel mosaic in CSS grid + original panel art (R2). If the licence clears, R1 gives the 2560 px master. |
| LEO-002 | Logo lockup | **R3** | Do not ship under the current "no official assets" promise. If kept, re-set the wordmark in **Pricedown** (the actual series wordmark face) and draw the VI numeral as an SVG gradient — that is a reconstruction, not a copy, and it scales infinitely. |
| LEO-003 | Bare sky | **R2** ✅ | Extract the 6-stop ramp and reproduce as a CSS `linear-gradient` + radial sun bloom. This is the single most valuable technical finding in the audit: **one 1.2 KB file becomes a resolution-independent sky.** |
| LEO-004 | Palms sky | **R3 → R2** | Ship as reference; rebuild palms as SVG silhouettes or instanced 3D quads over the LEO-003 gradient. |
| LEO-005 | Frond canopy 9:16 | **R3** | Content composed for portrait but delivered 16:9 — unusable as-is. Reference for a portrait canopy overlay only. |
| LEO-006 | Ambrosia 4×4 | **R3** | Reference for a procedural 3D monster-truck silhouette moment. |
| LEO-007 | Grassrivers airboat | **R3** | Reference for the Grassrivers 3D scene (reed instances + fog + airboat silhouette). |
| LEO-008 | Leonida Keys sunglasses | **R3** | Reference for a foreground-object depth gag (an object at the near plane). |
| LEO-009 | Mount Kalaga sign | **R3** | Reference for in-world signage as a 3D billboard. |
| LEO-010 | Port Gellhorn motel/dino | **R3** | Reference for the roadside-attraction set piece. |
| LEO-011 | Vice City empty beach | **R3** | **Best text-overlay composition in the archive** — use as the *blueprint* for a procedural empty-beach hero (70 % empty frame is a design asset). |
| LEO-012 | Alligator shard | **R4** | 160 px mosaic tile. |
| LEO-013 | Bike shard | **R4** | 160 px mosaic tile. |
| LEO-014 | Boat shard | **R4** | 160 px mosaic tile. |
| LEO-015 | Boobie shard | **R4** | 160 px mosaic tile; best tile for a caption overlay (darkest, L 98). |
| LEO-016 | Car shard | **R4** | 160 px tile; also the best **UV-mapping plane** for a 3D "shard on a card" effect (flat vehicle plane). |
| LEO-017 | Girl shard | **R4** | 160 px tile. |
| LEO-018 | Helicopter shard | **R4 + R2** | 160 px tile, **plus** rebuild as a 3D low-poly helicopter silhouette — cleanest isolated silhouette in the set. |
| LEO-019 | Raul shard | **R4** | 160 px tile. |
| LEO-020 | Ambrosia postcard | **R4 + R2** | 192 px stamp; rebuild the deckle-frame + tilt chrome in CSS at any size. |
| LEO-021 | Grassrivers postcard | **R4 + R2** | ″ |
| LEO-022 | Leonida Keys postcard | **R4 + R2** | ″ |
| LEO-023 | Mount Kalaga postcard | **R4 + R2** | ″ |
| LEO-024 | Port Gellhorn postcard | **R4 + R2** | ″ |
| LEO-025 | Vice City postcard | **R4 + R2** | 192 px *focal* stamp (it is 4:3 and straight — present it larger, straight-on). |
| LEO-026 | Boobie Ike | **R3** | Reference for an original nightclub-portrait composition. |
| LEO-027 | Cal Hampton | **R3** | Reference; its left-third copy space is the composition lesson worth stealing. |
| LEO-028 | Duo embrace | **R3** | **Primary character-presentation reference.** Rebuild as an original two-shot (3D or commissioned art), not a shipped raster. |
| LEO-029 | Duo rooftop | **R3** | Reference for the "tension" register. |
| LEO-030 | Duo on car | **R3** | Reference for the "road/freedom" register. |
| LEO-031 | Duplicate cover | **—** | Retire from manifest. Do not ship, do not delete. |

**Summary of routes:** R2 (rebuild) ×3 · R3 (reference) ×17 · R4 (thumbnail) ×8 · R4+R2 ×6 · retire ×1. **Zero assets are recommended for R1** under the site's current legal posture — R1 only becomes viable if the project deliberately switches to a fan-gallery posture.

---

## 6. QUALITY RATINGS (per-intended-use, not absolute)

The same 256 px file can be grade **A** as a thumbnail and **F** as a hero. Rating against the recommended role from §5:

| Grade | Count | Assets | Meaning |
|---|---|---|---|
| **A** — fit for recommended use | 3 | LEO-003 (as gradient source), LEO-012–019 (as 160 px tiles) | Native resolution, no compromise |
| **B** — good with caveats | 6 | LEO-020–025 (as 192 px stamps — the tilt/matte reduces perceived softness) | Acceptable |
| **C** — reference-grade only | 17 | LEO-004–011, 026–030, 002 | Cannot ship at size; excellent as direction |
| **D** — compromised | 3 | LEO-001 (too much detail for 256 px — the panel grid is illegible at native size), LEO-005 (portrait content in landscape file), LEO-025 (breaks series specs) | Needs rebuild to be useful |
| **F** — do not ship | 2 | LEO-031 (duplicate), LEO-005 (as portrait) | — |

**Sharpness caveat, stated plainly:** even the "A" grade tiles are 14 KB AVIF files that have already been through CDN compression. At 160 px they look correct; at 320 px they show compression mush in the high-frequency areas (alligator teeth, bike fairing decals, chain links). This is a hard ceiling.

---

## 7. DUPLICATE / QUALITY ACTION LIST

| # | Action | Files | Risk if ignored |
|---|---|---|---|
| 1 | Drop LEO-031 from every manifest, keep the file | 1 | Double-counted assets; confusion about which path to import |
| 2 | Canonicalise the cover as LEO-001 `main art works/…` | 1 | Two import paths for one image |
| 3 | Treat D2 (003/004/005) as three distinct compositions, never as "variants" | 3 | Wrong aspect chosen for a slot; LEO-005 stretched |
| 4 | Never present D3 (028/029/030/001) as one artwork at different sizes | 4 | Misrepresents four artworks as one |
| 5 | Ship shards only at ≤160 px, in mosaic positions from §3 | 8 | Blurry mosaic; loss of the "these tile the cover" story |
| 6 | Ship postcards only at ≤192 px, with CSS-rebuilt deckle chrome | 6 | Soft stamps; inconsistent series reads as a bug |
| 7 | Promote LEO-025 to focal card, not a sixth equal card | 1 | The 4:3/bright/straight card looks broken |
| 8 | Extract LEO-003's ramp, then retire the raster | 1 | Shipping an 11× upscale where a gradient would be perfect |
| 9 | Resolve the licence posture before any of the above ships | 31 | The site publicly contradicts itself |

---

**End of Report 3.**
