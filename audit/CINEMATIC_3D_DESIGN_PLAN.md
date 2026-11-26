# REPORT 5 — CINEMATIC 3D DESIGN PLAN
### The Leonida Experience · Artwork Audit
**Audit date:** 25 November 2026

---

## 0. THE GOVERNING PRINCIPLE

> **This project owns no 3D models, no HDRIs, no frame sequences, and no image above 256 px.**

That is not a limitation to work around — it is the design brief. Every recommendation below follows one rule:

**If an effect needs an asset we do not have, the effect is rebuilt procedurally or cut. Nothing is faked with a stretched bitmap.**

Current stack (from `package.json`): React 19, Vite 6, TypeScript 5.7, `three` 0.174, `@react-three/fiber` 9, `@react-three/drei` 10, `gsap` 3.12.7, `framer-motion` 12.4. The existing site already has `useQualityTier`, `useReducedMotion`, `detectWebGL` and a `LeonidaScene` — **the degradation scaffolding is already built and was screenshotted in `shots/no-webgl-*.png`. Exploit it; do not rebuild it.**

---

## 1. CINEMATIC 3D WORLD — WHERE IT EARNS ITS PLACE

### 1.1 Recommendation: **one** scene, not four

| Candidate scene | Verdict | Reason |
|---|---|---|
| Full Leonida terrain / island | ❌ **Cut** | Requires heightmaps and texture atlases that do not exist. A procedural island reads as "low-poly demo", not Leonida. |
| Vice City skyline | ✅ **Build** — hero only | Boxes + emissive windows + fog. Only needs geometry and light, not textures. Highest payoff per byte. |
| Tropical landscape (palms, water) | ✅ **Build** — hero, layered | Palm = extruded plane or 6 instanced quads. Water = a single plane with a normal-map-free shader. |
| Roads / highway ribbon | ✅ **Build** — hero, as a scroll path | A spline + a ribbon mesh. Cheap, and it *is* the Leonida fantasy. |
| Atmospheric lighting | ✅ **Build** | `FogExp2` + a gradient sky shader + one directional key. Zero assets. |

**Decision: a single hero canvas** containing sky gradient → distant skyline → highway ribbon → palm silhouettes → foreground. **Everything after the hero is CSS/DOM.** This is a deliberate ceiling: a second WebGL context is a second GPU budget, a second fallback path, and a second thing to break on a phone.

### 1.2 The hero scene, concretely

| Layer | z | Geometry | Material | Cost |
|---|---|---|---|---|
| Sky | −50 | Inverted sphere, 32×16 segments | Custom `ShaderMaterial`, 3-stop gradient from LEO-003's ramp + a sun bloom term | ~0 (fullscreen quad equivalent) |
| Sun bloom | −48 | Billboard plane | Additive, radial gradient baked into a 128 px canvas texture | trivial |
| Skyline | −30 | ~120 `BoxGeometry` merged into one `BufferGeometry` | `MeshStandardMaterial`, dark + emissive window dots via vertex colours | 1 draw call |
| Highway | −10 | Ribbon along a `CatmullRomCurve3` | `MeshStandardMaterial`, high roughness, emissive lane dashes | ~2k tris |
| Palms | −2 … +4 | 6 planes, alpha-tested canvas-drawn frond texture | `MeshBasicMaterial`-ish, `alphaTest: 0.5` | 12 tris |
| Foreground haze | +2 | Fullscreen plane, additive | Animated noise | trivial |

**No textures are downloaded.** The palm fronds, grid, and sun are drawn once to an offscreen `<canvas>` at 128–256 px at runtime. **This is the single most important technical idea in the plan: at 256 px, a procedurally drawn texture and a downloaded texture are indistinguishable — and one of them costs 0 KB and never blurs.**

### 1.3 What the hero must *not* do

- **No 3D text.** Extruded type looks like 2009. The typography is 2D DOM, masked, above the canvas.
- **No shadows.** Shadow maps are the single most expensive default in three.js. At this visual density, contact shadows can be painted into the geometry's vertex colours.
- **No postprocessing on mobile.** Bloom is desktop-only.
- **No camera rotation tied to raw pointer.** ±3° maximum, lerped. More makes people motion-sick.

---

## 2. CINEMATIC SCROLLING

### 2.1 The scroll contract

**One scroll owner.** The page uses native scroll. GSAP ScrollTrigger observes it. drei `<ScrollControls>` is **explicitly not used** — mixing the two is the most common cause of pin-jump bugs.

### 2.2 Scroll moments (each must earn its place)

| # | Section | Effect | Purpose (why the visitor is better off) | Implementation | Cost | Mobile |
|---|---|---|---|---|---|---|
| S1 | Hero | Camera **dollies forward** along the highway as you scroll the first 120 vh; palms parallax at 3 depths; fog thickens then clears | Makes "entering Leonida" a *movement*, not a headline. This is the one place the site's name becomes literal. | `ScrollTrigger` pin, `scrub: 1`, tween a proxy `{z, fog}`; `useFrame` lerps camera at 0.08 | 1 pinned layer | Pin shortened to 70 vh; `normalizeScroll(true)`; palms reduced to 3 |
| S2 | Hero → Welcome | Full-bleed **dither/scanline wipe** reveals the Welcome section | A cut, like a trailer edit. Cheaper and more cinematic than a fade. | CSS `clip-path` + a repeating-linear-gradient mask, GSAP timeline | ~0 | Cross-fade 200 ms |
| S3 | Welcome | Region cards **stagger up** 60 ms apart, with the section heading masked-line reveal | Rhythm. Establishes there are six, not one. | `SplitText` mask + Framer `whileInView` | low | Same, 30 ms stagger |
| S4 | Explorer | Card deck **pins** and the six postcards fan out, then each tilts to the pointer | The deck is the interactive centrepiece; pinning gives it the stage | ScrollTrigger pin + CSS 3D transforms driven by CSS vars | 1 pinned layer | **No pin** — horizontal scroll-snap |
| S5 | Duo | Two portrait panels **slide in from opposite edges**, meeting at centre | Encodes "two people, one story" in the layout itself | ScrollTrigger `xPercent` scrub | low | Stack, no slide |
| S6 | Timeline | Rail **draws** left→right; entries fade in as the line passes | Time made spatial. The most legible use of scroll on the whole page. | `scaleX` scrub + `batch` reveals | low | Vertical rail, native |
| S7 | Dispatch | Article cards **lift and un-blur** in a 3-card stagger | Signals "there is reading here" without a scroll-jack | `filter: blur()` + `y` | medium (blur is GPU-costly) | Reduce to opacity only |

### 2.3 Scroll anti-patterns — explicitly rejected

| Rejected | Why |
|---|---|
| Scroll-jacking / virtual scroll | Breaks keyboard, trackpad, screen readers, and browser find. Never worth it. |
| Horizontal-scroll-as-page | On a 12-section content site this is hostile. Use it only *inside* the Explorer. |
| Parallax on every section | Motion fatigue by section 4. Budget: **hero + duo + timeline only.** |
| Pinned sections longer than 150 vh | Users scroll past without reading. |
| Scroll-scrubbed image sequence | No frame sequence exists, and 24 frames ≈ 4 MB. |

---

## 3. INTERACTIVE 3D OBJECTS

### 3.1 The honest test

> An object should be 3D **only if the visitor's ability to turn it is the point.** A car you can rotate teaches you its shape. A car you cannot rotate is a picture.

| Object | Verdict | Build | Cost | Mobile fallback |
|---|---|---|---|---|
| **Yellow scissor-door supercar** (LEO-016) | ✅ **Build — the one real 3D object** | ~40 boxes + a lathe for wheels; doors animate on a hinge; paint = `MeshPhysicalMaterial` with `clearcoat` | ~8k tris, 1 draw call per material group | Auto-rotate on a loop; tap to pause. **Never require drag.** |
| **Helicopter** (LEO-018) | ⚠️ **Optional second object** | Low-poly pod + boom + 2 rotor discs | ~2k tris | Static silhouette + CSS rotor spin |
| **Boat** (LEO-014) | ❌ Cut | Water interaction needs a water shader + wake; disproportionate | — | Use as 160 px tile |
| **Motorcycle** (LEO-013) | ❌ Cut | Thin geometry + rider rig is the hardest object here | — | 160 px tile |
| **Palm trees** | ⚠️ Instanced planes, not models | 6 quads with a drawn frond texture | 12 tris | 3 quads |
| **Location markers** | ✅ **Build — DOM, not WebGL** | Absolutely-positioned buttons over a CSS/SVG map | 0 | Same |
| **Interactive map objects** | ✅ SVG/CSS | The existing `Welcome` map already does this — extend it | 0 | Same |

**Decision: exactly one 3D hero object (the car), one optional (helicopter), everything else is CSS/SVG/thumbnails.** This is a defensible, shippable scope. Three rotatable 3D vehicles would triple the asset-authoring cost for a diminishing return.

### 3.2 Car interaction spec

| Aspect | Spec |
|---|---|
| Trigger | Auto-rotate at 8°/s when in viewport; pointer drag adds ±velocity |
| Snap | On release, spring to nearest 45° over 600 ms (`cubic-bezier(.22,1,.36,1)`) |
| Orbit limits | Yaw 360° free; pitch clamped ±12°; no zoom |
| Lighting | 1 key directional + 1 rim; `Environment` preset `"sunset"` from drei (procedural, no HDR file) |
| Doors | Open on hover (desktop) / on tap (mobile), 800 ms hinge easing |
| Fallback | `<picture>` of LEO-016 at 256 px, no rotation, doors as a CSS clip-path reveal |
| a11y | `role="img"`, `aria-label="Rotatable 3D model of the yellow scissor-door sports car"`, keyboard ←/→ rotates 45° |

---

## 4. ADVANCED TYPOGRAPHY AND MOTION

### 4.1 The type system already in place

`@fontsource/anton` (display), `@fontsource-variable/inter` (body), `@fontsource/space-mono` (labels). This is a strong, legally clean, self-hosted trio. **Do not add fonts.** Add *behaviour*.

### 4.2 Motion grammar

| Effect | Where | Purpose | Implementation | Cost |
|---|---|---|---|---|
| **Masked line reveal** | Every section heading | The single most reused move on the site — it should be the signature | `SplitText` `{mask:"lines", autoSplit:true}` + `yPercent:110` stagger 0.05 | low |
| **Massive display type** | Hero "LEONIDA", section numerals | Scale is the cheapest drama available. 17 vw, `clamp()` bounded | CSS only | 0 |
| **Outline / solid pairing** | Hero: solid "LEONIDA" + outlined "EXPERIENCE" | Already in `siteContent.ts` — keep; it is the site's best typographic idea | `-webkit-text-stroke` | 0 |
| **Text as image mask** | **One** moment only — the "VI" numeral filled with the sunset ramp | Cites Rockstar's own device exactly once | `background-clip:text` + the 6-stop ramp | 0 |
| **Character-level scale** | Hype/Arrival dial readout | Numerals that scale as they count feel physical | per-char transform-origin cache, `slow(0.25,0.95)` | low |
| **Stagger on lists** | Cast cards, article cards | Rhythm without noise | Framer `whileInView`, 60 ms | low |
| **Marquee** | Already exists (`Marquee.tsx`) | Keep — but ensure it pauses on hover and respects reduced-motion | CSS animation | 0 |
| **3D lettering** | ❌ **Reject** | Extruded type is dated, expensive, and fights the editorial voice | — | — |

### 4.3 The one rule

**One moving idea per viewport.** If a section has masking, parallax, and a stagger, remove two.

---

## 5. PERFORMANCE BUDGET — HARD NUMBERS

| Metric | Budget | Enforcement |
|---|---|---|
| JS shipped (gzip) | ≤ 320 KB | three + R3F + drei is already ~200 KB; lazy-load the hero canvas |
| Hero canvas `dpr` | `[1, 1.75]` | drei `<Canvas dpr={[1,1.75]}>` |
| Draw calls, hero | ≤ 12 | Merge skyline boxes; one material per group |
| Triangles, hero | ≤ 25k | Boxes + ribbon + 6 quads |
| Textures | ≤ 4, all ≤ 512 px, all runtime-drawn | No network texture fetches |
| LCP | ≤ 2.5 s on 4G mid-tier Android | Hero type is DOM, not canvas — it paints before WebGL is ready |
| CLS | 0 | Canvas has a fixed aspect box; fonts `font-display: swap` with metric-matched fallback |
| Frame time, hero | ≤ 8 ms on desktop, ≤ 16 ms tier-2 mobile | `frameloop="demand"` when idle |
| `prefers-reduced-motion` | **All** motion → static; canvas still renders one frame | `gsap.matchMedia()` conditions object |

### 5.1 Tiering (extend the existing `useQualityTier`)

| Tier | Detection | Hero | Postprocessing | Instances |
|---|---|---|---|---|
| **T3** | Desktop, dGPU, WebGL2 | Full scene, bloom, grain | Bloom + Noise + Vignette | 120 skyline, 6 palms |
| **T2** | Desktop iGPU / tablet | Full scene, **no bloom** | Grain via CSS only | 80 skyline, 4 palms |
| **T1** | Mobile | Reduced: gradient sky + 3 palms + skyline silhouette, camera dolly only | none | 40 skyline, 3 palms |
| **T0** | No WebGL / reduced-motion | **Static CSS gradient hero + type.** No canvas mounted. | none | — |

T0 is not a failure state — the existing build already ships `no-webgl-hero.png`, and a gradient hero is genuinely handsome. **Make T0 look intentional.**

---

## 6. IMPLEMENTATION SEQUENCE & RISK

| Phase | Work | Risk | Mitigation |
|---|---|---|---|
| 1 | Extract LEO-003 ramp → CSS gradient tokens; build T0 hero | none | — |
| 2 | Palm SVG silhouettes + parallax (no WebGL) | low | Ships as the permanent fallback |
| 3 | Hero canvas: sky + skyline + fog | medium — fog tuning is fiddly | Budget a day for look-dev; tune against a reference still |
| 4 | Highway ribbon + camera dolly + ScrollTrigger pin | **high** — pin/scroll bugs on iOS | `normalizeScroll`, test on real iOS Safari, not emulation |
| 5 | Postcards deck (CSS 3D, no WebGL) | low | — |
| 6 | Car 3D object | **high** — modelling time | Timebox to 2 days; ship the 2D fallback if not good |
| 7 | Typography motion pass | low | — |
| 8 | Perf pass: tiers, lazy canvas, grain | medium | Lighthouse on throttled 4G |

**Two risks that can sink this project:**

1. **The 256 px asset ceiling.** No amount of 3D rescues a site whose *photographic* content is thumbnails. Either accept a thumbnail-and-typography aesthetic (recommended — it is coherent) or re-source at 2560 px (a licence decision). **Do not split the difference** with upscaled blur.
2. **WebGL as costume.** It is entirely possible to build a beautiful, expensive hero that adds nothing a gradient and a scroll wouldn't. The test: *if the canvas were replaced by a static frame, would the visitor lose anything they'd miss?* In the hero, yes (the sense of movement into the state). Everywhere else, no.

---

**End of Report 5.**
