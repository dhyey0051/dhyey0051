import { useEffect, useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets } from "../config/assets";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ArtworkPlate } from "./ArtworkPlate";
import "./fan.css";

const NOTE_STORAGE_KEY = "leonida.fannote.v1";

/**
 * SECTION 08 — MY LEONIDA (FAN CORNER)
 *
 * Launch-week margin notes from one fan, paired with the tilted Vice City
 * postcard (LEO-025) and a private localStorage field-note composer. Zero
 * fabricated community threads, zero fake usernames.
 */
export function FanSection() {
  const c = siteContent.fan;
  const postcard = artAssets[c.postcardKey];

  const [savedNote, setSavedNote] = useState<string>(() => {
    try {
      const v = window.localStorage.getItem(NOTE_STORAGE_KEY);
      return v && v.trim().length > 0 ? v : c.defaultNote;
    } catch {
      return c.defaultNote;
    }
  });
  const [draft, setDraft] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    try {
      if (savedNote === c.defaultNote) {
        window.localStorage.removeItem(NOTE_STORAGE_KEY);
      } else {
        window.localStorage.setItem(NOTE_STORAGE_KEY, savedNote);
      }
    } catch {
      /* ignore storage failure */
    }
  }, [savedNote, c.defaultNote]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setSavedNote(trimmed);
    setDraft("");
    setStatusMsg("Saved locally on this browser.");
  };

  const handleReset = () => {
    setSavedNote(c.defaultNote);
    setDraft("");
    setStatusMsg("Restored default archive note.");
  };

  return (
    <section className="section fan" id="fan" aria-labelledby="fan-title">
      <div className="wrap">
        <SectionHeading
          id="fan-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        <div className="fan__layout">
          <ol className="fan__cards">
            {c.cards.map((card, i) => (
              <li key={card.id}>
                <Reveal as="article" className="fan__card" delay={i * 70} from="below">
                  <span className="fan__card-num numeric" aria-hidden="true">
                    {card.num}
                  </span>
                  <h3 className="fan__card-title">{card.title}</h3>
                  <p className="fan__card-body">{card.body}</p>
                  <span className="fan__card-rule" aria-hidden="true" />
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="fan__note">
            <div className="fan__note-inner">
              <div className="fan__note-head">
                <span className="label">{c.messageTitle}</span>
                <span className="fan__stamp" aria-hidden="true">
                  {c.stampLabel}
                </span>
              </div>

              <div className="fan__postcard-prop">
                <ArtworkPlate
                  asset={postcard}
                  variant="stamp"
                  caption="LEO-025 · Vice City postcard (192×144 native)"
                />
              </div>

              <p className="fan__note-body">{savedNote}</p>

              <p className="fan__signature mono">{c.signature}</p>

              <form className="fan__composer" onSubmit={handleSave}>
                <label className="fan__composer-label mono" htmlFor="fan-local-note">
                  {c.composerLabel}
                </label>
                <div className="fan__composer-row">
                  <input
                    id="fan-local-note"
                    type="text"
                    className="fan__input"
                    value={draft}
                    maxLength={220}
                    placeholder={c.composerPlaceholder}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <button type="submit" className="btn fan__save-btn" disabled={!draft.trim()}>
                    {c.composerSave}
                  </button>
                </div>
                <div className="fan__composer-foot">
                  {savedNote !== c.defaultNote ? (
                    <button type="button" className="fan__reset-btn mono" onClick={handleReset}>
                      {c.composerReset}
                    </button>
                  ) : null}
                  {statusMsg ? (
                    <span className="fan__status mono" aria-live="polite">
                      {statusMsg}
                    </span>
                  ) : null}
                </div>
              </form>

              <ul className="fan__chips">
                {c.chips.map((chip) => (
                  <li key={chip} className="chip">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

