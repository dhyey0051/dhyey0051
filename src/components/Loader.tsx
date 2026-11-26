import { useEffect, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { animationConfig } from "../config/animationConfig";
import "./loader.css";

/**
 * A short, honest loader: it counts real elapsed time and then leaves.
 * No fake promises, no artificial "asset loading" theatre beyond a minimum
 * on-screen time so the type doesn't flash.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(0);
  const done = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduced ? 320 : animationConfig.loader.minDurationMs;
    started.current = performance.now();
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - started.current;
      const raw = Math.min(100, (elapsed / min) * 100);
      setProgress(raw);
      if (raw >= 100 && !done.current) {
        done.current = true;
        window.clearInterval(tick);
        setLeaving(true);
        window.setTimeout(
          () => {
            onDone();
          },
          reduced ? 0 : animationConfig.loader.exitDurationMs,
        );
      }
    }, animationConfig.loader.tickMs);

    return () => window.clearInterval(tick);
  }, [onDone]);

  const shown = Math.round(progress);

  return (
    <div
      className={`loader${leaving ? " loader--leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`${siteContent.loader.statusLabel} ${shown}%`}
    >
      <div className="loader__inner">
        <p className="loader__kicker">{siteContent.loader.kicker}</p>

        <p className="loader__line display display--lg">{siteContent.loader.line}</p>

        <div className="loader__bar" aria-hidden="true">
          <span className="loader__bar-fill" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>

        <div className="loader__meta">
          <span className="mono">{siteContent.loader.statusLabel}</span>
          <span className="mono loader__pct num" aria-hidden="true">
            {String(shown).padStart(3, "0")}%
          </span>
        </div>
      </div>

      <div className="loader__wipe" aria-hidden="true" />
    </div>
  );
}
