import { useEffect, useMemo, useRef, useState } from "react";
import type { QualityTier } from "../config/sceneConfig";

/** Feature-detects WebGL once per page load. */
export function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    // Release the probe context immediately.
    const lose = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export type PerfTier = "high" | "medium" | "low";

/**
 * Picks a render tier from hardware signals (cores, memory, pointer type,
 * viewport) rather than guessing. Never returns "high" on a phone.
 */
export function useQualityTier(): PerfTier {
  const [tier, setTier] = useState<PerfTier>("medium");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const nav = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const memory = nav.deviceMemory ?? 4;
    const coarse = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const narrow = window.innerWidth < 820;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let next: PerfTier = "high";
    if (coarse || narrow) next = "medium";
    if (coarse && (cores <= 4 || memory <= 4)) next = "low";
    if (cores <= 2 || memory <= 2) next = "low";
    if (reduced) next = next === "high" ? "medium" : next;

    setTier(next);
  }, []);

  return tier;
}

/** True once the element has entered the viewport (fires once). */
export function useInViewOnce<T extends Element>(
  rootMargin = "240px",
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen];
}

/**
 * Visibility of an element for pausing render loops. Returns a callback ref and
 * a ref holding the boolean (so R3F loops can read it without re-rendering).
 */
export function useVisibilityRef<T extends Element>() {
  const ref = useRef<T | null>(null);
  const visible = useRef(true);
  const ioRef = useRef<IntersectionObserver | null>(null);

  const setEl = (el: T | null) => {
    ioRef.current?.disconnect();
    ioRef.current = null;
    ref.current = el;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.current = e.isIntersecting;
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    ioRef.current = io;
  };

  useEffect(() => {
    return () => {
      ioRef.current?.disconnect();
      ioRef.current = null;
    };
  }, []);

  return { setEl, visible };
}

/** Immutable memo helper for per-tier scene density. */
export function useTiered<T>(map: Record<QualityTier, T>, tier: PerfTier): T {
  return useMemo(() => map[tier], [map, tier]);
}
