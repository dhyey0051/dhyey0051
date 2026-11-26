import { useEffect, useState } from "react";

/**
 * Whole-page scroll progress 0…1, throttled to animation frames.
 * Writes into a CSS custom property (`--scroll-progress`) and returns state for
 * React consumers. Also returns the raw scrollY for nav state.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;

    const read = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      setProgress(p);
      setScrollY(y);
      doc.style.setProperty("--scroll-progress", p.toFixed(4));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { progress, scrollY };
}

/**
 * Progress of a single element through the viewport, 0…1.
 * 0 when its top hits the viewport bottom, 1 when its bottom leaves the top.
 */
export function useElementProgress<T extends HTMLElement>() {
  const [el, setEl] = useState<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!el) return;
    let raf = 0;

    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh;
      const passed = vh - r.top;
      setProgress(Math.min(1, Math.max(0, passed / total)));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [el]);

  return { ref: setEl, progress };
}
