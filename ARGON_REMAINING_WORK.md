# ARGON REMAINING WORK PLAN

**Project:** GTA VI — The Leonida Experience (`leonida-experience`)
**Workspace:** `G:\dhyey\GTA 6 FAN page`
**Date:** 25 November 2026
**Scope:** Complete only the genuinely remaining Phase 2 gaps, factual/legal fixes, artwork integration, 3D/scroll upgrades, and QA identified in `ARGON_PROJECT_STATUS.md`. Preserve all working core systems.

---

## P0 — Critical (Broken Functionality, Major Missing Sections, Contradictions)

### P0-01: Fix HypeMeter Light-Ground SVG Contrast Bug & Stale Pre-Launch Copy
- **Description:** Repair the nearly invisible white-on-`#f4f4f4` SVG dial needle, ticks, and arcs in `HypeMeter.tsx`; convert pre-launch copy (`"not even out yet"`, `"Snacks for launch night"`) to an honest post-launch *Hype & Arrival Meter* explicitly noting local browser persistence (`localStorage`), never fake global telemetry.
- **Affected Files:** `src/components/HypeMeter.tsx`, `src/components/hype.css`, `src/config/siteContent.ts`
- **Expected Result:** High-contrast dark ink SVG dial ticks/arc/needle on light cream/paper surface (≥ 7:1 contrast), crisp amber/sunset active accent on max state, accurate copy, preserved localStorage + clamp + reset + Escape celebration behavior.
- **Dependencies:** None
- **Acceptance Criteria:** Dial needle and ticks clearly visible in desktop/mobile screenshots; 8 presses reach 100%, persist across reload, reset to `000`, celebration closes on `Escape`.

### P0-02: Resolve Legal & Asset-Usage Contradiction Across Metadata and Footer
- **Description:** Update `index.html`, `siteContent.ts`, and `Footer.tsx` to replace `"no official assets"` / `"No official artwork, logo or promotional material is used anywhere on this site"` with an accurate unofficial non-commercial fan disclaimer crediting official Rockstar Games promotional thumbnail artwork (used strictly at native thumbnail scale alongside original procedural 3D & fan prose).
- **Affected Files:** `index.html`, `src/config/siteContent.ts`, `src/components/Footer.tsx`, `src/components/footer.css`
- **Expected Result:** Site statements match actual assets shipped in `public/art/`; `LEO-031` (duplicate) and `LEO-002` (flattened official logo) remain excluded from shipped UI.
- **Dependencies:** None
- **Acceptance Criteria:** Zero contradictory `"no official assets"` strings in HTML meta, hero, or footer; footer displays clear fan-made disclaimer and artwork credits.

### P0-03: Fix Timeline Dates, Remove Placeholders & Wire GSAP Draw Line
- **Description:** Replace stale `"WINDOW: MOVES"`, `"LAUNCH / TBA"`, and `"Editable placeholder:"` timeline entries with verified GTA VI milestones (`04 Dec 2023` Trailer 1, `02 May 2025` delay to May 2026, `06 May 2025` Trailer 2 & Only in Leonida, `06 Nov 2025` 19 Nov 2026 date set, `27 Aug 2026` Extended Look, `15 Oct 2026` Launch Trailer, `19 Nov 2026` Official Launch on PS5 & Xbox Series X|S, plus a real fan launch-day entry). Wire GSAP `ScrollTrigger` `useDrawLine` and add subtle `sky-16-9.avif` (`LEO-004`) ghost backdrop.
- **Affected Files:** `src/config/siteContent.ts`, `src/components/Timeline.tsx`, `src/components/timeline.css`
- **Expected Result:** Accurate chronological record distinguishing confirmed Rockstar beats from fan notes; zero `"TBA"` or `"Editable placeholder"` copy; mobile cards never overflow viewport.
- **Dependencies:** None
- **Acceptance Criteria:** All confirmed dates match `GTA_VI_VISUAL_RESEARCH.md`; rail draws smoothly on scroll; static full rail under `prefers-reduced-motion`.

### P0-04: Replace Fan Corner Placeholders & Complete Fan Experience
- **Description:** Remove all `"Editable placeholder:"` text, `"state that does not exist yet"`, and `"JUST THE HYPE"` from `FanSection`. Author genuine launch-week fan reflections, mount `postcard-vice-city.avif` (`LEO-025`) with subtle CSS float, and add a working local-storage personal Leonida Field Note form (no fake usernames/comments/stats).
- **Affected Files:** `src/config/siteContent.ts`, `src/components/FanSection.tsx`, `src/components/fan.css`
- **Expected Result:** Finished editorial fan notes + optional interactive local note saved to `localStorage` + authentic Vice City postcard visual.
- **Dependencies:** P0-02
- **Acceptance Criteria:** Zero `"Editable placeholder"` strings anywhere; local fan note persists across page reload; zero fabricated community counts.

### P0-05: Generate Clean Asset Manifest & Complete Artwork Integration Rules
- **Description:** Run/verify `src/config/artManifest.json` (removing empty scratch `__wtest.json`) and create a clean asset registry helper so all 30 unique files in `public/art/` are accounted for: 23+ placed at ≤256px native size (mounted plates, CSS deckle postcards, 4×3 cover mosaic tiles, or 14–16% ghost backdrops with heavy scrims), `LEO-031` retired, `LEO-002` unused.
- **Affected Files:** `src/config/artManifest.json`, `src/config/assets.ts` (or in `siteContent.ts`), `IMPLEMENTED_ASSET_USAGE.md`
- **Expected Result:** Valid image paths, preserved aspect ratios (16:9 for 29 assets, 4:3 for `postcard-vice-city.avif`), zero blurred upscaling.
- **Dependencies:** None
- **Acceptance Criteria:** Every `<img>` returns HTTP `200`, `naturalWidth > 0`, and no sharp raster thumbnail is scaled full-bleed.

### P0-06: Build Vehicles, Wildlife & Cover Mosaic Section (`#vehicles`)
- **Description:** Implement the missing `VehiclesWildlife` section combining:
  1. Interactive 3D **Yellow Scissor-Door Supercar** (`VehicleScene.tsx`) with drag/keyboard 360° rotation, hinged scissor doors open/close toggle, and interactive camera/hotspot inspection alongside mounted `shard-car.avif` (`LEO-016`).
  2. Official artwork showcase explicitly framed *"As seen in official artwork"*: Superbike (`shard-bike.avif`), Speedboat + Flamingo (`shard-boat.avif`), Minigun Helicopter (`shard-helicopter.avif` with rotor toggle), Monster Truck (`region-ambrosia.avif`), Grassrivers Airboat (`region-grassrivers.avif`), Keys Seaplane (`region-leonida-keys.avif`), and 2-col Alligator wildlife feature (`shard-alligator.avif` with interactive jaw detail reveal).
  3. Interactive 4×3 **Official Cover Mosaic Decomposition** using `shard-*.avif` tiles + `cover-landscape.avif` native lightbox inspection.
- **Affected Files:** `src/components/VehiclesWildlife.tsx`, `src/components/vehicles.css`, `src/scenes/VehicleScene.tsx`, `src/App.tsx`, `src/config/siteContent.ts`
- **Expected Result:** Complete interactive section uniting the 8 cover shards, wildlife honesty, and 3D vehicle inspection.
- **Dependencies:** P0-05
- **Acceptance Criteria:** All artwork loads cleanly; 3D car rotates via pointer & keyboard and toggles scissor doors; 2D fallback works when WebGL disabled; no fabricated species counts.

### P0-07: Build The Leonida Dispatch Editorial Section (`#dispatch`)
- **Description:** Implement the missing `LeonidaDispatch` section with all 6 researched articles from `EDITORIAL_CONTENT_PLAN.md`, complete with category/reading-time metadata, structured subheadings, mounted inline official artwork figures (`≤480px` max container / `256px` native plates with attribution captions), pull quotes, `[CONFIRMED]`/`[PRESS]`/`[ANALYSIS]` distinctions, clickable source links, interactive full-article reader drawer/modal (with Escape/focus trap), and Next/Previous article navigation.
- **Affected Files:** `src/components/LeonidaDispatch.tsx`, `src/components/dispatch.css`, `src/config/articles.ts`, `src/config/siteContent.ts`, `src/App.tsx`
- **Expected Result:** Publication-grade editorial reading experience with genuine GTA VI analysis and verified references.
- **Dependencies:** P0-05
- **Acceptance Criteria:** All 6 articles open/read/navigate cleanly on desktop and mobile; all source links valid; zero fabricated quotes or rumours.

---

## P1 — High Priority (Visual Direction, Locations/Explorer, Characters, 3D & Scrolling)

### P1-01: Upgrade Design Tokens & Visual Identity to Vice City / Leonida Art Direction
- **Description:** Refine `src/styles/globals.css` and `typography.css` to replace stark `#ffffff` primary ink with sun-bleached cream `#FFF1DC` (`--cream`), retain deep near-black grounds (`#000`/`#050505`/`#0a0a0a`) with subtle dusk undertones (`#0c0d1b`), and introduce controlled Leonida sunset ramp tokens (`#4C5FCA`, `#813DBB`, `#CC46A0`, `#F76685`, `#FF885F`, `#FFA948`), turquoise water (`#3FA7B8`/`#87ADCA`), and tropical greenery accents—keeping ≥ 7:1 text contrast and avoiding generic cyberpunk gradients or repetitive glassmorphism.
- **Affected Files:** `src/styles/globals.css`, `src/styles/typography.css`, component CSS files
- **Expected Result:** Authentic GTA VI / Leonida editorial palette unifying the hero, explorer, cards, and footer.
- **Dependencies:** None
- **Acceptance Criteria:** Cream ink and controlled sunset citations applied consistently; all text passes WCAG AA/AAA contrast.

### P1-02: Upgrade Hero 3D Scene, ScrollTrigger Camera/Fog Dolly & T0 Fallback
- **Description:** Enhance `HeroScene.tsx`, `HeroCanvas.tsx`, `Hero.tsx`, and `hero.css`:
  1. Replace the awkward floating box `Monolith` that overlaps `EXPERIENCE` with a clean coastal sunset vista: procedural `LEO-003` sunset sky shader dome, glowing horizon sun disc, turquoise coastal water plane flanking the winding coastal highway, illuminated Vice City skyline silhouette with subtle amber/flamingo emissive windows, instanced swaying palms, and `FogExp2`.
  2. Wire `useHeroScrollTrigger` (GSAP ScrollTrigger) so scrolling smoothly dollies the camera forward along the highway while fog thins and skyline emerges, keeping DOM text crisp and readable.
  3. Add the 240px spectral sunset hairline rule and update `HeroFallback` (T0) with the sunset ramp, SVG skyline/palms, and non-overlapping layout.
- **Affected Files:** `src/scenes/HeroScene.tsx`, `src/scenes/HeroCanvas.tsx`, `src/scenes/hero-canvas.css`, `src/components/Hero.tsx`, `src/components/hero.css`, `src/animations/scrollAnimations.ts`, `src/config/sceneConfig.ts`
- **Expected Result:** Cohesive Vice City coastal dusk entrance with smooth scroll-controlled 3D depth and clean T0 fallback.
- **Dependencies:** P1-01
- **Acceptance Criteria:** Hero 3D renders non-black sunset/skyline/highway/ocean/palms; zero text collision; ScrollTrigger updates camera & fog cleanly; T0 fallback renders cleanly without WebGL.

### P1-03: Replace Invented Regions, Upgrade 3D Map Camera Transitions & Add Interactive Postcard Deck
- **Description:** Update `Welcome.tsx`, `LeonidaScene.tsx`, `welcome.css`, and `siteContent.ts`:
  1. Replace the 6 invented regions with Rockstar's confirmed 6 (`Vice City`, `Leonida Keys`, `Grassrivers`, `Ambrosia`, `Mount Kalaga National Park`, `Port Gellhorn`), verified descriptions, coordinates, and region-specific accent/motion personalities.
  2. Add smooth **location-based camera focus transitions** inside `LeonidaMap` when selecting any 3D marker or tab, plus subtle turquoise ocean water grid & coastal beacons, while preventing WebGL context churn via lazy-once mounting + `frameloop` pausing when offscreen.
  3. Add the **Interactive "Visit Leonida" Postcard Deck** displaying all 6 official postcards (`postcard-*.avif`, promoting 4:3 `postcard-vice-city.avif` as focal card) with 3D pointer tilt on desktop, horizontal scroll-snap on mobile, click-to-flip region background plate (`region-*.avif`) + Rockstar quote!
- **Affected Files:** `src/components/Welcome.tsx`, `src/components/welcome.css`, `src/scenes/LeonidaScene.tsx`, `src/config/siteContent.ts`, `src/config/sceneConfig.ts`
- **Expected Result:** Rich interactive World Explorer combining 3D cartography + physical postcard deck + verified region dossiers.
- **Dependencies:** P0-05, P1-01
- **Acceptance Criteria:** Selecting any region in 3D map, tabs, or postcard deck syncs all views and smoothly transitions the 3D map camera; mobile carousel scrolls smoothly without page overflow.

### P1-04: Complete Protagonist Triptych & Supporting Characters Section (`#duo` + `#cast`)
- **Description:** Upgrade `Duo.tsx` & `CharacterCard.tsx` with official Rockstar bios and verbatim quotes for Jason Duval & Lucia Caminos, add the three-temperature Relationship Triptych (`char-jason-lucia.avif` Intimacy, `char-jason-lucia-rooftop.avif` Pressure, `art-no-logo.avif` Escape) in mounted plates + `LEO-028` 16% luminosity ghost backdrop, preserve `"Fan-invented, out of 100."` stat label, and add the **Supporting Cast** band (`Cal Hampton`, `Boobie Ike` + `shard-boobie.avif` quote backdrop, `Raul Bautista`, `Real Dimez` single-figure note, plus deliberate typographic monogram cards for `Brian Heder` and `Dre'Quan Priest`).
- **Affected Files:** `src/components/Duo.tsx`, `src/components/CharacterCard.tsx`, `src/components/character-card.css`, `src/components/duo.css`, `src/components/SupportingCast.tsx`, `src/components/supporting-cast.css`, `src/config/siteContent.ts`, `src/App.tsx`
- **Expected Result:** Complete character presentation balancing official narrative depth, artwork honesty, and interactive card polish.
- **Dependencies:** P0-05, P1-01
- **Acceptance Criteria:** Jason, Lucia, 3-panel triptych, and all 6 supporting cast cards render with accurate bios, expandable details, and zero blurred upscales.

### P1-05: Upgrade Interactive Quiz to Vetted 10-Question Bank & Postcard Results
- **Description:** Replace the 5 old questions with the vetted 10-question confirmed bank (`EDITORIAL_CONTENT_PLAN.md` §7), update rank thresholds (`0-2`, `3-5`, `6-8`, `9-10`), and render a collected official Leonida postcard (`postcard-*.avif`) on the Results view.
- **Affected Files:** `src/config/siteContent.ts`, `src/components/Quiz.tsx`, `src/components/quiz.css`
- **Expected Result:** Accurate, post-launch 10-question quiz awarding a collected postcard per rank.
- **Dependencies:** P0-05
- **Acceptance Criteria:** Full 10-question flow, option validation, progress nodes, rank scoring, collected postcard render, and restart reset work end-to-end.

### P1-06: Update Navigation for All Sections & Verify GSAP ScrollReveal Reliability
- **Description:** Update `Navigation.tsx` & `siteContent.ts` (`nav.links`, `menuKicker`) so desktop nav and mobile drawer link cleanly to all sections (`Intro`, `Leonida`, `Characters`, `Vehicles`, `Timeline`, `Dispatch`, `Meter`, `Quiz`, `Fan Notes`) without wrapping/overflow. Fix `SplitLines.tsx` threshold (`0.2` → `0.02`) and `Reveal.tsx` so headings never stall half-revealed on fast scroll or short viewports.
- **Affected Files:** `src/components/Navigation.tsx`, `src/components/navigation.css`, `src/components/SplitLines.tsx`, `src/config/siteContent.ts`
- **Expected Result:** Crisp single-row desktop nav (`>=1100px`), accessible mobile drawer, reliable heading reveals everywhere.
- **Dependencies:** P0-06, P0-07, P1-04
- **Acceptance Criteria:** Every nav link scrolls to its target section; active index tracks accurately; mobile menu traps focus and closes on Escape or selection.

---

## P2 — Refinement (Performance, Responsive Polish, Accessibility)

### P2-01: Code-Split Heavy 3D Scenes & Fix Hook Resource Leaks
- **Description:** Lazy-load `HeroCanvas`, `LeonidaMap`, and `VehicleScene` via `React.lazy` + `Suspense` so `three`/`@react-three/fiber` do not block initial first paint; fix `useVisibilityRef` observer leak in `useQualityTier.ts`; remove unused `src/config/__wtest.json`.
- **Affected Files:** `src/App.tsx`, `src/components/Hero.tsx`, `src/components/Welcome.tsx`, `src/components/VehiclesWildlife.tsx`, `src/hooks/useQualityTier.ts`, `vite.config.ts`
- **Expected Result:** Smaller initial JS chunk, faster LCP, zero observer/WebGL leaks.
- **Dependencies:** P0-06, P1-02, P1-03

### P2-02: Responsive & Reduced-Motion Hardening Across 6 Target Viewports
- **Description:** Verify `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844`, and `360×800` viewports for zero horizontal overflow, clean mobile horizontal scroll-snap on postcards, crisp touch targets (`>=44px`), visible `:focus-visible` rings, and `prefers-reduced-motion` static fallbacks.
- **Affected Files:** All CSS files + Playwright QA scripts
- **Expected Result:** Zero unintended horizontal overflow (`scrollWidth <= clientWidth`), zero overlapping text, accessible keyboard flows.
- **Dependencies:** All P0 & P1 tasks

### P2-03: Comprehensive End-to-End QA & Final Documentation Deliverables
- **Description:** Execute `tsc --noEmit`, `npm run build`, and an expanded Playwright QA suite testing console/page errors, network 404s, image loading/aspect integrity, 3D canvas rendering & all 3+ interactions, Hype Meter persistence/clamp/reset, 10-question Quiz completion/restart, Dispatch article reader, Fan Note persistence, mobile drawer, reduced motion, no-WebGL fallback, and all 6 viewports; produce `IMPLEMENTATION_REPORT.md`, `IMPLEMENTED_ASSET_USAGE.md`, and `FINAL_QA_REPORT.md`, and update `ARGON_PROJECT_STATUS.md`.
- **Affected Files:** `scripts/verify-argon.mjs` (QA harness), `IMPLEMENTATION_REPORT.md`, `IMPLEMENTED_ASSET_USAGE.md`, `FINAL_QA_REPORT.md`, `ARGON_PROJECT_STATUS.md`
- **Expected Result:** Complete verified website satisfying every Definition of Done item.
- **Dependencies:** All P0, P1, P2 tasks

---

## P3 — Optional Enhancements (Post-Core Polish Only)
- **P3-01:** Keyboard shortcut (`Esc`) across all lightboxes/modals and subtle soundless ambient visual polish on postcard hover/flip.
- **P3-02:** Interactive timeline filter (`All` / `Official` / `Fan Log`) if layout stays crisp and minimal without clutter.
