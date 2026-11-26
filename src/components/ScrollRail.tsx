import { useEffect, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { animationConfig } from "../config/animationConfig";
import "./scroll-rail.css";

/**
 * Hairline reading-progress rail pinned to the very top of the viewport.
 * Reads a CSS variable written by useScrollProgress — no per-frame React work.
 */
export function ScrollRail() {
  const fill = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!animationConfig.atmosphere.showScrollProgress) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!fill.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.current.style.transform = `scaleX(${p.toFixed(4)})`;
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

  if (!animationConfig.atmosphere.showScrollProgress) return null;

  return (
    <div className="progress-rail" aria-hidden="true">
      <div className="progress-rail__fill" ref={fill} />
      <span className="visually-hidden">{siteContent.ui.loading}</span>
    </div>
  );
}

/** Side-of-page section word marker, desktop only. */
export function EdgeMarker({ active }: { active: string }) {
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1100px)");
    const update = () => setIsWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!isWide) return null;

  return (
    <div className="edge-marker" aria-hidden="true">
      <span className="edge-marker__label">{active}</span>
      <span className="edge-marker__rule" />
    </div>
  );
}
