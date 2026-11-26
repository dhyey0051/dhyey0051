import { lazy, Suspense, useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets, type ArtAsset } from "../config/assets";
import { SectionHeading } from "./SectionHeading";
import { ArtworkPlate, AssetLightbox } from "./ArtworkPlate";
import type { CarCameraPreset } from "../scenes/VehicleScene";
import type { QualityTier } from "../config/sceneConfig";
import "./vehicles.css";

const LazyVehicleCanvas = lazy(() =>
  import("../scenes/VehicleScene").then((m) => ({ default: m.VehicleCanvas })),
);

const PRESETS: { id: CarCameraPreset; label: string; note: string }[] = [
  {
    id: "three-quarter",
    label: "3/4 EXTERIOR",
    note: "Vice City wedge profile inspired by cover shard LEO-016 beside Art-Deco facades.",
  },
  {
    id: "door-hinge",
    label: "SCISSOR HINGE",
    note: "Front-pillar scissor hinge lifts doors upward over the front fenders.",
  },
  {
    id: "rear-deck",
    label: "REAR DECK",
    note: "Vented mid-engine louvers, wing blade, and full-width LED tail strip.",
  },
  {
    id: "profile",
    label: "SIDE PROFILE",
    note: "Low-slung urban stance contrasting with Ambrosia's lifted dune 4×4 (LEO-006).",
  },
];

/**
 * SECTION 03 — VEHICLES, WILDLIFE & COVER MOSAIC
 *
 * Unites the interactive 3D scissor-door supercar study, the artwork-evidenced
 * vehicle & wildlife catalogue, and the 4×3 Official Cover Mosaic decomposition.
 */
export function VehiclesWildlife({
  tier,
  webgl,
  reducedMotion,
}: {
  tier: QualityTier;
  webgl: boolean;
  reducedMotion: boolean;
}) {
  const c = siteContent.vehicles;
  const [doorsOpen, setDoorsOpen] = useState(true);
  const [preset, setPreset] = useState<CarCameraPreset>("three-quarter");
  const [presetNonce, setPresetNonce] = useState(0);
  const [stepState, setStepState] = useState({ nonce: 0, delta: 0 });
  const [gatorZoom, setGatorZoom] = useState(false);
  const [heliSpin, setHeliSpin] = useState(true);
  const [inspectAsset, setInspectAsset] = useState<ArtAsset | null>(null);

  const rotateBy = (rad: number) => {
    setStepState((s) => ({ nonce: s.nonce + 1, delta: rad }));
  };

  const selectPreset = (id: CarCameraPreset) => {
    setPreset(id);
    setPresetNonce((n) => n + 1);
  };

  const activePresetInfo = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];

  return (
    <section className="section vehicles" id="vehicles" aria-labelledby="vehicles-title">
      <div className="wrap">
        <SectionHeading
          id="vehicles-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        {/* ── 3D Supercar Interactive Stage ──────────────────────────────── */}
        <div className="vehicles__stage-card">
          <div className="vehicles__stage-viewer">
            {webgl ? (
              <Suspense
                fallback={
                  <div className="vehicles__stage-fallback">
                    <ArtworkPlate
                      asset={artAssets.shardCar}
                      variant="plate"
                      caption={c.carFallbackNote}
                      onInspect={setInspectAsset}
                    />
                  </div>
                }
              >
                <LazyVehicleCanvas
                  tier={tier}
                  doorsOpen={doorsOpen}
                  onToggleDoors={() => setDoorsOpen((o) => !o)}
                  preset={preset}
                  presetNonce={presetNonce}
                  stepNonce={stepState.nonce}
                  stepDelta={stepState.delta}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            ) : (
              <div className="vehicles__stage-fallback" data-webgl-fallback="true">
                <ArtworkPlate
                  asset={artAssets.shardCar}
                  variant="plate"
                  caption={c.carFallbackNote}
                  onInspect={setInspectAsset}
                />
              </div>
            )}

            <div className="vehicles__stage-overlay">
              <span className="chip">{c.carModelTitle}</span>
            </div>
          </div>

          <div className="vehicles__stage-controls">
            <p className="vehicles__stage-sub">{c.carModelSubtitle}</p>

            <div className="vehicles__btn-row">
              <button
                type="button"
                className="btn vehicles__door-btn"
                aria-pressed={doorsOpen}
                onClick={() => setDoorsOpen((o) => !o)}
              >
                {doorsOpen ? "Close Scissor Doors" : "Open Scissor Doors"}
              </button>
              {webgl ? (
                <>
                  <button
                    type="button"
                    className="vehicles__step-btn mono"
                    onClick={() => rotateBy(-Math.PI / 4)}
                    aria-label="Rotate supercar 45 degrees left"
                  >
                    ← 45°
                  </button>
                  <button
                    type="button"
                    className="vehicles__step-btn mono"
                    onClick={() => rotateBy(Math.PI / 4)}
                    aria-label="Rotate supercar 45 degrees right"
                  >
                    45° →
                  </button>
                </>
              ) : null}
            </div>

            <div className="vehicles__presets" role="group" aria-label="Supercar inspection angles">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`vehicles__preset-btn mono${preset === p.id ? " is-active" : ""}`}
                  onClick={() => selectPreset(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <p className="vehicles__preset-note">{activePresetInfo.note}</p>

            <div className="vehicles__ref-plate">
              <ArtworkPlate
                asset={artAssets.shardCar}
                variant="plate"
                caption="Reference artwork LEO-016 (256×144 thumbnail)"
                onInspect={setInspectAsset}
              />
            </div>
          </div>
        </div>

        {/* ── Vehicles Catalogue ─────────────────────────────────────────── */}
        <p className="vehicles__evidence mono">{c.evidenceNote}</p>

        <div className="vehicles__grid">
          {c.vehicleCatalogue.map((v) => {
            const art = artAssets[v.assetKey];
            const isHeli = v.id === "helicopter";
            return (
              <article className="vehicles__card" key={v.id}>
                <div className="vehicles__card-head">
                  <span className="mono vehicles__card-tag">{v.tag}</span>
                  {isHeli ? (
                    <button
                      type="button"
                      className="vehicles__heli-btn mono"
                      onClick={() => setHeliSpin((s) => !s)}
                      aria-pressed={heliSpin}
                    >
                      {heliSpin ? "ROTOR IDLE" : "ROTOR PAUSED"}
                    </button>
                  ) : null}
                </div>

                <div className={`vehicles__card-media${isHeli && heliSpin && !reducedMotion ? " is-rotor" : ""}`}>
                  <ArtworkPlate asset={art} variant="plate" onInspect={setInspectAsset} />
                </div>

                <h3 className="display vehicles__card-title">{v.title}</h3>
                <p className="vehicles__card-spec mono">{v.spec}</p>
                <p className="vehicles__card-desc">{v.description}</p>
              </article>
            );
          })}
        </div>

        {/* ── Wildlife Showcase ──────────────────────────────────────────── */}
        <div className="wildlife">
          <div className="wildlife__head">
            <span className="label">{c.wildlifeHeading}</span>
          </div>

          <div className="wildlife__grid">
            {c.wildlife.map((w, idx) => {
              const art = artAssets[w.assetKey];
              const isGator = w.id === "alligator";
              return (
                <article
                  key={w.id}
                  className={`wildlife__card${idx === 0 ? " wildlife__card--feature" : ""}${
                    isGator && gatorZoom ? " is-jaw-focus" : ""
                  }`}
                >
                  <div className="wildlife__media">
                    <ArtworkPlate asset={art} variant="plate" onInspect={setInspectAsset} />
                  </div>
                  <div className="wildlife__body">
                    <span className="mono wildlife__tag">{w.tag}</span>
                    <h3 className="display wildlife__title">{w.title}</h3>
                    <p className="wildlife__fact">{w.fact}</p>
                    {isGator ? (
                      <button
                        type="button"
                        className="wildlife__jaw-btn mono"
                        aria-pressed={gatorZoom}
                        onClick={() => setGatorZoom((z) => !z)}
                      >
                        {gatorZoom ? "RESET JAW DETAIL" : "HIGHLIGHT JAW DETAIL"}
                      </button>
                    ) : (
                      <span className="mono wildlife__hint">{w.hint}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ── Official Cover Mosaic 4×3 Grid ─────────────────────────────── */}
        <div className="mosaic">
          <div className="mosaic__head">
            <div>
              <span className="label">{c.mosaicHeading}</span>
              <p className="mosaic__lead">{c.mosaicLead}</p>
            </div>
            <button
              type="button"
              className="btn btn--ghost mosaic__full-btn"
              onClick={() => setInspectAsset(artAssets.coverLandscape)}
            >
              Inspect Master Cover (LEO-001)
            </button>
          </div>

          <div className="mosaic__grid" role="list" aria-label={c.mosaicHeading}>
            {c.mosaicTiles.map((tile) => {
              const art = tile.assetKey ? artAssets[tile.assetKey] : null;
              return (
                <div
                  key={tile.cell}
                  role="listitem"
                  className={`mosaic__cell${art ? "" : " mosaic__cell--void"}`}
                >
                  <div className="mosaic__cell-meta mono">
                    <span>{tile.cell}</span>
                    <span>{tile.r}</span>
                  </div>
                  {art ? (
                    <ArtworkPlate
                      asset={art}
                      variant="tile"
                      caption={tile.label}
                      onInspect={setInspectAsset}
                    />
                  ) : (
                    <div className="mosaic__void-box">
                      <span className="display mosaic__void-label">{tile.label}</span>
                      <span className="mono mosaic__void-sub">Intentionally uncropped void</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AssetLightbox asset={inspectAsset} onClose={() => setInspectAsset(null)} />
    </section>
  );
}
