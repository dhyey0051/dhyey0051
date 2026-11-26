import { useEffect, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { animationConfig } from "../config/animationConfig";
import { artAssets, type ArtAsset } from "../config/assets";
import { Reveal } from "./Reveal";
import { SplitLines } from "./SplitLines";
import "./character-card.css";

type Character = (typeof siteContent.duo.characters)[number];

export function CharacterCard({
  character,
  index,
  onInspect,
}: {
  character: Character;
  index: number;
  onInspect?: (asset: ArtAsset) => void;
}) {
  const c = siteContent.duo;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const portrait: ArtAsset = artAssets[character.portraitKey];

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const plate = plateRef.current;
    if (!card || !plate) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let spotX = 50;
    let spotY = 50;
    const maxTilt = animationConfig.pointer.tiltMax;
    const persp = animationConfig.pointer.tiltPerspective;

    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      tx = (py - 0.5) * -maxTilt;
      ty = (px - 0.5) * maxTilt;
      spotX = px * 100;
      spotY = py * 100;
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const loop = () => {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      plate.style.transform = `perspective(${persp}px) rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
      plate.style.setProperty("--spot-x", `${spotX}%`);
      plate.style.setProperty("--spot-y", `${spotY}%`);
      raf = requestAnimationFrame(loop);
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      plate.style.transform = "";
    };
  }, []);

  return (
    <article
      className={`cc${held ? " is-held" : ""}`}
      ref={cardRef}
      aria-labelledby={`cc-${character.id}`}
    >
      <div className="cc__plate-wrap frame">
        <div className="cc__plate" ref={plateRef}>
          <div className="cc__plate-bg" aria-hidden="true" />
          <div className="cc__spotlight" aria-hidden="true" />

          {/* Mounted 256×144 official artwork plate inside an editorial mat */}
          <div className="cc__mounted-slot">
            <button
              type="button"
              className="cc__mounted-frame"
              onClick={() => onInspect?.(portrait)}
              aria-label={`Inspect ${character.name} official thumbnail at native 256 by 144 resolution`}
            >
              <img
                src={portrait.src}
                width={portrait.width}
                height={portrait.height}
                alt={portrait.alt}
                loading="lazy"
                decoding="async"
                style={
                  portrait.objectPosition
                    ? { objectPosition: portrait.objectPosition }
                    : undefined
                }
              />
              <span className="cc__mounted-cap mono">
                {portrait.id} · NATIVE 256×144
              </span>
            </button>
          </div>

          <span className="cc__ordinal numeric" aria-hidden="true">
            {character.ordinal}
          </span>

          <div className="cc__plate-meta">
            <span className="cc__role chip">{character.role}</span>
            <span className="cc__initials mono" aria-hidden="true">
              {character.initials}
            </span>
          </div>
        </div>
      </div>

      <div className="cc__body">
        <div className="cc__head">
          <Reveal from="none">
            <p className="cc__name-label mono">
              {c.selectLabel} {character.ordinal}
            </p>
          </Reveal>
          <SplitLines
            as="h3"
            id={`cc-${character.id}`}
            className="display display--lg cc__name"
            lines={[character.name]}
          />
        </div>

        <Reveal delay={80}>
          <p className="cc__bio">{character.bio}</p>
        </Reveal>

        <Reveal delay={140} className="cc__quote-wrap">
          <blockquote className="cc__quote">
            <span className="cc__quote-mark" aria-hidden="true">
              “
            </span>
            {character.quote}
          </blockquote>
        </Reveal>

        <div className="cc__stats">
          <div className="cc__stats-head">
            <span className="label">{c.statsHeading}</span>
            <span className="cc__stats-note mono">{c.statsNote}</span>
          </div>

          <ul className="cc__stat-list">
            {character.stats.map((s, i) => (
              <StatRow key={s.label} label={s.label} value={s.value} inView={inView} index={i} />
            ))}
          </ul>
        </div>

        <div className="cc__tags">
          {character.tags.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="cc__hold"
          aria-pressed={held}
          onClick={() => setHeld((h) => !h)}
          onBlur={() => setHeld(false)}
        >
          <span className="cc__hold-dot" aria-hidden="true" />
          {held ? "HOLDING THE LIGHT" : "HOLD THE LIGHT"}
        </button>
      </div>
    </article>
  );
}

function StatRow({
  label,
  value,
  inView,
  index,
}: {
  label: string;
  value: number;
  inView: boolean;
  index: number;
}) {
  const [shown, setShown] = useState(0);
  const fillDuration = animationConfig.characterCard.statFillDuration;
  const stagger = animationConfig.characterCard.statFillStagger;

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(value);
      return;
    }
    const start = performance.now() + (index * stagger + 0.1) * 1000;
    const total = fillDuration * 1000;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / total));
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, index, fillDuration, stagger]);

  return (
    <li className="cc__stat">
      <div className="cc__stat-row">
        <span className="cc__stat-label">{label}</span>
        <span className="cc__stat-value num" aria-hidden="true">
          {String(shown).padStart(2, "0")}
        </span>
      </div>
      <div
        className="cc__stat-track"
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          className="cc__stat-fill"
          style={{
            transform: `scaleX(${inView ? value / 100 : 0})`,
            transitionDelay: `${index * stagger + 0.1}s`,
            transitionDuration: `${fillDuration}s`,
          }}
        />
      </div>
    </li>
  );
}
