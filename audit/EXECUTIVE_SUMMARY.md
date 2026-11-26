# EXECUTIVE SUMMARY
### The Leonida Experience · Complete Artwork Audit
**25 November 2026** · 8 deliverables in `/audit/` · 31 files inspected · 0 project files modified

---

## THE ONE THING THAT MATTERS

**Every asset in `Art works.zip` is a 256×144 gallery thumbnail.**

Not "a bit small". The `-144` in every filename is the CDN thumbnail variant. All 31 files together total **307 KB** — smaller than a single modern hero JPEG. The largest is 19 KB. There is no master, no vector, no layered source, no alpha channel, and nothing above 256 px.

| | Value |
|---|---|
| Full-bleed hero at 1440 CSS / 2× DPR needs | 2880 × 1620 |
| Available | 256 × 144 |
| **Upscale factor** | **11.25×** |

This is not a problem you can design around with cleverness. It is a hard ceiling. **The audit's central recommendation is therefore not "use the assets better" — it is "build the site so the assets are decoration and the design is the product."** With typography, structure, and writing as the deliverable, this archive is entirely sufficient. As a photographic showcase, it cannot work at any effort level.

**Second finding, equally important: the game shipped six days ago.** GTA VI launched **19 November 2026** (Rockstar Newswire, 6 Nov 2025). The site is still written as anticipation — a "Hype Meter", a timeline ending in "TBA", "a state that is not even out yet". Four sections carry now-false premises. See Report 2 §0, Report 7 §11.

**Third: the site publicly contradicts itself.** `index.html` and the footer claim "no official artwork, logo or promotional material is used anywhere on this site." The archive is **entirely official Rockstar artwork**, including the logo. One of the two must change. See Report 1 §5.

---

## THE ELEVEN NUMBERS

**1. Total images discovered — 31**, across 6 directories including 1 file loose at the archive root (an unlisted sixth category).

**2. Total unique images — 30.** One byte-identical duplicate.

**3. Exact duplicates — 1.** `main art works/…cover-art-official-landscape-144.avif` ≡ archive-root copy. MD5 match, dHash distance 0. Preferred: the `main art works/` copy (semantically correct location). Retired from manifest; file preserved.

**4. Low-resolution assets — 31 of 31 (100%).** 29 must never be enlarged under any circumstance. **Exactly one tolerates enlargement: LEO-003**, the bare sky gradient (edge-energy 23.4, lowest in the archive) — and even that should be converted to a CSS gradient rather than scaled. Zero assets are ≥1920 px, zero ≥1280 px, zero have transparency.

---

## THE FOUR DESIGN DECISIONS

**5. Best hero concept — "The Drive In"** (Report 7 §6.2).
A procedural sky (the 6-stop ramp extracted from LEO-003), a Vice City skyline silhouette, a highway ribbon curving toward a low sun, six palm silhouettes in three parallax planes. Wordmark "LEONIDA" solid / "EXPERIENCE" outlined at 17 vw, baseline on the horizon. Camera dollies from z 8 → z 2 over a 120 vh pin while fog thins, so the skyline *emerges* as you scroll.

**Why this and not the obvious:** it uses **no character art at all**. That is the single boldest correct decision available here — the archive has no character image capable of carrying a hero, so the hero makes the *state* the protagonist and sidesteps the resolution problem entirely. Everything in it can be drawn at runtime; nothing is downloaded; nothing blurs.

**6. Best location-explorer concept — six behaviours, not six cards** (Report 7 §7).
The failure mode the brief warns about is six identical cards with different pictures. The fix: each of the six regions differs on **three** axes — layout rhythm (wide / split / tall / grid / centred / off-grid), motion easing (fast / floating / damped / stepped / slow / contrarian), and interaction direction (lifts / drifts / sinks / snaps / rises / tilts away). Colour is a minor fourth. Six different *behaviours* cannot read as a template.
**Plus:** LEO-025 (Vice City) breaks the postcard series on four axes — 4:3, straight-on, brightest, narrowest. Don't correct it; **promote it to the focal card** and fan the other five behind it. Turns a defect into hierarchy.

**7. Best character presentation — a triptych, not a portrait** (Report 7 §8).
Three duo artworks at three temperatures of one relationship: intimacy (LEO-028, foreheads touching), pressure (LEO-029, armed on a rooftop), escape (LEO-030, on a car hood). Plus LEO-028 as a 16 % grayscale "ghost" backdrop — large presence, small image. **Supporting cast is 4 art cards + 3 typographic monogram cards**, because the archive has art for only 3 of 6 documented characters (Cal Hampton, Boobie Ike, Raul) and one of Real Dimez. Omitting Brian Heder and Dre'Quan Priest would be dishonest; padding with duplicates would be worse.

**8. Most promising 3D interactions — one real object** (Report 5 §3).
**The yellow scissor-door supercar (LEO-016)** as the single rotatable 3D object: ~40 boxes, hinged doors, `MeshPhysicalMaterial` clearcoat, auto-rotate at 8°/s with drag adding velocity, snap to 45°. Everything else — boat, bike — is **cut**. Three rotatable vehicles triples authoring cost for diminishing return. The helicopter (LEO-018) is an optional second. Palms are instanced planes; location markers are DOM.
**The bigger call: one WebGL canvas, in the hero only.** Everything after it is CSS/DOM. A second context is a second GPU budget, a second fallback, a second thing to break on a phone.

---

## EDITORIAL

**9. Recommended articles — 6** (Report 6), all original angles built on confirmed facts:

1. **"The Darkest Side of the Sunniest Place"** — how GTA VI sells you a state *(Visual Identity)*
2. **"Six States of Mind"** — a field guide to the six officially-named regions *(World & Locations)*
3. **"Two People, One Bad Idea"** — reading Jason and Lucia *(Characters)*
4. **"Ten Panels and a Hidden Palm"** — anatomy of the cover *(Design criticism)*
5. **"Gators, Flamingos and the Politics of a Pretty Swamp"** — wildlife as storytelling *(Environment)*
6. **"Six Wheels and a Boat"** — what Leonida drives *(Vehicles & Culture)*

Launch with **two**, then one per fortnight — a 12-week runway. All six at once reads as abandoned.

**A genuine correction this audit produced:** the endless "Bonnie and Clyde" framing is **press interpretation, not Rockstar's** — their own copy never uses it. Their phrase is *"forced to rely on each other more than ever."* That distinction is the whole basis of Article 03, and it is the kind of thing that separates a real fan site from a content farm.

**Verification status, honestly:** Rockstar primary sources and Eurogamer/VGC/The Verge were retrieved and quoted directly. **IGN, GameSpot, PC Gamer and GamesRadar+ bodies were 403-blocked** — their shot-by-shot claims are marked unread, not paraphrased. `web_search` returned HTTP 401 throughout; research came from direct `web_fetch` plus DuckDuckGo-lite. Anything unverified is labelled as such in Report 4 §8.

---

## THE ELEVEN THINGS THAT CAN GO WRONG

**10. Main technical risks**, ranked by likelihood × damage:

| # | Risk | Why it bites here | Mitigation |
|---|---|---|---|
| 1 | **The 256 px ceiling gets papered over** | Someone upscales a shard to fill a section; the site instantly looks cheap and the "original work" claim dies | Enforce the four legitimate treatments (Report 7 §4). Ban `object-fit: cover` above 256 px in review. |
| 2 | **WebGL as costume** | An expensive hero that adds nothing a gradient wouldn't | The test: replace the canvas with a static frame — would the visitor miss anything? In the hero, yes. Everywhere else, no. |
| 3 | **iOS pin/scroll bugs** | The `ScrollTrigger` pin + `normalizeScroll` combination is the classic mobile failure | Test on real iOS Safari, not emulation. Budget a full day. |
| 4 | **The licence contradiction ships** | Site says "no official assets" while displaying official art — the one thing that could actually attract a takedown | Resolve before any asset ships (Report 1 §5) |
| 5 | **Stale tense** | "Hype Meter" six days after launch reads as abandoned | Present tense everywhere; convert to Arrival Index |
| 6 | **Invented regions** | Site currently names six regions that don't exist | Free fix, high credibility gain |
| 7 | **Grain seams** | Multiple grain layers cause visible banding | One overlay, stepped 12–24 fps |
| 8 | **Motion fatigue** | 12 sections × parallax = nausea | Budget: hero + duo + timeline only |
| 9 | **Font swap CLS** | Anton is heavy; a late swap reflows the 17 vw hero | Metric-matched fallback + `font-display: swap` |
| 10 | **Narrative asset gap** | 6 documented characters, art for 3 | Typographic monogram cards — deliberate, not broken |
| 11 | **Loader as toll booth** | Current `Loader` must not exceed 1.2 s | It gates nothing but confidence |

---

## THE ORDER TO BUILD IN

**11. Recommended implementation sequence** (Report 5 §6):

| Phase | Work | Ships value |
|---|---|---|
| **1** | Extract LEO-003's ramp → CSS gradient tokens; swap white ink → cream `#FFF1DC`; build the T0 static hero | Immediately: a handsome, fast, zero-risk hero. This is also the permanent fallback. |
| **2** | Palm SVG silhouettes + 3-plane parallax (no WebGL) | Cinematic feel at near-zero cost |
| **3** | Content corrections: six real regions, launch date, tense, quiz answers | **Highest credibility-per-hour on the entire list** |
| **4** | Hero canvas: sky + skyline + fog | The signature moment |
| **5** | Highway ribbon + camera dolly + ScrollTrigger pin | ⚠️ Highest technical risk — budget a day |
| **6** | Postcard deck (CSS 3D, no WebGL) + six differentiated behaviours | The interactive centrepiece |
| **7** | Supporting Characters + Vehicles & Wildlife sections | Fills the two biggest structural gaps |
| **8** | The Dispatch: 2 articles + data model | Turns a screensaver into a publication |
| **9** | Car 3D object | ⚠️ Timebox 2 days; ship the 2D fallback if not good |
| **10** | Perf pass: tiers, lazy canvas, grain, Lighthouse on throttled 4G | Protects everything above |

**Do phase 3 before phase 4.** It costs almost nothing, requires no design decisions, and fixes the four things most likely to make a visitor distrust the site.

---

## THE ART DIRECTION IN ONE SENTENCE

> **"It looks like the state of Leonida published its own archive, and someone who loves it wrote notes in the margins."**

Not "it looks like a GTA fan site."

The full system — cream ink on near-black, one controlled sunset-ramp citation per page, Anton/Inter/Space Mono, mounted-plate image treatment, six behaviours for six regions, one moving idea per viewport — is in **Report 7**.

---

## DELIVERABLES

| File | Contents |
|---|---|
| [`ASSET_INVENTORY.md`](ASSET_INVENTORY.md) | 31 assets: dimensions, format, size, colours, composition, quadrant luminance, safe areas, quality, licence flag |
| [`ASSET_PLACEMENT_MATRIX.md`](ASSET_PLACEMENT_MATRIX.md) | Every asset → section, placement, aspect, desktop/mobile, crop, overlay, animation, interactivity, resolution need |
| [`DUPLICATE_AND_QUALITY_REPORT.md`](DUPLICATE_AND_QUALITY_REPORT.md) | MD5 + dHash duplicate detection, NCC proof that shards tile the cover, resolution register, remediation routes |
| [`GTA_VI_VISUAL_RESEARCH.md`](GTA_VI_VISUAL_RESEARCH.md) | Confirmed vs press vs speculation, six regions, cast, trailers, measured palette, typography, honest research ledger |
| [`CINEMATIC_3D_DESIGN_PLAN.md`](CINEMATIC_3D_DESIGN_PLAN.md) | The one scene, scroll moments, the one 3D object, motion grammar, hard performance budget, tiering |
| [`EDITORIAL_CONTENT_PLAN.md`](EDITORIAL_CONTENT_PLAN.md) | 6 articles with sources, confirmed facts, speculation to avoid, plus a vetted 10-question quiz bank |
| [`FINAL_ART_DIRECTION.md`](FINAL_ART_DIRECTION.md) | Colour, type scale, hierarchy, image treatments, per-section styles, hero, locations, characters, motion, mobile |
| [`MASTER_ASSET_MANIFEST.json`](MASTER_ASSET_MANIFEST.json) | Valid JSON, 31 entries, all required fields + measured luminance/edge-energy/phash/quadrants |

**Compliance:** `Art works.zip` MD5 `BAEC288F1406698EB56F9D573CE6E82F`, unmodified. `src/` last written 24 Nov, untouched. Archive extracted read-only to an OS temp directory. Zero project files created, deleted, renamed, or moved outside `/audit/`. No images generated. No implementation begun.

---

**End of Executive Summary.**
