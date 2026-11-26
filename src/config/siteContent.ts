// ============================================================================
//  ██████  SITE CONTENT — THE ONLY PLACE EDITABLE TEXT LIVES  ██████
// ============================================================================
//  Verified post-launch record (GTA VI launched 19 November 2026 on PS5 &
//  Xbox Series X|S). Confirmed Rockstar copy, press commentary, and clearly
//  labelled fan elements stay strictly separated.
// ============================================================================

import { dispatchArticles } from "./articles";
import type { ArtAssetKey } from "./assets";

export const siteContent = {
  // ─── BRAND & META ─────────────────────────────────────────────────────────
  site: {
    title: "GTA VI — The Leonida Experience",
    shortName: "LEONIDA",
    wordmarkTop: "LEONIDA",
    wordmarkBottom: "EXPERIENCE",
    browserTitle: "GTA VI — The Leonida Experience · Unofficial Fan Archive",
    metaDescription:
      "An unofficial, fan-made interactive archive and tribute to Grand Theft Auto VI and the state of Leonida. Procedural 3D coastal vistas, editorial dispatches, and official Rockstar Games promotional thumbnail references.",
    edition: "LAUNCH ARCHIVE / NOV 2026",
  },

  // ─── LOADING SEQUENCE ─────────────────────────────────────────────────────
  loader: {
    kicker: "AN UNOFFICIAL LEONIDA ARCHIVE",
    line: "ENTERING LEONIDA",
    statusLabel: "LOADING",
    doneLabel: "STATE LINE OPEN",
  },

  // ─── NAVIGATION ───────────────────────────────────────────────────────────
  nav: {
    wordmark: "LEONIDA",
    wordmarkSub: "VICE STATE / MMXXVI",
    ariaLabel: "Primary",
    links: [
      { id: "hero", label: "Intro", index: "00" },
      { id: "welcome", label: "Leonida", index: "01" },
      { id: "duo", label: "Characters", index: "02" },
      { id: "vehicles", label: "Machines", index: "03" },
      { id: "timeline", label: "Timeline", index: "04" },
      { id: "dispatch", label: "Dispatch", index: "05" },
      { id: "hype", label: "Meter", index: "06" },
      { id: "quiz", label: "Quiz", index: "07" },
      { id: "fan", label: "Fan Notes", index: "08" },
    ],
    menuLabel: "Index",
    closeLabel: "Close",
    menuKicker: "NINE SECTIONS",
    menuFoot:
      "Unofficial fan project. Not affiliated with Rockstar Games or Take-Two Interactive. Official thumbnails © Rockstar Games.",
  },

  // ─── SECTION 00 · CINEMATIC HERO ──────────────────────────────────────────
  hero: {
    kicker: "UNOFFICIAL FAN ARCHIVE · OUT NOW (19 NOV 2026)",
    issue: "EDITION 02 / NOV 2026",
    gameLabel: "GRAND THEFT AUTO VI",
    /** The monumental solid word. Keep this short — it is set at ~17vw. */
    displayWord: "LEONIDA",
    /** The outlined word beneath it. Also short. */
    displayOutline: "EXPERIENCE",
    subline: "THE DARKEST SIDE OF THE SUNNIEST PLACE IN AMERICA",
    tagline:
      "Neon Vice City evenings, turquoise causeways across the Keys, and sawgrass heat. A state-record fan archive built around procedural 3D vistas, sourced dispatches, and Rockstar's official postcards.",
    cta: "Explore Leonida",
    ctaSecondary: "Read the dispatches",
    scrollLabel: "Scroll to enter",
    scrollWord: "SCROLL",
    badge: "FAN ARCHIVE · PROCEDURAL 3D + OFFICIAL THUMBNAILS",
    depthLabel: "DEPTH",
    coordsLabel: "25.76°N / 80.19°W",
    stats: [
      { value: "01", label: "State" },
      { value: "06", label: "Named Regions" },
      { value: "19.11", label: "Launch 2026" },
    ],
    marquee: [
      "VICE CITY",
      "LEONIDA KEYS",
      "GRASSRIVERS",
      "AMBROSIA",
      "MOUNT KALAGA",
      "PORT GELLHORN",
      "JASON DUVAL",
      "LUCIA CAMINOS",
      "OUT NOW ON PS5 & XBOX SERIES X|S",
    ],
    webglFallback: {
      title: "LEONIDA",
      note: "Static coastal horizon view active (WebGL disabled or low-power mode). Every interactive section below remains fully available.",
    },
  },

  // ─── SECTION 01 · WELCOME TO LEONIDA & WORLD EXPLORER ─────────────────────
  welcome: {
    index: "01",
    kicker: "THE STATE & WORLD EXPLORER",
    heading: "WELCOME TO LEONIDA",
    headingLines: ["WELCOME TO", "LEONIDA"],
    lead: "Tour the six destinations named on Rockstar's 'Only in Leonida' hub — paired with an interactive 3D map, location camera transitions, and the official 'Visit Leonida' postcard deck.",
    disclaimer:
      "All six region names and quoted briefs below are confirmed from Rockstar Games' Only in Leonida hub (not an exhaustive list of the entire map). Thumbnails are displayed at native 256×144 / 192×144 scale.",
    introTitle: "Six named moods across one sunshine state",
    introBody:
      "From Ocean Beach high-rises to sugar-refinery stacks and sawgrass channels, each destination carries a distinct tone. Select any marker on the 3D state map, tab strip, or fanned postcard deck to glide the camera to that sector and flip its tourism card.",
    mapCaption: "FIG. 01 — INTERACTIVE 3D STATE MAP · SELECT MARKER TO FOCUS CAMERA",
    mapHint: "Drag to orbit · click a marker to fly camera",
    mapHintMobile: "Swipe to orbit · tap a marker to focus",
    mapAriaLabel: "Interactive 3D map of Leonida with six selectable confirmed regions",
    resetViewLabel: "Reset orbit",
    selectLabel: "Region",
    factsLabel: "Confirmed landmarks & details",
    deckHeading: "VISIT LEONIDA — OFFICIAL POSTCARD DECK",
    deckLead:
      "Vice City (LEO-025, 4:3) leads the fanned tourism set; the remaining five destinations fan behind it. Click any postcard to flip between its tourism card and ground-level regional artwork.",
    deckHintDesktop: "Move pointer to tilt · click card to inspect & flip",
    deckHintMobile: "Swipe sideways · tap card to flip",
    locations: [
      {
        id: "vice-city",
        name: "VICE CITY",
        tag: "GLAMOUR, HUSTLE & GREED",
        accent: "#FFF1DC",
        rhythm: "wide",
        x: 0.72,
        y: 0.68,
        cameraYaw: 0.34,
        cameraPitch: 0.16,
        postcardKey: "postcardViceCity" as ArtAssetKey,
        regionKey: "regionViceCity" as ArtAssetKey,
        blurb:
          "\"The glamour, hustle, and greed of America captured in a single city\" — stretching from Art-Deco Ocean Beach hotels and Little Cuba's panaderías to the Tisha-Wocka flea market and VC Port.",
        facts: ["Ocean Beach", "Little Cuba panaderías", "Tisha-Wocka flea market", "VC Port"],
        moodNote: "Focal 4:3 tourism card (LEO-025) · crisp straight-on skyline framing",
      },
      {
        id: "leonida-keys",
        name: "LEONIDA KEYS",
        tag: "TURQUOISE ARCHIPELAGO",
        accent: "#87ADCA",
        rhythm: "split",
        x: 0.5,
        y: 0.9,
        cameraYaw: 0.08,
        cameraPitch: 0.24,
        postcardKey: "postcardLeonidaKeys" as ArtAssetKey,
        regionKey: "regionLeonidaKeys" as ArtAssetKey,
        blurb:
          "A southern island chain stitched by causeways and coral shallows where Rockstar notes life \"isn't flashy but it's easy\" — until local runners and Coast Guard patrols cross paths.",
        facts: ["Coral causeways", "Easy island pace", "Shallow-water boating", "Small-plane traffic"],
        moodNote: "Cool water drift · split coastal horizon (LEO-022 / LEO-008)",
      },
      {
        id: "grassrivers",
        name: "GRASSRIVERS",
        tag: "UNTAMABLE WETLANDS",
        accent: "#6E8F65",
        rhythm: "tall",
        x: 0.38,
        y: 0.6,
        cameraYaw: -0.28,
        cameraPitch: 0.18,
        postcardKey: "postcardGrassrivers" as ArtAssetKey,
        regionKey: "regionGrassrivers" as ArtAssetKey,
        blurb:
          "\"The untamable jewel of Leonida's crown\" — braided sawgrass channels, cage-fan airboats, hovering dusk mist, gators, and what Rockstar describes as \"weirder discoveries.\"",
        facts: ["Sawgrass marshes", "Airboat channels", "Alligators", "Mangrove mist"],
        moodNote: "Heavy damped marsh cadence (LEO-021 / LEO-007)",
      },
      {
        id: "ambrosia",
        name: "AMBROSIA",
        tag: "HEART OF INDUSTRY",
        accent: "#E08660",
        rhythm: "grid",
        x: 0.42,
        y: 0.38,
        cameraYaw: -0.18,
        cameraPitch: 0.08,
        postcardKey: "postcardAmbrosia" as ArtAssetKey,
        regionKey: "regionAmbrosia" as ArtAssetKey,
        blurb:
          "The \"Heart of Leonida,\" where Rockstar states \"American industry and old school values still reign supreme\" — built beneath sugar-refinery stacks and controlled by a dominating biker gang.",
        facts: ["Sugar refinery", "Old-school industry", "Dominating biker gang", "Inland dunes"],
        moodNote: "Amber dusk industrial stack register (LEO-020 / LEO-006)",
      },
      {
        id: "mount-kalaga",
        name: "MOUNT KALAGA",
        tag: "NATIONAL PARK",
        accent: "#C5C09B",
        rhythm: "centred",
        x: 0.54,
        y: 0.18,
        cameraYaw: 0.12,
        cameraPitch: 0.04,
        postcardKey: "postcardMountKalaga" as ArtAssetKey,
        regionKey: "regionMountKalaga" as ArtAssetKey,
        blurb:
          "Northern timber ridges, creek beds, and backcountry trails of Mount Kalaga National Park — built for hunting, fishing, off-road runs, and encounters with \"hillbilly mystics.\"",
        facts: ["Hunting & fishing", "Off-road trails", "Wooded ridges", "Hillbilly mystics"],
        moodNote: "Slow vertical ridge ascent (LEO-023 / LEO-009)",
      },
      {
        id: "port-gellhorn",
        name: "PORT GELLHORN",
        tag: "FADED COASTAL STRIP",
        accent: "#CC46A0",
        rhythm: "offgrid",
        x: 0.22,
        y: 0.48,
        cameraYaw: -0.52,
        cameraPitch: 0.14,
        postcardKey: "postcardPortGellhorn" as ArtAssetKey,
        regionKey: "regionPortGellhorn" as ArtAssetKey,
        blurb:
          "A weathered western harbour town of cheap motels, shut-down attractions, and flickering neon — the gritty underside sitting squarely behind Leonida's glossy holiday pamphlets.",
        facts: ["Cheap motels", "Shut-down attractions", "Harbour dusk", "Roadside relics"],
        moodNote: "Plum dusk contrarian tilt (LEO-024 / LEO-010)",
      },
    ],
    closingTitle: "TOURISM MEETS PRESSURE",
    closingBody:
      "Pink stucco beside mangrove shadow. A turquoise causeway leading into a sugar refinery town. Rockstar's core contrast—'the darkest side of the sunniest place in America'—plays out across every county line.",
    paletteNote:
      "Archive presentation pairs sun-bleached cream ink (#FFF1DC) with controlled sunset and coastal hues extracted from official artwork.",
  },

  // ─── SECTION 02 · CHARACTERS (PROTAGONISTS + SUPPORTING CAST) ─────────────
  duo: {
    index: "02",
    kicker: "PROTAGONISTS & SUPPORTING CAST",
    heading: "JASON, LUCIA & LEONIDA'S CIRCLE",
    headingLines: ["JASON, LUCIA &", "THE CIRCLE"],
    lead: "Confirmed Rockstar character profiles for Leonida's central pair—shown across three emotional temperatures—followed by all six officially documented supporting figures.",
    disclaimer:
      "Bios and quotes below are verified from Rockstar Games' Only in Leonida dossiers. Tactical gauges remain explicitly labelled fan interpretations.",
    statsHeading: "FAN TACTICAL PROFILE",
    statsNote: "Fan-invented, out of 100.",
    quoteLabel: "CONFIRMED LINE",
    selectLabel: "Protagonist",
    triptychHeading: "THREE TEMPERATURES OF ONE RELATIONSHIP",
    triptychLead:
      "Rockstar frames Jason and Lucia as 'forced to rely on each other more than ever.' Three official illustrations capture intimacy, rooftop pressure, and escape.",
    triptych: [
      {
        id: "intimacy",
        register: "01 · INTIMACY",
        assetKey: "charJasonLucia" as ArtAssetKey,
        caption: "Sunset embrace along the water — mutual calm before the storm (LEO-028).",
      },
      {
        id: "pressure",
        register: "02 · PRESSURE",
        assetKey: "charJasonLuciaRooftop" as ArtAssetKey,
        caption: "Armed on a Vice City rooftop beneath helicopter searchlights (LEO-029).",
      },
      {
        id: "escape",
        register: "03 · ESCAPE",
        assetKey: "artNoLogo" as ArtAssetKey,
        caption: "Seated on a muscle-car hood beneath twilight palms (LEO-030).",
      },
    ],
    characters: [
      {
        id: "jason",
        name: "JASON DUVAL",
        role: "EX-ARMY · KEYS RUNNER",
        ordinal: "01",
        initials: "JD",
        portraitKey: "charJasonLucia" as ArtAssetKey,
        bio: "Jason wants an easy life, but things just keep getting harder. Growing up around grifters and crooks, he served a stint in the Army trying to shake off his troubled teens before landing in the Keys working for local drug runners. Rockstar's dossier puts the stakes bluntly: meeting Lucia could be the best or worst thing to ever happen to him.",
        quote: "If anything happens, I'm right behind you.",
        stats: [
          { label: "DRIVING", value: 88 },
          { label: "CHAOS", value: 41 },
          { label: "LOYALTY", value: 94 },
          { label: "PATIENCE", value: 81 },
        ],
        tags: ["Leonida Keys", "Ex-Army", "Another day in paradise, right?"],
      },
      {
        id: "lucia",
        name: "LUCIA CAMINOS",
        role: "EX-INMATE · VICE CITY",
        ordinal: "02",
        initials: "LC",
        portraitKey: "charJasonLuciaRooftop" as ArtAssetKey,
        bio: "The series' first canon female protagonist. Lucia's father taught her to fight as soon as she could walk, and fighting for her family eventually landed her in the Leonida Penitentiary. Out on sheer luck, she has sworn to make only smart moves—chasing the good life her mother dreamed of since their days in Liberty City.",
        quote: "The only thing that matters is who you know and what you got.",
        stats: [
          { label: "DRIVING", value: 92 },
          { label: "CHAOS", value: 87 },
          { label: "LOYALTY", value: 91 },
          { label: "PATIENCE", value: 34 },
        ],
        tags: ["Liberty City Roots", "Leonida Penitentiary", "A life with Jason"],
      },
    ],
    supportingHeading: "DOCUMENTED SUPPORTING CAST",
    supportingLead:
      "Four supporting profiles carry official thumbnail artwork; Brian Heder and Dre'Quan Priest appear as typographic monogram dossiers because standalone portraits are absent from this archive.",
    supportingCast: [
      {
        id: "cal-hampton",
        name: "CAL HAMPTON",
        role: "KEYS ASSOCIATE & CONSPIRACY SLEUTH",
        initials: "CH",
        assetKey: "charCalHampton" as ArtAssetKey,
        hasArt: true,
        bio: "Jason's friend and fellow associate of Brian Heder—happy 'at the low tide of America,' snooping Coast Guard communications with a few beers and private browser tabs open.",
        quote: "Casual paranoia loves company.",
        artNote: "LEO-027 · Official character thumbnail (256×144)",
      },
      {
        id: "boobie-ike",
        name: "BOOBIE IKE",
        role: "VICE CITY LEGEND · STUDIO & CLUBS",
        initials: "BI",
        assetKey: "charBoobie" as ArtAssetKey,
        backdropKey: "shardBoobie" as ArtAssetKey,
        hasArt: true,
        bio: "A local Vice City power broker balancing real estate, a strip club, and recording studio ambitions alongside Dre'Quan Priest.",
        quote: "The club money pay for the studio, and the drug money pay for it all.",
        artNote: "LEO-026 · Official nightclub character thumbnail (256×144)",
      },
      {
        id: "raul-bautista",
        name: "RAUL BAUTISTA",
        role: "SEASONED BANK ROBBER",
        initials: "RB",
        assetKey: "shardRaul" as ArtAssetKey,
        hasArt: true,
        bio: "A veteran bank robber always scanning Leonida for new talent ready to take bigger, sharper risks.",
        quote: "Always on the hunt for talent.",
        artNote: "LEO-019 · Official cover mosaic shard (256×144)",
      },
      {
        id: "real-dimez",
        name: "REAL DIMEZ (BAE-LUXE & ROXY)",
        role: "VIRAL RAP DUO",
        initials: "RD",
        assetKey: "shardGirl" as ArtAssetKey,
        hasArt: true,
        bio: "A high-school pair who turned shaking down local dealers into spicy rap tracks and a relentless social media presence.",
        quote: "From local shakedowns to non-stop feeds.",
        artNote: "LEO-017 · Official cover shard depicts one figure of the duo (256×144)",
      },
      {
        id: "brian-heder",
        name: "BRIAN HEDER",
        role: "OLD-SCHOOL KEYS SMUGGLER",
        initials: "BH",
        assetKey: null,
        hasArt: false,
        bio: "Veteran Leonida Keys boat-yard operator from the golden age of smuggling. Lets Jason live rent-free in exchange for running jobs—while living with his third wife, Lori.",
        quote: "Boat yard boss in the Keys.",
        artNote: "TYPOGRAPHIC DOSSIER · No standalone portrait in archive",
      },
      {
        id: "drequan-priest",
        name: "DRE'QUAN PRIEST",
        role: "ONLY RAW RECORDS CO-FOUNDER",
        initials: "DP",
        assetKey: null,
        hasArt: false,
        bio: "Described by Rockstar as 'more of a hustler than a gangster,' partnering with Boobie Ike to turn Only Raw Records into a legitimate Vice City force.",
        quote: "More of a hustler than a gangster.",
        artNote: "TYPOGRAPHIC DOSSIER · No standalone portrait in archive",
      },
    ],
    vsLabel: "&",
    footnote: "Hover a protagonist card to shift the spotlight. Tap Hold the Light on touch.",
  },

  // ─── SECTION 03 · VEHICLES, WILDLIFE & COVER MOSAIC ───────────────────────
  vehicles: {
    index: "03",
    kicker: "AS SEEN IN OFFICIAL ARTWORK",
    heading: "VEHICLES, WILDLIFE & COVER SYSTEM",
    headingLines: ["VEHICLES, WILDLIFE", "& THE MOSAIC"],
    lead: "Interactive 3D inspection of the Vice City scissor-door supercar paired with a strictly artwork-evidenced inventory of confirmed machines, fauna, and the eight cover shards.",
    evidenceNote:
      "Evidence discipline: every vehicle and animal below is documented directly in Rockstar's published artwork or regional copy. Unverified internet species counts or garage numbers are excluded.",
    carModelTitle: "3D STUDY · VICE YELLOW SCISSOR-DOOR SUPERCAR",
    carModelSubtitle:
      "Procedural Three.js study inspired by cover shard LEO-016. Drag or use arrow keys to rotate 360°, toggle the hinged scissor doors, or jump between inspection angles.",
    carFallbackNote:
      "2D native archive plate shown (WebGL unavailable). Click inspect to view LEO-016 at 256×144.",
    vehicleCatalogue: [
      {
        id: "supercar",
        title: "Yellow Scissor-Door Supercar",
        tag: "VICE CITY · LEO-016",
        assetKey: "shardCar" as ArtAssetKey,
        spec: "SCISSOR DOORS / ART-DECO CURB / COVER R3C3",
        description:
          "Parked against pastel Ocean Beach facades with its passenger scissor door raised—showcasing Vice City wealth and high-gloss street spectacle.",
      },
      {
        id: "superbike",
        title: "Magenta Sport Bike & Cruiser",
        tag: "HIGHWAY PURSUIT · LEO-013",
        assetKey: "shardBike" as ArtAssetKey,
        spec: "TWO-WHEEL FLIGHT / CRUISER LIGHTBAR / COVER R3C4",
        description:
          "Stunt-tuned magenta fairing weaving clear of a pursuing police cruiser lightbar on open pavement.",
      },
      {
        id: "speedboat",
        title: "Offshore Racing Speedboat",
        tag: "COASTAL WATERS · LEO-014",
        assetKey: "shardBoat" as ArtAssetKey,
        spec: "OFFSHORE HULL / WAKE SPRAY / COVER R1C4",
        description:
          "White-and-navy performance hull cutting open water spray alongside a live pink flamingo in flight.",
      },
      {
        id: "helicopter",
        title: "Minigun Pod-and-Boom Helicopter",
        tag: "AIR SUPPORT · LEO-018",
        assetKey: "shardHelicopter" as ArtAssetKey,
        spec: "SIDE MINIGUN / DUAL SKIDS / COVER R1C1",
        description:
          "Blue tactical pod-and-boom helicopter banking over sunlit Vice City towers with side-mounted ordnance.",
      },
      {
        id: "monster-truck",
        title: "Lifted 4×4 Off-Roader",
        tag: "AMBROSIA DUNES · LEO-006",
        assetKey: "regionAmbrosia" as ArtAssetKey,
        spec: "OVERSIZED SUSPENSION / INLAND DIRT",
        description:
          "Heavy lifted truck cresting sunlit dust dunes in inland Ambrosia artwork.",
      },
      {
        id: "airboat",
        title: "Sawgrass Cage-Fan Airboat",
        tag: "GRASSRIVERS · LEO-007",
        assetKey: "regionGrassrivers" as ArtAssetKey,
        spec: "SHALLOW DRAFT / CAGE PROPELLER",
        description:
          "Purpose-built wetland airboat threading reed channels across Grassrivers marshland at dusk.",
      },
    ],
    wildlifeHeading: "WILDLIFE IN OFFICIAL ARTWORK",
    wildlife: [
      {
        id: "alligator",
        title: "Leonida Alligator",
        tag: "APEX PREDATOR · LEO-012",
        assetKey: "shardAlligator" as ArtAssetKey,
        fact: "Explicitly named in Rockstar's Grassrivers copy ('gators') and centred with open jaws at the foot of the official cover mosaic.",
        hint: "Hover or tap to highlight jaw detail",
      },
      {
        id: "flamingo",
        title: "Flamingo in Flight (vs. Pool Float)",
        tag: "COASTAL FAUNA · LEO-014",
        assetKey: "shardBoat" as ArtAssetKey,
        fact: "A real flamingo flies beside the speedboat in cover shard LEO-014—distinct from the inflatable pink flamingo pool float seen in Cal Hampton scenes.",
        hint: "Spotted upper-right in LEO-014",
      },
      {
        id: "keys-iguana",
        title: "Keys Shore & Sky Overhead",
        tag: "LEONIDA KEYS · LEO-008",
        assetKey: "regionLeonidaKeys" as ArtAssetKey,
        fact: "Official Keys artwork shows small aircraft tracing the island horizon; Eurogamer's May 2025 coverage also confirmed an iguana/lizard in Rockstar's Keys screenshot caption.",
        hint: "Official regional plate + Eurogamer caption record",
      },
    ],
    mosaicHeading: "COVER MOSAIC DECOMPOSITION (4×3 GRID)",
    mosaicLead:
      "NCC template analysis confirms all 8 archive shards are genuine crops of the official cover (LEO-001). Below, the tiles reconstruct the landscape cover grid honestly—leaving the central logo lockup and hidden tenth palm strip as open typographic voids.",
    mosaicTiles: [
      { cell: "R1C1", label: "Helicopter", assetKey: "shardHelicopter" as ArtAssetKey, r: "r = 0.739" },
      { cell: "R1C2–3", label: "VI Lockup Zone", assetKey: null, r: "Typographic void" },
      { cell: "R1C4", label: "Speedboat + Flamingo", assetKey: "shardBoat" as ArtAssetKey, r: "r = 0.681" },
      { cell: "R2C1", label: "Hidden Palm Strip", assetKey: null, r: "10th concealed panel" },
      { cell: "R2C2–3", label: "Jason & Lucia / Wordmark", assetKey: "charJasonLucia" as ArtAssetKey, r: "15.8% lead panel" },
      { cell: "R2C4", label: "Raul Bautista", assetKey: "shardRaul" as ArtAssetKey, r: "r = 0.573" },
      { cell: "R3C1", label: "Real Dimez", assetKey: "shardGirl" as ArtAssetKey, r: "r = 0.805" },
      { cell: "R3C2", label: "Alligator", assetKey: "shardAlligator" as ArtAssetKey, r: "r = 0.669" },
      { cell: "R3C3", label: "Yellow Supercar", assetKey: "shardCar" as ArtAssetKey, r: "r = 0.718" },
      { cell: "R3C4", label: "Boobie Ike & Bike", assetKey: "shardBike" as ArtAssetKey, r: "r = 0.589–0.617" },
    ],
  },

  // ─── SECTION 04 · THE LEONIDA TIMELINE ────────────────────────────────────
  timeline: {
    index: "04",
    kicker: "VERIFIED RECORD & FAN LOG",
    heading: "THE LEONIDA TIMELINE",
    headingLines: ["THE LEONIDA", "TIMELINE"],
    lead: "Confirmed Rockstar announcements and launch milestones sit left of the rail; personal fan-side moments sit right of it. Every date matches official Newswire and broadcast records.",
    officialLabel: "CONFIRMED",
    fanLabel: "FAN LOG",
    placeholderLabel: "SOURCE",
    verifiedNote: "Dates verified against Rockstar Games Newswire & official YouTube broadcasts (2023–2026).",
    progressLabel: "TIMELINE PROGRESS",
    entries: [
      {
        id: "t1",
        type: "official",
        date: "04 DEC 2023",
        year: "2023",
        title: "TRAILER 1 DEBUTS",
        body: "Rockstar Games publishes Grand Theft Auto VI Trailer 1 (1:31, set to Tom Petty's 'Love Is a Long Road') a day early following an online leak, revealing Vice City and the state of Leonida.",
        verified: true,
        note: "Rockstar Games YouTube / Official Site (4 Dec 2023).",
      },
      {
        id: "t2",
        type: "official",
        date: "02 MAY 2025",
        year: "2025",
        title: "WINDOW MOVES TO MAY 2026",
        body: "Rockstar formally announces that GTA VI is moving from Fall 2025 to a specific date—26 May 2026—citing extra polish required to meet studio expectations.",
        verified: true,
        note: "Rockstar Newswire / corroborated by The Verge (2 May 2025).",
      },
      {
        id: "t3",
        type: "official",
        date: "06 MAY 2025",
        year: "2025",
        title: "TRAILER 2 & ONLY IN LEONIDA",
        body: "A surprise Trailer 2 (2:47, Pointer Sisters' 'Hot Together') drops alongside the Only in Leonida web hub, introducing Jason Duval, Lucia Caminos, six named regions, and six supporting cast bios.",
        verified: true,
        note: "Rockstar Games / Eurogamer & VGC (6 May 2025).",
      },
      {
        id: "t4",
        type: "official",
        date: "06 NOV 2025",
        year: "2025",
        title: "NOVEMBER 19, 2026 CONFIRMED",
        body: "Rockstar Newswire sets the final global release date for Thursday, 19 November 2026 across PlayStation 5 and Xbox Series X|S.",
        verified: true,
        note: "Rockstar Newswire, 'Grand Theft Auto VI is Now Set to Launch November 19, 2026'.",
      },
      {
        id: "t5",
        type: "official",
        date: "27 AUG 2026",
        year: "2026",
        title: "AN EXTENDED LOOK (26:48)",
        body: "Rockstar releases a 26-minute deep-dive showcase captured entirely from in-game PlayStation 5 footage, highlighting Vice City, the Keys, and coastal infrastructure.",
        verified: true,
        note: "rockstargames.com/VI/an-extended-look (27 Aug 2026).",
      },
      {
        id: "t6",
        type: "official",
        date: "15 OCT 2026",
        year: "2026",
        title: "OFFICIAL LAUNCH TRAILER",
        body: "The 1:29 Launch Trailer arrives one month ahead of release with music including 'Flower in a Hurricane' alongside Justice ft. Tame Impala, SZA, and King Gizzard.",
        verified: true,
        note: "Rockstar Games YouTube (15 Oct 2026).",
      },
      {
        id: "t7",
        type: "official",
        date: "19 NOV 2026",
        year: "2026",
        title: "STATE LINE OPENS — OUT NOW",
        body: "Grand Theft Auto VI launches worldwide on PlayStation 5 and Xbox Series X|S. Rockstar's storefront updates to 'Out Now — Welcome to Leonida.' No PC edition announced at launch.",
        verified: true,
        note: "rockstargames.com/VI (verified 25 Nov 2026).",
      },
      {
        id: "t8",
        type: "fan",
        date: "WEEK ONE",
        year: "2026",
        title: "FIRST DRIVE DOWN THE KEYS",
        body: "After three years of frame-by-frame pauses on Trailer 1, crossing the first causeway at sunset without a UI waypoint felt quieter—and much larger—than any breakdown predicted.",
        verified: false,
        note: "Fan reflection · Week One post-launch archive note.",
      },
    ],
  },

  // ─── SECTION 05 · THE LEONIDA DISPATCH (EDITORIAL) ────────────────────────
  dispatch: {
    index: "05",
    kicker: "EDITORIAL & SOURCE CRITICISM",
    heading: "THE LEONIDA DISPATCH",
    headingLines: ["THE LEONIDA", "DISPATCH"],
    lead: "Six long-form essays grounded in confirmed Rockstar copy, official artwork inspection, and named journalism—clearly separating official facts from critical analysis.",
    openLabel: "Read dispatch",
    closeLabel: "Close reader",
    sourcesHeading: "Verified Sources & References",
    articles: dispatchArticles,
  },

  // ─── SECTION 06 · HYPE & ARRIVAL METER ────────────────────────────────────
  hype: {
    index: "06",
    kicker: "LOCAL INTERACTIVE ODOMETER",
    heading: "HYPE & ARRIVAL METER",
    headingLines: ["HYPE & ARRIVAL", "METER"],
    lead: "An honest local browser counter for launch week. Every press nudges the analog needle forward, ticks up your personal Leonida tallies, and saves only inside your own browser's localStorage.",
    meterLabel: "LOCAL FAN ARRIVAL INDEX",
    ctaLabel: "Log a Leonida mile",
    ctaHint: "One press = +12.5% on this device only. Not global server telemetry.",
    resetLabel: "Reset odometer",
    maxLabel: "FULL TANK",
    maxHeadline: "WELCOME TO LEONIDA",
    maxBody:
      "100% logged on this browser. GTA VI launched 19 November 2026—so take a scenic lap down Ocean Beach, dodge a Grassrivers gator, and catch the sunset across the Keys.",
    savedNote:
      "HONESTY NOTE: 100% client-side state persisted in your browser's localStorage. Zero fabricated global player counts.",
    counterLabel: "PERSONAL LAUNCH-WEEK TALLIES",
    counters: [
      {
        id: "days",
        label: "Sunsets watched in Leonida",
        startValue: 0,
        increment: 1,
        caption: "+1 per press on this device.",
      },
      {
        id: "trailers",
        label: "Trailers rewatched (2023–2026)",
        startValue: 0,
        increment: 3,
        caption: "Trailer 1, Trailer 2 & Extended Look.",
      },
      {
        id: "snacks",
        label: "Highway miles logged",
        startValue: 0,
        increment: 12,
        caption: "Local odometer miles per press.",
      },
    ],
    incrementLabel: "+",
    percentLabel: "%",
    milestoneNote:
      "Every press moves the needle 12.5% toward 100% (clamped at 100%, counters continue).",
    dialCaption: "FIG. 02 — ANALOG ODOMETER · LOCAL BROWSER STATE ONLY",
  },

  // ─── SECTION 07 · THE QUIZ ────────────────────────────────────────────────
  quiz: {
    index: "07",
    kicker: "CONFIRMED FACTS CHECK",
    heading: "HOW WELL DO YOU KNOW LEONIDA?",
    headingLines: ["HOW WELL DO YOU", "KNOW LEONIDA?"],
    lead: "Ten verified questions drawn strictly from Rockstar's announcements, official character bios, and published cover artwork. Zero leaks, zero map-size rumours.",
    questionLabel: "QUESTION",
    ofLabel: "OF",
    nextLabel: "Next question",
    seeResultsLabel: "Collect postcard & rank",
    playAgainLabel: "Retake check",
    correctLabel: "CONFIRMED",
    wrongLabel: "INCORRECT",
    explanationLabel: "SOURCE NOTE",
    correctAnswerLabel: "Verified answer",
    resultKicker: "YOUR ARCHIVE RANK & COLLECTED POSTCARD",
    scoreLabel: "CONFIRMED",
    resultBody:
      "Ranks are playful fan honours; every answer above is sourced directly from Rockstar Games releases and artwork.",
    progressLabel: "Quiz progress",
    questions: [
      {
        id: "q1",
        question: "In which fictional U.S. state is Grand Theft Auto VI set?",
        options: [
          { id: "a", text: "San Andreas" },
          { id: "b", text: "Leonida" },
          { id: "c", text: "Liberty" },
          { id: "d", text: "Alderney" },
        ],
        correctOptionId: "b",
        explanation:
          "Rockstar confirmed in December 2023 that GTA VI takes place across the state of Leonida, home to Vice City and beyond.",
      },
      {
        id: "q2",
        question: "What are the full names of GTA VI's two protagonists?",
        options: [
          { id: "a", text: "Jason Duval and Lucia Caminos" },
          { id: "b", text: "Michael De Santa and Amanda Townley" },
          { id: "c", text: "Jason Heder and Lucia Bautista" },
          { id: "d", text: "Cal Hampton and Bae-Luxe" },
        ],
        correctOptionId: "a",
        explanation:
          "Rockstar's Only in Leonida hub confirms Jason Duval and Lucia Caminos—with Lucia serving as the series' first canon female protagonist.",
      },
      {
        id: "q3",
        question: "Which of these is NOT one of Rockstar's six named 'Only in Leonida' destinations?",
        options: [
          { id: "a", text: "Grassrivers" },
          { id: "b", text: "Ambrosia" },
          { id: "c", text: "The Beaches" },
          { id: "d", text: "Port Gellhorn" },
        ],
        correctOptionId: "c",
        explanation:
          "'The Beaches' is fan invention; Rockstar's six named destinations are Vice City, Leonida Keys, Grassrivers, Ambrosia, Mount Kalaga National Park, and Port Gellhorn.",
      },
      {
        id: "q4",
        question: "What is Lucia Caminos' confirmed history with the Leonida Penitentiary?",
        options: [
          { id: "a", text: "She worked there as a corrections officer" },
          { id: "b", text: "Fighting for her family landed her there, and sheer luck got her out" },
          { id: "c", text: "She escaped during a hurricane transfer" },
          { id: "d", text: "She has never set foot inside" },
        ],
        correctOptionId: "b",
        explanation:
          "Her official Rockstar bio states fighting for her family landed her in Leonida Penitentiary and sheer luck got her out.",
      },
      {
        id: "q5",
        question: "Which animal opens its jaws directly beneath the logo on the official GTA VI cover?",
        options: [
          { id: "a", text: "A Florida panther" },
          { id: "b", text: "A bull shark" },
          { id: "c", text: "An alligator" },
          { id: "d", text: "A snapping turtle" },
        ],
        correctOptionId: "c",
        explanation:
          "Cover shard LEO-012 features an open-jawed alligator over pale wetland water, matching Rockstar's Grassrivers description naming 'gators.'",
      },
      {
        id: "q6",
        question: "Which Vice City figure owns a studio, a strip club, and local real estate?",
        options: [
          { id: "a", text: "Raul Bautista" },
          { id: "b", text: "Brian Heder" },
          { id: "c", text: "Boobie Ike" },
          { id: "d", text: "Cal Hampton" },
        ],
        correctOptionId: "c",
        explanation:
          "Boobie Ike is described by Rockstar as a Vice City local legend pairing real estate, a strip club, and a recording studio with Dre'Quan Priest.",
      },
      {
        id: "q7",
        question: "Who is Cal Hampton in relation to Jason Duval?",
        options: [
          { id: "a", text: "Jason's friend and fellow associate of Brian Heder" },
          { id: "b", text: "An undercover Vice City detective" },
          { id: "c", text: "Lucia's brother from Liberty City" },
          { id: "d", text: "Leader of the Ambrosia biker gang" },
        ],
        correctOptionId: "a",
        explanation:
          "Rockstar identifies Cal Hampton as Jason's friend and fellow associate of Brian's who likes snooping Coast Guard comms.",
      },
      {
        id: "q8",
        question: "On what official date did Grand Theft Auto VI launch?",
        options: [
          { id: "a", text: "26 May 2026" },
          { id: "b", text: "19 November 2026" },
          { id: "c", text: "4 December 2025" },
          { id: "d", text: "27 August 2026" },
        ],
        correctOptionId: "b",
        explanation:
          "After shifting from Fall 2025 to 26 May 2026, Rockstar confirmed on 6 November 2025 that GTA VI would launch on 19 November 2026.",
      },
      {
        id: "q9",
        question: "Which platforms did GTA VI launch on in November 2026?",
        options: [
          { id: "a", text: "PS5, Xbox Series X|S, and PC simultaneously" },
          { id: "b", text: "PlayStation 5 exclusive" },
          { id: "c", text: "PlayStation 5 and Xbox Series X|S" },
          { id: "d", text: "PS4, PS5, and Nintendo Switch 2" },
        ],
        correctOptionId: "c",
        explanation:
          "Rockstar launched GTA VI on PlayStation 5 and Xbox Series X|S, with no PC version announced at launch.",
      },
      {
        id: "q10",
        question: "How many main panels surround the logo on the official GTA VI cover mosaic?",
        options: [
          { id: "a", text: "Six" },
          { id: "b", text: "Ten (plus a concealed palm strip behind the lockup)" },
          { id: "c", text: "Four" },
          { id: "d", text: "Twelve equal squares" },
        ],
        correctOptionId: "b",
        explanation:
          "Rockstar's official cover arranges ten visible vignettes around the lockup alongside a hidden palm-frond strip behind the logo.",
      },
    ],
    ranks: [
      {
        min: 0,
        max: 2,
        label: "PORT GELLHORN DRIFTER",
        postcardKey: "postcardPortGellhorn" as ArtAssetKey,
        line: "Fresh off Route 27 past a shut-down motel sign. Keep reading the Dispatches and Leonida will come into focus.",
      },
      {
        min: 3,
        max: 5,
        label: "GRASSRIVERS SCOUT",
        postcardKey: "postcardGrassrivers" as ArtAssetKey,
        line: "You know an airboat from an alligator, though a couple of dates slipped past in the marsh mist.",
      },
      {
        min: 6,
        max: 8,
        label: "LEONIDA KEYS RUNNER",
        postcardKey: "postcardLeonidaKeys" as ArtAssetKey,
        line: "Sharp command of the six regions, cast connections, and launch record. Almost cleared the whole dossier.",
      },
      {
        min: 9,
        max: 10,
        label: "VICE CITY ARCHIVIST",
        postcardKey: "postcardViceCity" as ArtAssetKey,
        line: "Immaculate. Zero rumour, full command of Rockstar's primary record—you earned the focal Vice City postcard.",
      },
    ],
  },

  // ─── SECTION 08 · FAN CORNER ──────────────────────────────────────────────
  fan: {
    index: "08",
    kicker: "MARGIN NOTES",
    heading: "MY LEONIDA",
    headingLines: ["MY", "LEONIDA"],
    lead: "No fake community counters, no invented usernames, no fabricated comment feeds. Just real launch-week field notes alongside a personal local scratchpad saved only to your browser.",
    cards: [
      {
        id: "moment",
        num: "01",
        title: "Favourite Trailer Frame",
        body: "Trailer 1's opening wide pan across Leonida wetlands into the Ocean Beach sunset—forty frames of orange haze, airboats, and highway taillights that set the whole palette.",
      },
      {
        id: "keys",
        num: "02",
        title: "First Hour on the Causeway",
        body: "Skipping the opening rush to cruise south toward the Leonida Keys at dusk: pastel water turning deep cobalt, small planes banking overhead, and zero hurry to reach an icon.",
      },
      {
        id: "craft",
        num: "03",
        title: "Why This Archive Exists",
        body: "Most fan sites bury Rockstar's sharp visual contrast under cluttered neon dashboards. Treating Leonida like a sun-bleached state archive keeps the focus on atmosphere and verified detail.",
      },
    ],
    messageTitle: "POSTCARD FROM VICE CITY",
    defaultNote:
      "19 November 2026 finally arrived—and the quietest moments between Vice City's Ocean Beach neon and Grassrivers' sawgrass fog remain the best reason to slow down and look.",
    signature: "— ARCHIVE MAINTAINER · UNOFFICIAL FAN PROJECT",
    chips: ["NO ADS", "NO TRACKERS", "NO RUMOURS", "POST-LAUNCH RECORD"],
    stampLabel: "UNOFFICIAL",
    postcardKey: "postcardViceCity" as ArtAssetKey,
    composerLabel: "ADD YOUR OWN LOCAL FIELD NOTE (SAVED ONLY ON THIS BROWSER)",
    composerPlaceholder: "Write a short note about your favourite Leonida view or drive...",
    composerSave: "Save local note",
    composerReset: "Restore default note",
  },

  // ─── SECTION 09 · FOOTER ──────────────────────────────────────────────────
  footer: {
    wordmark: "LEONIDA",
    tagline: "A state-record fan archive for Grand Theft Auto VI.",
    byline: "Curated & built by a fan.",
    message:
      "Built around procedural Three.js coastal scenes, GSAP ScrollTrigger pacing, sourced editorial essays, and Rockstar's official promotional thumbnail archive.",
    backToTopLabel: "Back to top",
    navLabel: "Sections",
    disclaimer:
      "Unofficial fan website. Not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive.",
    legal:
      "Grand Theft Auto, Grand Theft Auto VI, Vice City, and Leonida are trademarks of Take-Two Interactive Software, Inc. Official promotional thumbnails (256×144 / 192×144) © Rockstar Games, displayed strictly at native thumbnail scale for non-commercial editorial commentary and archive reference.",
    colophonLabel: "COLOPHON & CREDITS",
    colophon: [
      "React 19 · Three.js / R3F · GSAP",
      "Cream ink (#FFF1DC) + LEO-003 sunset ramp",
      "Sources: Rockstar Newswire, Eurogamer, VGC, The Verge",
    ],
    copyrightLine: "© MMXXVI — UNOFFICIAL FAN ARCHIVE",
    builtLine: "Assembled with verified sources and native-scale thumbnails.",
  },

  // ─── SHARED UI STRINGS ────────────────────────────────────────────────────
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open index",
    closeMenu: "Close index",
    loading: "Loading",
    section: "Section",
    backToTopShort: "TOP",
    taps: "presses",
    of: "of",
  },
} as const;

export type SiteContent = typeof siteContent;
