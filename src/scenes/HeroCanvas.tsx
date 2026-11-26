import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { sceneConfig, type QualityTier } from "../config/sceneConfig";
import { HeroWorld } from "./HeroScene";
import { HeroFallback } from "./HeroFallback";
import "./hero-canvas.css";

const TIERS: QualityTier[] = ["high", "medium", "low"];

function toTier(t: string): QualityTier {
  return (TIERS as string[]).includes(t) ? (t as QualityTier) : "medium";
}

export function HeroCanvas({
  tier,
  reducedMotion,
  enabled = true,
}: {
  tier: string;
  reducedMotion: boolean;
  enabled?: boolean;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollRef = useRef({ value: 0 });
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const q = sceneConfig.quality[toTier(tier)];

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const target = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const tick = () => {
      const p = pointer.current;
      p.x += (target.x - p.x) * 0.06;
      p.y += (target.y - p.y) * 0.06;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setVisible(e.isIntersecting);
      },
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = document.getElementById("hero");
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const h = r.height || 1;
      scrollRef.current.value = Math.min(1, Math.max(0, -r.top / h));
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

  if (!enabled) {
    return <HeroFallback />;
  }

  return (
    <div className="hero-canvas" ref={host} aria-hidden="true">
      <Canvas
        gl={{
          antialias: q.antialias,
          powerPreference: sceneConfig.renderer.powerPreference,
          alpha: false,
          stencil: false,
          depth: true,
        }}
        dpr={[1, q.dprMax]}
        shadows={false}
        frameloop={reducedMotion || !visible ? "demand" : "always"}
        camera={{
          fov: sceneConfig.camera.fov,
          near: sceneConfig.camera.near,
          far: sceneConfig.camera.far,
          position: [
            sceneConfig.camera.path.start.x,
            sceneConfig.camera.path.start.y,
            sceneConfig.camera.path.start.z,
          ],
        }}
        onCreated={() => setReady(true)}
        style={{ opacity: ready ? 1 : 0, transition: "opacity 700ms var(--ease-out)" }}
      >
        <color attach="background" args={["#0b0a14"]} />
        <Suspense fallback={null}>
          <HeroWorld
            pointer={pointer}
            scrollRef={scrollRef.current}
            tier={toTier(tier)}
            still={reducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

