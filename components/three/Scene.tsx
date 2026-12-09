"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { pointer, scrollState } from "@/lib/scroll";

const PALETTE = {
  dark: { bg: "#080c24", dust: "#b4bfff", warm: "#ffc58a", base: "#0a1050", rimA: "#6f7dff", rimB: "#ff9f6b", ring: "#ffc58a", wire: "#aab6ff" },
  light: { bg: "#eceef5", dust: "#2a33b8", warm: "#d9531e", base: "#161e78", rimA: "#4a57ff", rimB: "#ff7a45", ring: "#d9531e", wire: "#0b1030" },
};

/* ---------- Particles: a slow spiral galaxy that parts around the cursor ---------- */
const pVertex = /* glsl */ `
  uniform float uTime; uniform vec3 uMouse; uniform float uSize;
  attribute float aRand;
  varying float vRand;
  void main() {
    vec3 p = position;
    float t = uTime * 0.2;
    p.y += sin(t + p.x * 0.6 + aRand * 6.28) * 0.18;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec2 d = mv.xy - uMouse.xy;
    float push = smoothstep(2.4, 0.0, length(d));
    mv.xy += normalize(d + 1e-4) * push * 1.1;
    mv.z += push * 1.2;
    gl_Position = projectionMatrix * mv;
    float s = 0.45 + aRand * aRand * 1.5;
    gl_PointSize = min(uSize * s * (9.0 / -mv.z) * (1.0 + push), 14.0);
    vRand = aRand;
  }
`;
const pFragment = /* glsl */ `
  uniform vec3 uDust; uniform vec3 uWarm; uniform float uFade; uniform float uAlpha;
  varying float vRand;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.15, d) * (0.25 + 0.6 * vRand) * uFade * uAlpha;
    gl_FragColor = vec4(mix(uDust, uWarm, step(0.94, vRand)), a);
  }
`;

function Galaxy({ dark, narrow }: { dark: boolean; narrow: boolean }) {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const { viewport, gl } = useThree();
  const mouse = useRef(new THREE.Vector3());
  const p = useRef(0);

  const { positions, rands } = useMemo(() => {
    const n = narrow ? 2600 : 7000;
    const positions = new Float32Array(n * 3);
    const rands = new Float32Array(n);
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    for (let i = 0; i < n; i++) {
      if (i % 7 === 0) {
        // sparse distant halo for depth
        const r = 6 + Math.random() * 4;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        positions.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3);
      } else {
        const r = 1.2 + Math.pow(Math.random(), 0.7) * 7.5;
        const arm = Math.floor(Math.random() * 3) * ((Math.PI * 2) / 3);
        const a = arm + r * 0.62 + gauss() * (0.55 / (0.4 + r * 0.18));
        positions.set([Math.cos(a) * r, gauss() * 0.35 * (1 - r / 11), Math.sin(a) * r], i * 3);
      }
      rands[i] = Math.random();
    }
    return { positions, rands };
  }, [narrow]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3() },
      uSize: { value: 2.4 * Math.min(gl.getPixelRatio(), 2) },
      uDust: { value: new THREE.Color() },
      uWarm: { value: new THREE.Color() },
      uFade: { value: 1 },
      uAlpha: { value: 1 },
    }),
    [gl],
  );

  useEffect(() => {
    const c = dark ? PALETTE.dark : PALETTE.light;
    uniforms.uDust.value.set(c.dust);
    uniforms.uWarm.value.set(c.warm);
    uniforms.uAlpha.value = dark ? 1 : 0.75;
  }, [dark, uniforms]);

  useFrame((state, dt) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    mouse.current.x = THREE.MathUtils.damp(mouse.current.x, (pointer.x * viewport.width) / 2, 6, dt);
    mouse.current.y = THREE.MathUtils.damp(mouse.current.y, (pointer.y * viewport.height) / 2, 6, dt);
    uniforms.uMouse.value.copy(mouse.current);
    p.current = THREE.MathUtils.damp(p.current, scrollState.progress, 3, dt);
    // vivid in the hero, then it recedes so text stays easy to read
    uniforms.uFade.value = THREE.MathUtils.lerp(1, 0.3, THREE.MathUtils.smoothstep(p.current, 0.03, 0.16));
    if (spin.current) spin.current.rotation.y = state.clock.elapsedTime * 0.035 + p.current * Math.PI;
    if (tilt.current) {
      tilt.current.rotation.x = 0.95 + p.current * 0.35;
      tilt.current.rotation.z = -0.18 + pointer.x * 0.05;
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <points frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-aRand" args={[rands, 1]} />
          </bufferGeometry>
          <shaderMaterial
            key={dark ? "d" : "l"}
            uniforms={uniforms}
            vertexShader={pVertex}
            fragmentShader={pFragment}
            transparent
            depthWrite={false}
            blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </points>
      </group>
    </group>
  );
}

/* ---------- Hero object: a liquid, iridescent orb with a glowing rim ---------- */
const oVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vN; varying vec3 vV; varying float vD;
  float disp(vec3 p) {
    float t = uTime * 0.6;
    return (sin(p.x * 1.9 + t) + sin(p.y * 2.3 - t * 1.2) + sin(p.z * 2.7 + t * 0.8) + sin((p.x + p.y + p.z) * 1.4 - t)) * 0.25;
  }
  vec3 dpos(vec3 p) { return p + normalize(p) * disp(p) * 0.22; }
  void main() {
    vec3 n = normalize(position);
    vec3 t = normalize(cross(n, abs(n.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
    vec3 b = cross(n, t);
    float r = length(position);
    vec3 d0 = dpos(position);
    vec3 d1 = dpos(normalize(position + t * 0.03) * r);
    vec3 d2 = dpos(normalize(position + b * 0.03) * r);
    vec3 nn = normalize(cross(d1 - d0, d2 - d0));
    if (dot(nn, n) < 0.0) nn = -nn;
    vN = normalize(normalMatrix * nn);
    vec4 mv = modelViewMatrix * vec4(d0, 1.0);
    vV = normalize(-mv.xyz);
    vD = disp(position);
    gl_Position = projectionMatrix * mv;
  }
`;
const oFragment = /* glsl */ `
  uniform vec3 uBase; uniform vec3 uA; uniform vec3 uB; uniform float uTime;
  varying vec3 vN; varying vec3 vV; varying float vD;
  void main() {
    vec3 N = normalize(vN); vec3 V = normalize(vV);
    float f = pow(1.0 - max(dot(N, V), 0.0), 2.2);
    vec3 L = normalize(vec3(0.5, 0.8, 0.6));
    float diff = max(dot(N, L), 0.0);
    float spec = pow(max(dot(reflect(-L, N), V), 0.0), 60.0);
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 1.1 + vD * 0.9 + uTime * 0.04));
    vec3 col = uBase * (0.3 + 0.9 * diff);
    vec3 rim = mix(uA, uB, irid.g);
    col = mix(col, rim, clamp(f * 1.05, 0.0, 1.0));
    col += vec3(spec * 0.85);
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Object position as you scroll: big in the hero, a small companion in the corner for reading sections.
const KEYS = [0, 0.14, 0.82, 1];
const DESK = { x: [0.22, 0.38, 0.38, 0], y: [0, -0.3, -0.3, 0.04], s: [1, 0.3, 0.3, 1.1] };
const MOB = { x: [0, 0.36, 0.36, 0], y: [0.2, -0.36, -0.36, 0.06], s: [0.62, 0.2, 0.2, 0.7] };
function sample(arr: number[], p: number) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (p <= KEYS[i + 1]) {
      const t = (p - KEYS[i]) / (KEYS[i + 1] - KEYS[i]);
      return THREE.MathUtils.lerp(arr[i], arr[i + 1], THREE.MathUtils.smoothstep(t, 0, 1));
    }
  }
  return arr[arr.length - 1];
}

function HeroObject({ dark, narrow }: { dark: boolean; narrow: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const p = useRef(0);
  const c = dark ? PALETTE.dark : PALETTE.light;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBase: { value: new THREE.Color() },
      uA: { value: new THREE.Color() },
      uB: { value: new THREE.Color() },
    }),
    [],
  );
  useEffect(() => {
    uniforms.uBase.value.set(c.base);
    uniforms.uA.value.set(c.rimA);
    uniforms.uB.value.set(c.rimB);
  }, [c, uniforms]);

  useFrame((state, dt) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    p.current = THREE.MathUtils.damp(p.current, scrollState.progress, 3, dt);
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const k = narrow ? MOB : DESK;
    g.position.x = THREE.MathUtils.damp(g.position.x, sample(k.x, p.current) * viewport.width, 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, sample(k.y, p.current) * viewport.height, 4, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, sample(k.s, p.current), 4, dt));
    s.rotation.y = THREE.MathUtils.damp(s.rotation.y, pointer.x * 0.6 + state.clock.elapsedTime * 0.1, 3, dt);
    s.rotation.x = THREE.MathUtils.damp(s.rotation.x, -pointer.y * 0.4, 3, dt);
  });

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.6}>
        <group ref={spin}>
          <mesh>
            <icosahedronGeometry args={[1.3, 64]} />
            <shaderMaterial uniforms={uniforms} vertexShader={oVertex} fragmentShader={oFragment} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[1.85, 2]} />
            <meshBasicMaterial color={c.wire} wireframe transparent opacity={dark ? 0.1 : 0.16} />
          </mesh>
          <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
            <torusGeometry args={[2.4, 0.008, 8, 200]} />
            <meshBasicMaterial color={c.ring} />
          </mesh>
          <mesh rotation={[Math.PI / 3, -0.5, 0.6]}>
            <torusGeometry args={[2.9, 0.005, 8, 200]} />
            <meshBasicMaterial color={c.wire} transparent opacity={0.5} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function Scene() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const c = dark ? PALETTE.dark : PALETTE.light;
  const [narrow, setNarrow] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const update = () => setNarrow(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
      >
        <color attach="background" args={[c.bg]} />
        <Galaxy dark={dark} narrow={narrow} />
        <HeroObject dark={dark} narrow={narrow} />
        {dark && !narrow && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.55} luminanceSmoothing={0.3} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
