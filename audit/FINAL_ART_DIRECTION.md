# REPORT 7 — FINAL ART DIRECTION
### The Leonida Experience · Artwork Audit
**Audit date:** 25 November 2026

---

## 0. THE ONE-PARAGRAPH BRIEF

**The Leonida Experience is a state record, not a fan page.** It reads like an official archive that has been quietly annotated by someone who loves the place: cream ink on near-black, condensed display type set enormous, hairline rules, monospace labels, and photography that is deliberately, honestly small — thumbnails mounted like evidence rather than stretched to fill a wall. Colour appears exactly once, as a citation. Motion is used to make scale legible, never to decorate. **The site should feel like a dossier you were handed at a state line, not a trailer you watched.**

**Governing thesis** (Rockstar's own, and the whole design derives from it):
> *"the darkest side of the sunniest place in America."*

Every art-direction decision below is an answer to the question: **how do you show a sunny place darkly, without lying about the sun?**

---

## 1. COLOUR SYSTEM

### 1.1 The spine — monochrome

Keep the existing ramp. It is good, and it is the site's strongest differentiator post-launch (every other GTA VI site is sunset-magenta).

| Token | Value | Use |
|---|---|---|
| `--black` | `#000000` | True black — page ground, footer bleed |
| `--g-950` | `#050505` | Section ground |
| `--g-900` | `#0a0a0a` | Card ground |
| `--g-850` | `#0e0e0e` | Raised surface |
| `--g-800` | `#141414` | Hover surface |
| `--g-700` | `#1f1f1f` | Borders on dark |
| `--g-500` | `#3d3d3d` | Disabled ink |
| `--g-400` | `#5c5c5c` | Tertiary ink |
| `--g-300` | `#7a7a7a` | Secondary ink |
| `--g-200` | `#a3a3a3` | Body ink on dark |
| `--g-100` | `#cccccc` | Emphasis ink |
| `--g-025` | `#f4f4f4` | Inverted surface |
| `--cream` | **`#FFF1DC`** | **Primary ink — NEW** |
| `--white` | `#ffffff` | Reserved: focus rings, keylines only |

> **The single most important colour change: swap pure white ink for cream `#FFF1DC`.**
> Rockstar's own type colour is cream, not white (measured — REPORT 4 §6.1). Cream on black is materially warmer and instantly more "sun-bleached state record" and less "developer default". Cost: one token. Impact: the whole page.

### 1.2 The one colour event

A six-stop sunset ramp, used **once**, in the hero:

```
#4C5FCA  dusk blue
#813DBB  orchid
#CC46A0  flamingo
#F76685  coral
#FF885F  tangerine
#FFA948  amber
```

**Permitted uses (choose exactly one per page load):**
- A 2 px spectral rule under the hero wordmark, `linear-gradient(90deg, …)`, 240 px wide.
- The "VI" numeral filled with the ramp via `background-clip: text`.
- The hero sky gradient itself, at 12 % opacity over black.

**Forbidden:** coloured buttons, coloured section backgrounds, coloured body text, gradients on cards, per-region accent colours (see §8 — regions differentiate by *rhythm*, not hue).

### 1.3 Contrast law

| Pair | Ratio | Verdict |
|---|---|---|
| `--cream` on `--black` | 18.6:1 | ✅ AAA |
| `--g-200` on `--black` | 8.6:1 | ✅ AAA |
| `--g-300` on `--black` | 4.9:1 | ✅ AA (body ok) |
| `--g-400` on `--black` | 2.6:1 | ⚠️ decorative only |
| `--black` on `--cream` | 18.6:1 | ✅ AAA |
| Any ink over artwork | — | **must be scrimmed to ≥ 7:1 measured** |

**Rule:** type over any image gets a scrim. No exceptions, no "it looks fine". The archive's brightest asset (LEO-011, L 195) will destroy white type.

---

## 2. TYPOGRAPHY

### 2.1 Stack (already installed — do not add)

| Role | Face | Why |
|---|---|---|
| **Display** | **Anton** | Condensed, heavy, uppercase-native. The closest free analogue to the GTA series' stacked-caps wordmark without copying Pricedown. |
| **Body** | **Inter Variable** | Excellent at small sizes, optical sizing, wide language coverage. |
| **Label / mono** | **Space Mono** | Gives every caption, coordinate, and index number the "state record" register. |

### 2.2 Scale

| Token | Size | Face | Tracking | Leading | Use |
|---|---|---|---|---|---|
| `display-xl` | `clamp(4rem, 17vw, 18rem)` | Anton | `-0.02em` | `0.82` | Hero wordmark only |
| `display-lg` | `clamp(3rem, 9vw, 8rem)` | Anton | `-0.015em` | `0.86` | Section headings |
| `display-md` | `clamp(2rem, 5vw, 4rem)` | Anton | `-0.01em` | `0.92` | Card headings, article headlines |
| `lead` | `clamp(1.125rem, 1.6vw, 1.5rem)` | Inter | `-0.01em` | `1.45` | Standfirsts |
| `body` | `1rem / 1.0625rem` | Inter | `0` | `1.65` | Prose |
| `label` | `0.6875rem` | Space Mono | **`0.14em`** | `1.2` | All caps labels, kickers |
| `micro` | `0.625rem` | Space Mono | `0.18em` | `1.1` | Coordinates, indices, captions |

### 2.3 Typographic devices

1. **Solid + outline pairing** — "LEONIDA" solid, "EXPERIENCE" outlined. Already in the build; keep. It is the best idea on the site.
2. **Numerals as furniture** — every section carries a large monospace index (`01`, `02`, …) at `--g-500`. Makes the page read as a document.
3. **Hairline rules** — 1 px `--g-700`, full-bleed where possible. Separates, never decorates.
4. **Masked line reveals** — the signature motion for every heading (Report 5 §4.2).
5. **No more than two sizes per viewport.** Display + label. The middle weights are where visual mush lives.

---

## 3. VISUAL HIERARCHY

### 3.1 The five levels

| Level | Element | Weight | Notes |
|---|---|---|---|
| **1** | Hero wordmark | 100 % | One per page. 17 vw. Nothing competes. |
| **2** | Section heading | 60 % | Anton `display-lg`, one per section, with a mono index above it |
| **3** | Primary figure | 40 % | The one image a section is *about* — a postcard, a card, a portrait |
| **4** | Body / card copy | 20 % | Inter, `--g-200` |
| **5** | Labels, captions, credits | 10 % | Space Mono, `--g-400`, uppercase, wide-tracked |

### 3.2 Rhythm

**One idea per screen.** Each section opens with: mono index → hairline rule → Anton heading → one sentence of standfirst. Then exactly one primary artefact. Then supporting detail. **No section gets two competing focal points.**

### 3.3 Density rule

Sections alternate **dense** and **airy**:
`Hero (airy) → Welcome (dense) → Explorer (airy) → Duo (dense) → Supporting (airy) → Vehicles (dense) → Timeline (airy) → Dispatch (dense) → Fan (airy) → Footer (airy)`

Density = grid of many small items. Airy = one large statement with generous whitespace. This is what stops a 12-section page feeling like a wall.

---

## 4. IMAGE TREATMENTS

**This is where the project either becomes coherent or collapses**, because the assets are 256 px. The treatment must make smallness look *intentional*.

### 4.1 The four legitimate treatments

| Treatment | Spec | Where | Why it works at 256 px |
|---|---|---|---|
| **A · Mounted plate** | Image at ≤256 px, 1 px `--g-700` border, 24 px cream/`--g-900` mat, mono caption *below* the mat, 4 px offset drop shadow | Archive strip, Dispatch inline figures | A mounted print is *supposed* to be small. The mat and caption do the work; the image is an object, not a wallpaper. |
| **B · Postage stamp** | Image at 160–192 px inside a CSS-drawn deckle frame, 3° rotation, mono region label, `--g-850` matte | Explorer deck, Fan corner | Postcards are small by nature. Rotation + matte hides softness completely. |
| **C · Mosaic tile** | Image at 160 px, filling a CSS grid cell, 1 px gutter, no border | Cover mosaic rebuild, Vehicles grid | Tiles are meant to be looked at as a group. Individual softness disappears in the pattern. |
| **D · Duotone ghost** | Image at any size, `filter: grayscale(1) contrast(1.1)`, `opacity: 0.16`, `mix-blend-mode: luminosity` behind type | Section backdrops only | At 16 % opacity, resolution is irrelevant. This is the *only* treatment that permits a large display of these files. |

### 4.2 Forbidden treatments

| ❌ | Why |
|---|---|
| Full-bleed image at 100 vw | 10–11× upscale. Visible mush. |
| `object-fit: cover` on a 256 px file in a 600 px box | Same. |
| Any AI upscale / "enhance" | Invents detail, misrepresents a published artwork. |
| Drop shadow + glow + border + rotation on the same element | 2014 Etsy. |
| Colour-grading the artwork | It is not ours to grade. Grayscale is a *presentation* choice; hue-shifting is a misrepresentation. |
| Blur-up placeholders on 14 KB files | They are already blurry. The placeholder would be the final state. |

### 4.3 The duotone ghost — the key unlock

Treatment **D** is what makes a cinematic page possible with thumbnail assets. A 256 px image at 16 % opacity behind a 1440 px section is indistinguishable from a 2560 px image at 16 % opacity. **Use it for: the duo section backdrop, the timeline rail, the Dispatch section ground, and the footer.**

**Implementation:**
```css
.ghost {
  position: absolute; inset: 0;
  background-image: var(--art);
  background-size: cover;
  filter: grayscale(1) contrast(1.15) brightness(1.1);
  opacity: 0.16;
  mix-blend-mode: luminosity;
  pointer-events: none;
}
```
Plus a `linear-gradient` scrim on top to force contrast in the type zone.

---

## 5. SECTION-SPECIFIC STYLES

| # | Section | Ground | Type | Primary artefact | Motion | Signature |
|---|---|---|---|---|---|---|
| 1 | **Hero** | Full-bleed procedural sky (LEO-003 ramp) → black at the base | Cream display 17 vw, solid+outline pairing | The wordmark itself | Camera dolly + palm parallax + masked reveal | A 240 px spectral rule — the only colour on the page |
| 2 | **Welcome** | `--g-950` | Anton `display-lg`, Inter lead | Six region cards, 3×2 | 60 ms stagger | Mono index `01` in the margin |
| 3 | **Explorer** | `--black` | Mono labels over Anton region names | Fanned postcard deck, LEO-025 focal | Pin + 3D tilt + flip | Cards are *physical objects* — matte, deckle, tilt |
| 4 | **Duo** | `--black` + LEO-028 ghost at 16 % | Anton names at `display-md`, quotes in Space Mono | Two portraits meeting at centre | Slide-in from opposite edges | The pair's two panels *touch* — the layout is the relationship |
| 5 | **Supporting** | `--g-900` | Anton names, mono roles | 4 art cards + 3 typographic monogram cards | Stagger 60 ms | The monogram cards admit "no picture exists" — honest, and visually intentional |
| 6 | **Vehicles & Wildlife** | `--black` | Mono spec labels, Anton headings | 2×2 grid + 2-col alligator feature | Hover reveals, tilt | Spec-sheet captions: `SCISSOR DOORS / 02 SEATS / VICE CITY` |
| 7 | **Timeline** | `--black` + LEO-004 ghost at 10 % | Mono dates, Anton titles | The rail | Draw-on-scroll | Rail is the *only* horizontal line on the page |
| 8 | **Dispatch** | `--g-950` | Anton headlines, Inter standfirsts | 3-up article cards | Un-blur + lift | Reading time in mono, top-right of each card |
| 9 | **Arrival Index** *(was Hype)* | `--black` | Anton numerals at `display-lg` | The dial | Character-scale count | Tense fixed: past-week tallies, not anticipation |
| 10 | **Quiz** | `--g-900` | Inter questions, mono options | Result postcard | Deck flip | Result = a postcard you "collected" |
| 11 | **Fan Corner** | `--black` | Inter, hand-written-feel captions in Space Mono italic | One tilted postcard (LEO-025) | 2° float | The only place the site is allowed to be soft |
| 12 | **Footer** | Gradient bleeding to true black | Mono, small | — | — | Legal line, honestly rewritten (§10) |

---

## 6. HERO COMPOSITION — THE RECOMMENDATION

Three concepts were developed (full detail in §6.1–6.3); **Concept B is recommended.**

### 6.1 Concept A — "The Postcard"
Sky gradient full-bleed, palms right, wordmark left. Literal, safe, and essentially the current build. **Verdict: the fallback (T0).** It is good, but it does not use motion, and it says nothing the logo doesn't.

### 6.2 Concept B — "The Drive In" ✅ **RECOMMENDED**

| Element | Specification |
|---|---|
| **Background** | Procedural sky from LEO-003's ramp. Sun bloom low-centre-right at 68 % height. `FogExp2` at 0.018 density. |
| **Midground** | Vice City skyline silhouette (120 merged boxes), unlit, 4 % lighter than black. Reads as depth, never as detail. |
| **Foreground** | Highway ribbon curving from bottom-left to the vanishing point at the sun. Six palm silhouettes in three depth planes. |
| **Character placement** | **None.** No character art in the hero. This is the boldest and best decision available: the state is the protagonist, and the archive has no character image large enough to carry a hero anyway. |
| **Typography** | "LEONIDA" solid at 17 vw, bottom-left, baseline sitting on the horizon. "EXPERIENCE" outlined directly beneath at 9 vw. Mono kicker above, mono coordinates below-right. |
| **Colour** | Monochrome + **one** 240 px spectral rule beneath the wordmark. Nothing else. |
| **3D** | The sky/skyline/highway/palms stack. Camera at `z = 8`, `fov 42`. |
| **Lighting** | One directional (the sun), warm at 2 % intensity; ambient at 4 %. No shadows. |
| **Scroll transition** | Pinned 120 vh. Camera dollies to `z = 2` while fog thins from 0.018 → 0.004, so the skyline *emerges* as you scroll. Then a scanline wipe cuts to Welcome. |
| **Desktop** | Wordmark occupies the left 60 %; the highway curves away to the right. Sun sits at the rule of thirds intersection. |
| **Mobile** | Wordmark 17 vw stacked on 3 lines, centred-left; palms reduce to a top-right corner motif; camera pin shortened to 70 vh; sun repositioned to top-right to keep the copy zone dark. |

**Why it wins:** it makes the site's *name* literal — you drive into Leonida. It uses no character art (sidestepping the resolution problem entirely). It is achievable with zero downloaded assets. And the one colour moment lands on the one word the whole site is about.

### 6.3 Concept C — "The Mosaic"
A full-viewport reconstruction of the official cover mosaic: 8 shard tiles at 160 px in a CSS grid, with the wordmark in the logo's void. **Verdict: reject as hero, adopt as a section.** It is a strong idea but it makes the site's first impression a *quotation of Rockstar's layout* — the opposite of an original fan experience. Also, at 160 px tiles on a 1440 px screen the mosaic would occupy a small centre island, not the viewport.

---

## 7. LOCATION PRESENTATION

Six regions, six **different** experiences — the brief's hardest requirement.

| Region | Colour identity *(accent, used only as a 1 px rule / label tint)* | Layout rhythm | Motion signature | Interaction |
|---|---|---|---|---|
| **Vice City** | `--cream` (none — pure monochrome) | **Wide.** Full-width band, skyline-as-rule | Fast, horizontal, urban — 200 ms snaps | The *focal* postcard, straight-on, largest |
| **Leonida Keys** | Cool `#87ADCA` @ 30 % | **Split.** Copy left, water right | Slow, floating, 4 s drift | Card lifts and *drifts* rather than tilts |
| **Grassrivers** | Muted `#6A7A5A` @ 30 % | **Tall.** Narrow column, generous vertical space | Heavy, damped, 800 ms | Card *sinks* slightly on hover (translateY +4 px) |
| **Ambrosia** | Warm `#C4785A` @ 30 % | **Grid.** Tight, industrial 4-col | Mechanical, stepped, no easing curve | Card snaps to 0° rotation — the only *straight* card besides Vice City |
| **Mount Kalaga** | Pale `#C5C09B` @ 30 % | **Centred.** Symmetric, monument-like | Slow, vertical, 6 s | Card rises on hover — the only *upward* motion |
| **Port Gellhorn** | Dusk `#5F3B57` @ 30 % | **Off-grid.** Deliberately misaligned, 3° tilt | Loose, drifting, 5 s | Card tilts *away* from the pointer (contrarian) |

**The rule that makes this work:** each region differs on **three** axes — layout rhythm, motion easing, and interaction direction. Colour is a minor fourth. Six cards with six different *behaviours* cannot read as "identical cards with different images", which is the failure mode the brief warns about.

**What must not happen:** six equal cards in a 3×2 grid, each with a postcard image, each tilting identically. That is the default and it is exactly what to avoid.

---

## 8. CHARACTER PRESENTATION

| Principle | Application |
|---|---|
| **No hero-scale character art** | The archive's character images are 256 px. A character cannot fill a screen. Accept it and design *around* it. |
| **The triptych** | Jason & Lucia appear as **three panels of one relationship** — intimacy (LEO-028), pressure (LEO-029), escape (LEO-030). Never as one heroic portrait. |
| **Copy carries the character** | Rockstar's bios are short and excellent. Set them large in Inter, in a narrow measure (58 ch), with pull quotes in Space Mono. The *words* are the character section. |
| **Ghost backdrops** | LEO-028 at 16 % opacity, grayscale, behind the duo section. Large *presence* without a large *image*. |
| **Supporting cast honesty** | 4 art cards + 3 typographic monogram cards. The monograms use Anton initials on a gradient field — visually deliberate, not a broken image. |
| **Invented stats stay labelled** | `"Fan-invented, out of 100."` is currently in `siteContent.ts` and must remain. It is the difference between a fan site and misinformation. |
| **Quote treatment** | Character quotes in Space Mono, 1.25rem, `--cream`, hanging quotation mark in `--g-600` at 4rem behind. |

---

## 9. MOTION DIRECTION

### 9.1 Principles

1. **Motion clarifies scale.** The camera dolly tells you the state is big. Nothing else needs to move to say that.
2. **One moving idea per viewport.**
3. **Nothing moves without a reason a visitor could articulate.**
4. **Everything is interruptible.** No animation blocks input.
5. **Reduced motion is a first-class build, not a fallback.** `gsap.matchMedia()` with a `reduceMotion` condition that auto-reverts everything.

### 9.2 Timing system

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | `80ms` | State flips under reduced motion |
| `--dur-fast` | `180ms` | Hover, focus, small state |
| `--dur-base` | `320ms` | Card lifts, small reveals |
| `--dur-slow` | `520ms` | Postcard flip, panel transitions |
| `--dur-cinematic` | `900ms` | Section-level entrances |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Position changes |
| `--ease-cinematic` | `cubic-bezier(.2,.8,.2,1)` | Hero, panels |

### 9.3 Explicitly banned

| ❌ | Why |
|---|---|
| Scroll-jacking | Breaks accessibility, keyboard, and find-in-page |
| Parallax on every section | Motion fatigue by section 4. Budget: hero + duo + timeline only |
| Animating `width`/`height`/`top`/`left` | Layout thrash. Composite only — `transform`, `opacity`, `filter` |
| Cursor followers / custom cursors | Kitsch, and hostile to touch |
| Autoplaying audio | Never |
| Loading sequences longer than 1.2 s | The current `Loader` must not become a toll booth |
| More than one grain layer | Causes visible seams |

---

## 10. DESKTOP / MOBILE ART DIRECTION

### 10.1 Desktop (≥1024 px)

- **Grid:** 12 columns, 24 px gutter, 96 px outer margin at 1440 px.
- **Hero:** full-bleed canvas, type bottom-left, spectral rule beneath.
- **Sections:** asymmetric — headings occupy cols 1–6, artefacts cols 7–12 (alternating).
- **Explorer:** pinned deck, six cards fanned, pointer tilt.
- **Max content width:** 1440 px for prose measure 66 ch; full-bleed only for hero and footer gradients.

### 10.2 Mobile (<768 px)

- **Grid:** 4 columns, 16 px gutter, 20 px margin.
- **Hero:** type stacks 3 lines at 17 vw, palms become a corner motif, pin shortened, sun repositioned to keep the copy zone dark.
- **Explorer:** **no pin** — horizontal scroll-snap, one card at a time at 88 vw. Native scroll is better than a pinned deck on touch.
- **All grids → 1-up.** Cards go full width, art capped at 320 px.
- **Type scale:** display-xl drops to 17 vw hard; `display-lg` to 11 vw; body stays 1rem (never below).
- **Touch targets:** ≥44 px. Tilt interactions replaced with tap-to-expand.
- **The mobile advantage:** at 160–192 px, thumbnails are **native resolution on a phone**. Mobile is the *better* showcase for this archive. Design it first.

### 10.3 Tablet (768–1023 px)

Middle tier: 2-up grids, hero pin at 90 vh, no bloom, grain via CSS.

### 10.4 The honest mobile note

Two things must be true on a phone or the site fails:
1. **The page must be readable before WebGL initialises.** Hero type is DOM, not canvas. It paints in the first frame.
2. **No horizontal scroll except the Explorer carousel.** Ever.

---

## 11. THE CORRECTIONS THIS AUDIT DEMANDS

Seven things in the current build are now factually or legally wrong, in priority order:

| # | Issue | Location | Fix |
|---|---|---|---|
| 1 | **"no official assets" vs. an archive of official art** | `index.html` meta, `siteContent.ts` footer `legal`, hero `badge` | Pick a posture (Report 1 §5). Recommended: keep "original art", add a labelled Archive strip with credits. |
| 2 | **The game is out; the site says it isn't** | `fan.messageBody` "a state that does not exist yet", `hype` section, `timeline` TBA | Present tense everywhere. Fill in 19 Nov 2026. Convert Hype → Arrival Index. |
| 3 | **Six invented regions** | `welcome.locations` | Replace with Vice City, Leonida Keys, Grassrivers, Ambrosia, Mount Kalaga NP, Port Gellhorn. |
| 4 | **Timeline dates are wrong/incomplete** | `timeline.entries` | Fall 2025 → 26 May 2026 (2 May 2025) → 19 Nov 2026 (6 Nov 2025) → launched. |
| 5 | **No section for 4 documented characters or any vehicles/wildlife** | `App.tsx` | Add Supporting Characters + Vehicles & Wildlife + Dispatch. |
| 6 | **Footer claims no official material while the logo sits in the assets** | `footer.legal` | Same fix as #1. |
| 7 | **Quiz may contain rumour-based answers** | `quiz` | Replace with the vetted 10 (Report 6 §7). |

---

## 12. THE ONE-SENTENCE TEST

If a stranger opened the site and had to describe it in one sentence, the target answer is:

> **"It looks like the state of Leonida published its own archive, and someone who loves it wrote notes in the margins."**

If the answer is "it looks like a GTA fan site", the art direction has failed.

---

**End of Report 7.**
