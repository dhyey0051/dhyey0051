import { siteContent } from "../config/siteContent";
import "./hero-canvas.css";

/**
 * T0 Static Fallback (also paints immediately before WebGL initializes):
 * Procedural LEO-003 sunset gradient sky, glowing sun, Vice City skyline,
 * coastal palm silhouettes, and highway ribbon.
 */
export function HeroFallback() {
  const { webglFallback } = siteContent.hero;
  return (
    <div className="hero-canvas hero-canvas--fallback" data-webgl-fallback="true" aria-hidden="true">
      <div className="fallback-sun" />
      <div className="fallback-water" />
      <div className="fallback-skyline">
        {Array.from({ length: 18 }).map((_, i) => {
          const h = 16 + ((i * 37) % 58);
          return (
            <span
              key={i}
              className="fallback-block"
              style={{
                height: `${h}%`,
                width: `${2.2 + ((i * 13) % 4.5)}%`,
                left: `${(i / 18) * 100}%`,
              }}
            />
          );
        })}
      </div>
      <svg className="fallback-palms" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMax slice">
        <g fill="#0b0912">
          <path d="M472 420 Q482 260 492 140 L500 140 Q494 260 486 420 Z" />
          <path d="M495 140 Q440 112 390 148 Q442 128 492 146 Z" />
          <path d="M496 138 Q462 72 415 86 Q462 94 494 140 Z" />
          <path d="M497 138 Q544 74 592 98 Q545 96 498 142 Z" />
          <path d="M498 142 Q554 128 594 168 Q548 144 498 146 Z" />
          <path d="M362 420 Q368 300 375 210 L381 210 Q377 300 372 420 Z" />
          <path d="M378 210 Q334 192 296 220 Q338 206 376 216 Z" />
          <path d="M379 210 Q422 182 456 208 Q418 198 378 214 Z" />
        </g>
      </svg>
      <div className="fallback-road" />
      <div className="fallback-horizon" />
      <p className="fallback-note">{webglFallback.note}</p>
    </div>
  );
}
