import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig, type QualityTier } from "../config/sceneConfig";

export type CarCameraPreset = "three-quarter" | "door-hinge" | "rear-deck" | "profile";

const PRESET_YAW: Record<CarCameraPreset, number> = {
  "three-quarter": 0.65,
  "door-hinge": 1.15,
  "rear-deck": 2.65,
  profile: 1.57,
};

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Tire */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.36, 0.36, 0.28, 24]} />
        <meshStandardMaterial color="#121216" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* Rim */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.295, 16]} />
        <meshStandardMaterial color="#d8c38a" roughness={0.32} metalness={0.85} />
      </mesh>
      {/* Hub */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.305, 12]} />
        <meshStandardMaterial color="#0b0b0f" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  );
}

function ScissorDoor({
  side,
  open,
  onToggle,
}: {
  side: "left" | "right";
  open: boolean;
  onToggle: () => void;
}) {
  const pivotRef = useRef<THREE.Group>(null);
  const angle = useRef(0);
  const dir = side === "left" ? -1 : 1;

  useFrame((_, delta) => {
    const target = open ? 1 : 0;
    angle.current += (target - angle.current) * Math.min(1, delta * 5.5);
    if (pivotRef.current) {
      // Hinge upward and slightly outward like a true Lamborghini-style scissor door
      pivotRef.current.rotation.x = -angle.current * 0.92;
      pivotRef.current.rotation.z = dir * angle.current * 0.24;
    }
  });

  const xPos = dir * 0.96;

  return (
    <group
      ref={pivotRef}
      position={[xPos, 0.42, -0.58]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      {/* Lower door panel */}
      <mesh position={[0, 0.06, 0.56]}>
        <boxGeometry args={[0.1, 0.42, 1.18]} />
        <meshPhysicalMaterial
          color="#f2a922"
          roughness={0.22}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.14}
        />
      </mesh>
      {/* Side intake accent */}
      <mesh position={[dir * 0.045, 0.04, 0.92]}>
        <boxGeometry args={[0.04, 0.24, 0.36]} />
        <meshStandardMaterial color="#121118" roughness={0.7} />
      </mesh>
      {/* Upper window glass frame */}
      <mesh position={[-dir * 0.06, 0.36, 0.52]} rotation={[0, 0, -dir * 0.28]}>
        <boxGeometry args={[0.05, 0.28, 0.96]} />
        <meshPhysicalMaterial
          color="#161d28"
          roughness={0.08}
          metalness={0.2}
          transparent
          opacity={0.76}
          clearcoat={1}
        />
      </mesh>
      {/* Wing mirror */}
      <mesh position={[dir * 0.12, 0.28, 0.14]}>
        <boxGeometry args={[0.16, 0.08, 0.12]} />
        <meshStandardMaterial color="#f2a922" roughness={0.3} metalness={0.35} />
      </mesh>
    </group>
  );
}

function SupercarModel({
  doorsOpen,
  onToggleDoors,
  drag,
  preset,
  presetNonce,
  autoSpin,
}: {
  doorsOpen: boolean;
  onToggleDoors: () => void;
  drag: React.RefObject<{ yaw: number; vel: number; dragging: boolean }>;
  preset: CarCameraPreset;
  presetNonce: number;
  autoSpin: boolean;
}) {
  const carRef = useRef<THREE.Group>(null);
  const yaw = useRef(PRESET_YAW[preset]);
  const targetYaw = useRef<number | null>(null);

  useEffect(() => {
    targetYaw.current = PRESET_YAW[preset];
  }, [preset, presetNonce]);

  useFrame((_, delta) => {
    const g = carRef.current;
    const d = drag.current;
    if (!g || !d) return;

    if (d.dragging) {
      targetYaw.current = null;
      yaw.current = d.yaw;
    } else if (targetYaw.current !== null) {
      const diff = targetYaw.current - yaw.current;
      yaw.current += diff * Math.min(1, delta * 5.5);
      d.yaw = yaw.current;
      if (Math.abs(diff) < 0.005) targetYaw.current = null;
    } else {
      if (Math.abs(d.vel) > 0.0005) {
        d.yaw += d.vel;
        d.vel *= 0.92;
      } else if (autoSpin) {
        d.yaw += delta * 0.16;
      }
      yaw.current = d.yaw;
    }

    g.rotation.y = yaw.current;
  });

  const bodyMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f2a922",
        roughness: 0.22,
        metalness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      }),
    [],
  );

  return (
    <group ref={carRef} position={[0, -0.22, 0]}>
      {/* Lower carbon splitter */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.94, 0.12, 4.35]} />
        <meshStandardMaterial color="#121218" roughness={0.65} metalness={0.35} />
      </mesh>

      {/* Main wedge body */}
      <mesh position={[0, 0.42, 0.08]} material={bodyMat}>
        <boxGeometry args={[1.88, 0.34, 4.18]} />
      </mesh>

      {/* Sloped front hood */}
      <mesh position={[0, 0.44, -1.28]} rotation={[0.14, 0, 0]} material={bodyMat}>
        <boxGeometry args={[1.78, 0.24, 1.56]} />
      </mesh>

      {/* Cockpit roof & pillars */}
      <mesh position={[0, 0.88, 0.12]} material={bodyMat}>
        <boxGeometry args={[1.38, 0.1, 1.38]} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 0.72, -0.62]} rotation={[-0.78, 0, 0]}>
        <boxGeometry args={[1.42, 0.08, 1.05]} />
        <meshPhysicalMaterial color="#161f2b" roughness={0.08} metalness={0.25} clearcoat={1} />
      </mesh>

      {/* Rear engine deck + louvers */}
      <mesh position={[0, 0.64, 1.24]} rotation={[-0.14, 0, 0]} material={bodyMat}>
        <boxGeometry args={[1.66, 0.2, 1.48]} />
      </mesh>
      {[-0.45, -0.2, 0.05, 0.3].map((zOff, i) => (
        <mesh key={i} position={[0, 0.76 + i * 0.02, 1.08 + zOff]}>
          <boxGeometry args={[1.05, 0.04, 0.14]} />
          <meshStandardMaterial color="#121218" roughness={0.5} />
        </mesh>
      ))}

      {/* Rear spoiler blade */}
      <mesh position={[0, 0.82, 1.98]}>
        <boxGeometry args={[1.76, 0.05, 0.28]} />
        <meshStandardMaterial color="#15151c" roughness={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[-0.55, 0.7, 1.94]}>
        <boxGeometry args={[0.06, 0.22, 0.12]} />
        <meshStandardMaterial color="#15151c" />
      </mesh>
      <mesh position={[0.55, 0.7, 1.94]}>
        <boxGeometry args={[0.06, 0.22, 0.12]} />
        <meshStandardMaterial color="#15151c" />
      </mesh>

      {/* Headlights (warm cream/white) */}
      <mesh position={[-0.64, 0.44, -2.02]}>
        <boxGeometry args={[0.36, 0.09, 0.1]} />
        <meshBasicMaterial color="#fff1dc" />
      </mesh>
      <mesh position={[0.64, 0.44, -2.02]}>
        <boxGeometry args={[0.36, 0.09, 0.1]} />
        <meshBasicMaterial color="#fff1dc" />
      </mesh>

      {/* Rear LED taillight bar (coral-crimson) */}
      <mesh position={[0, 0.56, 2.15]}>
        <boxGeometry args={[1.66, 0.07, 0.06]} />
        <meshBasicMaterial color="#f74a66" />
      </mesh>

      {/* Interior dark bucket seats visible when scissor doors lift */}
      <mesh position={[-0.36, 0.54, 0.08]}>
        <boxGeometry args={[0.42, 0.45, 0.48]} />
        <meshStandardMaterial color="#2a161d" roughness={0.85} />
      </mesh>
      <mesh position={[0.36, 0.54, 0.08]}>
        <boxGeometry args={[0.42, 0.45, 0.48]} />
        <meshStandardMaterial color="#2a161d" roughness={0.85} />
      </mesh>

      {/* Hinged Scissor Doors */}
      <ScissorDoor side="left" open={doorsOpen} onToggle={onToggleDoors} />
      <ScissorDoor side="right" open={doorsOpen} onToggle={onToggleDoors} />

      {/* Four wheels */}
      <Wheel position={[-0.92, 0.36, -1.28]} />
      <Wheel position={[0.92, 0.36, -1.28]} />
      <Wheel position={[-0.94, 0.36, 1.28]} />
      <Wheel position={[0.94, 0.36, 1.28]} />
    </group>
  );
}

function StudioFloor() {
  const ring = useMemo(() => {
    const g = new THREE.RingGeometry(2.65, 2.72, 64);
    return g;
  }, []);

  return (
    <group position={[0, -0.22, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[6.5, 48]} />
        <meshStandardMaterial color="#0b0b11" roughness={0.82} metalness={0.2} />
      </mesh>
      <mesh geometry={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <meshBasicMaterial color="#ffa948" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function VehicleCanvas({
  tier,
  doorsOpen,
  onToggleDoors,
  preset,
  presetNonce,
  stepNonce,
  stepDelta,
  reducedMotion,
}: {
  tier: QualityTier;
  doorsOpen: boolean;
  onToggleDoors: () => void;
  preset: CarCameraPreset;
  presetNonce: number;
  stepNonce: number;
  stepDelta: number;
  reducedMotion: boolean;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ yaw: PRESET_YAW[preset], vel: 0, dragging: false });
  const [visible, setVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (stepNonce > 0) {
      drag.current.yaw += stepDelta;
      drag.current.vel = 0;
    }
  }, [stepNonce, stepDelta]);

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
    if (!el) return;
    let active = false;
    let lastX = 0;

    const down = (e: PointerEvent) => {
      active = true;
      drag.current.dragging = true;
      drag.current.vel = 0;
      lastX = e.clientX;
      el.classList.add("is-dragging");
    };
    const move = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const delta = dx * 0.012;
      drag.current.yaw += delta;
      drag.current.vel = delta * 0.55;
    };
    const up = () => {
      active = false;
      drag.current.dragging = false;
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
      className="vehicle-canvas"
      ref={host}
      role="img"
      aria-label="Interactive 3D yellow scissor-door supercar study. Drag or use arrow buttons to rotate and toggle doors."
    >
      {hasMounted ? (
        <Canvas
          dpr={[1, sceneConfig.quality[tier].dprMax]}
          frameloop={!visible || reducedMotion ? "demand" : "always"}
          camera={{ fov: 38, near: 0.1, far: 40, position: [0, 1.75, 5.2] }}
          gl={{ antialias: sceneConfig.quality[tier].antialias, alpha: false }}
          onCreated={({ camera }) => {
            camera.lookAt(0, 0.3, 0);
            setReady(true);
          }}
          style={{ opacity: ready ? 1 : 0, transition: "opacity 500ms var(--ease-out)" }}
        >
          <color attach="background" args={["#08080e"]} />
          <ambientLight intensity={0.6} color="#dcd2e8" />
          <directionalLight position={[5, 8, 5]} intensity={2.6} color="#fff1dc" />
          <directionalLight position={[-6, 3, -4]} intensity={1.5} color="#62b6c4" />
          <directionalLight position={[0, 2, 6]} intensity={1.1} color="#ff885f" />
          <Suspense fallback={null}>
            <StudioFloor />
            <SupercarModel
              doorsOpen={doorsOpen}
              onToggleDoors={onToggleDoors}
              drag={drag}
              preset={preset}
              presetNonce={presetNonce}
              autoSpin={!reducedMotion}
            />
          </Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}
