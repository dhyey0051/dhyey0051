// ============================================================================
//  ██  3D SCENE CONFIG — EVERYTHING THAT GOVERNS THE WEBGL WORLD  ██
// ============================================================================
//  Camera, fog, lighting rig, particle density, per-tier quality. Change the
//  whole mood of the 3D from here. No magic numbers in the scene files.
// ============================================================================

export type QualityTier = "low" | "medium" | "high";

export const sceneConfig = {
  // ─── CAMERA ───────────────────────────────────────────────────────────────
  camera: {
    fov: 46,
    near: 0.1,
    far: 260,
    /** Hero camera keyframes across scroll progress 0 → 1. */
    path: {
      start: { x: 0, y: 3.1, z: 15.5 },
      mid: { x: 1.4, y: 2.4, z: 8.4 },
      end: { x: 2.6, y: 4.6, z: -6 },
    },
    lookAt: {
      start: { x: 0, y: 2.1, z: -6 },
      end: { x: 0.2, y: 3.4, z: -26 },
    },
  },

  // ─── ATMOSPHERE ───────────────────────────────────────────────────────────
  fog: { color: "#0f0b18", near: 16, far: 96, scrollFarBoost: 68 },

  lighting: {
    ambient: { intensity: 0.45, color: "#9b7cb8" },
    key: {
      intensity: 2.8,
      color: "#ffa948",
      position: { x: 6, y: 11, z: -28 },
      shadow: { mapSize: 1024, radius: 5, bias: -0.0009 },
    },
    rim: { intensity: 1.9, color: "#62b6c4", position: { x: -12, y: 6, z: 10 } },
    fill: { intensity: 0.65, color: "#cc46a0", position: { x: 0, y: 2, z: 12 } },
    /** Slow oscillation of the key light. */
    drift: { amplitudeDeg: 4, speed: 0.13 },
  },

  // ─── HERO ENVIRONMENT ─────────────────────────────────────────────────────
  hero: {
    /** Winding road ribbon the camera travels over. */
    road: {
      length: 170,
      width: 6.6,
      segments: 64,
      weave: 3.4,
      waveCount: 2.2,
      dashCount: 30,
      dashLength: 2.4,
      dashWidth: 0.16,
    },

    /** Palm silhouettes flanking the road. */
    palms: {
      count: 30,
      heightMin: 5,
      heightMax: 10.5,
      spreadX: 30,
      spreadZ: 96,
      fronds: 7,
      roadClearance: 6.4,
      swayAmplitude: 0.03,
      swaySpeed: 0.5,
    },

    /** Vice City-inspired skyline, original block forms. */
    skyline: {
      count: 26,
      minHeight: 5,
      maxHeight: 26,
      spreadX: 76,
      zMin: -104,
      zMax: -58,
      widthMin: 2.2,
      widthMax: 5.4,
      windowDensity: 0.5,
    },

    /** Horizon disc — the sunset sun low over the skyline. */
    disc: {
      radius: 13.5,
      position: { x: 6.5, y: 7.2, z: -102 },
      rings: 22,
    },

    ground: {
      size: 420,
      segments: 1,
      undulation: 0.5,
      gridOpacity: 0.045,
      gridCellSize: 10,
    },

    /** Monumental skyline reference (kept clear of hero wordmark). */
    monolith: {
      position: { x: 0.4, y: 0, z: -30 },
      scale: 2.5,
      depth: 1.5,
      floatAmplitude: 0.12,
      floatSpeed: 0.5,
    },

    birds: { count: 14, radius: 36, height: 15.5, speed: 0.14 },
  },

  // ─── PARTICLES ────────────────────────────────────────────────────────────
  particles: {
    heroCount: 280,
    heroSpread: { x: 46, y: 20, z: 70 },
    heroSize: 0.06,
    heroRiseSpeed: 0.16,
    heroOpacity: 0.5,
  },

  // ─── INTERACTIVE MAP SCENE ────────────────────────────────────────────────
  map: {
    /** Camera looks down at the landmass. */
    camera: { fov: 32, position: { x: 0, y: 26, z: 21 } },
    /** World extent of the map plane. */
    extent: { x: 19, z: 17 },
    /** Landmass polygon height. */
    landHeight: 0.9,
    /** Marker geometry. */
    marker: {
      height: 0.72,
      radius: 0.12,
      hoverScale: 1.55,
      ringRadius: 0.34,
    },
    /** Drag-to-orbit limits, radians. */
    orbit: { maxYaw: 0.85, maxPitch: 0.38, damping: 0.12, autoSpin: 0.04 },
    /** Road/route line along the state. */
    route: { segments: 240, radius: 0.04, lift: 0.95 },
  },

  // ─── QUALITY TIERS ────────────────────────────────────────────────────────
  quality: {
    high: {
      dprMax: 1.75,
      shadows: false,
      particles: 1,
      palms: 1,
      skyline: 1,
      antialias: true,
    },
    medium: {
      dprMax: 1.5,
      shadows: false,
      particles: 0.6,
      palms: 0.7,
      skyline: 0.75,
      antialias: true,
    },
    low: {
      dprMax: 1.1,
      shadows: false,
      particles: 0.25,
      palms: 0.45,
      skyline: 0.55,
      antialias: false,
    },
  },

  // ─── RENDERER ─────────────────────────────────────────────────────────────
  renderer: {
    powerPreference: "high-performance" as WebGLPowerPreference,
    maxDpr: 2,
    pauseWhenOffscreen: true,
  },

  // ─── SCROLL-LINKED CAMERA ─────────────────────────────────────────────────
  scrollCamera: {
    /** How much hero scroll progress drives the camera path. */
    intensity: 1,
    /** Extra pull-in on exit. */
    exitDolly: 3.2,
    /** Camera roll during transit, radians. */
    roll: 0.015,
  },
} as const;

export type SceneConfig = typeof sceneConfig;
