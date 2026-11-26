import { useMemo, useRef, useLayoutEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneConfig } from "../config/sceneConfig";
import { heroScroll } from "../animations/scrollAnimations";

/* ==========================================================================
   PROCEDURAL SUNSET SKY — exact 6-stop LEO-003 ramp on a sphere shader.
   Zero texture fetch, infinite resolution.
   ========================================================================== */

function SunsetSkyDome() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          uSunPos: { value: new THREE.Vector3(6.5, 7.2, -102).normalize() },
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vDir;
          uniform vec3 uSunPos;

          void main() {
            float h = clamp(vDir.y * 1.45 + 0.08, 0.0, 1.0);

            vec3 cNight    = vec3(0.047, 0.051, 0.106); // #0C0D1B deep night
            vec3 cBlue     = vec3(0.298, 0.373, 0.792); // #4C5FCA dusk blue
            vec3 cOrchid   = vec3(0.506, 0.239, 0.733); // #813DBB orchid
            vec3 cFlamingo = vec3(0.800, 0.275, 0.627); // #CC46A0 flamingo
            vec3 cCoral    = vec3(0.969, 0.400, 0.522); // #F76685 coral
            vec3 cAmber    = vec3(1.000, 0.663, 0.282); // #FFA948 amber

            vec3 col = mix(cAmber, cCoral, smoothstep(0.0, 0.14, h));
            col = mix(col, cFlamingo, smoothstep(0.12, 0.28, h));
            col = mix(col, cOrchid, smoothstep(0.26, 0.45, h));
            col = mix(col, cBlue, smoothstep(0.42, 0.66, h));
            col = mix(col, cNight, smoothstep(0.62, 0.95, h));

            float sunDot = max(dot(normalize(vDir), uSunPos), 0.0);
            col += vec3(1.0, 0.54, 0.32) * pow(sunDot, 10.0) * 0.36;
            col += vec3(1.0, 0.85, 0.65) * pow(sunDot, 48.0) * 0.42;

            // Keep lower hemisphere near-black so road/ground read clearly
            col *= smoothstep(-0.08, 0.04, vDir.y);

            gl_FragColor = vec4(col * 0.62, 1.0);
          }
        `,
      }),
    [],
  );

  return (
    <mesh material={mat}>
      <sphereGeometry args={[190, 32, 20]} />
    </mesh>
  );
}

/* ==========================================================================
   PALMS — instanced curved silhouettes + fanned tropical fronds.
   ========================================================================== */

interface PalmSpec {
  x: number;
  z: number;
  height: number;
  lean: number;
  spin: number;
  scale: number;
}

function usePalmSpecs(count: number) {
  return useMemo<PalmSpec[]>(() => {
    const cfg = sceneConfig.hero.palms;
    const specs: PalmSpec[] = [];
    let seed = 20260714;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    let guard = 0;
    while (specs.length < count && guard < count * 8) {
      guard += 1;
      const x = (rand() - 0.5) * cfg.spreadX;
      const z = 18 - rand() * cfg.spreadZ;
      if (Math.abs(x + Math.sin(z * 0.07) * 3.4) < cfg.roadClearance) continue;
      // Keep coastal water channel on far right mostly open
      if (x > 13 && z < -8) continue;
      specs.push({
        x,
        z,
        height: cfg.heightMin + rand() * (cfg.heightMax - cfg.heightMin),
        lean: (rand() - 0.5) * 0.34,
        spin: rand() * Math.PI * 2,
        scale: 0.85 + rand() * 0.42,
      });
    }
    return specs;
  }, [count]);
}

function Palms({ count, sway }: { count: number; sway: boolean }) {
  const specs = usePalmSpecs(count);
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const frondRef = useRef<THREE.InstancedMesh>(null);
  const fronds = sceneConfig.hero.palms.fronds;

  useLayoutEffect(() => {
    const trunk = trunkRef.current;
    const leaf = frondRef.current;
    if (!trunk || !leaf) return;

    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const pos = new THREE.Vector3();
    const scl = new THREE.Vector3();

    let leafIndex = 0;

    specs.forEach((p, i) => {
      const h = p.height;
      e.set(p.lean * 0.32, p.spin, p.lean);
      q.setFromEuler(e);
      pos.set(p.x + p.lean * h * 0.16, h / 2, p.z);
      scl.set(p.scale * 0.55, h, p.scale * 0.55);
      m.compose(pos, q, scl);
      trunk.setMatrixAt(i, m);

      const crownX = p.x + p.lean * h * 0.16;
      const crownY = h * 0.98;
      for (let f = 0; f < fronds; f += 1) {
        const a = (f / fronds) * Math.PI * 2 + p.spin;
        e.set(-0.48, a, -0.15);
        q.setFromEuler(e);
        pos.set(crownX + Math.cos(a) * 0.6, crownY, p.z + Math.sin(a) * 0.6);
        scl.set(1.65 * p.scale, 0.05, 0.46 * p.scale);
        m.compose(pos, q, scl);
        leaf.setMatrixAt(leafIndex, m);
        leafIndex += 1;
      }
    });

    trunk.count = specs.length;
    leaf.count = leafIndex;
    trunk.instanceMatrix.needsUpdate = true;
    leaf.instanceMatrix.needsUpdate = true;
    trunk.computeBoundingSphere();
    leaf.computeBoundingSphere();
  }, [specs, fronds]);

  useFrame(({ clock }) => {
    if (!sway) return;
    const t = clock.getElapsedTime();
    const amp = sceneConfig.hero.palms.swayAmplitude;
    const spd = sceneConfig.hero.palms.swaySpeed;
    const g = Math.sin(t * spd) * amp;
    if (frondRef.current) frondRef.current.rotation.z = g;
    if (trunkRef.current) trunkRef.current.rotation.z = g * 0.35;
  });

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, specs.length]} frustumCulled>
        <cylinderGeometry args={[0.07, 0.14, 1, 5, 1]} />
        <meshStandardMaterial color="#121019" roughness={0.95} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={frondRef} args={[undefined, undefined, specs.length * fronds]} frustumCulled>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#162119" roughness={0.92} metalness={0.02} />
      </instancedMesh>
    </group>
  );
}

/* ==========================================================================
   SKYLINE — Vice City towers + warm sunset/neon window strips.
   ========================================================================== */

function Skyline({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const winWarmRef = useRef<THREE.InstancedMesh>(null);
  const winCoolRef = useRef<THREE.InstancedMesh>(null);

  const { blocks, warmWindows, coolWindows } = useMemo(() => {
    const cfg = sceneConfig.hero.skyline;
    let seed = 77123;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };

    const blocks: { x: number; z: number; h: number; w: number; d: number; rot: number }[] = [];
    const warmWindows: { x: number; y: number; z: number; w: number; h: number }[] = [];
    const coolWindows: { x: number; y: number; z: number; w: number; h: number }[] = [];

    for (let i = 0; i < count; i += 1) {
      const t = i / Math.max(1, count - 1);
      const x = (t - 0.38) * cfg.spreadX + (rand() - 0.5) * 6.5;
      const z = cfg.zMin + rand() * (cfg.zMax - cfg.zMin);
      const h = cfg.minHeight + Math.pow(rand(), 1.55) * (cfg.maxHeight - cfg.minHeight);
      const w = cfg.widthMin + rand() * (cfg.widthMax - cfg.widthMin);
      const d = cfg.widthMin + rand() * (cfg.widthMax - cfg.widthMin);
      const rot = (rand() - 0.5) * 0.28;
      blocks.push({ x, z, h, w, d, rot });

      if (rand() < cfg.windowDensity + 0.15) {
        const rows = Math.max(2, Math.floor(h / 2.8));
        for (let r = 1; r < rows; r += 1) {
          if (rand() < 0.4) continue;
          const target = rand() < 0.65 ? warmWindows : coolWindows;
          target.push({
            x: x + (rand() - 0.5) * w * 0.58,
            y: (r / rows) * h,
            z: z + d / 2 + 0.03,
            w: 0.22 + rand() * 0.28,
            h: 0.1 + rand() * 0.12,
          });
        }
      }
    }
    return { blocks, warmWindows, coolWindows };
  }, [count]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const pos = new THREE.Vector3();
    const scl = new THREE.Vector3();

    blocks.forEach((b, i) => {
      e.set(0, b.rot, 0);
      q.setFromEuler(e);
      pos.set(b.x, b.h / 2, b.z);
      scl.set(b.w, b.h, b.d);
      m.compose(pos, q, scl);
      mesh.setMatrixAt(i, m);
    });
    mesh.count = blocks.length;
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [blocks]);

  useLayoutEffect(() => {
    const populate = (mesh: THREE.InstancedMesh | null, list: typeof warmWindows) => {
      if (!mesh) return;
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const pos = new THREE.Vector3();
      const scl = new THREE.Vector3();
      list.forEach((w, i) => {
        pos.set(w.x, w.y, w.z);
        scl.set(w.w, w.h, 1);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
      });
      mesh.count = list.length;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    };
    populate(winWarmRef.current, warmWindows);
    populate(winCoolRef.current, coolWindows);
  }, [warmWindows, coolWindows]);

  return (
    <group>
      <instancedMesh ref={ref} args={[undefined, undefined, Math.max(1, blocks.length)]} frustumCulled>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#12111d" roughness={0.78} metalness={0.22} />
      </instancedMesh>
      <instancedMesh
        ref={winWarmRef}
        args={[undefined, undefined, Math.max(1, warmWindows.length)]}
        frustumCulled
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#ffb870" transparent opacity={0.82} toneMapped={false} />
      </instancedMesh>
      <instancedMesh
        ref={winCoolRef}
        args={[undefined, undefined, Math.max(1, coolWindows.length)]}
        frustumCulled
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#62b6c4" transparent opacity={0.68} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ==========================================================================
   COASTAL HIGHWAY — dark asphalt ribbon, cream dashed center, warm edge glow.
   ========================================================================== */

function Road() {
  const cfg = sceneConfig.hero.road;

  const { geometry, dashMatrices } = useMemo(() => {
    const segs = cfg.segments;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const centre = (t: number) => Math.sin(t * Math.PI * cfg.waveCount) * cfg.weave * (1 - t * 0.35);

    for (let i = 0; i <= segs; i += 1) {
      const t = i / segs;
      const z = 20 - t * cfg.length;
      const cx = centre(t);
      const dt = 0.004;
      const cx2 = centre(Math.min(1, t + dt));
      const z2 = 20 - Math.min(1, t + dt) * cfg.length;
      const dx = cx2 - cx;
      const dz = z2 - z;
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;

      const halfW = (cfg.width / 2) * (1 - t * 0.12);
      positions.push(cx + nx * halfW, 0.014, z + nz * halfW);
      positions.push(cx - nx * halfW, 0.014, z - nz * halfW);
      uvs.push(0, t * 12, 1, t * 12);

      if (i < segs) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const dashMatrices: THREE.Matrix4[] = [];
    const step = 1 / cfg.dashCount;
    for (let i = 0; i < cfg.dashCount; i += 1) {
      const t = i * step + step * 0.25;
      const z = 20 - t * cfg.length;
      const cx = centre(t);
      const dt2 = 0.006;
      const cx2 = centre(Math.min(1, t + dt2));
      const z2 = 20 - Math.min(1, t + dt2) * cfg.length;
      const angle = Math.atan2(cx2 - cx, z2 - z);
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, angle, 0));
      const scale = new THREE.Vector3(cfg.dashWidth, 0.02, cfg.dashLength);
      m.compose(new THREE.Vector3(cx, 0.032, z), q, scale);
      dashMatrices.push(m);
    }

    return { geometry: geo, dashMatrices };
  }, [cfg]);

  const dashRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = dashRef.current;
    if (!mesh) return;
    dashMatrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.count = dashMatrices.length;
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dashMatrices]);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#111018" roughness={0.62} metalness={0.28} />
      </mesh>
      <instancedMesh
        ref={dashRef}
        args={[undefined, undefined, Math.max(1, dashMatrices.length)]}
        frustumCulled
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#fff1dc" transparent opacity={0.85} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ==========================================================================
   COASTAL WATER — shimmering turquoise bay flanking the causeway.
   ========================================================================== */

function CoastalBay({ animate }: { animate: boolean }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform float uTime;

          void main() {
            float wave = sin(vUv.y * 85.0 + uTime * 1.4) * 0.5 + 0.5;
            float ripple = sin(vUv.x * 40.0 - uTime * 0.9) * 0.5 + 0.5;
            vec3 deep = vec3(0.03, 0.07, 0.11);
            vec3 teal = vec3(0.24, 0.62, 0.70);
            vec3 sunsetReflect = vec3(0.95, 0.45, 0.48);

            float horizon = smoothstep(0.15, 0.95, vUv.y);
            vec3 col = mix(deep, teal * 0.42, horizon * (0.35 + wave * 0.35));
            col += sunsetReflect * pow(wave * ripple, 3.0) * horizon * 0.25;
            gl_FragColor = vec4(col, 0.88);
          }
        `,
      }),
    [],
  );

  useFrame(({ clock }) => {
    if (!animate) return;
    mat.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <mesh position={[34, 0.008, -46]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
      <planeGeometry args={[52, 175]} />
    </mesh>
  );
}

/* ==========================================================================
   HORIZON DISC — warm sunset sun behind the skyline.
   ========================================================================== */

function HorizonDisc() {
  const cfg = sceneConfig.hero.disc;
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.06) * 0.04;
  });

  const rings = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        radius: cfg.radius * (0.32 + (i / 8) * 0.68),
        opacity: 0.05 + i * 0.015,
      })),
    [cfg.radius],
  );

  return (
    <group ref={group} position={[cfg.position.x, cfg.position.y, cfg.position.z]}>
      <mesh>
        <circleGeometry args={[cfg.radius * 0.76, 64]} />
        <meshBasicMaterial color="#ff9357" transparent opacity={0.22} fog={false} />
      </mesh>
      <mesh>
        <circleGeometry args={[cfg.radius * 0.48, 64]} />
        <meshBasicMaterial color="#ffd59e" transparent opacity={0.28} fog={false} />
      </mesh>
      {rings.map((r, i) => (
        <mesh key={i} position={[0, 0, i * 0.001]}>
          <ringGeometry args={[r.radius, r.radius + 0.07, 72]} />
          <meshBasicMaterial color="#fff1dc" transparent opacity={r.opacity} fog={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ==========================================================================
   PARTICLES & BIRDS
   ========================================================================== */

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const cfg = sceneConfig.particles;

  const { positions, speeds } = useMemo(() => {
    let seed = 424242;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (rand() - 0.5) * cfg.heroSpread.x;
      positions[i * 3 + 1] = rand() * cfg.heroSpread.y;
      positions[i * 3 + 2] = 16 - rand() * cfg.heroSpread.z;
      speeds[i] = 0.4 + rand() * 0.9;
    }
    return { positions, speeds };
  }, [count, cfg.heroSpread]);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const arr = pts.geometry.attributes.position.array as Float32Array;
    const rise = cfg.heroRiseSpeed;
    for (let i = 0; i < count; i += 1) {
      arr[i * 3 + 1] += delta * rise * speeds[i];
      if (arr[i * 3 + 1] > cfg.heroSpread.y) {
        arr[i * 3 + 1] = -1;
      }
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref} frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={cfg.heroSize}
        color="#ffe2ba"
        transparent
        opacity={cfg.heroOpacity}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Birds({ count }: { count: number }) {
  const cfg = sceneConfig.hero.birds;
  const group = useRef<THREE.Group>(null);

  const specs = useMemo(() => {
    let seed = 99991;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    return Array.from({ length: count }, () => ({
      angle: rand() * Math.PI * 2,
      radius: cfg.radius * (0.7 + rand() * 0.6),
      y: cfg.height + (rand() - 0.5) * 5,
      speed: cfg.speed * (0.7 + rand() * 0.8),
      size: 0.16 + rand() * 0.12,
    }));
  }, [count, cfg]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    g.children.forEach((child, i) => {
      const s = specs[i];
      if (!s) return;
      const a = s.angle + t * s.speed;
      child.position.set(
        Math.cos(a) * s.radius,
        s.y + Math.sin(t * 0.7 + i) * 0.4,
        -72 + Math.sin(a) * s.radius * 0.5,
      );
      child.rotation.z = Math.sin(t * 2.4 + i) * 0.28;
    });
  });

  return (
    <group ref={group}>
      {specs.map((s, i) => (
        <mesh key={i}>
          <planeGeometry args={[s.size * 2.2, s.size * 0.48]} />
          <meshBasicMaterial color="#ffd7be" transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function Ground() {
  const cfg = sceneConfig.hero.ground;
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(
      cfg.size,
      Math.round(cfg.size / cfg.gridCellSize),
      "#fff1dc",
      "#fff1dc",
    );
    const mat = g.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = cfg.gridOpacity;
    mat.depthWrite = false;
    g.position.y = 0.004;
    return g;
  }, [cfg]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[cfg.size, cfg.size]} />
        <meshStandardMaterial color="#07060b" roughness={1} metalness={0} />
      </mesh>
      <primitive object={grid} />
    </group>
  );
}

/* ==========================================================================
   RIG — ScrollTrigger highway dolly + fog clearing + pointer parallax.
   ========================================================================== */

const START = sceneConfig.camera.path.start;
const MID = sceneConfig.camera.path.mid;
const END = sceneConfig.camera.path.end;
const LOOK_START = sceneConfig.camera.lookAt.start;
const LOOK_END = sceneConfig.camera.lookAt.end;

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function samplePath(t: number) {
  if (t <= 0.5) {
    const k = t / 0.5;
    return { x: mix(START.x, MID.x, k), y: mix(START.y, MID.y, k), z: mix(START.z, MID.z, k) };
  }
  const k = (t - 0.5) / 0.5;
  return { x: mix(MID.x, END.x, k), y: mix(MID.y, END.y, k), z: mix(MID.z, END.z, k) };
}

export function HeroRig({
  pointer,
  scrollRef,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  scrollRef: { value: number };
}) {
  const { camera, scene, size } = useThree();
  const smoothed = useRef(0);
  const desired = useRef(new THREE.Vector3(START.x, START.y, START.z));
  const desiredLook = useRef(new THREE.Vector3(LOOK_START.x, LOOK_START.y, LOOK_START.z));
  const cur = useRef(new THREE.Vector3(START.x, START.y, START.z));
  const curLook = useRef(new THREE.Vector3(LOOK_START.x, LOOK_START.y, LOOK_START.z));

  useLayoutEffect(() => {
    camera.position.set(START.x, START.y, START.z);
    camera.lookAt(LOOK_START.x, LOOK_START.y, LOOK_START.z);
  }, [camera]);

  useFrame((_, delta) => {
    const p = pointer.current ?? { x: 0, y: 0 };
    const sc = sceneConfig.scrollCamera;
    const targetScroll = Math.max(scrollRef.value, heroScroll.value);

    const damp = Math.min(1, delta * 5);
    smoothed.current += (targetScroll - smoothed.current) * damp;
    const t = Math.min(1, Math.max(0, smoothed.current));
    const eased = t * t * (3 - 2 * t);

    // Thin atmospheric fog as you drive closer to Vice City
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = sceneConfig.fog.near + eased * 12;
      scene.fog.far = sceneConfig.fog.far + eased * sceneConfig.fog.scrollFarBoost;
    }

    const pos = samplePath(eased);
    const nx = p.x * 0.85;
    const ny = p.y * 0.35;

    desired.current.set(
      pos.x + nx,
      pos.y - ny - eased * sc.exitDolly * 0.1,
      pos.z - eased * sc.exitDolly * 0.55,
    );
    desiredLook.current.set(
      mix(LOOK_START.x, LOOK_END.x, eased),
      mix(LOOK_START.y, LOOK_END.y, eased),
      mix(LOOK_START.z, LOOK_END.z, eased),
    );

    cur.current.lerp(desired.current, 0.08);
    curLook.current.lerp(desiredLook.current, 0.09);

    camera.position.copy(cur.current);
    camera.lookAt(curLook.current);

    const wide = size.width > 820 ? 1 : 0.25;
    camera.rotation.z += p.x * 0.01 * wide;
  });

  return null;
}

function Lights() {
  const cfg = sceneConfig.lighting;
  const key = useRef<THREE.DirectionalLight>(null);

  useFrame(({ clock }) => {
    if (!key.current) return;
    const t = clock.getElapsedTime();
    const a = Math.sin(t * cfg.drift.speed) * ((cfg.drift.amplitudeDeg * Math.PI) / 180);
    key.current.position.set(
      Math.cos(a) * cfg.key.position.x - Math.sin(a) * cfg.key.position.z,
      cfg.key.position.y,
      Math.sin(a) * cfg.key.position.x + Math.cos(a) * cfg.key.position.z,
    );
  });

  return (
    <>
      <ambientLight intensity={cfg.ambient.intensity} color={cfg.ambient.color} />
      <directionalLight
        ref={key}
        position={[cfg.key.position.x, cfg.key.position.y, cfg.key.position.z]}
        intensity={cfg.key.intensity}
        color={cfg.key.color}
      />
      <directionalLight
        position={[cfg.rim.position.x, cfg.rim.position.y, cfg.rim.position.z]}
        intensity={cfg.rim.intensity}
        color={cfg.rim.color}
      />
      <directionalLight
        position={[cfg.fill.position.x, cfg.fill.position.y, cfg.fill.position.z]}
        intensity={cfg.fill.intensity}
        color={cfg.fill.color}
      />
    </>
  );
}

/* ==========================================================================
   THE HERO WORLD
   ========================================================================== */

export interface HeroWorldProps {
  pointer: React.RefObject<{ x: number; y: number }>;
  scrollRef: { value: number };
  tier: "high" | "medium" | "low";
  still?: boolean;
}

export function HeroWorld({ pointer, scrollRef, tier, still = false }: HeroWorldProps) {
  const q = sceneConfig.quality[tier];
  const palmCount = Math.max(6, Math.round(sceneConfig.hero.palms.count * q.palms));
  const skylineCount = Math.max(8, Math.round(sceneConfig.hero.skyline.count * q.skyline));
  const particleCount = Math.max(30, Math.round(sceneConfig.particles.heroCount * q.particles));

  return (
    <group>
      <fog attach="fog" args={[sceneConfig.fog.color, sceneConfig.fog.near, sceneConfig.fog.far]} />
      <SunsetSkyDome />
      <Lights />
      <Ground />
      <CoastalBay animate={!still} />
      <Road />
      <Skyline count={skylineCount} />
      <Palms count={palmCount} sway={!still} />
      <HorizonDisc />
      <Particles count={particleCount} />
      {tier !== "low" ? <Birds count={sceneConfig.hero.birds.count} /> : null}
      <HeroRig pointer={pointer} scrollRef={scrollRef} />
    </group>
  );
}
