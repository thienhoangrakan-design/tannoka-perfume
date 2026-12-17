"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
  Sparkles,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import StudioEnvironment from "./StudioEnvironment";
import { INGREDIENTS } from "@/data/ingredients";

interface StorySceneProps {
  scrollProgressRef: MutableRefObject<number>;
}

function smoothWeight(t: number, center: number, width: number): number {
  const dist = Math.abs(t - center) / width;
  if (dist >= 1) return 0;
  // Smooth cosine bell curve
  return 0.5 * (1 + Math.cos(Math.PI * dist));
}

function SculpturalCore({ scrollProgressRef }: StorySceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const heroGroupRef = useRef<THREE.Group>(null);
  const peaceGroupRef = useRef<THREE.Group>(null);
  const courageGroupRef = useRef<THREE.Group>(null);
  const atomsGroupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);

  const smoothProgress = useRef(0);

  // Precompute constellation positions for Chapter III scent atoms
  const atomConfigs = useMemo(() => {
    return INGREDIENTS.map((ing, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / INGREDIENTS.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.65 + (i % 3) * 0.45;
      return {
        symbol: ing.symbol,
        color: ing.color,
        basePos: new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi) * 0.85,
          radius * Math.sin(phi) * Math.sin(theta)
        ),
        scale: 0.12 + (ing.intensity / 10) * 0.1,
        speed: 0.4 + (i % 5) * 0.14,
        phase: i * 0.9,
      };
    });
  }, []);

  const atomRefs = useRef<Array<THREE.Mesh | null>>([]);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const colorHero = useMemo(() => new THREE.Color("#D4A373"), []);
  const colorPeace = useMemo(() => new THREE.Color("#4B7B65"), []);
  const colorCourage = useMemo(() => new THREE.Color("#C97B4B"), []);
  const colorAtoms = useMemo(() => new THREE.Color("#E8C49A"), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetP = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      targetP,
      1 - Math.exp(-5.5 * dt)
    );
    const p = smoothProgress.current;

    // Scene blending weights across scroll progress [0..1]
    const wHero = Math.max(0, 1 - THREE.MathUtils.smoothstep(p, 0.12, 0.34));
    const wPeace = smoothWeight(p, 0.38, 0.28);
    const wCourage = smoothWeight(p, 0.67, 0.25);
    const wAtoms = THREE.MathUtils.smoothstep(p, 0.74, 0.94);

    // Subtle pointer parallax
    const mx = state.pointer.x * 0.45;
    const my = state.pointer.y * 0.32;

    // Cinematic camera motion across chapters
    const targetCamX = Math.sin(p * Math.PI * 1.4) * 1.2 + mx * 0.6;
    const targetCamY = Math.cos(p * Math.PI) * 0.35 + my * 0.45;
    const targetCamZ = 6.2 - Math.sin(p * Math.PI) * 0.7 + wAtoms * 0.8;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetCamX,
      1 - Math.exp(-3.5 * dt)
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      1 - Math.exp(-3.5 * dt)
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      1 - Math.exp(-3.5 * dt)
    );
    state.camera.lookAt(0, 0, 0);

    // Shift key light color seamlessly per chapter
    if (keyLightRef.current) {
      if (p < 0.35) {
        tempColor.copy(colorHero).lerp(colorPeace, p / 0.35);
      } else if (p < 0.68) {
        tempColor.copy(colorPeace).lerp(colorCourage, (p - 0.35) / 0.33);
      } else {
        tempColor.copy(colorCourage).lerp(colorAtoms, (p - 0.68) / 0.32);
      }
      keyLightRef.current.color.copy(tempColor);
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = t * 0.12 + p * Math.PI * 1.5;
    }

    // 1. Hero Refractive Liquid Sphere
    if (heroGroupRef.current) {
      const s = Math.max(0.001, wHero);
      heroGroupRef.current.visible = wHero > 0.01;
      heroGroupRef.current.scale.setScalar(s);
      heroGroupRef.current.rotation.x = Math.sin(t * 0.35) * 0.25;
      heroGroupRef.current.rotation.z = Math.cos(t * 0.25) * 0.18;
    }

    // 2. Chapter I — Peace: Flowing Moss & Amber Wave Rings
    if (peaceGroupRef.current) {
      const s = Math.max(0.001, wPeace);
      peaceGroupRef.current.visible = wPeace > 0.01;
      peaceGroupRef.current.scale.setScalar(s);
      peaceGroupRef.current.rotation.x = Math.PI * 0.25 + Math.sin(t * 0.4) * 0.22;
      peaceGroupRef.current.rotation.y = t * 0.22;
    }

    // 3. Chapter II — Courage: Sharp Metallic Copper Polyhedra
    if (courageGroupRef.current) {
      const s = Math.max(0.001, wCourage);
      courageGroupRef.current.visible = wCourage > 0.01;
      courageGroupRef.current.scale.setScalar(s);
      // Crisp, decisive rotation
      courageGroupRef.current.rotation.y = t * 0.65;
      courageGroupRef.current.rotation.x = Math.sin(t * 0.5) * 0.35;
    }

    // 4. Chapter III — Scent Atoms Constellation interacting with cursor
    if (atomsGroupRef.current) {
      atomsGroupRef.current.visible = wAtoms > 0.01;
      atomsGroupRef.current.rotation.y = -t * 0.14 + mx * 0.5;
      atomsGroupRef.current.rotation.x = my * 0.4;

      atomConfigs.forEach((cfg, idx) => {
        const mesh = atomRefs.current[idx];
        if (!mesh) return;
        const spread = 0.25 + wAtoms * 1.05;
        const bobY = Math.sin(t * cfg.speed + cfg.phase) * 0.18;
        const bobX = Math.cos(t * cfg.speed * 0.8 + cfg.phase) * 0.12;
        mesh.position.set(
          cfg.basePos.x * spread + bobX + mx * (0.25 + (idx % 3) * 0.12),
          cfg.basePos.y * spread + bobY + my * (0.25 + (idx % 2) * 0.14),
          cfg.basePos.z * spread
        );
        mesh.scale.setScalar(cfg.scale * Math.max(0.01, wAtoms));
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#F4EFE6" />
      <pointLight
        ref={keyLightRef}
        position={[4.5, 3.5, 5]}
        intensity={26}
        distance={22}
        color="#D4A373"
      />
      <pointLight
        position={[-5, -2.5, 3]}
        intensity={12}
        distance={18}
        color="#B07D52"
      />

      <StudioEnvironment resolution={256} />

      <group ref={rootRef}>
        {/* HERO: Refractive Amber Glass Essence Sphere */}
        <group ref={heroGroupRef}>
          <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.45}>
            <mesh>
              <icosahedronGeometry args={[1.48, 20]} />
              <MeshTransmissionMaterial
                backside
                samples={6}
                resolution={256}
                thickness={1.4}
                roughness={0.08}
                ior={1.48}
                chromaticAberration={0.06}
                anisotropy={0.25}
                distortion={0.28}
                distortionScale={0.35}
                temporalDistortion={0.18}
                color="#F4EFE6"
                attenuationColor="#D4A373"
                attenuationDistance={1.8}
              />
            </mesh>
            {/* Warm glowing essential oil heart inside the glass */}
            <mesh scale={0.58}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial
                color="#D4A373"
                emissive="#D4A373"
                emissiveIntensity={1.65}
                roughness={0.2}
                toneMapped={false}
              />
            </mesh>
            {/* Delicate golden orbit ring */}
            <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
              <torusGeometry args={[2.05, 0.012, 16, 120]} />
              <meshStandardMaterial
                color="#D4A373"
                emissive="#D4A373"
                emissiveIntensity={0.8}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          </Float>
        </group>

        {/* CHAPTER I: Peace — Organic Distorted Moss & Amber Wave Rings */}
        <group ref={peaceGroupRef} visible={false}>
          <mesh>
            <torusKnotGeometry args={[1.15, 0.24, 160, 28, 2, 3]} />
            <MeshDistortMaterial
              color="#3F6E5A"
              emissive="#1C382B"
              emissiveIntensity={0.65}
              metalness={0.35}
              roughness={0.22}
              distort={0.28}
              speed={1.4}
              clearcoat={0.9}
              clearcoatRoughness={0.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.2, 0]}>
            <torusGeometry args={[1.85, 0.045, 24, 120]} />
            <MeshDistortMaterial
              color="#D4A373"
              emissive="#B07D52"
              emissiveIntensity={0.9}
              metalness={0.65}
              roughness={0.25}
              distort={0.16}
              speed={1.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3.2, -0.5, 0]}>
            <torusGeometry args={[2.25, 0.018, 16, 120]} />
            <meshStandardMaterial
              color="#6B9080"
              emissive="#6B9080"
              emissiveIntensity={0.75}
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>

        {/* CHAPTER II: Courage — Crisp Metallic Copper/Amber Polyhedra */}
        <group ref={courageGroupRef} visible={false}>
          <mesh>
            <octahedronGeometry args={[1.45, 0]} />
            <meshPhysicalMaterial
              color="#B07D52"
              emissive="#5A3318"
              emissiveIntensity={0.5}
              metalness={0.94}
              roughness={0.14}
              clearcoat={0.8}
              flatShading
            />
          </mesh>
          {/* Wireframe geometric cage */}
          <mesh scale={1.32} rotation={[0.4, 0.6, 0.2]}>
            <icosahedronGeometry args={[1.38, 0]} />
            <meshStandardMaterial
              color="#D4A373"
              emissive="#D4A373"
              emissiveIntensity={0.95}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
          {/* Orbiting sharp crystal shards */}
          {[0, 1, 2, 3].map((idx) => {
            const angle = (idx / 4) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                position={[
                  Math.cos(angle) * 2.15,
                  Math.sin(angle * 2) * 0.65,
                  Math.sin(angle) * 2.15,
                ]}
                rotation={[angle, idx * 0.8, 0.4]}
              >
                <octahedronGeometry args={[0.26, 0]} />
                <meshPhysicalMaterial
                  color="#E07A5F"
                  emissive="#B07D52"
                  emissiveIntensity={0.7}
                  metalness={0.88}
                  roughness={0.18}
                  flatShading
                />
              </mesh>
            );
          })}
        </group>

        {/* CHAPTER III: Luminous Scent Atoms Constellation */}
        <group ref={atomsGroupRef} visible={false}>
          {atomConfigs.map((cfg, idx) => (
            <mesh
              key={cfg.symbol}
              ref={(el) => {
                atomRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[1, 24, 24]} />
              <meshStandardMaterial
                color={cfg.color}
                emissive={cfg.color}
                emissiveIntensity={1.6}
                roughness={0.18}
                metalness={0.2}
                toneMapped={false}
              />
            </mesh>
          ))}
          {/* Subtle molecular orbital halo */}
          <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
            <torusGeometry args={[2.1, 0.008, 12, 120]} />
            <meshBasicMaterial color="#D4A373" transparent opacity={0.28} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, 0.8, 0]}>
            <torusGeometry args={[1.65, 0.008, 12, 120]} />
            <meshBasicMaterial color="#F4EFE6" transparent opacity={0.2} />
          </mesh>
        </group>
      </group>

      {/* Ambient floating perfume mist particles */}
      <Sparkles
        count={65}
        scale={[10, 7, 8]}
        size={1.9}
        speed={0.25}
        opacity={0.45}
        color="#D4A373"
      />

      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          intensity={0.42}
          radius={0.6}
        />
      </EffectComposer>
    </>
  );
}

export default function StorySculptureCanvas({
  scrollProgressRef,
}: StorySceneProps) {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <SculpturalCore scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
