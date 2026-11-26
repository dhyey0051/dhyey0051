import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import "./reveal.css";

interface RevealProps {
  children: ReactNode;
  /** Element to render. Defaults to a div. */
  as?: ElementType;
  /** Delay before the reveal, ms. */
  delay?: number;
  /** Direction the content travels from. */
  from?: "below" | "above" | "left" | "right" | "none";
  /** Larger travel distance, for editorial blocks. */
  loose?: boolean;
  className?: string;
  /** Reveal once (default) or every time it enters. */
  once?: boolean;
}

/**
 * The single scroll-reveal primitive for the whole site.
 *
 * Deliberately NOT a library call: an IntersectionObserver toggles a class and
 * CSS owns the transition, so the motion runs on the compositor and costs
 * nothing while the page is busy. Transform + opacity only.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  from = "below",
  loose = false,
  className = "",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.classList.add("reveal--in");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("reveal--in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("reveal--in");
            if (once) io.disconnect();
          } else if (!once) {
            el.classList.remove("reveal--in");
          }
        }
      },
      { rootMargin: "40px 0px -2% 0px", threshold: 0.01 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${from}${loose ? " reveal--loose" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
