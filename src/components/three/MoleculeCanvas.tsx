"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { getIngredient, ScentLayer } from "@/data/ingredients";
import {
  Concentration,
  CONCENTRATIONS,
  FormulaItem,
} from "@/data/signatureScents";
import StudioEnvironment from "./StudioEnvironment";

export interface MoleculeCanvasProps {
  items: FormulaItem[];
  concentration: Concentration;
  interactive?: boolean;
  showLabels?: boolean;
  enableBloom?: boolean;
  compact?: boolean;
}

interface AtomNode {
  symbol: FormulaItem["symbol"];
  name: string;
  layer: ScentLayer;
  color: string;
  percent: number;
  intensity: number;
  position: THREE.Vector3;
  radius: number;
}

function AtomLabelSprite({
  symbol,
  percent,
  color,
  yOffset,
}: {
  symbol: string;
  percent: number;
  color: string;
  yOffset: number;
}) {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 76;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rounded pill background
    const x = 16;
    const y = 12;
    const w = 224;
    const h = 52;
    const r = 26;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = "rgba(10, 10, 12, 0.86)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(244, 239, 230, 0.22)";
    ctx.stroke();

    // Colored dot
    ctx.beginPath();
    ctx.arc(46, 38, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    // Symbol text
    ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#F4EFE6";
    ctx.textBaseline = "middle";
    ctx.fillText(symbol, 70, 39);

    // Percentage text
    ctx.font = "500 23px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#D4A373";
    ctx.textAlign = "right";
    ctx.fillText(`${percent}%`, 216, 39);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [symbol, percent, color]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return (
    <sprite position={[0, yOffset, 0]} scale={[1.08, 0.32, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function ChemicalBond({
  start,
  end,
  colorA,
  colorB,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  colorA: string;
  colorB: string;
}) {
  const { mid, length, quaternion, blendedColor } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const midpoint = new THREE.Vector3()
      .addVectors(start, end)
      .multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    const c = new THREE.Color(colorA).lerp(new THREE.Color(colorB), 0.5);
    return {
      mid: midpoint,
      length: len,
      quaternion: quat,
      blendedColor: `#${c.getHexString()}`,
    };
  }, [start, end, colorA, colorB]);

  return (
    <mesh position={mid} quaternion={quaternion}>
      <cylinderGeometry args={[0.024, 0.024, length, 10]} />
      <meshStandardMaterial
        color={blendedColor}
        emissive={blendedColor}
        emissiveIntensity={0.85}
        transparent
        opacity={0.62}
        roughness={0.25}
      />
    </mesh>
  );
}

function MoleculeAssembly({
  items,
  concentration,
  showLabels = true,
  compact = false,
}: Omit<MoleculeCanvasProps, "interactive" | "enableBloom">) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRing1Ref = useRef<THREE.Mesh>(null);
  const orbitRing2Ref = useRef<THREE.Mesh>(null);
  const concMeta = CONCENTRATIONS[concentration];

  // Compute aesthetically balanced 3D molecular geometry by layer & percentage
  const nodes: AtomNode[] = useMemo(() => {
    const count = items.length;
    return items.map((item, idx) => {
      const ing = getIngredient(item.symbol);
      const angle = (idx / Math.max(count, 1)) * Math.PI * 2 + 0.35;
      // Vertical hierarchy: Top floats higher, Heart centers, Base anchors lower
      const layerY =
        ing.layer === "top"
          ? 0.72 + (idx % 2) * 0.25
          : ing.layer === "base"
            ? -0.68 - (idx % 2) * 0.22
            : Math.sin(idx * 1.9) * 0.22;

      const dist = compact ? 1.25 : 1.52 + (100 - item.percent) * 0.0045;
      const position = new THREE.Vector3(
        Math.cos(angle) * dist,
        layerY,
        Math.sin(angle) * dist
      );

      // Radius scales clearly with %
      const radius = 0.24 + (item.percent / 100) * 0.44;

      return {
        symbol: item.symbol,
        name: ing.name,
        layer: ing.layer,
        color: ing.color,
        percent: item.percent,
        intensity: ing.intensity,
        position,
        radius,
      };
    });
  }, [items, compact]);

  // Core heart color = weighted average of all selected ingredients
  const coreColor = useMemo(() => {
    if (nodes.length === 0) return "#D4A373";
    const acc = new THREE.Color(0, 0, 0);
    let total = 0;
    for (const n of nodes) {
      const c = new THREE.Color(n.color);
      acc.r += c.r * n.percent;
      acc.g += c.g * n.percent;
      acc.b += c.b * n.percent;
      total += n.percent;
    }
    if (total > 0) {
      acc.r /= total;
      acc.g /= total;
      acc.b /= total;
    }
    return `#${acc.getHexString()}`;
  }, [nodes]);

  // Bonds: every nucleus connects to the molecular core + ring bonds between neighbors
  const bonds = useMemo(() => {
    const origin = new THREE.Vector3(0, 0, 0);
    const list: Array<{
      key: string;
      start: THREE.Vector3;
      end: THREE.Vector3;
      colorA: string;
      colorB: string;
    }> = [];

    nodes.forEach((node, idx) => {
      list.push({
        key: `core-${node.symbol}`,
        start: origin,
        end: node.position,
        colorA: coreColor,
        colorB: node.color,
      });

      if (nodes.length > 2) {
        const next = nodes[(idx + 1) % nodes.length];
        list.push({
          key: `ring-${node.symbol}-${next.symbol}`,
          start: node.position,
          end: next.position,
          colorA: node.color,
          colorB: next.color,
        });
      }
    });

    return list;
  }, [nodes, coreColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = concMeta.rotationSpeed;
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.28 * speed;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.35 * speed) * 0.1;
    }
    if (orbitRing1Ref.current) {
      orbitRing1Ref.current.rotation.z += dt * 0.35 * speed;
    }
    if (orbitRing2Ref.current) {
      orbitRing2Ref.current.rotation.z -= dt * 0.24 * speed;
    }
  });

  const depth = concMeta.depthFactor;

  return (
    <>
      <ambientLight intensity={0.32} color="#F4EFE6" />
      <pointLight
        position={[4, 4, 4]}
        intensity={22 * depth}
        color={coreColor}
        distance={16}
      />
      <pointLight
        position={[-4, -3, 3]}
        intensity={12}
        color="#D4A373"
        distance={14}
      />
      <StudioEnvironment resolution={compact ? 128 : 256} tintColor={coreColor} />

      <Float
        speed={1.35 * concMeta.rotationSpeed}
        rotationIntensity={0.12}
        floatIntensity={0.28}
      >
        <group ref={groupRef}>
          {/* Central Essence Core */}
          <mesh>
            <sphereGeometry args={[0.26, 28, 28]} />
            <meshPhysicalMaterial
              color={coreColor}
              emissive={coreColor}
              emissiveIntensity={0.9 * depth}
              roughness={0.12}
              metalness={0.25}
              clearcoat={1}
              toneMapped={false}
            />
          </mesh>

          {/* Electron Orbital Rings */}
          <mesh ref={orbitRing1Ref} rotation={[Math.PI / 2.3, 0.3, 0]}>
            <torusGeometry args={[compact ? 1.85 : 2.25, 0.009, 12, 120]} />
            <meshBasicMaterial
              color={coreColor}
              transparent
              opacity={0.34}
            />
          </mesh>
          <mesh ref={orbitRing2Ref} rotation={[-Math.PI / 3.1, 0.75, 0.2]}>
            <torusGeometry args={[compact ? 1.55 : 1.92, 0.008, 12, 120]} />
            <meshBasicMaterial
              color="#D4A373"
              transparent
              opacity={0.25}
            />
          </mesh>

          {/* Glowing Chemical Bonds */}
          {bonds.map((bond) => (
            <ChemicalBond
              key={bond.key}
              start={bond.start}
              end={bond.end}
              colorA={bond.colorA}
              colorB={bond.colorB}
            />
          ))}

          {/* Scent Element Nuclei */}
          {nodes.map((node) => {
            // Bloom glow & emissive strength proportional to % and concentration depth
            const glowIntensity =
              (0.55 + (node.percent / 100) * 1.45) * depth;

            return (
              <group key={node.symbol} position={node.position}>
                {node.layer === "top" && (
                  /* TOP: Clear luminous glass sphere */
                  <mesh>
                    <sphereGeometry args={[node.radius, 32, 32]} />
                    <meshPhysicalMaterial
                      color={node.color}
                      emissive={node.color}
                      emissiveIntensity={glowIntensity}
                      transmission={0.45}
                      thickness={0.8}
                      roughness={0.08}
                      ior={1.45}
                      clearcoat={1}
                      toneMapped={false}
                    />
                  </mesh>
                )}

                {node.layer === "heart" && (
                  /* HEART: Smooth 20-faced polyhedron (Icosahedron) */
                  <mesh>
                    <icosahedronGeometry args={[node.radius * 1.05, 1]} />
                    <meshPhysicalMaterial
                      color={node.color}
                      emissive={node.color}
                      emissiveIntensity={glowIntensity * 0.92}
                      roughness={0.2}
                      metalness={0.28}
                      clearcoat={0.85}
                      toneMapped={false}
                    />
                  </mesh>
                )}

                {node.layer === "base" && (
                  /* BASE: Deep, grounded faceted crystal (Octahedron) */
                  <mesh rotation={[0.3, 0.5, 0.2]}>
                    <octahedronGeometry args={[node.radius * 1.15, 0]} />
                    <meshPhysicalMaterial
                      color={node.color}
                      emissive={node.color}
                      emissiveIntensity={glowIntensity * 0.85}
                      roughness={0.18}
                      metalness={0.68}
                      clearcoat={0.9}
                      flatShading
                      toneMapped={false}
                    />
                  </mesh>
                )}

                {/* Subtle inner halo ring around larger nuclei */}
                {node.percent >= 25 && (
                  <mesh rotation={[Math.PI / 2, 0.4, 0]}>
                    <torusGeometry
                      args={[node.radius * 1.38, 0.008, 10, 48]}
                    />
                    <meshBasicMaterial
                      color={node.color}
                      transparent
                      opacity={0.45}
                    />
                  </mesh>
                )}

                {showLabels && (
                  <AtomLabelSprite
                    symbol={node.symbol}
                    percent={node.percent}
                    color={node.color}
                    yOffset={node.radius + 0.28}
                  />
                )}
              </group>
            );
          })}
        </group>
      </Float>

      {/* Concentration-driven aromatic mist particles */}
      <Sparkles
        count={compact ? Math.round(concMeta.sparkleDensity * 0.45) : concMeta.sparkleDensity}
        scale={compact ? [4.2, 3.6, 4.2] : [6.2, 5.2, 6.2]}
        size={concentration === "Extrait" ? 2.6 : concentration === "EDP" ? 2.0 : 1.5}
        speed={0.28 * concMeta.rotationSpeed}
        opacity={concentration === "Extrait" ? 0.72 : concentration === "EDP" ? 0.52 : 0.36}
        color={coreColor}
      />
    </>
  );
}

export default function MoleculeCanvas({
  items,
  concentration,
  interactive = true,
  showLabels = true,
  enableBloom = true,
  compact = false,
}: MoleculeCanvasProps) {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={compact ? [1, 1.4] : [1, 1.8]}
        camera={{ position: [0, 0.25, compact ? 4.8 : 5.4], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <MoleculeAssembly
          items={items}
          concentration={concentration}
          showLabels={showLabels}
          compact={compact}
        />

        {interactive && (
          <OrbitControls
            enablePan={false}
            minDistance={3.2}
            maxDistance={8.5}
            enableDamping
            dampingFactor={0.06}
          />
        )}

        {enableBloom && (
          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.82}
              intensity={concentration === "Extrait" ? 0.65 : concentration === "EDP" ? 0.48 : 0.34}
              radius={0.62}
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
