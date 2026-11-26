import { useEffect, useMemo, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { animationConfig } from "../config/animationConfig";
import { useHypeMeter } from "../hooks/useHypeMeter";
import { SectionHeading } from "./SectionHeading";
import "./hype.css";

/**
 * SECTION 06 — HYPE & ARRIVAL METER
 *
 * Honest local browser odometer persisted to localStorage: clamped at 100%,
 * dark-ink high-contrast dial on sun-bleached cream paper, and counters that
 * continue incrementing even after 100%.
 */
export function HypeMeter() {
  const c = siteContent.hype;
  const { meter, counters, presses, isMax, justMaxed, pulseKey, raise, reset, dismissCelebration } =
    useHypeMeter();
  const [shake, setShake] = useState(false);
  const blockRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (pulseKey === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    setShake(true);
    const t = window.setTimeout(() => setShake(false), 340);
    return () => window.clearTimeout(t);
  }, [pulseKey]);

  useEffect(() => {
    if (!justMaxed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissCelebration();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [justMaxed, dismissCelebration]);

  const pct = Math.round(meter);
  const deg = (meter / 100) * 270 - 135;

  const ticks = useMemo(
    () => Array.from({ length: 37 }, (_, i) => ({ angle: (i / 36) * 270 - 135, major: i % 6 === 0 })),
    [],
  );

  return (
    <section className="section hype" id="hype" aria-labelledby="hype-title">
      <div className="wrap">
        <SectionHeading
          id="hype-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          onLight
          aside={
            <>
              <p>{c.lead}</p>
              <p className="hype__saved mono">{c.savedNote}</p>
            </>
          }
        />

        <div className="hype__layout">
          <div className={`hype__dialcol${shake ? " is-shaking" : ""}`} ref={blockRef}>
            <div className="hype__figure">
              <div
                className={`hype__dial${isMax ? " is-max" : ""}`}
                role="meter"
                aria-label={c.meterLabel}
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuetext={`${pct}${c.percentLabel}`}
              >
                <svg viewBox="0 0 240 240" className="hype__dial-svg" aria-hidden="true">
                  <g className="hype__ticks">
                    {ticks.map((t, i) => {
                      const rad = (t.angle * Math.PI) / 180;
                      const r1 = t.major ? 102 : 108;
                      const r2 = 115;
                      return (
                        <line
                          key={i}
                          x1={120 + Math.sin(rad) * r1}
                          y1={120 - Math.cos(rad) * r1}
                          x2={120 + Math.sin(rad) * r2}
                          y2={120 - Math.cos(rad) * r2}
                          stroke={t.major ? "rgba(12,13,27,0.78)" : "rgba(12,13,27,0.3)"}
                          strokeWidth={t.major ? 1.8 : 1}
                        />
                      );
                    })}
                  </g>

                  <path
                    d="M 44 190 A 96 96 0 1 1 196 190"
                    fill="none"
                    stroke="rgba(12,13,27,0.22)"
                    strokeWidth="2.5"
                  />

                  <g
                    className="hype__needle"
                    style={{ transform: `rotate(${deg}deg)`, transformOrigin: "120px 120px" }}
                  >
                    <line
                      x1="120"
                      y1="120"
                      x2="120"
                      y2="34"
                      stroke={isMax ? "#cc46a0" : "#0c0d1b"}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="120" cy="120" r="6" fill={isMax ? "#cc46a0" : "#0c0d1b"} />
                  </g>

                  <circle cx="120" cy="120" r="94" fill="none" stroke="rgba(12,13,27,0.28)" />
                  <circle cx="120" cy="120" r="98" fill="none" stroke="rgba(12,13,27,0.12)" />
                </svg>

                <div className="hype__dial-core">
                  <span className="hype__value numeric" aria-hidden="true">
                    {String(pct).padStart(3, "0")}
                  </span>
                  <span className="hype__unit mono" aria-hidden="true">
                    {isMax ? c.maxLabel : c.percentLabel}
                  </span>
                </div>
              </div>

              <span className="visually-hidden" aria-live="polite">
                {`${c.meterLabel}: ${pct}${c.percentLabel}`}
              </span>

              <p className="hype__dial-caption mono">{c.dialCaption}</p>
            </div>

            <div className="hype__controls">
              <button
                type="button"
                ref={btnRef}
                className="btn hype__cta"
                onClick={raise}
                aria-describedby="hype-cta-hint"
              >
                <span className="btn__label">{c.ctaLabel}</span>
                <span className="hype__cta-plus" aria-hidden="true">
                  {c.incrementLabel}
                </span>
              </button>
              <p className="hype__hint mono" id="hype-cta-hint">
                {c.ctaHint}
              </p>
              <button type="button" className="hype__reset link" onClick={reset}>
                {c.resetLabel}
              </button>
            </div>
          </div>

          <div className="hype__counters">
            <div className="hype__counters-head">
              <span className="label">{c.counterLabel}</span>
              <span className="hype__presses mono">
                {presses} {siteContent.ui.taps}
              </span>
            </div>

            <ul className="hype__counter-list">
              {c.counters.map((def, i) => (
                <CounterRow
                  key={def.id}
                  id={def.id}
                  label={def.label}
                  value={counters[def.id] ?? def.startValue}
                  increment={def.increment}
                  caption={def.caption}
                  index={i}
                  pulseKey={pulseKey}
                />
              ))}
            </ul>

            <div className="hype__progress">
              <div className="hype__progress-head">
                <span className="label">{c.meterLabel}</span>
                <span className="mono num">{pct}%</span>
              </div>
              <div className="hype__progress-track" role="presentation" aria-hidden="true">
                <span
                  className="hype__progress-fill"
                  style={{
                    transform: `scaleX(${meter / 100})`,
                    transitionDuration: `${animationConfig.hype.sweepDuration}s`,
                  }}
                  data-max={isMax ? "true" : "false"}
                />
                {[25, 50, 75].map((m) => (
                  <span className="hype__progress-tick" style={{ left: `${m}%` }} key={m} />
                ))}
              </div>
              <p className="hype__milestone mono">{c.milestoneNote}</p>
            </div>
          </div>
        </div>
      </div>

      {justMaxed ? <MaxCelebration onDismiss={dismissCelebration} /> : null}
    </section>
  );
}

function CounterRow({
  id,
  label,
  value,
  increment,
  caption,
  index,
  pulseKey,
}: {
  id: string;
  label: string;
  value: number;
  increment: number;
  caption: string;
  index: number;
  pulseKey: number;
}) {
  const [bump, setBump] = useState(false);
  const shown = useRollingNumber(value);

  useEffect(() => {
    if (pulseKey === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 260);
    return () => window.clearTimeout(t);
  }, [pulseKey]);

  return (
    <li className="hype__counter" data-counter-id={id} style={{ "--i": index } as React.CSSProperties}>
      <div className="hype__counter-main">
        <span className="hype__counter-label">{label}</span>
        <span className={`hype__counter-value numeric${bump ? " is-bump" : ""}`}>
          {shown.toLocaleString("en-US")}
        </span>
      </div>
      <div className="hype__counter-foot">
        <span className="hype__counter-inc mono">+{increment}</span>
        <span className="hype__counter-caption">{caption}</span>
      </div>
    </li>
  );
}

function useRollingNumber(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  const start = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(target);
      from.current = target;
      return;
    }
    from.current = shown;
    start.current = performance.now();
    const total = animationConfig.hype.counterDuration * 1000;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start.current) / total);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(from.current + (target - from.current) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return shown;
}

function MaxCelebration({ onDismiss }: { onDismiss: () => void }) {
  const c = siteContent.hype;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const shards = useMemo(
    () =>
      Array.from({ length: animationConfig.hype.burstCount }, (_, i) => ({
        angle: (i / animationConfig.hype.burstCount) * 360 + (i % 3) * 8,
        dist: 95 + (i % 4) * 32,
        delay: (i % 5) * 0.03,
        size: 4 + (i % 3) * 2,
      })),
    [],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onDismiss]);

  return (
    <div className="hype-celebrate" role="dialog" aria-modal="true" aria-labelledby="hype-celebrate-title">
      <div className="hype-celebrate__burst" aria-hidden="true">
        {shards.map((s, i) => (
          <span
            key={i}
            className="hype-celebrate__shard"
            style={
              {
                "--angle": `${s.angle}deg`,
                "--dist": `${s.dist}px`,
                "--delay": `${s.delay}s`,
                "--size": `${s.size}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="hype-celebrate__panel">
        <p className="hype-celebrate__kicker mono">{c.maxLabel}</p>
        <h3 className="display display--xl hype-celebrate__title" id="hype-celebrate-title">
          {c.maxHeadline}
        </h3>
        <p className="hype-celebrate__body">{c.maxBody}</p>
        <button type="button" className="btn btn--ghost hype-celebrate__close" ref={closeRef} onClick={onDismiss}>
          Back to archive
        </button>
      </div>
    </div>
  );
}
