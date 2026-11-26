# IMPLEMENTED ASSET USAGE — ARGON DELIVERY

**Project:** GTA VI — The Leonida Experience (`leonida-experience`)
**Workspace:** `G:\dhyey\GTA 6 FAN page`
**Date:** 25 November 2026
**Manifest:** `src/config/artManifest.json` (`30` deduplicated AVIF files in `public/art/`, generated from `Art works.zip`)
**Typed Registry:** `src/config/assets.ts` (`28` active metadata records: `artAssets.coverLandscape` .. `artAssets.artNoLogo`)

---

## 1. Resolution Discipline & Guardrails

Every image extracted from `Art works.zip` is an official Rockstar Games gallery thumbnail measuring **`256 × 144`** (`16:9`, 30 files) or **`192 × 144`** (`4:3`, 1 file: `postcard-vice-city.avif`).

To preserve visual sharpness without blurring raster artwork:

1. **No full-bleed hero or full-screen sharp raster stretching:** Sharp raster panels are rendered exclusively inside `<ArtworkPlate>` components (`src/components/ArtworkPlate.tsx`) whose containers and native bounds cap raster display (max native width `256px` inside mounted dark frames / deckle postcard stamps / 4×3 mosaic tiles / lightbox viewer).
2. **Low-opacity atmospheric ghost backdrops only where specified:** `GhostBackdrop` (10–14% opacity under gradient scrims) and `.cast__backdrop` (`shard-boobie.avif` behind Boobie Ike's card) apply heavy contrast overlays (`>= 7:1` foreground text contrast) and preserve `aspect` framing without distracting edge pixelation.
3. **Procedural CSS + WebGL visual core:** Full-bleed visuals (Hero sunset highway, Hero T0 static fallback, Leonida 3D topography, and interactive Yellow Scissor-Door Supercar) are authored procedurally via GLSL shaders, Three.js geometry, SVG, and CSS tokens derived from measured values in `LEO-003` (`#4C5FCA → #813DBB → #CC46A0 → #F76685 → #FF885F → #FFA948`).
4. **Honest legal & duplicate hygiene:**
   - `LEO-031` (root duplicate of `LEO-001`) was retired by `scripts/prepare-art.mjs` (`dupes=1`) and is not shipped in `public/art/`.
   - `LEO-002` (`logo.avif`, flattened black Rockstar GTA VI logo lockup) is deliberately excluded from all UI rendering in favour of custom editorial `Anton` display typography (`LEONIDA / EXPERIENCE`).
   - `LEO-005` (`sky-9-16.avif`, vertical composition letterboxed into 16:9) is deliberately excluded from DOM surfaces to avoid double-letterboxed framing.
   - Footer, `index.html`, and `<AssetLightbox>` attribute official promotional thumbnail artwork explicitly to **Rockstar Games** with a clear unofficial non-commercial fan-archive notice.

---

## 2. Complete Mapping of Archive Assets (`LEO-001` – `LEO-031`)

| Audit ID | Public Path (`public/art/`) | Native Size (Aspect) | Bytes | Registry Key (`assets.ts`) | Website Section(s) | Usage Role & Placement | Notes / Constraints |
|---|---|---|---|---|---|---|---|
| `LEO-001` | `/art/cover-landscape.avif` | `256×144` (16:9) | 19,196 | `coverLandscape` | `03 Machines` (`VehiclesWildlife`), `05 Dispatch` (Art. 04) | Mounted reference plate alongside interactive 4×3 Cover Mosaic; Hero card media for Article 04; native lightbox inspection | Highest detail density (`256×144` max crisp display; opens in `<AssetLightbox>` at 16:9 frame) |
| `LEO-002` | `/art/logo.avif` | `256×144` (16:9) | 4,642 | *(Not registered)* | None (Excluded) | Deliberately unused in UI | Official trademark lockup flattened on black; replaced by typography |
| `LEO-003` | `/art/sky-gradient.avif` | `256×144` (16:9) | 1,238 | `skyGradient` | `00 Intro` (`HeroScene`, `HeroFallback`, `hero.css`), `globals.css`, `Footer` | Procedural palette source (no `<img>` stretch): 6 measured hex stops drive GLSL `SunsetSkyDome`, T0 gradient, `--sunset-0..5`, and spectral hairline | Lowest detail gradient; best expressed cleanly via CSS & GLSL shaders |
| `LEO-004` | `/art/sky-16-9.avif` | `256×144` (16:9) | 6,442 | `sky16x9` | `04 Timeline` (`Timeline`) | Background (`<GhostBackdrop opacity={0.1}>`) | 10% opacity ambient dusk palm silhouette behind verified chronology + dark contrast scrim |
| `LEO-005` | `/art/sky-9-16.avif` | `256×144` (16:9 shell / 9:16 art) | 5,158 | *(Not registered)* | None (Excluded) | Deliberately unused in UI | Vertical palm crop letterboxed inside 16:9 frame |
| `LEO-006` | `/art/region-ambrosia.avif` | `256×144` (16:9) | 7,854 | `regionAmbrosia` | `01 Leonida` (`Welcome`), `03 Machines`, `05 Dispatch` (Art. 06) | Mounted regional plate, flip-side of Ambrosia postcard, lifted 4×4 card (`#vehicles`), inline Art. 06 figure | Native `256×144` plate inside frame; bright sand/sunset tone |
| `LEO-007` | `/art/region-grassrivers.avif` | `256×144` (16:9) | 6,565 | `regionGrassrivers` | `01 Leonida` (`Welcome`), `03 Machines`, `05 Dispatch` (Art. 05) | Mounted regional plate, flip-side of Grassrivers postcard, airboat card (`#vehicles`), inline Art. 05 figure | Cool sawgrass dusk palette preserved in dark matte frame |
| `LEO-008` | `/art/region-leonida-keys.avif` | `256×144` (16:9) | 7,150 | `regionLeonidaKeys` | `01 Leonida` (`Welcome`), `03 Machines` | Mounted regional plate, flip-side of Keys postcard, Keys Seaplane & Shore card (`#vehicles`) | Native `256×144` foreground sunglasses + surf composition |
| `LEO-009` | `/art/region-mount-kalaga.avif` | `256×144` (16:9) | 11,682 | `regionMountKalaga` | `01 Leonida` (`Welcome`) | Mounted regional plate, flip-side of Mount Kalaga postcard | Shows fire-danger sign and wooded park road |
| `LEO-010` | `/art/region-port-gellhorn.avif` | `256×144` (16:9) | 8,630 | `regionPortGellhorn` | `01 Leonida` (`Welcome`) | Mounted regional plate, flip-side of Port Gellhorn postcard | Shows motel sign and dinosaur roadside statue |
| `LEO-011` | `/art/region-vice-city.avif` | `256×144` (16:9) | 7,310 | `regionViceCity` | `01 Leonida` (`Welcome`), `05 Dispatch` (Art. 01) | Mounted regional plate, flip-side of Vice City postcard, inline figure in Art. 01 | Sparse shore lighting complements Vice City editorial discussion |
| `LEO-012` | `/art/shard-alligator.avif` | `256×144` (16:9) | 13,059 | `shardAlligator` | `03 Machines` (Wildlife + Mosaic `R3C2`), `05 Dispatch` (Art. 05 Hero) | Mounted wildlife plate with interactive jaw inspection, Cover Mosaic tile `R3C2`, Article 05 lead plate | Direct cover crop (`object-position: center center`); opens in lightbox |
| `LEO-013` | `/art/shard-bike.avif` | `256×144` (16:9) | 13,597 | `shardBike` | `03 Machines` (Vehicles + Mosaic `R3C4`), `05 Dispatch` (Art. 06) | Mounted vehicle card (`Superbike & Cruiser`), Cover Mosaic tile `R3C4`, Article 06 inline plate | Cropped to keep rider/wheel crisp (`object-position: left center`) |
| `LEO-014` | `/art/shard-boat.avif` | `256×144` (16:9) | 12,118 | `shardBoat` | `03 Machines` (Vehicles + Wildlife + Mosaic `R1C4`), `05 Dispatch` (Art. 05) | Mounted speedboat card, flamingo wildlife card (contrasted against pool float), Cover Mosaic tile `R1C4`, Article 05 inline plate | Dual evidence tile for offshore vessel & live flamingo in flight |
| `LEO-015` | `/art/shard-boobie.avif` | `256×144` (16:9) | 14,782 | `shardBoobie` | `02 Characters` (`SupportingCast`) | Ambient CSS `backgroundImage` backdrop (`.cast__backdrop`) on Boobie Ike's card | Paired with dark overlay so Boobie card text maintains readable contrast (`object-position: center top` on asset record) |
| `LEO-016` | `/art/shard-car.avif` | `256×144` (16:9) | 13,777 | `shardCar` | `03 Machines` (3D Stage Fallback/Pair + Vehicle Card + Mosaic `R3C3`), `05 Dispatch` (Art. 06 Hero) | Reference plate paired with 3D `VehicleScene`, 2D WebGL fallback plate, vehicle card, Mosaic tile `R3C3`, Article 06 lead card | Direct visual source informing `VehicleScene.tsx` yellow wedge geometry |
| `LEO-017` | `/art/shard-girl.avif` | `256×144` (16:9) | 14,361 | `shardGirl` | `02 Characters` (`SupportingCast`), `03 Machines` (Mosaic `R3C1`), `05 Dispatch` (Art. 04) | Mounted plate for Real Dimez (explicitly noting shard depicts one figure), Mosaic tile `R3C1`, Article 04 inline figure | Focal crop `object-position: 25% 20%` keeps portrait intact |
| `LEO-018` | `/art/shard-helicopter.avif` | `256×144` (16:9) | 10,764 | `shardHelicopter` | `03 Machines` (Vehicle Card + Mosaic `R1C1`), `05 Dispatch` (Art. 04) | Mounted vehicle card (paired with interactive CSS rotor spin toggle), Mosaic tile `R1C1`, Article 04 inline plate | Clean pod-and-boom silhouette over city skyline |
| `LEO-019` | `/art/shard-raul.avif` | `256×144` (16:9) | 11,878 | `shardRaul` | `02 Characters` (`SupportingCast`), `03 Machines` (Mosaic `R2C4`) | Mounted plate for Raul Bautista (`object-position: center 20%`), Mosaic tile `R2C4` | Headroom protected via upper-biased `objectPosition` |
| `LEO-020` | `/art/postcard-ambrosia.avif` | `256×144` (16:9) | 6,714 | `postcardAmbrosia` | `01 Leonida` (`Welcome` Postcard Deck), `05 Dispatch` (Art. 01) | Interactive "Visit Leonida" deckle postcard stamp, Article 01 inline industrial refinery contrast plate | Pre-baked slight tilt inside asset preserved cleanly in card border |
| `LEO-021` | `/art/postcard-grassrivers.avif` | `256×144` (16:9) | 6,887 | `postcardGrassrivers` | `01 Leonida` (`Welcome` Postcard Deck), `05 Dispatch` (Art. 01 Hero), `07 Quiz` (Rank reward) | Postcard stamp in Explorer, Article 01 lead card, Quiz 3–5 score tier collected postcard | Eager-loaded inside mobile horizontal scroll deck to avoid offscreen lazy gaps |
| `LEO-022` | `/art/postcard-leonida-keys.avif` | `256×144` (16:9) | 8,106 | `postcardLeonidaKeys` | `01 Leonida` (`Welcome` Postcard Deck), `05 Dispatch` (Art. 02 Hero), `07 Quiz` (Rank reward) | Postcard stamp in Explorer, Article 02 lead card, Quiz 6–8 score tier collected postcard | Turquoise causeway color key (`#87ADCA`) |
| `LEO-023` | `/art/postcard-mount-kalaga.avif` | `256×144` (16:9) | 7,548 | `postcardMountKalaga` | `01 Leonida` (`Welcome` Postcard Deck), `05 Dispatch` (Art. 02) | Postcard stamp in Explorer, Article 02 inline northern wilderness plate | Pairs aerial valley sun-flare with Mount Kalaga dossier |
| `LEO-024` | `/art/postcard-port-gellhorn.avif` | `256×144` (16:9) | 6,346 | `postcardPortGellhorn` | `01 Leonida` (`Welcome` Postcard Deck), `05 Dispatch` (Art. 02), `07 Quiz` (Rank reward) | Postcard stamp in Explorer, Article 02 inline harbour plate, Quiz 0–2 score tier collected postcard | Warm dusk town illumination against plum border |
| `LEO-025` | `/art/postcard-vice-city.avif` | **`192×144` (4:3)** | 6,265 | `postcardViceCity` | `01 Leonida` (`Welcome` Postcard Deck focal card), `05 Dispatch` (Art. 02), `07 Quiz` (Top rank reward), `08 Fan Notes` (`FanSection`) | Focal straight-on postcard in Explorer deck, Article 02 inline plate, Quiz 9–10 (`VICE CITY ARCHIVIST`) collected souvenir, Fan Notes floating desk prop | **Only `4:3` image in archive** — rendered with `aspect-ratio: 4 / 3` (`variant="stamp"`) so edges are never cropped |
| `LEO-026` | `/art/char-boobie.avif` | `256×144` (16:9) | 11,825 | `charBoobie` | `02 Characters` (`SupportingCast`) | Primary mounted portrait plate for Boobie Ike (`object-position: 55% 20%`) | High-activity club backdrop kept clear of overlapping text |
| `LEO-027` | `/art/char-cal-hampton.avif` | `256×144` (16:9) | 10,538 | `charCalHampton` | `02 Characters` (`SupportingCast`) | Mounted portrait plate for Cal Hampton (`object-position: 65% 25%`) | Left open water balances asymmetric portrait crop |
| `LEO-028` | `/art/char-jason-lucia.avif` | `256×144` (16:9) | 10,819 | `charJasonLucia` | `02 Characters` (`Duo`, `CharacterCard`), `03 Machines` (Mosaic `R2C2–3`), `05 Dispatch` (Art. 03 Hero) | **14% opacity Ghost Backdrop** behind `#duo` + Triptych Plate I (*Intimacy*) + Jason lead portrait (`52% 20%`) + Cover Mosaic central duo panel + Article 03 lead plate | Warmest palette asset; ghost layer uses dark gradient overlay |
| `LEO-029` | `/art/char-jason-lucia-rooftop.avif` | `256×144` (16:9) | 11,529 | `charJasonLuciaRooftop` | `02 Characters` (`Duo`, `CharacterCard`), `05 Dispatch` (Art. 03) | Triptych Plate II (*Pressure*) + Lucia lead portrait (`center 20%`) + Article 03 inline tactical frame | Cool indigo/violet rooftop palette contrasting Plate I |
| `LEO-030` | `/art/art-no-logo.avif` | `256×144` (16:9) | 10,826 | `artNoLogo` | `02 Characters` (`Duo`), `05 Dispatch` (Art. 03) | Triptych Plate III (*Escape*) + Article 03 closing muscle-car inline plate | Shows Jason & Lucia seated on muscle car hood at sunset without wordmark |
| `LEO-031` | *(Duplicate removed)* | `256×144` (16:9) | *(19,196)* | *(Retired)* | None | Identical MD5 duplicate of `LEO-001` filtered by `scripts/prepare-art.mjs` | Zero wasted bytes in `public/art/` or `dist/` |

---

## 3. Summary Counts

- **Total entries in source archive (`Art works.zip`):** 31
- **Duplicates retired prior to bundling:** 1 (`LEO-031`)
- **Files stored cleanly in `public/art/` and indexed in `src/config/artManifest.json`:** 30
- **Registered entries in `src/config/assets.ts`:** 28 (`27` actively rendered via `<img>` / CSS backdrop + `1` procedural palette color reference `LEO-003`)
- **Deliberately excluded from UI display:** 2 (`LEO-002` flattened trademark logo, `LEO-005` vertical letterbox crop)
- **Playwright image health verification (`scripts/verify-argon.mjs`):** `total=41` rendered `<img>` nodes inspected per viewport across all 6 viewports (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844`, `360×800`) with **`broken=0`** and **`oversized=0`**.
