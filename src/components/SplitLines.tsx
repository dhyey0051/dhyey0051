import { useEffect, useRef, type ElementType } from "react";
import { animationConfig } from "../config/animationConfig";

interface SplitLinesProps {
  /** Already-broken lines of text. Each becomes a masked, animated line. */
  lines: readonly string[];
  className?: string;
  as?: ElementType;
  /** Optional id, forwarded for aria-labelledby targets. */
  id?: string;
  /** Delay before the first line, ms. */
  delay?: number;
  /** Play on mount instead of on scroll (hero only). */
  onLoad?: boolean;
  /** Per-line stagger in ms. */
  stagger?: number;
}

/**
 * Masked line-by-line typographic reveal.
 *
 * Each line lives in an overflow-hidden box; the inner span starts translated
 * fully below the mask and rises. Transform-only, so it composites.
 */
export function SplitLines({
  lines,
  className = "",
  as: Tag = "span",
  id,
  delay = 0,
  onLoad = false,
  stagger = animationConfig.reveal.staggerMs,
}: SplitLinesProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.querySelectorAll<HTMLElement>(".line-mask > span").forEach((s) => {
        s.style.transform = "none";
        s.style.opacity = "1";
      });
      return;
    }

    if (onLoad) {
      const t = window.setTimeout(() => el.classList.add("split--in"), delay);
      return () => window.clearTimeout(t);
    }

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("split--in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("split--in");
            io.disconnect();
          }
        }
      },
      { rootMargin: "40px 0px -2% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, onLoad]);

  return (
    <Tag ref={ref} id={id} className={`split ${className}`.trim()}>
      {lines.map((line, i) => (
        <span className="line-mask" key={`${line}-${i}`}>
          <span
            style={{
              transitionDelay: onLoad
                ? `${delay + i * stagger}ms`
                : `${i * stagger}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
