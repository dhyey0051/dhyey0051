import { lazy, Suspense, useEffect, useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets, type ArtAsset } from "../config/assets";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ArtworkPlate, AssetLightbox } from "./ArtworkPlate";
import type { QualityTier } from "../config/sceneConfig";
import "./welcome.css";

const LazyLeonidaMap = lazy(() =>
  import("../scenes/LeonidaScene").then((m) => ({ default: m.LeonidaMap })),
);

type Location = (typeof siteContent.welcome.locations)[number];

/**
 * SECTION 01 — WELCOME TO LEONIDA & WORLD EXPLORER
 *
 * Interactive 3D state landmass (with location-based camera transitions),
 * keyboard-accessible regional tabs & dossier panel with mounted regional
 * artwork, and the fanned "Visit Leonida" postcard deck (Vice City LEO-025
 * promoted as the focal 4:3 card).
 */
export function Welcome({
  tier,
  reducedMotion,
  webgl,
}: {
  tier: QualityTier;
  reducedMotion: boolean;
  webgl: boolean;
}) {
  const c = siteContent.welcome;
  const [activeId, setActiveId] = useState<string>(c.locations[0].id);
  const [focusNonce, setFocusNonce] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [inspectAsset, setInspectAsset] = useState<ArtAsset | null>(null);
  const [mobileHint, setMobileHint] = useState(false);

  const active = c.locations.find((l) => l.id === activeId) ?? c.locations[0];
  const activeRegionArt = artAssets[active.regionKey];

  useEffect(() => {
    setMobileHint(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const selectRegion = (id: string) => {
    setActiveId(id);
    setFocusNonce((n) => n + 1);
  };

  const togglePostcard = (id: string) => {
    selectRegion(id);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="section welcome" id="welcome" aria-labelledby="welcome-title">
      <div className="wrap">
        <SectionHeading
          id="welcome-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        <div className="welcome__grid">
          {/* ── Map column ─────────────────────────────────────────────── */}
          <div className="welcome__map-col">
            <div className="welcome__map frame">
              {webgl ? (
                <Suspense fallback={<FanMapFlat activeId={activeId} onSelect={selectRegion} />}>
                  <LazyLeonidaMap
                    tier={tier}
                    activeId={activeId}
                    focusNonce={focusNonce}
                    onSelect={selectRegion}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              ) : (
                <FanMapFlat activeId={activeId} onSelect={selectRegion} />
              )}

              <div className="welcome__map-badge">
                <span className="welcome__map-badge-index">{c.index}</span>
                <span>{c.mapCaption}</span>
              </div>

              <div className="welcome__map-bar">
                <p className="welcome__map-hint">
                  {mobileHint ? c.mapHintMobile : c.mapHint}
                </p>
                {webgl ? (
                  <button
                    type="button"
                    className="welcome__reset-btn mono"
                    onClick={() => setFocusNonce((n) => n + 1)}
                  >
                    {c.resetViewLabel}
                  </button>
                ) : null}
              </div>
            </div>

            <div className="welcome__tabs" role="tablist" aria-label={c.selectLabel}>
              {c.locations.map((loc, i) => (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  id={`tab-${loc.id}`}
                  aria-selected={loc.id === activeId}
                  aria-controls={`panel-${loc.id}`}
                  tabIndex={loc.id === activeId ? 0 : -1}
                  className={`welcome__tab${loc.id === activeId ? " is-active" : ""}`}
                  style={{ "--region-accent": loc.accent } as React.CSSProperties}
                  onClick={() => selectRegion(loc.id)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                    e.preventDefault();
                    const dir = e.key === "ArrowRight" ? 1 : -1;
                    const next = c.locations[(i + dir + c.locations.length) % c.locations.length];
                    selectRegion(next.id);
                    document.getElementById(`tab-${next.id}`)?.focus();
                  }}
                >
                  <span className="welcome__tab-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="welcome__tab-name">{loc.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Dossier column ─────────────────────────────────────────── */}
          <div className="welcome__dossier">
            <div
              className={`welcome__panel panel welcome__panel--${active.rhythm}`}
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              style={{ "--region-accent": active.accent } as React.CSSProperties}
              key={active.id}
            >
              <div className="welcome__panel-top">
                <span className="chip welcome__region-chip">{active.tag}</span>
                <span className="welcome__panel-mark mono" aria-hidden="true">
                  {String(c.locations.indexOf(active) + 1).padStart(2, "0")} /{" "}
                  {String(c.locations.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="welcome__panel-name display display--md">{active.name}</h3>
              <p className="welcome__panel-blurb">{active.blurb}</p>

              <div className="welcome__panel-art">
                <ArtworkPlate
                  asset={activeRegionArt}
                  variant="plate"
                  caption={activeRegionArt.caption}
                  onInspect={setInspectAsset}
                />
              </div>

              <div className="welcome__facts">
                <span className="label">{c.factsLabel}</span>
                <ul>
                  {active.facts.map((f) => (
                    <li key={f}>
                      <span className="welcome__fact-dot" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="welcome__intro">
              <h3 className="h-sub">{c.introTitle}</h3>
              <p className="prose prose--tight">{c.introBody}</p>
              <p className="welcome__disclaimer">{c.disclaimer}</p>
            </div>
          </div>
        </div>

        {/* ── Interactive "Visit Leonida" Postcard Deck ──────────────────── */}
        <div className="welcome__deck-section">
          <div className="welcome__deck-head">
            <div>
              <p className="label">{c.deckHeading}</p>
              <p className="welcome__deck-lead">{c.deckLead}</p>
            </div>
            <span className="welcome__deck-hint mono">
              {mobileHint ? c.deckHintMobile : c.deckHintDesktop}
            </span>
          </div>

          <div className="postcard-deck" role="list" aria-label={c.deckHeading}>
            {c.locations.map((loc, i) => {
              const postcard = artAssets[loc.postcardKey];
              const regionArt = artAssets[loc.regionKey];
              const isFocal = loc.id === "vice-city";
              const isSelected = loc.id === activeId;
              const isFlipped = Boolean(flippedIds[loc.id]);

              return (
                <article
                  key={loc.id}
                  role="listitem"
                  className={`postcard postcard--${loc.rhythm}${isFocal ? " postcard--focal" : ""}${
                    isSelected ? " is-selected" : ""
                  }${isFlipped ? " is-flipped" : ""}`}
                  style={
                    {
                      "--region-accent": loc.accent,
                      "--fan-tilt": `${(i - 2.5) * 1.4}deg`,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    className="postcard__btn"
                    onClick={() => togglePostcard(loc.id)}
                    aria-pressed={isFlipped}
                    aria-label={`${loc.name} postcard — click to focus map and flip card`}
                  >
                    <div className="postcard__top">
                      <span className="mono postcard__num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mono postcard__state">
                        {isFlipped ? "GROUND VIEW" : isFocal ? "4:3 FOCAL" : "POSTCARD"}
                      </span>
                    </div>

                    <div
                      className="postcard__frame"
                      style={{
                        aspectRatio: isFlipped ? regionArt.aspect : postcard.aspect,
                        maxWidth: isFocal ? "230px" : "220px",
                      }}
                    >
                      <img
                        src={isFlipped ? regionArt.src : postcard.src}
                        width={isFlipped ? regionArt.width : postcard.width}
                        height={isFlipped ? regionArt.height : postcard.height}
                        alt={isFlipped ? regionArt.alt : postcard.alt}
                        loading="eager"
                        decoding="async"
                      />
                    </div>

                    <div className="postcard__foot">
                      <h4 className="postcard__name display">{loc.name}</h4>
                      <p className="postcard__note">
                        {isFlipped ? loc.moodNote : loc.tag}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* ── Closing editorial band ───────────────────────────────────── */}
        <Reveal className="welcome__closing" loose>
          <div className="welcome__closing-head">
            <h3 className="display display--lg">{c.closingTitle}</h3>
          </div>
          <div className="welcome__closing-body">
            <p className="prose">{c.closingBody}</p>
            <p className="welcome__palette-note mono">{c.paletteNote}</p>
          </div>
        </Reveal>
      </div>

      <AssetLightbox asset={inspectAsset} onClose={() => setInspectAsset(null)} />
    </section>
  );
}

/* ==========================================================================
   FLAT MAP — accessible SVG fallback when WebGL is disabled.
   ========================================================================== */

function FanMapFlat({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const c = siteContent.welcome;
  return (
    <div className="flatmap" data-webgl-fallback="true">
      <svg viewBox="0 0 400 400" className="flatmap__svg" role="presentation" aria-hidden="true">
        <defs>
          <pattern id="flatgrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(98,182,196,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill="#071117" />
        <rect width="400" height="400" fill="url(#flatgrid)" />
        <path
          d="M120 60 L180 44 L240 62 L300 56 L330 96 L316 140 L340 176 L306 206 L272 236 L246 278 L222 330 L196 372 L172 322 L146 276 L118 232 L92 190 L84 148 L96 110 Z"
          fill="#16151e"
          stroke="rgba(255,241,220,0.42)"
          strokeWidth="1.5"
        />
        <path
          d="M118 66 C 150 130, 140 200, 180 250 S 210 320, 196 356"
          fill="none"
          stroke="rgba(255,169,72,0.58)"
          strokeWidth="1.6"
          strokeDasharray="4 5"
        />
      </svg>

      {c.locations.map((loc: Location) => (
        <button
          key={loc.id}
          type="button"
          className={`flatmap__pin${loc.id === activeId ? " is-active" : ""}`}
          style={{ left: `${loc.x * 100}%`, top: `${loc.y * 100}%` }}
          onClick={() => onSelect(loc.id)}
          aria-label={loc.name}
        >
          <span className="flatmap__pin-dot" />
          <span className="flatmap__pin-label">{loc.name}</span>
        </button>
      ))}
    </div>
  );
}
