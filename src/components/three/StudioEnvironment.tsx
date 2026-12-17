"use client";

import { Environment, Lightformer } from "@react-three/drei";

interface StudioEnvironmentProps {
  resolution?: number;
  tintColor?: string;
}

/**
 * 100% Procedural Studio Lighting via Lightformers — zero external .hdr URLs.
 */
export default function StudioEnvironment({
  resolution = 256,
  tintColor = "#D4A373",
}: StudioEnvironmentProps) {
  return (
    <Environment resolution={resolution} frames={1}>
      {/* Overhead warm ivory softbox */}
      <Lightformer
        form="rect"
        intensity={2.4}
        color="#F4EFE6"
        scale={[10, 4, 1]}
        position={[0, 6, 2]}
        rotation={[Math.PI / 2.2, 0, 0]}
      />
      {/* Right amber key light */}
      <Lightformer
        form="circle"
        intensity={3.2}
        color={tintColor}
        scale={[5, 5, 1]}
        position={[6, 2, 4]}
        rotation={[0, -Math.PI / 3, 0]}
      />
      {/* Left copper rim light */}
      <Lightformer
        form="ring"
        intensity={2.2}
        color="#B07D52"
        scale={[4.5, 4.5, 1]}
        position={[-6, -1, 3]}
        rotation={[0, Math.PI / 3, 0]}
      />
      {/* Deep cool back-rim for sculptural glass edge separation */}
      <Lightformer
        form="rect"
        intensity={1.3}
        color="#4B5B6E"
        scale={[12, 6, 1]}
        position={[0, -4, -6]}
        rotation={[-Math.PI / 4, 0, 0]}
      />
    </Environment>
  );
}
