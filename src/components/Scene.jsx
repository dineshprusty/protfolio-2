import { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const THEMES = {
  dark: {
    bg: new THREE.Color("#1a222d"),
    fog: new THREE.Color("#171e28"),
    floor: new THREE.Color("#1b212b"),
    cubeMain: new THREE.Color("#4d5563"),
    cubeSecondary: new THREE.Color("#434d5d"),
    cubeLower: new THREE.Color("#3a4250"),
    cylinder: new THREE.Color("#15171d"),
    orbCore: new THREE.Color("#fff3e2"),
    orbGlow: new THREE.Color("#ff9d57"),
    orbHalo: new THREE.Color("#ff8e47"),
    orbLight: new THREE.Color("#ff9c52"),
    keyLight: new THREE.Color("#8cb3de"),
    rimLight: new THREE.Color("#5b7ea8"),
    hemiSky: new THREE.Color("#516885"),
    hemiGround: new THREE.Color("#171419"),
    orbLightIntensity: 26,
    keyLightIntensity: 1.45,
    rimLightIntensity: 0.9,
    hemiIntensity: 0.85,
    floorGlowOpacity: 0.24,
  },
  light: {
    bg: new THREE.Color("#eae6df"),
    fog: new THREE.Color("#e8e4dc"),
    floor: new THREE.Color("#e2ddd4"),
    cubeMain: new THREE.Color("#d8d3ca"),
    cubeSecondary: new THREE.Color("#cbc5bc"),
    cubeLower: new THREE.Color("#c0bab0"),
    cylinder: new THREE.Color("#7f828a"),
    orbCore: new THREE.Color("#fff8ec"),
    orbGlow: new THREE.Color("#ffaa61"),
    orbHalo: new THREE.Color("#ffb570"),
    orbLight: new THREE.Color("#ffaa5c"),
    keyLight: new THREE.Color("#fffaf2"),
    rimLight: new THREE.Color("#b4cbe6"),
    hemiSky: new THREE.Color("#f5f1e8"),
    hemiGround: new THREE.Color("#cfc6b9"),
    orbLightIntensity: 18,
    keyLightIntensity: 1.85,
    rimLightIntensity: 0.75,
    hemiIntensity: 1.35,
    floorGlowOpacity: 0.16,
  },
};

/*
 * 7 choreographed keyframes corresponding to the 7 portfolio sections:
 * 0.00 Hero    — iconic centered floating cube cluster + warm top-right orb (reference look)
 * 0.17 About   — cluster opens & shifts right, camera frames copy cleanly on left
 * 0.34 Work    — wide gallery constellation behind the 3 project cards
 * 0.52 Skills  — balanced orbital grid floating behind toolkit cards
 * 0.68 Journey — vertical stepped architectural spine along the left/center
 * 0.84 More    — calm panoramic drift behind events & certifications
 * 1.00 Contact — intimate closing studio composition beside the contact form
 */
const KEYFRAMES = [
  {
    t: 0.0,
    cam: [0, 0.28, 7.6],
    look: [0, 0.05, 0],
    orb: [0.68, 1.48, 0.62],
    main: { p: [-0.08, 0.08, 0.0], r: [0.34, -0.58, 0.14], s: 1.56 },
    upper: { p: [-1.42, 1.08, -0.78], r: [0.22, -0.32, 0.12], s: 1.02 },
    lower: { p: [0.62, -1.78, -0.18], r: [0.46, 0.62, -0.38], s: 1.12 },
    cylA: { p: [0.96, 0.42, -0.58], r: [0.28, 0.12, -0.34], s: 1.0 },
    cylB: { p: [-0.46, -1.32, -0.45], r: [-0.36, 0.25, 0.58], s: 0.94 },
    satA: { p: [-2.65, -0.72, -1.9], r: [0.6, 0.4, 0.2], s: 0.44 },
    satB: { p: [2.78, -0.35, -2.2], r: [0.3, -0.8, 0.4], s: 0.36 },
  },
  {
    t: 0.17,
    cam: [-0.65, 0.4, 7.8],
    look: [0.55, 0.05, 0],
    orb: [2.15, 1.25, 0.95],
    main: { p: [1.85, 0.18, -0.2], r: [0.48, -0.92, 0.24], s: 1.42 },
    upper: { p: [0.25, 1.58, -1.35], r: [0.52, -0.18, 0.42], s: 0.88 },
    lower: { p: [2.25, -1.72, 0.15], r: [0.3, 0.88, -0.2], s: 1.05 },
    cylA: { p: [2.95, 0.72, -0.8], r: [0.58, 0.22, -0.5], s: 0.95 },
    cylB: { p: [0.72, -1.35, -0.75], r: [-0.2, 0.65, 0.72], s: 0.88 },
    satA: { p: [-2.95, -0.95, -1.4], r: [0.9, 0.2, 0.5], s: 0.52 },
    satB: { p: [3.2, 1.75, -1.9], r: [-0.4, -0.5, 0.6], s: 0.42 },
  },
  {
    t: 0.34,
    cam: [0.15, 0.85, 8.6],
    look: [0, 0.0, -0.3],
    orb: [-0.22, 1.95, 0.55],
    main: { p: [-2.4, 0.45, -1.1], r: [0.65, 0.25, -0.18], s: 1.28 },
    upper: { p: [0.15, 0.82, -1.95], r: [0.18, 0.72, 0.35], s: 1.15 },
    lower: { p: [2.55, -0.62, -0.85], r: [0.52, -0.45, 0.28], s: 1.18 },
    cylA: { p: [-1.15, -1.55, -1.15], r: [0.85, -0.2, 0.6], s: 1.05 },
    cylB: { p: [1.55, 1.28, -1.6], r: [-0.62, 0.4, -0.45], s: 0.96 },
    satA: { p: [-3.4, -1.4, -0.6], r: [0.4, 0.9, 0.1], s: 0.55 },
    satB: { p: [3.35, 1.45, -1.3], r: [0.8, -0.3, -0.6], s: 0.48 },
  },
  {
    t: 0.52,
    cam: [0.45, 0.15, 8.1],
    look: [-0.15, 0.05, 0],
    orb: [-1.85, 1.32, 0.82],
    main: { p: [-1.75, -0.15, -0.45], r: [0.28, 0.82, -0.28], s: 1.42 },
    upper: { p: [2.25, 1.25, -1.2], r: [0.74, -0.55, 0.18], s: 0.95 },
    lower: { p: [-0.35, -1.78, -0.65], r: [0.35, 0.18, 0.44], s: 1.02 },
    cylA: { p: [1.28, -0.95, -0.7], r: [0.42, 0.68, -0.78], s: 1.05 },
    cylB: { p: [-2.65, 1.32, -1.1], r: [-0.52, 0.18, 0.48], s: 0.92 },
    satA: { p: [2.85, -0.25, -1.6], r: [0.3, 0.7, -0.5], s: 0.5 },
    satB: { p: [-0.15, 1.75, -2.0], r: [-0.7, -0.3, 0.4], s: 0.44 },
  },
  {
    t: 0.68,
    cam: [-0.55, 0.5, 7.9],
    look: [0.15, 0.18, 0],
    orb: [0.95, 1.82, 0.75],
    main: { p: [0.55, 0.65, -0.65], r: [0.54, -0.38, 0.22], s: 1.35 },
    upper: { p: [-1.65, 1.35, -1.4], r: [0.42, 0.55, -0.28], s: 0.92 },
    lower: { p: [-0.45, -1.25, -0.45], r: [0.22, -0.65, 0.15], s: 1.18 },
    cylA: { p: [1.95, -0.82, -0.8], r: [0.22, 0.1, 0.08], s: 1.08 },
    cylB: { p: [-1.95, -0.45, -1.15], r: [-0.18, 0.35, -0.14], s: 0.95 },
    satA: { p: [2.75, 1.32, -1.5], r: [0.7, 0.2, 0.8], s: 0.46 },
    satB: { p: [-2.85, -1.45, -1.2], r: [0.2, -0.8, 0.3], s: 0.48 },
  },
  {
    t: 0.84,
    cam: [0.25, 0.35, 8.4],
    look: [0, 0.02, 0],
    orb: [-0.92, 0.95, 0.88],
    main: { p: [1.95, -0.05, -0.75], r: [0.72, 0.48, -0.32], s: 1.38 },
    upper: { p: [-1.95, 1.12, -1.25], r: [0.35, -0.78, 0.24], s: 1.04 },
    lower: { p: [0.25, -1.78, -0.35], r: [0.58, 0.32, -0.42], s: 1.08 },
    cylA: { p: [-0.65, 1.25, -1.45], r: [0.65, -0.42, 0.52], s: 0.96 },
    cylB: { p: [2.85, -1.25, -1.2], r: [-0.4, 0.52, -0.36], s: 0.9 },
    satA: { p: [-3.15, -0.85, -1.3], r: [0.5, 0.6, 0.2], s: 0.52 },
    satB: { p: [0.85, 1.65, -2.1], r: [-0.3, 0.9, -0.4], s: 0.42 },
  },
  {
    t: 1.0,
    cam: [0, 0.22, 7.5],
    look: [-0.15, -0.05, 0],
    orb: [-1.62, 1.18, 0.85],
    main: { p: [-1.95, -0.22, -0.25], r: [0.38, -0.52, 0.16], s: 1.52 },
    upper: { p: [2.15, 1.15, -1.35], r: [0.28, 0.46, -0.18], s: 0.96 },
    lower: { p: [-0.72, -1.82, -0.35], r: [0.44, 0.72, -0.32], s: 1.05 },
    cylA: { p: [-0.95, 0.38, -0.78], r: [0.32, 0.18, -0.42], s: 0.98 },
    cylB: { p: [1.65, -1.38, -0.95], r: [-0.42, 0.22, 0.62], s: 0.9 },
    satA: { p: [2.85, -0.48, -1.8], r: [0.6, -0.4, 0.3], s: 0.44 },
    satB: { p: [-3.0, 1.35, -1.5], r: [0.3, 0.5, -0.2], s: 0.38 },
  },
];

function smoothstep(x) {
  return x * x * (3 - 2 * x);
}

function sampleKeyframes(progress) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < KEYFRAMES.length - 2 && clamped > KEYFRAMES[i + 1].t) i++;
  const a = KEYFRAMES[i];
  const b = KEYFRAMES[i + 1];
  const span = Math.max(0.0001, b.t - a.t);
  const f = smoothstep(THREE.MathUtils.clamp((clamped - a.t) / span, 0, 1));
  return { a, b, f };
}

function lerpVec3(out, v0, v1, f) {
  out[0] = v0[0] + (v1[0] - v0[0]) * f;
  out[1] = v0[1] + (v1[1] - v0[1]) * f;
  out[2] = v0[2] + (v1[2] - v0[2]) * f;
}

function createGlowTexture(innerStop = "rgba(255,244,226,1)", midStop = "rgba(255,158,88,0.48)") {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, innerStop);
  grad.addColorStop(0.22, midStop);
  grad.addColorStop(0.5, "rgba(255,138,66,0.14)");
  grad.addColorStop(1.0, "rgba(255,120,40,0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function StudioRig({ theme, reducedMotion }) {
  const { scene, camera } = useThree();
  const palette = THEMES[theme] || THEMES.dark;

  const mainRef = useRef();
  const upperRef = useRef();
  const lowerRef = useRef();
  const cylARef = useRef();
  const cylBRef = useRef();
  const satARef = useRef();
  const satBRef = useRef();

  const orbGroupRef = useRef();
  const orbLightRef = useRef();
  const orbCoreMatRef = useRef();
  const haloInnerRef = useRef();
  const haloOuterRef = useRef();
  const floorGlowRef = useRef();
  const floorGlowMatRef = useRef();

  const cubeMainMatRef = useRef();
  const cubeSecondaryMatRef = useRef();
  const cubeLowerMatRef = useRef();
  const cylMatARef = useRef();
  const cylMatBRef = useRef();
  const satMatARef = useRef();
  const satMatBRef = useRef();
  const floorMatRef = useRef();
  const keyLightRef = useRef();
  const rimLightRef = useRef();
  const hemiLightRef = useRef();
  const fogRef = useRef();

  const scrollProgress = useRef(0);
  const smoothScroll = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const lookTarget = useRef(new THREE.Vector3(0, 0.05, 0));

  const tempVec = useRef([0, 0, 0]);
  const tempRot = useRef([0, 0, 0]);

  const glowTexture = useMemo(() => createGlowTexture(), []);
  const floorGlowTexture = useMemo(
    () => createGlowTexture("rgba(255,156,90,0.65)", "rgba(255,134,68,0.22)"),
    [],
  );

  useEffect(() => {
    return () => {
      glowTexture.dispose();
      floorGlowTexture.dispose();
    };
  }, [glowTexture, floorGlowTexture]);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.current = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    const onPointerMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    updateScroll();
    smoothScroll.current = scrollProgress.current;
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const dampSpeed = reducedMotion ? 18 : 4.2;
    const colorSpeed = 3.2;

    smoothScroll.current = THREE.MathUtils.damp(
      smoothScroll.current,
      scrollProgress.current,
      reducedMotion ? 20 : 3.6,
      delta,
    );

    const { a, b, f } = sampleKeyframes(smoothScroll.current);

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(palette.bg, 1 - Math.exp(-colorSpeed * delta));
    }
    if (fogRef.current) {
      fogRef.current.color.lerp(palette.fog, 1 - Math.exp(-colorSpeed * delta));
    }
    cubeMainMatRef.current?.color.lerp(palette.cubeMain, 1 - Math.exp(-colorSpeed * delta));
    cubeSecondaryMatRef.current?.color.lerp(palette.cubeSecondary, 1 - Math.exp(-colorSpeed * delta));
    cubeLowerMatRef.current?.color.lerp(palette.cubeLower, 1 - Math.exp(-colorSpeed * delta));
    cylMatARef.current?.color.lerp(palette.cylinder, 1 - Math.exp(-colorSpeed * delta));
    cylMatBRef.current?.color.lerp(palette.cylinder, 1 - Math.exp(-colorSpeed * delta));
    satMatARef.current?.color.lerp(palette.cubeSecondary, 1 - Math.exp(-colorSpeed * delta));
    satMatBRef.current?.color.lerp(palette.cubeLower, 1 - Math.exp(-colorSpeed * delta));
    floorMatRef.current?.color.lerp(palette.floor, 1 - Math.exp(-colorSpeed * delta));
    orbCoreMatRef.current?.color.lerp(palette.orbCore, 1 - Math.exp(-colorSpeed * delta));
    haloInnerRef.current?.color.lerp(palette.orbGlow, 1 - Math.exp(-colorSpeed * delta));
    haloOuterRef.current?.color.lerp(palette.orbHalo, 1 - Math.exp(-colorSpeed * delta));
    if (orbLightRef.current) {
      orbLightRef.current.color.lerp(palette.orbLight, 1 - Math.exp(-colorSpeed * delta));
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 1.15) * 0.06;
      orbLightRef.current.intensity = THREE.MathUtils.damp(
        orbLightRef.current.intensity,
        palette.orbLightIntensity * pulse,
        4,
        delta,
      );
    }
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(palette.keyLight, 1 - Math.exp(-colorSpeed * delta));
      keyLightRef.current.intensity = THREE.MathUtils.damp(
        keyLightRef.current.intensity,
        palette.keyLightIntensity,
        4,
        delta,
      );
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(palette.rimLight, 1 - Math.exp(-colorSpeed * delta));
      rimLightRef.current.intensity = THREE.MathUtils.damp(
        rimLightRef.current.intensity,
        palette.rimLightIntensity,
        4,
        delta,
      );
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.color.lerp(palette.hemiSky, 1 - Math.exp(-colorSpeed * delta));
      hemiLightRef.current.groundColor.lerp(palette.hemiGround, 1 - Math.exp(-colorSpeed * delta));
      hemiLightRef.current.intensity = THREE.MathUtils.damp(
        hemiLightRef.current.intensity,
        palette.hemiIntensity,
        4,
        delta,
      );
    }
    if (floorGlowMatRef.current) {
      floorGlowMatRef.current.opacity = THREE.MathUtils.damp(
        floorGlowMatRef.current.opacity,
        palette.floorGlowOpacity,
        4,
        delta,
      );
    }

    const px = reducedMotion ? 0 : pointer.current.x;
    const py = reducedMotion ? 0 : pointer.current.y;

    lerpVec3(tempVec.current, a.cam, b.cam, f);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tempVec.current[0] + px * 0.42, dampSpeed, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, tempVec.current[1] + py * 0.24, dampSpeed, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tempVec.current[2], dampSpeed, delta);

    lerpVec3(tempVec.current, a.look, b.look, f);
    lookTarget.current.x = THREE.MathUtils.damp(lookTarget.current.x, tempVec.current[0] + px * 0.08, dampSpeed, delta);
    lookTarget.current.y = THREE.MathUtils.damp(lookTarget.current.y, tempVec.current[1] + py * 0.05, dampSpeed, delta);
    lookTarget.current.z = THREE.MathUtils.damp(lookTarget.current.z, tempVec.current[2], dampSpeed, delta);
    camera.lookAt(lookTarget.current);

    if (orbGroupRef.current) {
      lerpVec3(tempVec.current, a.orb, b.orb, f);
      const bobY = Math.sin(t * 0.85) * 0.09;
      const driftX = Math.cos(t * 0.48) * 0.07;
      orbGroupRef.current.position.x = THREE.MathUtils.damp(
        orbGroupRef.current.position.x,
        tempVec.current[0] + driftX + px * 0.14,
        dampSpeed,
        delta,
      );
      orbGroupRef.current.position.y = THREE.MathUtils.damp(
        orbGroupRef.current.position.y,
        tempVec.current[1] + bobY + py * 0.1,
        dampSpeed,
        delta,
      );
      orbGroupRef.current.position.z = THREE.MathUtils.damp(
        orbGroupRef.current.position.z,
        tempVec.current[2],
        dampSpeed,
        delta,
      );

      if (floorGlowRef.current) {
        floorGlowRef.current.position.x = orbGroupRef.current.position.x * 0.68;
        floorGlowRef.current.position.z = orbGroupRef.current.position.z * 0.5 - 0.1;
      }
    }

    const applyPiece = (ref, key, ampY, speedY, rotSpeed, phase) => {
      if (!ref.current) return;
      const pa = a[key];
      const pb = b[key];
      lerpVec3(tempVec.current, pa.p, pb.p, f);
      lerpVec3(tempRot.current, pa.r, pb.r, f);
      const targetScale = pa.s + (pb.s - pa.s) * f;

      ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, tempVec.current[0], dampSpeed, delta);
      ref.current.position.y = THREE.MathUtils.damp(
        ref.current.position.y,
        tempVec.current[1] + Math.sin(t * speedY + phase) * ampY,
        dampSpeed,
        delta,
      );
      ref.current.position.z = THREE.MathUtils.damp(ref.current.position.z, tempVec.current[2], dampSpeed, delta);

      ref.current.rotation.x = THREE.MathUtils.damp(
        ref.current.rotation.x,
        tempRot.current[0] + Math.sin(t * rotSpeed + phase) * 0.06,
        dampSpeed,
        delta,
      );
      ref.current.rotation.y = THREE.MathUtils.damp(
        ref.current.rotation.y,
        tempRot.current[1] + Math.cos(t * rotSpeed * 0.8 + phase) * 0.08,
        dampSpeed,
        delta,
      );
      ref.current.rotation.z = THREE.MathUtils.damp(
        ref.current.rotation.z,
        tempRot.current[2] + Math.sin(t * rotSpeed * 0.6 + phase) * 0.04,
        dampSpeed,
        delta,
      );

      const s = THREE.MathUtils.damp(ref.current.scale.x, targetScale, dampSpeed, delta);
      ref.current.scale.setScalar(s);
    };

    applyPiece(mainRef, "main", 0.08, 0.52, 0.28, 0.0);
    applyPiece(upperRef, "upper", 0.11, 0.44, 0.24, 1.4);
    applyPiece(lowerRef, "lower", 0.06, 0.38, 0.2, 2.7);
    applyPiece(cylARef, "cylA", 0.07, 0.48, 0.22, 0.9);
    applyPiece(cylBRef, "cylB", 0.09, 0.42, 0.26, 2.1);
    applyPiece(satARef, "satA", 0.14, 0.55, 0.36, 3.3);
    applyPiece(satBRef, "satB", 0.12, 0.5, 0.32, 4.1);
  });

  return (
    <>
      <color attach="background" args={[theme === "light" ? "#eae6df" : "#1a222d"]} />
      <fog ref={fogRef} attach="fog" args={[theme === "light" ? "#e8e4dc" : "#171e28", 7.8, 19.5]} />

      <hemisphereLight
        ref={hemiLightRef}
        args={[
          theme === "light" ? "#f5f1e8" : "#516885",
          theme === "light" ? "#cfc6b9" : "#171419",
          theme === "light" ? 1.35 : 0.85,
        ]}
      />
      <directionalLight
        ref={keyLightRef}
        position={[-5.5, 4.8, 4.2]}
        color={theme === "light" ? "#fffaf2" : "#8cb3de"}
        intensity={theme === "light" ? 1.85 : 1.45}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight
        ref={rimLightRef}
        position={[5.5, 1.5, -4.5]}
        color={theme === "light" ? "#b4cbe6" : "#5b7ea8"}
        intensity={theme === "light" ? 0.75 : 0.9}
      />

      {/* Glowing warm peach/amber floating orb + dynamic light source */}
      <group ref={orbGroupRef} position={[0.68, 1.48, 0.62]}>
        <mesh>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshBasicMaterial ref={orbCoreMatRef} color="#fff3e2" toneMapped={false} />
        </mesh>
        <sprite scale={[1.35, 1.35, 1]}>
          <spriteMaterial
            ref={haloInnerRef}
            map={glowTexture}
            color="#ff9d57"
            transparent
            opacity={0.92}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </sprite>
        <sprite scale={[3.4, 3.4, 1]}>
          <spriteMaterial
            ref={haloOuterRef}
            map={glowTexture}
            color="#ff8e47"
            transparent
            opacity={0.34}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </sprite>
        <pointLight
          ref={orbLightRef}
          color="#ff9c52"
          intensity={26}
          distance={14}
          decay={1.6}
          castShadow
          shadow-mapSize={[512, 512]}
          shadow-bias={-0.001}
        />
      </group>

      {/* Main focal matte rounded cube */}
      <group ref={mainRef} position={[-0.08, 0.08, 0]} rotation={[0.34, -0.58, 0.14]} scale={1.56}>
        <RoundedBox args={[1, 1, 1]} radius={0.028} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            ref={cubeMainMatRef}
            color={theme === "light" ? "#d8d3ca" : "#4d5563"}
            roughness={0.78}
            metalness={0.08}
          />
        </RoundedBox>
      </group>

      {/* Secondary upper-left floating cube */}
      <group ref={upperRef} position={[-1.42, 1.08, -0.78]} rotation={[0.22, -0.32, 0.12]} scale={1.02}>
        <RoundedBox args={[1, 1, 1]} radius={0.032} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            ref={cubeSecondaryMatRef}
            color={theme === "light" ? "#cbc5bc" : "#434d5d"}
            roughness={0.8}
            metalness={0.08}
          />
        </RoundedBox>
      </group>

      {/* Lower resting tilted cube */}
      <group ref={lowerRef} position={[0.62, -1.78, -0.18]} rotation={[0.46, 0.62, -0.38]} scale={1.12}>
        <RoundedBox args={[1, 1, 1]} radius={0.03} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            ref={cubeLowerMatRef}
            color={theme === "light" ? "#c0bab0" : "#3a4250"}
            roughness={0.82}
            metalness={0.08}
          />
        </RoundedBox>
      </group>

      {/* Dark matte accent cylinders */}
      <mesh ref={cylARef} position={[0.96, 0.42, -0.58]} rotation={[0.28, 0.12, -0.34]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.26, 1.42, 32]} />
        <meshStandardMaterial
          ref={cylMatARef}
          color={theme === "light" ? "#7f828a" : "#15171d"}
          roughness={0.72}
          metalness={0.14}
        />
      </mesh>
      <mesh ref={cylBRef} position={[-0.46, -1.32, -0.45]} rotation={[-0.36, 0.25, 0.58]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.24, 1.25, 32]} />
        <meshStandardMaterial
          ref={cylMatBRef}
          color={theme === "light" ? "#7f828a" : "#15171d"}
          roughness={0.74}
          metalness={0.14}
        />
      </mesh>

      {/* Subtle drifting satellite cubes for depth across deeper sections */}
      <group ref={satARef} position={[-2.65, -0.72, -1.9]} rotation={[0.6, 0.4, 0.2]} scale={0.44}>
        <RoundedBox args={[1, 1, 1]} radius={0.04} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial
            ref={satMatARef}
            color={theme === "light" ? "#cbc5bc" : "#434d5d"}
            roughness={0.82}
            metalness={0.08}
          />
        </RoundedBox>
      </group>
      <group ref={satBRef} position={[2.78, -0.35, -2.2]} rotation={[0.3, -0.8, 0.4]} scale={0.36}>
        <RoundedBox args={[1, 1, 1]} radius={0.04} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial
            ref={satMatBRef}
            color={theme === "light" ? "#c0bab0" : "#3a4250"}
            roughness={0.82}
            metalness={0.08}
          />
        </RoundedBox>
      </group>

      {/* Matte studio floor sweep receiving soft shadows + warm orb bounce */}
      <mesh position={[0, -2.62, -0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color={theme === "light" ? "#e2ddd4" : "#1b212b"}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>
      <mesh ref={floorGlowRef} position={[0.45, -2.6, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.5, 9.5]} />
        <meshBasicMaterial
          ref={floorGlowMatRef}
          map={floorGlowTexture}
          transparent
          opacity={0.24}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="global-scene-fallback" aria-hidden="true">
          <div className="fallback-orb" />
          <div className="fallback-cube fallback-cube-main" />
          <div className="fallback-cube fallback-cube-upper" />
          <div className="fallback-cube fallback-cube-lower" />
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Scene({ theme = "dark" }) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="global-scene" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          camera={{ position: [0, 0.28, 7.6], fov: 36, near: 0.1, far: 40 }}
          dpr={[1, 1.75]}
          shadows="soft"
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
        >
          <StudioRig theme={theme} reducedMotion={reducedMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
