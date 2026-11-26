import { useCallback, useEffect, useMemo, useState } from "react";
import { siteContent } from "./config/siteContent";
import { animationConfig } from "./config/animationConfig";
import { useReducedMotion, useMediaQuery } from "./hooks/useReducedMotion";
import { useQualityTier, detectWebGL } from "./hooks/useQualityTier";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useScrollTriggerCleanup } from "./animations/scrollAnimations";

import { Loader } from "./components/Loader";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Welcome } from "./components/Welcome";
import { Duo } from "./components/Duo";
import { VehiclesWildlife } from "./components/VehiclesWildlife";
import { Timeline } from "./components/Timeline";
import { LeonidaDispatch } from "./components/LeonidaDispatch";
import { HypeMeter } from "./components/HypeMeter";
import { Quiz } from "./components/Quiz";
import { FanSection } from "./components/FanSection";
import { Footer } from "./components/Footer";
import { Atmosphere } from "./components/Atmosphere";
import { ScrollRail } from "./components/ScrollRail";

const SECTION_IDS = siteContent.nav.links.map((l) => l.id);

export default function App() {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const tier = useQualityTier();
  const { scrollY } = useScrollProgress();
  const [activeId, setActiveId] = useState(SECTION_IDS[0]);
  const [booted, setBooted] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useScrollTriggerCleanup();

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const visible = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best = activeId;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const r = visible.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        }
        if (bestRatio > 0) setActiveId(best);
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, []);

  const navSolid = useMemo(
    () => scrollY > animationConfig.scroll.navSolidAt,
    [scrollY],
  );

  return (
    <>
      {!booted ? <Loader onDone={() => setBooted(true)} /> : null}

      <Atmosphere />
      <ScrollRail />
      <Navigation activeId={activeId} solid={navSolid} />

      <main id="main">
        <Hero
          tier={tier}
          webgl={webgl}
          reducedMotion={reducedMotion}
          isDesktop={isDesktop}
          onEnter={() => scrollTo("welcome")}
          onDossier={() => scrollTo("dispatch")}
        />

        <Welcome tier={tier} reducedMotion={reducedMotion} webgl={webgl} />
        <Duo />
        <VehiclesWildlife tier={tier} webgl={webgl} reducedMotion={reducedMotion} />
        <Timeline />
        <LeonidaDispatch />
        <HypeMeter />
        <Quiz />
        <FanSection />
      </main>

      <Footer />
    </>
  );
}
