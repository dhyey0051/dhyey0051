import { useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets, type ArtAsset } from "../config/assets";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { CharacterCard } from "./CharacterCard";
import { ArtworkPlate, AssetLightbox, GhostBackdrop } from "./ArtworkPlate";
import { SupportingCast } from "./SupportingCast";
import "./duo.css";

/**
 * SECTION 02 — JASON, LUCIA & SUPPORTING CAST
 *
 * Confirmed Rockstar profiles with a 14% luminosity ghost backdrop (LEO-028),
 * mounted portrait plates, the three-temperature relationship triptych, and
 * all six documented supporting figures (4 art cards + 2 monogram cards).
 */
export function Duo() {
  const c = siteContent.duo;
  const [inspectAsset, setInspectAsset] = useState<ArtAsset | null>(null);

  return (
    <section className="section duo" id="duo" aria-labelledby="duo-title">
      <GhostBackdrop asset={artAssets.charJasonLucia} opacity={0.14} />

      <div className="wrap duo__inner">
        <SectionHeading
          id="duo-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        <div className="duo__grid">
          {c.characters.map((ch, i) => (
            <Reveal key={ch.id} from="below" delay={i * 90} className="duo__cell">
              <CharacterCard character={ch} index={i} onInspect={setInspectAsset} />
            </Reveal>
          ))}
        </div>

        {/* ── Three-Temperature Relationship Triptych ───────────────────── */}
        <div className="duo__triptych">
          <div className="duo__triptych-head">
            <span className="label">{c.triptychHeading}</span>
            <p className="duo__triptych-lead">{c.triptychLead}</p>
          </div>
          <div className="duo__triptych-grid">
            {c.triptych.map((panel) => {
              const asset = artAssets[panel.assetKey];
              return (
                <div className="duo__triptych-item" key={panel.id}>
                  <span className="mono duo__triptych-reg">{panel.register}</span>
                  <ArtworkPlate
                    asset={asset}
                    variant="plate"
                    caption={panel.caption}
                    onInspect={setInspectAsset}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="duo__foot">
          <p className="duo__disclaimer">{c.disclaimer}</p>
          <p className="duo__hint mono">{c.footnote}</p>
        </div>

        <SupportingCast onInspect={setInspectAsset} />
      </div>

      <AssetLightbox asset={inspectAsset} onClose={() => setInspectAsset(null)} />
    </section>
  );
}
