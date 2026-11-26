import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig, type QualityTier } from "../config/sceneConfig";
import { siteContent } from "../config/siteContent";
import "./map-canvas.css";

type Location = (typeof siteContent.welcome.locations)[number];

/* ==========================================================================
   LANDMASS — coastal peninsular polygon of Leonida + shallow shelf.
   ========================================================================== */

const LANDMASS: [number, number][] = [
  [-0.72, 0.62],
  [-0.4, 0.78],
  [-0.06, 0.72],
  [0.3, 0.8],
  [0.62, 0.66],
  [0.78, 0.4],
  [0.62, 0.2],
  [0.74, 0.02],
  [0.5, -0.14],
  [0.3, -0.34],
  [0.1, -0.52],
  [-0.06, -0.74],
  [-0.24, -0.9],
  [-0.34, -0.68],
  [-0.52, -0.46],
  [-0.66, -0.22],
  [-0.82, 0.02],
  [-0.78, 0.28],
  [-0.86, 0.46],
];

function Landmass() {
  const { landGeo, shelfGeo } = useMemo(() => {
    const buildShape = (scale = 1) => {
      const shape = new THREE.Shape();
      LANDMASS.forEach(([x, y], i) => {
        const px = x * sceneConfig.map.extent.x * scale;
        const py = y * sceneConfig.map.extent.z * scale;
        if (i === 0) shape.moveTo(px, py);
        else shape.lineTo(px, py);
      });
      shape.closePath();
      return shape;
    };

    const g = new THREE.ExtrudeGeometry(buildShape(1), {
      depth: sceneConfig.map.landHeight,
      bevelEnabled: true,
      bevelSize: 0.16,
      bevelThickness: 0.1,
      bevelSegments: 2,
      curveSegments: 1,
    });
    g.rotateX(-Math.PI / 2);
    g.center();
    g.computeVertexNormals();

    const s = new THREE.ExtrudeGeometry(buildShape(1.09), {
      depth: 0.14,
      bevelEnabled: false,
      curveSegments: 1,
    });
    s.rotateX(-Math.PI / 2);
    s.center();
    return { landGeo: g, shelfGeo: s };
  }, []);

  return (
    <group>
      <mesh geometry={shelfGeo} position={[0, -0.38, 0]}>
        <meshStandardMaterial
          color="#1a4e5a"
          roughness={0.85}
          metalness={0.1}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh geometry={landGeo}>
        <meshStandardMaterial color="#181720" roughness={0.88} metalness={0.12} />
      </mesh>
    </group>
  );
}

function MapGrid() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(50, 34, "#62b6c4", "#3b6573");
    const mat = g.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = 0.14;
    mat.depthWrite = false;
    g.position.y = -0.45;
    return g;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.46, 0]}>
        <planeGeometry args={[86, 86]} />
        <meshBasicMaterial color="#071117" />
      </mesh>
      <primitive object={grid} />
    </group>
  );
}

function Route() {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segs = 160;
    for (let i = 0; i <= segs; i += 1) {
      const t = i / segs;
      const x = THREE.MathUtils.lerp(-11, 6, t) + Math.sin(t * Math.PI * 2.4) * 2.6;
      const z = THREE.MathUtils.lerp(-8, 12, t) + Math.cos(t * Math.PI * 1.8) * 2.2;
      pts.push(new THREE.Vector3(x, sceneConfig.map.landHeight * 0.36, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 120, sceneConfig.map.route.radius, 5, false);
  }, []);

  return (
    <mesh geometry={geo}>
      <meshBasicMaterial color="#ffa948" transparent opacity={0.62} />
    </mesh>
  );
}

function Marker({
  location,
  active,
  hovered,
  onHover,
  onSelect,
}: {
  location: Location;
  active: boolean;
  hovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const lift = useRef(0);
  const cfg = sceneConfig.map.marker;

  const world = useMemo(() => {
    const x = (location.x - 0.5) * 2 * sceneConfig.map.extent.x * 0.92;
    const z = (location.y - 0.5) * 2 * sceneConfig.map.extent.z * 0.92;
    return { x, z };
  }, [location.x, location.y]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const target = active ? 1 : hovered ? 0.7 : 0;
    lift.current += (target - lift.current) * Math.min(1, delta * 8);
    g.position.y = sceneConfig.map.landHeight * 0.36 + lift.current * 0.65;
    const s = 1 + lift.current * 0.58;
    g.scale.setScalar(s);

    if (ring.current) {
      const t = clock.getElapsedTime();
      const pulse = active ? 1 + Math.sin(t * 3.2) * 0.16 : 1;
      ring.current.scale.setScalar(pulse * (1 + lift.current * 0.38));
      const mat = ring.current.material as THREE.MeshBasicMaterial;
      mat.opacity = active ? 0.78 : hovered ? 0.45 : 0.22;
    }
  });

  const pinColor = active ? location.accent : hovered ? "#fff1dc" : "#c7baaa";

  return (
    <group
      ref={group}
      position={[world.x, cfg.height / 2, world.z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(location.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(location.id);
      }}
    >
      <mesh>
        <cylinderGeometry args={[cfg.radius, cfg.radius * 1.5, cfg.height, 6]} />
        <meshStandardMaterial color={pinColor} roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[0, cfg.height / 2 + 0.06, 0]}>
        <sphereGeometry args={[cfg.radius * 1.15, 12, 10]} />
        <meshBasicMaterial color={active ? location.accent : "#fff1dc"} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, -cfg.height / 2 + 0.02, 0]}>
        <ringGeometry args={[cfg.ringRadius, cfg.ringRadius * 1.55, 32]} />
        <meshBasicMaterial
          color={active ? location.accent : "#fff1dc"}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      {active ? (
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.025, 0.72, 3.0, 10, 1, true]} />
          <meshBasicMaterial
            color={location.accent}
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ) : null}
    </group>
  );
}

/* ==========================================================================
   ORBIT + LOCATION CAMERA TRANSITION RIG
   Smoothly flies to the active region's yaw/pitch whenever selected, while
   remaining freely draggable by pointer at any time.
   ========================================================================== */

function MapRig({
  drag,
  idleSpin,
  activeLocation,
  focusNonce,
}: {
  drag: React.RefObject<{ yaw: number; pitch: number; dragging: boolean }>;
  idleSpin: boolean;
  activeLocation: Location;
  focusNonce: number;
}) {
  const { camera } = useThree();
  const state = useRef({ yaw: activeLocation.cameraYaw, pitch: activeLocation.cameraPitch });
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const desiredLook = useRef(new THREE.Vector3(0, 0, 0));
  const idle = useRef(0);

  // Trigger camera transition whenever active region or focus reset changes
  useEffect(() => {
    const d = drag.current;
    if (!d) return;
    d.yaw = activeLocation.cameraYaw;
    d.pitch = activeLocation.cameraPitch;
    idle.current = 0;

    // Subtle look target shift toward the selected marker
    const lx = (activeLocation.x - 0.5) * sceneConfig.map.extent.x * 0.45;
    const lz = (activeLocation.y - 0.5) * sceneConfig.map.extent.z * 0.45;
    desiredLook.current.set(lx, 0, lz);
  }, [activeLocation, focusNonce, drag]);

  useFrame((_, delta) => {
    const d = drag.current ?? { yaw: 0, pitch: 0, dragging: false };
    const target = state.current;
    const step = Math.min(1, delta * 4.5);

    target.yaw += (d.yaw - target.yaw) * step;
    target.pitch += (d.pitch - target.pitch) * step;
    lookTarget.current.lerp(desiredLook.current, step);

    if (idleSpin && !d.dragging) {
      idle.current += delta * sceneConfig.map.orbit.autoSpin * 0.25;
    }

    const yaw = target.yaw + idle.current;
    const pitch = Math.max(
      -sceneConfig.map.orbit.maxPitch,
      Math.min(sceneConfig.map.orbit.maxPitch, target.pitch),
    );

    const r = 24.5;
    camera.position.set(
      lookTarget.current.x + Math.sin(yaw) * r * 0.85,
      17.5 + pitch * 11,
      lookTarget.current.z + Math.cos(yaw) * r * 0.85,
    );
    camera.lookAt(lookTarget.current);
  });

  return null;
}

export function LeonidaMap({
  tier,
  activeId,
  focusNonce = 0,
  onSelect,
  reducedMotion,
}: {
  tier: QualityTier;
  activeId: string;
  focusNonce?: number;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const drag = useRef({ yaw: 0.34, pitch: 0.16, dragging: false });
  const host = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const spin = !reducedMotion;

  const activeLocation =
    siteContent.welcome.locations.find((l) => l.id === activeId) ??
    siteContent.welcome.locations[0];

  useEffect(() => {
    const el = host.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      setHasMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          setVisible(e.isIntersecting);
          if (e.isIntersecting) setHasMounted(true);
        }
      },
      { rootMargin: "650px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = host.current;
    const s = drag.current;
    if (!el || !s) return;

    let active = false;
    let moved = 0;
    let last = { x: 0, y: 0 };

    const down = (e: PointerEvent) => {
      active = true;
      moved = 0;
      s.dragging = true;
      last = { x: e.clientX, y: e.clientY };
    };

    const move = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      moved += Math.abs(dx) + Math.abs(dy);
      s.yaw += dx * 0.006;
      s.pitch += dy * 0.003;
      if (moved > 8) el.classList.add("is-dragging");
    };

    const up = () => {
      active = false;
      s.dragging = false;
      el.classList.remove("is-dragging");
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      className="map-canvas"
      ref={host}
      role="group"
      aria-label={siteContent.welcome.mapAriaLabel}
    >
      {hasMounted ? (
        <Canvas
          dpr={[1, sceneConfig.quality[tier].dprMax]}
          shadows={false}
          frameloop={!visible || reducedMotion ? "demand" : "always"}
          camera={{
            fov: sceneConfig.map.camera.fov,
            near: 0.1,
            far: 140,
            position: [0, sceneConfig.map.camera.position.y, sceneConfig.map.camera.position.z],
          }}
          gl={{ antialias: sceneConfig.quality[tier].antialias, alpha: false }}
          onCreated={() => setReady(true)}
          style={{ opacity: ready ? 1 : 0, transition: "opacity 600ms var(--ease-out)" }}
        >
          <color attach="background" args={["#071117"]} />
          <fog attach="fog" args={["#071117", 28, 66]} />
          <ambientLight intensity={0.65} color="#c5b4d4" />
          <directionalLight position={[10, 18, 6]} intensity={2.4} color="#ffd5a6" />
          <directionalLight position={[-10, 6, -8]} intensity={1.1} color="#62b6c4" />
          <Suspense fallback={null}>
            <group rotation={[0, -0.35, 0]}>
              <Landmass />
              <Route />
              {siteContent.welcome.locations.map((loc: Location) => (
                <Marker
                  key={loc.id}
                  location={loc}
                  active={activeId === loc.id}
                  hovered={hovered === loc.id}
                  onHover={setHovered}
                  onSelect={onSelect}
                />
              ))}
            </group>
            <MapGrid />
            <MapRig
              drag={drag}
              idleSpin={spin}
              activeLocation={activeLocation}
              focusNonce={focusNonce}
            />
          </Suspense>
        </Canvas>
      ) : null}

      <div className="map-canvas__hint" aria-hidden="true">
        <span className="map-canvas__hint-line" />
      </div>
    </div>
  );
}
