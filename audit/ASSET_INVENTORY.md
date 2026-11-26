# REPORT 1 — ASSET INVENTORY
### The Leonida Experience · Artwork Audit
**Audit date:** 25 November 2026
**Source archive:** `Art works.zip` (315,803 bytes, 31 entries)
**Method:** Archive extracted **read-only to an OS temp directory** (the original `.zip` and all project files were not touched). Every file was opened and decoded with Pillow 13.0.0, measured, hashed (MD5), perceptually hashed (dHash-64), colour-quantised, and **visually inspected** as upscaled contact sheets. No filename-only assumptions were made.

---

## 0. HEADLINE FINDING

> **Every single asset in the archive is a 256 × 144 gallery thumbnail.**
> The `-144` suffix in every filename is the CDN thumbnail variant. There is **no high-resolution master anywhere in the archive**, no vector, no layered source, and no alpha channel.

| Metric | Value |
|---|---|
| Files discovered | **31** |
| Unique images | **30** (1 exact duplicate) |
| Resolution | 30 × `256×144`, 1 × `192×144` |
| Combined on-disk size | ~307 KB total — *all 31 files together are smaller than a single modern hero JPEG* |
| Files with transparency | **0** (all decoded as `RGB`, no alpha, no `transparency` chunk) |
| Formats | 31 × AVIF (ISO-BMFF, `av01`) |
| Aspect ratios | 30 × 16:9 (1.778), 1 × 4:3 (1.333) |
| Files ≥ 1920 px wide | **0** |
| Files ≥ 1280 px wide | **0** |

**Consequence for the project.** A 256 px-wide source displayed in a 1440 px hero is a **5.6× upscale**; on a 2× DPR laptop it is an **11.25× upscale**. No resampling, sharpening, or AI super-resolution can recover detail that was never encoded. These assets therefore fall into exactly three legitimate uses:

1. **Small mosaic tiles / thumbnail chips** at ≤256 CSS px (≤170 px at 1.5× DPR) — where they are genuinely fit for purpose.
2. **Art-direction reference** — for building original 3D scenes, palettes, and compositions.
3. **Prototype/comp imagery** during layout exploration, clearly labelled, removed before launch.

They are **not** usable as hero backgrounds, section backgrounds, full-bleed location scenes, or any image that will be seen at more than ~300 CSS px wide.

**The legitimate route to higher resolution** is Rockstar's own media hub (`rockstargames.com/VI/media/artwork-wallpapers`), which publishes the same artworks at up to **2560 × 1440** across four aspect cuts. That is a licensing/positioning decision, not a technical one — see §5 and REPORT 3 §6.

---

## 1. CATEGORY MAP (as discovered)

The archive contains the 5 expected categories **plus one duplicate at the archive root**:

| # | Directory | Files | Role |
|---|---|---|---|
| A | `main art works/` | 2 | Cover art (duplicate) + official logo lockup |
| B | `GTA 6 Background Artworks/` | 9 | Sky/place backgrounds + 3 aspect variants of one sky |
| C | `GTA 6 Cover Shards Artworks/` | 8 | Cropped panels from the official cover mosaic |
| D | `GTA 6 Locations Postcards/` | 6 | "Visit Leonida" tourism postcards |
| E | `character art works/` | 5 | Character one-sheets + 3 duo compositions |
| F | *(archive root)* | 1 | Exact duplicate of `main art works` cover art |

**Undiscovered-but-present assets** (not in the brief's expected list):
- `gta6-artwork-1-background` exists in **three aspect cuts** (`-144`, `-16-9-144`, `-9-16-144`) — a native responsive set, and the only one in the archive.
- `gta-6-logo-official-artwork` — a transparent-background-intent logo delivered **flattened onto black** (`#000000` = 71 % of pixels).
- The postcard set and the background set are **paired by region** (6 + 6) but are *not* the same image — postcards are aerial/wide tourism shots, backgrounds are ground-level illustrated scenes.

---

## 2. COMPLETE INVENTORY

Legend — **Q** = quality grade for *intended use at native size*: `A` excellent, `B` good, `C` fair, `D` poor, `F` unusable beyond thumbnail. **L** = mean luminance (0–255). **E** = edge-energy (detail density; higher = more detail that upscaling destroys).

### A · `main art works/`

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-001 | `igallery_gta-6-artworks_gta-6-cover-art-official-landscape-144.avif` | `main art works/` | 256×144 | 16:9 | 18.7 | Full official cover mosaic: 10 panels around the GTA VI logo — duo, Boobie Ike, Raul, helicopter, boat+flamingo, bike, yellow supercar, alligator, beach woman, hidden palm strip | `#784b66` 26 %, `#2c1c3f` 24 %, `#9a8098` 23 % | Centred logo lockup, 4×3 panel grid radiating outward; **highest detail density in the archive (E 85.6)** | F |
| LEO-002 | `igallery_gta-6-artworks_gta-6-logo-official-artwork-144.avif` | `main art works/` | 256×144 | 16:9 | 4.5 | Official GTA VI logo lockup — "grand theft auto" in white Pricedown, set inside the sunset-gradient **VI** numeral, flattened on black | `#000000` 71 %, `#cdacb2` 13 %, `#481d4d` 7 % | Logo centred, occupies ~62 % of width; vast flat black margin | C |

### B · `GTA 6 Background Artworks/`

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-003 | `..._gta6-artwork-1-background-144.avif` | `GTA 6 Background Artworks/` | 256×144 | 16:9 | **1.2** | **No subject.** Pure sky gradient — orchid-violet zenith → coral → amber horizon, faint cloud banding. The bare backdrop the other two variants layer over | `#776fa5` 29 %, `#b37aa6` 24 %, `#fea97b` 22 % | Even field, no focal point; **lowest detail in archive (E 23.4)** — the only truly upscale-tolerant asset | B |
| LEO-004 | `..._gta6-artwork-1-background-16-9-144.avif` | ″ | 256×144 | 16:9 | 6.3 | Six palm silhouettes (two dominant, centre-right) against the same sunset sky; horizon low, big sky | `#aa7aa1` 35 %, `#7b5c83` 18 %, `#f99e7e` 16 % | Palms cluster right-of-centre; **left third is empty sky — prime text safe area** | C |
| LEO-005 | `..._gta6-artwork-1-background-9-16-144.avif` | ″ | 256×144 | 16:9 *(content composed for 9:16)* | 5.0 | Dense palm-frond canopy filling top two-thirds, mauve sky below; vertical composition letterboxed into a 16:9 file | `#b485ad` 28 %, `#72436c` 25 %, `#946690` 19 % | Fronds radiate from top-left corner; **bottom third is clean** — reads as a vertical poster squeezed flat | C |
| LEO-006 | `..._places-ambrosia-background-144.avif` | ″ | 256×144 | 16:9 | 7.7 | Monster truck / lifted 4×4 cresting a sand dune, low sun behind, dust | `#f1a092` 28 %, `#a17ea5` 23 %, `#fdc68b` 21 % | Truck centred, wheels mid-frame; **brightest asset (L 184)** | C |
| LEO-007 | `..._places-grassrivers-background-144.avif` | ″ | 256×144 | 16:9 | 6.4 | Airboat with cage fan in sawgrass and reeds, lavender dusk, two birds | `#607891` 30 %, `#867cbe` 25 %, `#97a2c3` 21 % | Airboat right-of-centre, reeds frame left; **coolest/most muted palette in the set** | C |
| LEO-008 | `..._places-leonidakeys-background-144.avif` | ″ | 256×144 | 16:9 | 7.0 | Oversized sunglasses on sand in the foreground, figure standing in surf behind, small plane overhead, palms left | `#7ea4ca` 32 %, `#efc2b3` 21 %, `#b0cccb` 18 % | Sunglasses bottom-centre as foreground object; horizon at ~45 % | C |
| LEO-009 | `..._places-mountkalaga-background-144.avif` | ″ | 256×144 | 16:9 | 11.4 | Roadside "FIRE DANGER / LOW TODAY" sign beside a cartoon park-ranger statue, wooded mountain road, kite in sky | `#8c88b2` 28 %, `#c5c09b` 20 %, `#f7e0a7` 20 % | Sign + statue left, road recedes right | C |
| LEO-010 | `..._places-portgellhorn-background-144.avif` | ″ | 256×144 | 16:9 | 8.4 | "MOTEL" rooftop sign in front of a large dinosaur statue, palms, green-yellow haze | `#998daf` 27 %, `#bcc899` 25 %, `#eddc9d` 20 % | Dinosaur dominates centre-right, sign upper-left | C |
| LEO-011 | `..._places-vicecity-background-144.avif` | ″ | 256×144 | 16:9 | 7.1 | Empty beach: lifeguard tower left, striped parasol + loungers centre, flat ocean, huge orange sky | `#f8b88e` 31 %, `#b093c8` 24 %, `#fedfbc` 20 % | Parasol is the only mid-frame object; **~70 % of frame is empty sand/sky — the best text-overlay asset in the archive** | C |

### C · `GTA 6 Cover Shards Artworks/`

> **Verified as genuine crops of LEO-001** by normalised cross-correlation template matching against the cover mosaic: all 8 matched at **r = 0.57–0.81** at scales 0.10–0.26 of the cover width. See REPORT 3 §3.

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-012 | `..._gta-6-cover-shard-alligator-144.avif` | `GTA 6 Cover Shards Artworks/` | 256×144 | 16:9 | 12.8 | Alligator head, jaws wide open, teeth and palate lit, pale teal water behind | `#49284d` 27 %, `#715570` 24 %, `#b3cbc4` 23 % | Head fills frame, snout from left, mouth dead-centre; **highest-contrast shard** | C |
| LEO-013 | `..._gta-6-cover-shard-bike-144.avif` | ″ | 256×144 | 16:9 | 13.3 | Superbike front wheel + fairing in sharp magenta, rider's legs and torso in denim, police lightbar behind | `#6a4572` 28 %, `#2a273e` 24 %, `#7b7995` 20 % | Wheel extreme foreground bottom-left, rider centre; dynamic diagonal | C |
| LEO-014 | `..._gta-6-cover-shard-boat-144.avif` | ″ | 256×144 | 16:9 | 11.8 | White/navy speedboat at speed, spray, **flamingo in flight** upper-right, open water | `#88b3cf` 29 %, `#6e80b5` 22 %, `#553c73` 21 % | Boat diagonal bottom-left → upper-right, contrail of spray | C |
| LEO-015 | `..._gta-6-cover-shard-boobie-144.avif` | ″ | 256×144 | 16:9 | 14.4 | Boobie Ike close-up: sunglasses, beard, gold rope chain, red/gold patterned bandana collar, hand raised | `#321f32` 26 %, `#762a2f` 25 %, `#8b5351` 22 % | Face upper-right, chain sweeps lower-left; **darkest shard (L 98)** | C |
| LEO-016 | `..._gta-6-cover-shard-car-144.avif` | ″ | 256×144 | 16:9 | 13.5 | Yellow scissor-door supercar, door up, parked on a teal/green city street with Art-Deco facades | `#5b6786` 29 %, `#eacb94` 24 %, `#ad8c83` 20 % | Car centre-left; **only shard with a flat, clean vehicle plane** — best for 3D plane-mapping | C |
| LEO-017 | `..._gta-6-cover-shard-girl-144.avif` | ″ | 256×144 | 16:9 | 14.0 | Woman in profile: curly hair, hoop earrings, gold nameplate necklace, mint-green jersey with pink numeral, pool + city behind | `#5d6a74` 25 %, `#3a2322` 23 %, `#dba2ac` 20 % | Tight crop, face left edge, jersey fills right; **highest template correlation to cover (r 0.805)** | C |
| LEO-018 | `..._gta-6-cover-shard-helicopter-144.avif` | ″ | 256×144 | 16:9 | 10.5 | Blue pod-and-boom helicopter with side minigun, skids, city towers hazy below | `#a0c1cc` 27 %, `#243957` 26 %, `#728da7` 18 % | Heli centred, nose left, skid runs horizontally bottom-third; **cleanest silhouette — ideal for cut-out 3D** | C |
| LEO-019 | `..._gta-6-cover-shard-raul-144.avif` | ″ | 256×144 | 16:9 | 11.6 | Raul Bautista, purple shirt + shoulder holster, holding a scoped rifle diagonally across the frame | `#321f33` 25 %, `#5d4f60` 23 %, `#8d8095` 22 % | Rifle is the strongest diagonal in the archive, lower-left → upper-right | C |

### D · `GTA 6 Locations Postcards/`

> All six are **"Visit Leonida" tourism-board pastiches**: a photographic panel inside a white deckle-edged print, with a regional logotype. Five of the six are **rotated 3–6° inside a dark matte**; **Vice City is the only straight-on card**, and the only non-256 px file.

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-020 | `..._postcard-ambrosia-144.avif` | `GTA 6 Locations Postcards/` | 256×144 | 16:9 | 6.6 | Amber dusk over an industrial refinery — stacks, flares, towers — set in a dark navy matte, tilted | `#4b475a` 27 %, `#373546` 23 %, `#c4997e` 20 % | Refinery band across lower third; "AMBROSIA" in blue serif upper-centre | C |
| LEO-021 | `..._postcard-grassrivers-144.avif` | ″ | 256×144 | 16:9 | 6.7 | Aerial sunset over braided marsh channels, dark reed banks, olive-green matte, tilted | `#464938` 40 %, `#221b14` 24 %, `#532e1b` 13 % | Sun-glare river snakes centre; "GRASSRIVERS" in green outlined caps upper-left | C |
| LEO-022 | `..._postcard-leonidakeys-144.avif` | ″ | 256×144 | 16:9 | 7.9 | High aerial of a turquoise coastline with causeway, boats, white sand; deep-blue matte | `#2e3758` 26 %, `#50718c` 25 %, `#acc2ce` 21 % | Coastline sweeps lower-left → right; "LEONIDA KEYS" in gold condensed caps upper-right | C |
| LEO-023 | `..._postcard-mountkalaganationalpark-144.avif` | ″ | 256×144 | 16:9 | 7.4 | Sun-flared green valley, wooded ridges, creek bed, lens bloom; dark-olive matte | `#d0d8d5` 23 %, `#434d3c` 22 %, `#3a4739` 21 % | Sun flare upper-centre, valley below; stacked "MOUNT / KALAGA / NATIONAL PARK" type | C |
| LEO-024 | `..._postcard-portgellhorn-144.avif` | ″ | 256×144 | 16:9 | 6.2 | Dusk harbour town from above — lit streets, water, hills — plum matte, tilted | `#5f3b57` 28 %, `#221c19` 24 %, `#6f485b` 19 % | Town glow centre; "PORT GELLHORN" in orange slab caps | C |
| LEO-025 | `..._postcard-vicecity-144.avif` | ″ | **192×144** | **4:3** | 6.1 | Vice City skyline across blue water with causeway and boats, bright cumulus sky; **straight-on, not tilted** | `#d8e7f3` 25 %, `#87adca` 24 %, `#5e476c` 21 % | Skyline band mid-frame; "Vice city" in white brush script, upper-left | C |

### E · `character art works/`

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-026 | `..._boobieike-144.avif` | `character art works/` | 256×144 | 16:9 | 11.5 | Boobie Ike full-figure in a nightclub: red patterned jacket, dark tee, gold chain, tumbler in hand; dancers and banquettes behind | `#5e445f` 33 %, `#61637c` 23 %, `#6c8293` 17 % | Figure centre, slightly right; **busiest background — worst text-overlay host** | C |
| LEO-027 | `..._calhampton-144.avif` | ″ | 256×144 | 16:9 | 10.3 | Cal Hampton seated on a boat gunwale, cap, sunglasses, floral shirt, beer bottle raised, leg tattooed, bridge + plane behind | `#a0b1c2` 29 %, `#4b404a` 25 %, `#7d8497` 18 % | Figure right-of-centre; **left third is open water — good copy space** | C |
| LEO-028 | `..._gta-6-artwork-jason-and-lucia-03-144.avif` | ″ | 256×144 | 16:9 | 10.6 | Jason and Lucia in a close embrace, foreheads together, her arm around his neck; palm silhouettes and sunset water behind | `#d594b2` 27 %, `#aa7aa1` 24 %, `#7c4b5d` 22 % | Two-shot dead-centre, faces upper third; **most romantic / warmest asset (L 151)** | C |
| LEO-029 | `..._gta-6-jason-lucia-rooftop-144.avif` | ″ | 256×144 | 16:9 | 11.3 | Duo on a rooftop at night, Jason with pistol low, Lucia with shotgun shouldered, heli searchlight and skyline behind | `#73669b` 31 %, `#8e7bb2` 21 %, `#584867` 20 % | Figures centre, weapons read as two diagonals; skyline fills upper half | C |
| LEO-030 | `..._gta-6-official-artwork-no-logo-144.avif` | ″ | 256×144 | 16:9 | 10.6 | Duo seated on the hood of a grey muscle car, Lucia leaning into Jason; palms, low-rise blocks and sunset behind | `#9f85ac` 27 %, `#8e5c8d` 24 %, `#433c59` 20 % | Car occupies lower-right mass, duo upper-left of it; **best trio of car + characters** | C |

### F · Archive root

| ID | Filename | Dir | W×H | AR | KB | Subject | Dominant colours | Comp / focal | Q |
|---|---|---|---|---|---|---|---|---|---|
| LEO-031 | `igallery_gta-6-artworks_gta-6-cover-art-official-landscape-144.avif` | *(root)* | 256×144 | 16:9 | 18.7 | **Byte-identical duplicate of LEO-001** (MD5 `4a0585c415…`, dHash distance 0) | identical | identical | F |

---

## 3. TECHNICAL SUMMARY TABLE

| ID | W | H | AR | px | MB | Alpha | L | E | Gradable? |
|---|---|---|---|---|---|---|---|---|---|
| LEO-001 | 256 | 144 | 1.778 | 36,864 | 0.019 | No | 116 | 85.6 | No |
| LEO-002 | 256 | 144 | 1.778 | 36,864 | 0.005 | No (flattened) | 31 | 52.1 | Yes — flat graphic |
| LEO-003 | 256 | 144 | 1.778 | 36,864 | 0.001 | No | 157 | **23.4** | **Yes — gradient, no detail to lose** |
| LEO-004 | 256 | 144 | 1.778 | 36,864 | 0.006 | No | 150 | 46.0 | Marginal |
| LEO-005 | 256 | 144 | 1.778 | 36,864 | 0.005 | No | 133 | 41.0 | No |
| LEO-006 | 256 | 144 | 1.778 | 36,864 | 0.008 | No | 184 | 43.7 | No |
| LEO-007 | 256 | 144 | 1.778 | 36,864 | 0.006 | No | 142 | 42.7 | No |
| LEO-008 | 256 | 144 | 1.778 | 36,864 | 0.007 | No | 188 | 39.9 | No |
| LEO-009 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 180 | 53.4 | No |
| LEO-010 | 256 | 144 | 1.778 | 36,864 | 0.008 | No | 183 | 45.6 | No |
| LEO-011 | 256 | 144 | 1.778 | 36,864 | 0.007 | No | **195** | 43.4 | No |
| LEO-012 | 256 | 144 | 1.778 | 36,864 | 0.013 | No | 131 | 68.1 | No |
| LEO-013 | 256 | 144 | 1.778 | 36,864 | 0.013 | No | 109 | 74.7 | No |
| LEO-014 | 256 | 144 | 1.778 | 36,864 | 0.012 | No | 149 | 66.2 | No |
| LEO-015 | 256 | 144 | 1.778 | 36,864 | 0.014 | No | **98** | 73.2 | No |
| LEO-016 | 256 | 144 | 1.778 | 36,864 | 0.013 | No | 134 | 65.5 | No |
| LEO-017 | 256 | 144 | 1.778 | 36,864 | 0.014 | No | 123 | 67.8 | No |
| LEO-018 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 149 | 67.2 | No |
| LEO-019 | 256 | 144 | 1.778 | 36,864 | 0.012 | No | 110 | 68.3 | No |
| LEO-020 | 256 | 144 | 1.778 | 36,864 | 0.007 | No | 81 | 56.4 | No |
| LEO-021 | 256 | 144 | 1.778 | 36,864 | 0.007 | No | 77 | 57.7 | No |
| LEO-022 | 256 | 144 | 1.778 | 36,864 | 0.008 | No | 106 | 63.5 | No |
| LEO-023 | 256 | 144 | 1.778 | 36,864 | 0.007 | No | 111 | 62.4 | No |
| LEO-024 | 256 | 144 | 1.778 | 36,864 | 0.006 | No | 85 | 57.1 | No |
| LEO-025 | **192** | 144 | **1.333** | 27,648 | 0.006 | No | 148 | 65.8 | No |
| LEO-026 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 96 | 57.4 | No |
| LEO-027 | 256 | 144 | 1.778 | 36,864 | 0.010 | No | 147 | 59.1 | No |
| LEO-028 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 151 | 53.6 | No |
| LEO-029 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 125 | 57.7 | No |
| LEO-030 | 256 | 144 | 1.778 | 36,864 | 0.011 | No | 129 | 55.8 | No |
| LEO-031 | 256 | 144 | 1.778 | 36,864 | 0.019 | No | 116 | 85.6 | No |

*"Gradable?" = whether the asset survives enlargement without visible quality collapse. Only 2 of 31 do, and only because they contain almost no detail.*

---

## 4. COMPOSITION / SAFE-AREA INDEX

Measured mean luminance per quadrant (TL/TR/BL/BR, 0–255). Use this to decide where type can sit without contrast work.

| ID | TL | TR | BL | BR | Brightest quadrant | Darkest quadrant | Natural text zone |
|---|---|---|---|---|---|---|---|
| LEO-001 | 127 | 118 | 114 | 105 | TL | BR | none — full detail |
| LEO-004 | 129 | 134 | 169 | 169 | BL/BR | TL | **upper-left (sky)** |
| LEO-011 | 185 | 196 | 192 | 206 | BR | TL | **upper-left / centre** |
| LEO-006 | 194 | 193 | 179 | 171 | TL | BR | centre-left |
| LEO-007 | 145 | 145 | 135 | 144 | TL | BL | **lower-left (reeds)** |
| LEO-008 | 174 | 191 | 185 | 203 | BR | TL | **lower-left (sand)** |
| LEO-009 | 186 | 168 | 174 | 191 | BR | TR | **upper-right (sky)** |
| LEO-010 | 182 | 188 | 191 | 172 | BL | BR | upper-right |
| LEO-012 | 168 | 114 | 136 | 104 | TL | BR | **lower-right** |
| LEO-013 | 84 | 144 | 112 | 95 | TR | TL | upper-left |
| LEO-014 | 154 | 154 | 144 | 144 | TL/TR | BR | lower corners |
| LEO-015 | 146 | 70 | 96 | 80 | TL | TR | **upper-right (dark)** |
| LEO-016 | 112 | 149 | 159 | 113 | BL | TL | upper-left |
| LEO-017 | 69 | 137 | 122 | 166 | BR | TL | **upper-left (dark)** |
| LEO-018 | 147 | 108 | 166 | 174 | BR | TR | **upper-right** |
| LEO-019 | 103 | 105 | 113 | 121 | BR | TL | upper-left |
| LEO-027 | 178 | 154 | 141 | 115 | TL | BR | **lower-right** |
| LEO-028 | 149 | 146 | 162 | 145 | BL | BR | fairly even — needs scrim |
| LEO-029 | 129 | 126 | 128 | 116 | TL | BR | fairly even — needs scrim |
| LEO-030 | 118 | 139 | 116 | 142 | BR | BL | upper-left |

**Postcards** (5 of 6) are photograph-in-matte compositions: the outer 8–16 % is a flat matte colour, so the *outer frame* is always safe for type, while the inner photo is not. LEO-025 (Vice City) is the exception — the print nearly fills the frame and has a bright sky band at the top.

---

## 5. LICENCE / POSITIONING FLAG — MUST BE RESOLVED BEFORE PLACEMENT

This is not a technicality; it determines the whole design.

The current site (`index.html`, `src/config/siteContent.ts`) states on the record:

> "An unofficial, fan-made, monochrome interactive tribute… **Original 3D, original words, no official assets.**" — meta description
> "**No official artwork, logo or promotional material is used anywhere on this site.** Every visual here is an original fan interpretation." — footer legal
> `badge: "FAN-MADE · ORIGINAL ART · NO SCREENSHOTS"`

Every one of the 31 assets in this archive **is official Rockstar artwork** (the logo lockup, the official cover mosaic, official character one-sheets, official "Visit Leonida" postcards). Placing them on the site therefore **contradicts the site's own stated legal position in three places** and introduces trademark use of the GTA VI logo.

Three coherent options — pick one, don't drift:

| Option | What it means | Asset use | Effort |
|---|---|---|---|
| **A · Keep the "no official assets" promise** | The 31 images become *reference only*. Build all visible imagery as original 3D/procedural/CSS art. Add an "Art References" credit page that discusses them without reproducing them. | 0 files shipped | Low tech, high craft |
| **B · Switch to a clearly-labelled unofficial fan-gallery posture** | Rewrite the three disclaimer strings to "unofficial fan project; official artwork © Rockstar Games, used for non-commercial commentary". Keep a visible credit + takedown contact. | Thumbnails only, ≤256 px, in a labelled archive section | Low |
| **C · Licence-grade fan site** | Source the 2560×1440 originals from Rockstar's media hub, accept the trademark exposure, add full credits. | Full-bleed usable | High (legal + bandwidth) |

**Recommendation: A for the shipped experience, B for one clearly-labelled "Archive / Reference" strip.** This preserves the site's strongest existing asset — its integrity — while still letting the visitor see the artwork that inspired it. Do not silently mix official art into a monochrome "no official assets" site.

---

## 6. WHAT IS MISSING (gaps the design must design around)

| Missing | Impact |
|---|---|
| Any image ≥ 1280 px | No hero, no section background, no full-bleed location scene is possible from this archive |
| Alpha/transparent cut-outs | Character and vehicle art cannot be layered over 3D or gradients without manual masking |
| Vector logo | Logo must be re-set in type or live-traced; LEO-002 is a 256 px flattened raster |
| Layered source files | No separated foreground/midground/background → no true parallax from these files |
| Any video/frame sequence | The scroll-scrubbed-sequence technique has no source material |
| Any 3D model (`.glb`/`.gltf`/`.hdr`) | All 3D must be authored procedurally in code |
| Screenshots / in-game captures | Site explicitly says "no screenshots" — consistent, but limits editorial imagery |
| Square / portrait crops | Everything is 16:9 except one 4:3; portrait mobile hero must be composed by cropping or by 3D |

---

## 7. RECOMMENDED HANDLING PER CATEGORY

| Category | Count | Ship as-is? | Best role |
|---|---|---|---|
| Cover mosaic (LEO-001, -031) | 2 (1 unique) | No | Reference for a **rebuilt CSS/3D mosaic hero**; also the master key for shard placement |
| Logo (LEO-002) | 1 | No | **Do not ship** under Option A. Under B, use at ≤200 px in a credits strip only |
| Backgrounds (LEO-003…-011) | 9 | No | **Palette + composition reference** for procedural 3D skies and scenes; LEO-003 is the one asset safe to use as a CSS gradient source |
| Shards (LEO-012…-019) | 8 | Thumbnails only | Interactive "cover shard" mosaic at ≤160 px tiles; each maps to a real cover position (REPORT 2 §4) |
| Postcards (LEO-020…-025) | 6 | Thumbnails only | Small "collected stamps" UI at ≤192 px; the design language (deckle border, tilt, script type) should be **rebuilt in CSS** at any size |
| Characters (LEO-026…-030) | 5 | Thumbnails only | Reference for original character-portrait compositions; LEO-030 is the strongest narrative frame |

---

**End of Report 1.**
