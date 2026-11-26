import { useEffect, useState } from "react";

/**
 * Fixed film-grain + vignette overlays. Pure CSS/SVG, no canvas cost.
 * Opacity comes from the animation config so it can be tuned or killed.
 */
export function Atmosphere() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(!reduced.matches || coarse.matches);
    update();
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);

  return (
    <>
      <div className="vignette" aria-hidden="true" />
      {enabled ? <div className="grain" aria-hidden="true" /> : null}
    </>
  );
}
