// ============================================================================
//  ██  ANIMATION CONFIG — ALL TIMING, EASING AND MOTION TUNING  ██
// ============================================================================
//  No component hardcodes a duration or an easing. Tune the feel of the whole
//  site from this one file.
// ============================================================================

export const animationConfig = {
  // ─── GLOBAL FEEL ──────────────────────────────────────────────────────────
  global: {
    /** Base duration multiplier. 1 = designed speed. 1.2 = 20% slower. */
    speed: 1,
    /** Motion is switched off wholesale below this viewport width for 3D. */
    mobileBreakpoint: 820,
  },

  /** Easing curves. CSS versions are the tokens written into :root. */
  ease: {
    /** Strong ease-out — every entrance. */
    out: "cubic-bezier(0.23, 1, 0.32, 1)",
    /** Strong ease-in-out — on-screen movement. */
    inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
    /** iOS-like drawer curve. */
    drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
    /** GSAP equivalents. */
    gsapOut: "power4.out",
    gsapSoft: "power2.out",
    gsapInOut: "power2.inOut",
  },

  /** Duration tokens in ms. Multiplied by global.speed through `dur()`. */
  duration: {
    press: 120,
    fast: 180,
    base: 240,
    slow: 380,
    cinematic: 900,
  },

  /** Stagger between siblings, in seconds (used by GSAP + Framer). */
  stagger: {
    tight: 0.03,
    base: 0.06,
    loose: 0.1,
    dramatic: 0.16,
  },

  // ─── LOADER ───────────────────────────────────────────────────────────────
  loader: {
    /** Minimum on-screen time so the count never flickers. */
    minDurationMs: 1500,
    /** Exit wipe, ms. */
    exitDurationMs: 820,
    /** Progress tick, ms. */
    tickMs: 80,
    /** Where the fake progress parks while real work finishes. */
    holdAt: 92,
  },

  // ─── POINTER ──────────────────────────────────────────────────────────────
  pointer: {
    /** Lerp factor per frame for smoothed pointer (0–1, lower = heavier). */
    damping: 0.075,
    /** Max camera travel in world units. */
    cameraTravel: 0.9,
    /** Max camera rotation in radians. */
    cameraRotate: 0.045,
    /** DOM parallax multiplier, px per unit of normalised pointer. */
    parallaxIntensity: 14,
    /** Magnetic button pull, px. */
    magneticStrength: 10,
    /** Magnetic field radius, px. */
    magneticRadius: 84,
    /** Card tilt maximum, degrees. */
    tiltMax: 7,
    /** Card tilt perspective, px. */
    tiltPerspective: 1000,
  },

  // ─── SCROLL ───────────────────────────────────────────────────────────────
  scroll: {
    /** ScrollTrigger start for section reveals. */
    revealStart: "top 80%",
    /** Reveals never replay. */
    revealOnce: true,
    /** Scrub smoothing for hero camera (GSAP). */
    scrub: 0.9,
    /** Nav turns solid after this scroll, px. */
    navSolidAt: 60,
    /** Heading drift on scroll, px. */
    headingDrift: 46,
  },

  // ─── REVEAL PRESETS ───────────────────────────────────────────────────────
  reveal: {
    /** Base translate distance, px. */
    distance: 28,
    distanceLoose: 54,
    durationMs: 820,
    /** Per-line mask offset for headline reveals, em. */
    lineOffset: 1.02,
    staggerMs: 60,
  },

  // ─── CHARACTER CARD ───────────────────────────────────────────────────────
  characterCard: {
    statFillDuration: 1.15,
    statFillStagger: 0.09,
    /** Pointer-following spotlight lerp. */
    spotlightLerp: 0.14,
  },

  // ─── TIMELINE ─────────────────────────────────────────────────────────────
  timeline: {
    /** Marker pulse loop, seconds. */
    pulseDuration: 2.6,
    pulseScale: 1.8,
    /** Card lift on hover, px. */
    hoverLift: 3,
  },

  // ─── HYPE METER ───────────────────────────────────────────────────────────
  hype: {
    /** Needle sweep per press, seconds. */
    sweepDuration: 0.62,
    /** Counter roll-up, seconds. */
    counterDuration: 0.7,
    /** Burst shards per press. */
    burstCount: 14,
    burstDuration: 0.75,
    burstDistance: 78,
    /** Meter block shake, px. */
    shakeAmount: 4,
    /** Full-viewport celebration hold, seconds. */
    maxCelebrationDuration: 2.6,
  },

  // ─── QUIZ ─────────────────────────────────────────────────────────────────
  quiz: {
    questionInMs: 420,
    questionOutMs: 200,
    /** Delay before the explanation appears, ms. */
    feedbackDelayMs: 340,
    progressBarMs: 480,
    /** Final score reveal stagger, seconds. */
    scoreStagger: 0.08,
  },

  // ─── MARQUEE ──────────────────────────────────────────────────────────────
  marquee: {
    /** Seconds for one full loop. */
    baseDuration: 30,
    /** Speed multiplier on hover. */
    hoverFactor: 2.4,
  },

  // ─── ATMOSPHERE / OVERLAYS ────────────────────────────────────────────────
  atmosphere: {
    grainOpacity: 0.15,
    /** Grain animation step, ms (CSS steps timing). */
    grainStepMs: 120,
    halftoneOpacity: 0.09,
    vignette: 0.62,
    /** Slow shadow drift loop, seconds. */
    shadowDrift: 18,
    /** Scroll progress rail. */
    showScrollProgress: true,
  },
} as const;

export type AnimationConfig = typeof animationConfig;

/** Multiply a designed duration by the global speed. */
export const dur = (ms: number): number => ms * (animationConfig.global.speed || 1);

/** Seconds, for GSAP / Framer. */
export const sec = (ms: number): number => dur(ms) / 1000;
