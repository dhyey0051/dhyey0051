import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SplitLines } from "./SplitLines";
import "./split.css";
import "./section-heading.css";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  headingLines: readonly string[];
  aside?: ReactNode;
  /** Render the heading on a light ground (inverts rule colours). */
  onLight?: boolean;
  id?: string;
}

/**
 * The shared section masthead: index numeral, kicker rule, display heading and
 * an optional right-aligned aside. Every section uses exactly this, so the page
 * reads as one system rather than seven different layouts.
 */
export function SectionHeading({
  index,
  kicker,
  headingLines,
  aside,
  onLight = false,
  id,
}: SectionHeadingProps) {
  return (
    <header className={`masthead${onLight ? " masthead--light" : ""}`}>
      <div className="masthead__main">
        <Reveal from="none" className="masthead__meta">
          <span className="masthead__index">
            <b aria-hidden="true">{index}</b>
            <span className="masthead__kicker">{kicker}</span>
          </span>
        </Reveal>

        <SplitLines
          as="h2"
          id={id}
          className="display display--xl masthead__title"
          lines={headingLines}
        />
      </div>

      {aside ? (
        <Reveal from="left" delay={120} className="masthead__aside">
          {aside}
        </Reveal>
      ) : null}
    </header>
  );
}
