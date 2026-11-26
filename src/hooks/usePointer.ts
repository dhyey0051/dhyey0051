import { useEffect, useRef, useState } from "react";

export interface PointerState {
  /** Normalised −1…1 from viewport centre. */
  x: number;
  y: number;
  /** Raw client coordinates, px. */
  clientX: number;
  clientY: number;
  /** Whether a fine pointer is currently over the window. */
  active: boolean;
}

const INITIAL: PointerState = { x: 0, y: 0, clientX: 0, clientY: 0, active: false };

/**
 * Smoothed global pointer state, exposed as a live ref so animation loops can
 * read it without triggering React renders. `useState` mirrors it at a low
 * frequency for anything that genuinely needs a render.
 */
export function usePointer(damping = 0.08) {
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const [state, setState] = useState<PointerState>(INITIAL);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    let lastPush = 0;

    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      setState((s) =>
        s.active && s.clientX === e.clientX && s.clientY === e.clientY
          ? s
          : { ...s, clientX: e.clientX, clientY: e.clientY, active: true },
      );
    };

    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
      setState((s) => ({ ...s, active: false }));
    };

    const tick = (t: number) => {
      const c = current.current;
      const g = target.current;
      c.x += (g.x - c.x) * damping;
      c.y += (g.y - c.y) * damping;

      // Push a render at most ~10fps; the 3D layer reads the ref directly.
      if (t - lastPush > 100) {
        lastPush = t;
        setState((s) =>
          Math.abs(s.x - c.x) < 0.002 && Math.abs(s.y - c.y) < 0.002
            ? s
            : { ...s, x: c.x, y: c.y },
        );
      }
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [damping]);

  return { state, current };
}

/** Magnetises an element toward the pointer while it hovers. */
export function useMagnetic<T extends HTMLElement>(strength = 10, radius = 84) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const mx = r.left + r.width / 2;
      const my = r.top + r.height / 2;
      const dx = e.clientX - mx;
      const dy = e.clientY - my;
      const dist = Math.hypot(dx, dy);
      if (dist < Math.max(r.width, r.height) / 2 + radius) {
        active = true;
        const falloff = Math.min(1, dist / (radius + r.width / 2));
        tx = (dx / (r.width / 2 + radius)) * strength * (1 - falloff * 0.35);
        ty = (dy / (r.height / 2 + radius)) * strength * (1 - falloff * 0.35);
      } else if (active) {
        active = false;
        tx = 0;
        ty = 0;
      }
    };

    const loop = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      if (Math.abs(cx) < 0.01 && Math.abs(cy) < 0.01 && !active) {
        el.style.transform = "";
      } else {
        el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [strength, radius]);

  return ref;
}
