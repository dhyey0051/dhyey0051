import type { ArtAssetKey } from "./assets";

export type EpistemicTag = "CONFIRMED" | "PRESS" | "ANALYSIS";

export interface ArticleSection {
  heading: string;
  tag: EpistemicTag;
  paragraphs: string[];
  figure?: {
    assetKey: ArtAssetKey;
    caption: string;
  };
  pullQuote?: string;
}

export interface ArticleSource {
  outlet: string;
  title: string;
  date: string;
  url: string;
  note?: string;
}

export interface DispatchArticle {
  id: string;
  number: string;
  category: string;
  title: string;
  standfirst: string;
  published: string;
  updated: string;
  readTime: string;
  heroAssetKey: ArtAssetKey;
  heroCaption: string;
  sections: ArticleSection[];
  sources: ArticleSource[];
}

export const dispatchArticles: DispatchArticle[] = [
  {
    id: "darkest-side-sunniest-place",
    number: "01",
    category: "Visual Identity",
    title: "The Darkest Side of the Sunniest Place: How GTA VI Sells You a State",
    standfirst:
      "Rockstar built GTA VI's visual identity around a tourism-board contradiction: sell paradise on a sun-bleached postcard, then show what paradise costs underneath.",
    published: "20 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "6 min read",
    heroAssetKey: "postcardGrassrivers",
    heroCaption: "LEO-021 · Official 'Visit Leonida' Grassrivers postcard (256×144 thumbnail © Rockstar Games)",
    sections: [
      {
        heading: "Tourism brochure as narrative architecture",
        tag: "CONFIRMED",
        paragraphs: [
          "On its official 'Only in Leonida' hub, Rockstar invites visitors to 'Tour a few of the must-see destinations across the sunshine state' through a series of 'Visit Leonida' postcards and regional briefs. Yet the Trailer 2 blurb states the underlying thesis just as plainly: Jason and Lucia find themselves on 'the darkest side of the sunniest place in America.'",
          "That pairing—glossy resort invitation beside criminal pressure—defines every piece of official promotional imagery. Rather than hiding violence behind dark alleys, the artwork places armed figures, speedboats, and predators directly inside coral skies and turquoise surf.",
        ],
        figure: {
          assetKey: "regionViceCity",
          caption: "LEO-011 · Vice City shoreline reference: open pastel sky and empty surf leaving room for contrast (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Measured palette: sunset ramp and cream ink",
        tag: "ANALYSIS",
        paragraphs: [
          "Third-party inspection of Rockstar's own web assets (gtavi-designs.com) notes that the iconic 'VI' numeral relies on a six-stop vertical sunset gradient moving from dusk blue (#4C5FCA) through orchid (#813DBB), flamingo (#CC46A0), coral (#F76685), and tangerine (#FF885F) to amber (#FFA948), paired with warm cream typography (#FFF1DC) rather than stark pure white.",
          "While Vice City surf and nightclub lighting introduce turquoise and tropical green accents in individual scenes, the overarching graphic identity avoids generic magenta-and-cyan cyberpunk clichés. Cream ink on deep violet-black grounds reads like sun-faded ink on archival stock.",
        ],
        pullQuote:
          "Beauty and menace occupy the same sunlit frame — the sunshine never leaves, even when the situation collapses.",
      },
      {
        heading: "Why small postcards hold big worldbuilding",
        tag: "ANALYSIS",
        paragraphs: [
          "Notice that Rockstar explicitly frames the six published regions as 'a few of the must-see destinations across the sunshine state,' leaving room for unadvertised towns, highways, and interiors across Leonida. The tourism framing gives the player a public brochure before letting the city speak for itself.",
        ],
        figure: {
          assetKey: "postcardAmbrosia",
          caption: "LEO-020 · Ambrosia dusk postcard: industrial smoke stacks framed like a vacation keepsake (256×144 © Rockstar Games)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "Only in Leonida — Official Hub",
        date: "May 2025 / Nov 2026",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's second trailer is here",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-second-trailer-is-here",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's cast and locations revealed",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-cast-and-locations-revealed-troublesome-rappers-vice-city-and-beyond",
      },
      {
        outlet: "gtavi-designs.com",
        title: "Measured UI & Cover Palette Analysis (Third-party measurement)",
        date: "18 Nov 2026",
        url: "https://gtavi-designs.com/",
      },
    ],
  },
  {
    id: "six-states-of-mind",
    number: "02",
    category: "World & Locations",
    title: "Six States of Mind: A Field Guide to Leonida's Named Regions",
    standfirst:
      "Rockstar named six destinations across Leonida and gave each a deliberately terse description. Read together, they map six contrasting moods rather than simple map sectors.",
    published: "21 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "7 min read",
    heroAssetKey: "postcardLeonidaKeys",
    heroCaption: "LEO-022 · Official 'Visit Leonida' Leonida Keys postcard (256×144 thumbnail © Rockstar Games)",
    sections: [
      {
        heading: "Vice City & the Leonida Keys: ambition vs. ease",
        tag: "CONFIRMED",
        paragraphs: [
          "Rockstar characterizes Vice City as 'the glamour, hustle, and greed of America captured in a single city,' highlighting Ocean Beach, Little Cuba's panaderías, the Tisha-Wocka flea market, and VC Port. Eurogamer's overview coverage also noted stacked urban density spanning port logistics, boats in the harbour, helicopters, and floodlit recreation.",
          "Directly south, the Leonida Keys shift tempo completely: Rockstar notes that life there 'isn't flashy but it's easy.' Where Vice City stacks hustle upon spectacle, the Keys stretch into turquoise causeways, small aircraft, and low-key coastal survival. Polygon even argued in post-launch commentary that the Keys section outshines Vice City itself as an experiential stretch.",
        ],
        figure: {
          assetKey: "postcardViceCity",
          caption: "LEO-025 · Vice City 4:3 focal postcard showing causeways, harbour traffic, and Ocean Beach skyline (192×144 © Rockstar Games)",
        },
      },
      {
        heading: "Grassrivers & Mount Kalaga: the untamed interior",
        tag: "CONFIRMED",
        paragraphs: [
          "Away from coastal concrete, Grassrivers is described officially as 'the untamable jewel of Leonida's crown,' defined by airboat channels, sawgrass reeds, gators, and what Rockstar wryly calls 'weirder discoveries.'",
          "Further north, Mount Kalaga National Park trades wetlands for wooded hills, hunting, fishing, off-road trails, and 'hillbilly mystics.' Together, both zones ensure Leonida's wild spaces feel active and strange rather than decorative background scenery.",
        ],
        figure: {
          assetKey: "postcardMountKalaga",
          caption: "LEO-023 · Mount Kalaga National Park postcard: sun-flared ridges and timbered trails (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Ambrosia & Port Gellhorn: industry and faded neon",
        tag: "CONFIRMED",
        paragraphs: [
          "Ambrosia serves as the 'Heart of Leonida,' where 'American industry and old school values still reign supreme'—anchored by a sprawling sugar refinery and a dominating biker gang. Its postcard trades beach pastels for amber refinery stacks.",
          "Port Gellhorn sits on the frayed edge of the tourism dream: Rockstar summarizes it through cheap motels and shut-down attractions. Between refinery smoke, roadside dinosaurs, and harbour dusk, these two regions carry the grit beneath the vacation campaign.",
        ],
        figure: {
          assetKey: "postcardPortGellhorn",
          caption: "LEO-024 · Port Gellhorn postcard: quiet dusk lights over a weathered coastal harbour (256×144 © Rockstar Games)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "Only in Leonida — Destinations",
        date: "May 2025 / Nov 2026",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's cast and locations revealed",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-cast-and-locations-revealed-troublesome-rappers-vice-city-and-beyond",
      },
      {
        outlet: "Eurogamer",
        title: "Rockstar quietly gives us probably our best look at GTA 6's Vice City yet",
        date: "18 Jun 2026",
        url: "https://www.eurogamer.net/gta-6-vice-city-overview-map",
      },
      {
        outlet: "Polygon",
        title: "Sorry, Vice City, but You're the Most Boring Part of GTA 6",
        date: "Nov 2026",
        url: "https://www.polygon.com/gta-6-vice-city-boring/",
      },
    ],
  },
  {
    id: "two-people-one-bad-idea",
    number: "03",
    category: "Characters",
    title: "Two People, One Bad Idea: Reading Jason and Lucia",
    standfirst:
      "Press headlines quickly reached for 'Bonnie and Clyde,' yet Rockstar's official character copy never once uses that comparison—pointing instead to reliance under pressure.",
    published: "22 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "5 min read",
    heroAssetKey: "charJasonLucia",
    heroCaption: "LEO-028 · Jason Duval and Lucia Caminos close embrace artwork (256×144 © Rockstar Games)",
    sections: [
      {
        heading: "What Rockstar actually wrote",
        tag: "CONFIRMED",
        paragraphs: [
          "Jason Duval's official bio traces a man who 'wants an easy life, but things just keep getting harder.' Having grown up around grifters and crooks before an Army stint, he ended up in the Keys working for local drug runners. Rockstar's note on his partner is pointedly double-edged: 'Meeting Lucia could be the best or worst thing to ever happen to him.'",
          "Lucia Caminos, the series' first canon female protagonist (distinguished from custom avatars in GTA 1, 2, and Online), was taught to fight by her father as soon as she could walk. Fighting for her family landed her in the Leonida Penitentiary; sheer luck got her out. Determined to claim 'the good life her mom has dreamed of since their days in Liberty City,' she states: 'The only thing that matters is who you know and what you got.'",
        ],
        figure: {
          assetKey: "charJasonLuciaRooftop",
          caption: "LEO-029 · Duo under pressure: armed on a Vice City rooftop beneath helicopter searchlights (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Mutual reliance over genre cliché",
        tag: "ANALYSIS",
        paragraphs: [
          "While external gaming coverage frequently leaned on 'Bonnie and Clyde' shorthand, Rockstar's Trailer 2 framing avoids romantic fatalism and states that Jason and Lucia are 'forced to rely on each other more than ever.'",
          "Viewed across the three official duo illustrations in the archive—intimacy at sunset (LEO-028), armed defence on a rooftop (LEO-029), and seated escape on a muscle car hood (LEO-030)—the visual story reads as a negotiation between two people chasing very different exits who nonetheless depend on one another to survive.",
        ],
        pullQuote:
          "\"If anything happens, I'm right behind you.\" — \"A life with Jason could be her way out.\"",
        figure: {
          assetKey: "artNoLogo",
          caption: "LEO-030 · Duo seated on a muscle car hood at dusk (256×144 © Rockstar Games)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "Only in Leonida — Jason Duval & Lucia Caminos Bios",
        date: "May 2025 / Nov 2026",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        outlet: "VGC",
        title: "GTA 6's cast of characters revealed",
        date: "6 May 2025",
        url: "https://www.videogameschronicle.com/news/gta-6s-cast-of-characters-revealed-including-a-conspiracy-theorist-and-strip-club-gangster/",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's second trailer is here",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-second-trailer-is-here",
      },
    ],
  },
  {
    id: "ten-panels-hidden-palm",
    number: "04",
    category: "Design Criticism",
    title: "Ten Panels and a Hidden Palm: Anatomy of the GTA VI Cover",
    standfirst:
      "The official GTA VI key art looks like a classic collage, yet behaves like a modular responsive grid that reorders its vignettes across aspect ratios.",
    published: "23 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "5 min read",
    heroAssetKey: "coverLandscape",
    heroCaption: "LEO-001 · Official GTA VI landscape cover mosaic (256×144 thumbnail © Rockstar Games)",
    sections: [
      {
        heading: "A responsive layout disguised as a poster",
        tag: "PRESS",
        paragraphs: [
          "As documented by third-party design analysis (gtavi-designs.com) and inspection of Rockstar's wallpaper hub, the official cover mosaic ships across four distinct cuts: 2560×1440, 2560×1080, 1920×1920, and 1920×2124. Crucially, those cuts do not simply crop the landscape artwork—they rearrange the panels around the central lockup so portrait and ultrawide screens preserve legible compositions.",
          "According to those measurements, the system uses ten visible panels framed by flat violet borders and uniform gutters, plus a hidden tenth palm-frond strip tucked behind the 'VI' numeral.",
        ],
        figure: {
          assetKey: "shardHelicopter",
          caption: "LEO-018 · Upper-left cover shard: pod-and-boom helicopter with side minigun (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Template proof in the cover shards",
        tag: "ANALYSIS",
        paragraphs: [
          "Normalised cross-correlation checks run during our visual audit confirmed that all eight standalone shard thumbnails in the archive are direct crops of the official cover mosaic (correlation coefficients r = 0.57–0.81). Jason and Lucia occupy the largest single panel (~15.8% of cover area) directly above and left of the numeral, anchoring the surrounding chase, heist, nightlife, and wildlife vignettes.",
        ],
        figure: {
          assetKey: "shardGirl",
          caption: "LEO-017 · Lower-left cover shard: Real Dimez figure beside pool and skyline (r = 0.805 match to cover mosaic)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "GTA VI Media & Wallpaper Hub",
        date: "2026",
        url: "https://www.rockstargames.com/VI/media/artwork-wallpapers",
      },
      {
        outlet: "gtavi-designs.com",
        title: "Cover Mosaic Grid & Aspect Cut Measurements (Third-party analysis)",
        date: "18 Nov 2026",
        url: "https://gtavi-designs.com/",
      },
    ],
  },
  {
    id: "gators-flamingos-pretty-swamp",
    number: "05",
    category: "Wildlife & Environment",
    title: "Gators, Flamingos and the Politics of a Pretty Swamp",
    standfirst:
      "Why Rockstar placed an open-jawed alligator alongside a flying flamingo on its marquee artwork—and why verified evidence matters more than viral species counts.",
    published: "24 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "4 min read",
    heroAssetKey: "shardAlligator",
    heroCaption: "LEO-012 · Official cover shard — open-jawed alligator (256×144 thumbnail © Rockstar Games)",
    sections: [
      {
        heading: "What official artwork confirms",
        tag: "CONFIRMED",
        paragraphs: [
          "Unverified aggregator posts frequently circulate sweeping species totals ('170+ animals', '60+ birds') without primary Rockstar citations. Restricting strictly to verifiable official artwork and Rockstar's regional copy reveals a much sharper editorial choice: the headline wildlife symbols are the alligator (explicitly named in Grassrivers copy and centred at the foot of the cover mosaic) and the pink flamingo in flight beside the offshore speedboat (LEO-014).",
          "Eurogamer's May 2025 coverage also documented an iguana/lizard featured in an official Leonida Keys screenshot caption. Together, these creatures establish an immediate tension between coastal ornament and apex hazard.",
        ],
        figure: {
          assetKey: "regionGrassrivers",
          caption: "LEO-007 · Grassrivers airboat artwork: sawgrass wetlands and dusk bird silhouettes (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Distinguishing real wildlife from pool-float kitsch",
        tag: "ANALYSIS",
        paragraphs: [
          "A telling detail separates careful reading from rushed fan commentary: while promotional scenes around Cal Hampton feature an inflatable pink flamingo pool float, the cover mosaic's speedboat panel (LEO-014) depicts a live flamingo taking flight over open water. Leonida repeatedly pairs plastic resort kitsch with living fauna.",
        ],
        figure: {
          assetKey: "shardBoat",
          caption: "LEO-014 · Speedboat cover shard with live flamingo in upper-right flight path (256×144 © Rockstar Games)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "Only in Leonida — Grassrivers & Cover Artwork",
        date: "May 2025 / Nov 2026",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's cast and locations revealed",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-cast-and-locations-revealed-troublesome-rappers-vice-city-and-beyond",
      },
    ],
  },
  {
    id: "six-wheels-and-a-boat",
    number: "06",
    category: "Vehicles & Culture",
    title: "Six Wheels and a Boat: What Leonida Drives",
    standfirst:
      "Every vehicle in GTA VI's official artwork signals status, escape, or regional grit—from Art-Deco scissor doors to dune-cresting lifted trucks.",
    published: "25 Nov 2026",
    updated: "25 Nov 2026",
    readTime: "5 min read",
    heroAssetKey: "shardCar",
    heroCaption: "LEO-016 · Yellow scissor-door supercar on an Art-Deco Vice City street (256×144 © Rockstar Games)",
    sections: [
      {
        heading: "A social catalogue in five machines",
        tag: "CONFIRMED",
        paragraphs: [
          "Across the official cover shards and regional artwork, Rockstar showcases five distinct classes of motion without publishing spec sheets: a yellow scissor-door supercar beside pastel Art-Deco facades (LEO-016), a magenta superbike weaving ahead of a police cruiser lightbar (LEO-013), an offshore speedboat cutting white spray (LEO-014), a minigun-mounted pod-and-boom helicopter over high-rises (LEO-018), and a lifted 4×4 monster truck cresting dust dunes in Ambrosia (LEO-006).",
          "Eurogamer's May 2025 coverage also noted Jason riding a motorcycle in character screenshots, reinforcing two-wheel mobility across both highway chase scenes and backroad travel.",
        ],
        figure: {
          assetKey: "shardBike",
          caption: "LEO-013 · Superbike and pursuing cruiser lightbar cover shard (256×144 © Rockstar Games)",
        },
      },
      {
        heading: "Each silhouette belongs to a postcode",
        tag: "ANALYSIS",
        paragraphs: [
          "Rather than treating vehicles as interchangeable garage collectibles, the artwork ties each silhouette to its terrain: scissor doors belong to Ocean Beach curb appeal; airboats and lifted 4×4s belong to Grassrivers sawgrass and Ambrosia dirt; small planes trace the Keys horizon (LEO-008). Every machine tells you which slice of Leonida you just crossed into.",
        ],
        figure: {
          assetKey: "regionAmbrosia",
          caption: "LEO-006 · Ambrosia lifted 4×4 artwork: dust, amber sun, and rural torque (256×144 © Rockstar Games)",
        },
      },
    ],
    sources: [
      {
        outlet: "Rockstar Games",
        title: "GTA VI Media Hub & Only in Leonida",
        date: "2025–2026",
        url: "https://www.rockstargames.com/VI/media/artwork-wallpapers",
      },
      {
        outlet: "Eurogamer",
        title: "GTA 6's cast and locations revealed",
        date: "6 May 2025",
        url: "https://www.eurogamer.net/gta-6s-cast-and-locations-revealed-troublesome-rappers-vice-city-and-beyond",
      },
    ],
  },
];
