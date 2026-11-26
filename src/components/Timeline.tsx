import { useEffect, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets } from "../config/assets";
import { useDrawLine } from "../animations/scrollAnimations";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SplitLines } from "./SplitLines";
import { GhostBackdrop } from "./ArtworkPlate";
import "./timeline.css";

type Entry = (typeof siteContent.timeline.entries)[number];

/**
 * SECTION 04 — THE LEONIDA TIMELINE
 *
 * Confirmed Rockstar milestones sit left of the rail; personal fan notes sit
 * right of it. The central rail draws on scroll via GSAP ScrollTrigger.
 */
export function Timeline() {
  const c = siteContent.timeline;
  const { container: trackRef, line: fillRef } = useDrawLine<HTMLDivElement>(true);

  return (
    <section className="section timeline" id="timeline" aria-labelledby="timeline-title">
      <GhostBackdrop asset={artAssets.sky16x9} opacity={0.1} />

      <div className="wrap timeline__inner">
        <SectionHeading
          id="timeline-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={
            <>
              <p>{c.lead}</p>
              <div className="timeline__legend">
                <span className="timeline__legend-item">
                  <span className="timeline__legend-dot timeline__legend-dot--solid" aria-hidden="true" />
                  {c.officialLabel}
                </span>
                <span className="timeline__legend-item">
                  <span className="timeline__legend-dot timeline__legend-dot--hollow" aria-hidden="true" />
                  {c.fanLabel}
                </span>
              </div>
            </>
          }
        />

        <div className="timeline__track" ref={trackRef}>
          <div className="timeline__rail" aria-hidden="true">
            <span className="timeline__rail-fill" ref={fillRef} />
          </div>

          <ol className="timeline__list">
            {c.entries.map((entry, i) => (
              <TimelineRow key={entry.id} entry={entry} index={i} />
            ))}
          </ol>
        </div>

        <p className="timeline__note">{c.verifiedNote}</p>
      </div>
    </section>
  );
}

function TimelineRow({ entry, index }: { entry: Entry; index: number }) {
  const c = siteContent.timeline;
  const isFan = entry.type === "fan";
  const isPlaceholder = !entry.verified;
  const [pulse, setPulse] = useState(false);
  const rowRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setPulse(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "-32% 0px -32% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={rowRef}
      className={`tl-row${isFan ? " tl-row--fan" : ""}${isPlaceholder ? " tl-row--placeholder" : ""}${
        pulse ? " is-lit" : ""
      }`}
    >
      <div className="tl-row__side tl-row__side--left" aria-hidden="true">
        {!isFan ? (
          <span className="tl-row__year numeric">{entry.year}</span>
        ) : (
          <span className="tl-row__index mono">{String(index + 1).padStart(2, "0")}</span>
        )}
      </div>

      <div className="tl-row__marker" aria-hidden="true">
        <span className={`tl-row__dot${isPlaceholder ? " is-hollow" : ""}`} />
      </div>

      <Reveal from={isFan ? "right" : "left"} className="tl-row__card-wrap">
        <article className="tl-row__card">
          <div className="tl-row__card-head">
            <span className={`tl-row__type${isFan ? " is-fan" : ""}`}>
              {isFan ? c.fanLabel : c.officialLabel}
            </span>
            <time className="tl-row__date mono">{entry.date}</time>
          </div>

          <SplitLines
            as="h3"
            className="display tl-row__title"
            lines={[entry.title]}
            stagger={40}
          />

          <p className="tl-row__body">{entry.body}</p>

          {entry.note ? (
            <p className="tl-row__note">
              <span className="tl-row__note-tag">{c.placeholderLabel}</span>
              {entry.note}
            </p>
          ) : null}
        </article>
      </Reveal>

      <div className="tl-row__side tl-row__side--right" aria-hidden="true">
        <span className="tl-row__tick" />
      </div>
    </li>
  );
}
