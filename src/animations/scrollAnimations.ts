import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animationConfig } from "../config/animationConfig";

let registered = false;

/** Registers ScrollTrigger once. */
export function ensureGsap() {
  if (registered) return;
  if (typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Shared scroll signal (0…1 across the hero). Read every animation frame by
 * the 3D rig and fog controller — zero React re-renders per scroll tick.
 */
export const heroScroll = { value: 0 };

/**
 * Observes the hero section via GSAP ScrollTrigger + matchMedia so scrolling
 * drives the coastal highway dolly and atmospheric haze clearing cleanly,
 * with automatic cleanup and reduced-motion support.
 */
export function useHeroScrollTrigger(enabled = true) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    ensureGsap();
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const isReduced = Boolean(ctx.conditions?.reduced);
        if (isReduced) {
          heroScroll.value = 0;
          return;
        }
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: animationConfig.scroll.scrub,
          onUpdate: (self) => {
            heroScroll.value = self.progress;
          },
        });
        return () => {
          heroScroll.value = 0;
          st.kill();
        };
      },
    );

    return () => {
      heroScroll.value = 0;
      mm.revert();
    };
  }, [enabled]);

  return ref;
}

/**
 * Draws a vertical progress line as its container scrolls through the viewport.
 * Used by the timeline; writes scaleY on the returned element via ScrollTrigger.
 */
export function useDrawLine<T extends HTMLElement>(enabled = true) {
  const container = useRef<T | null>(null);
  const line = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const wrap = container.current;
    const bar = line.current;
    if (!wrap || !bar) return;

    ensureGsap();
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        if (ctx.conditions?.reduced) {
          bar.style.transform = "scaleY(1)";
          return;
        }
        const tween = gsap.fromTo(
          bar,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.45,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [enabled]);

  return { container, line };
}

/** Cleans up every ScrollTrigger on unmount (used once at the app root). */
export function useScrollTriggerCleanup() {
  useEffect(() => {
    ensureGsap();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}
