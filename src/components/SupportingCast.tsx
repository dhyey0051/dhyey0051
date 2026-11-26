import { useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets, type ArtAsset } from "../config/assets";
import { ArtworkPlate } from "./ArtworkPlate";
import "./supporting-cast.css";

/**
 * Documented Supporting Cast:
 * 4 art cards (Cal Hampton, Boobie Ike, Raul Bautista, Real Dimez) +
 * 2 intentional typographic monogram cards (Brian Heder, Dre'Quan Priest)
 * reflecting the exact asset coverage of the archive.
 */
export function SupportingCast({ onInspect }: { onInspect: (asset: ArtAsset) => void }) {
  const c = siteContent.duo;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="cast" id="cast">
      <div className="cast__head">
        <div>
          <span className="label">{c.supportingHeading}</span>
          <p className="cast__lead">{c.supportingLead}</p>
        </div>
      </div>

      <div className="cast__grid">
        {c.supportingCast.map((member) => {
          const art = member.assetKey ? artAssets[member.assetKey] : null;
          const backdrop =
            "backdropKey" in member && member.backdropKey
              ? artAssets[member.backdropKey]
              : null;
          const isExpanded = expandedId === member.id;

          return (
            <article
              key={member.id}
              className={`cast__card${!member.hasArt ? " cast__card--monogram" : ""}${
                isExpanded ? " is-expanded" : ""
              }`}
            >
              {backdrop ? (
                <div
                  className="cast__backdrop"
                  style={{ backgroundImage: `url(${backdrop.src})` }}
                  aria-hidden="true"
                />
              ) : null}

              <div className="cast__card-inner">
                <div className="cast__card-top">
                  <span className="mono cast__role">{member.role}</span>
                  <span className="mono cast__initials" aria-hidden="true">
                    {member.initials}
                  </span>
                </div>

                {art ? (
                  <div className="cast__media">
                    <ArtworkPlate
                      asset={art}
                      variant="plate"
                      caption={member.artNote}
                      onInspect={onInspect}
                    />
                  </div>
                ) : (
                  <div className="cast__monogram-box" aria-hidden="true">
                    <span className="display cast__monogram-letters">{member.initials}</span>
                    <span className="mono cast__monogram-note">{member.artNote}</span>
                  </div>
                )}

                <h3 className="display cast__name">{member.name}</h3>
                <p className="cast__bio">{member.bio}</p>

                <button
                  type="button"
                  className="cast__toggle mono"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : member.id)}
                >
                  {isExpanded ? "HIDE RECORD NOTE −" : "VIEW QUOTE & RECORD +"}
                </button>

                {isExpanded ? (
                  <div className="cast__detail">
                    <p className="cast__quote">“{member.quote}”</p>
                    <p className="cast__source mono">{member.artNote}</p>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
