import { animationConfig } from "../config/animationConfig";
import "./marquee.css";

interface MarqueeProps {
  items: readonly string[];
  /** Seconds for one full loop. Larger = slower. */
  speed?: number;
  /** Invert the band to white-on-black or black-on-white. */
  invert?: boolean;
  /** Smaller type, for section dividers. */
  compact?: boolean;
  label?: string;
}

/**
 * A seamless horizontal marquee.
 *
 * The track holds the item list twice and translates by exactly −50%, so the
 * loop is mathematically seamless. It pauses on hover (so the words can be
 * read) and holds still entirely under reduced motion.
 */
export function Marquee({ items, speed = animationConfig.marquee.baseDuration, invert = false, compact = false, label }: MarqueeProps) {
  const row = (
    <span className="marquee__row">
      {items.map((item, i) => (
        <span className="marquee__item" key={`${item}-${i}`}>
          <span className="marquee__word">{item}</span>
          <span className="marquee__sep" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className={`marquee${invert ? " marquee--invert" : ""}${compact ? " marquee--compact" : ""}`}
      aria-label={label}
    >
      <div
        className="marquee__track"
        style={{ animationDuration: `${speed}s` }}
      >
        {row}
        {row}
      </div>
    </div>
  );
}
