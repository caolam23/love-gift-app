"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export function GiftBow() {
  const ribbonMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#D98A9D",
        emissive: "#b35b71",
        emissiveIntensity: 0.15,
        roughness: 0.18,
        metalness: 0.15,
        clearcoat: 0.7,
        clearcoatRoughness: 0.1,
      }),
    []
  );

  return (
    <group position={[0, 0.18, 0]}>
      {/* Central Knot */}
      <RoundedBox args={[0.36, 0.28, 0.32]} radius={0.08} smoothness={4} material={ribbonMaterial} />

      {/* Left Loop */}
      <group position={[-0.45, 0.12, 0]} rotation={[0.2, 0, 0.3]}>
        <mesh material={ribbonMaterial} scale={[1.3, 0.45, 0.8]}>
          <torusGeometry args={[0.32, 0.08, 16, 32]} />
        </mesh>
      </group>

      {/* Right Loop */}
      <group position={[0.45, 0.12, 0]} rotation={[0.2, 0, -0.3]}>
        <mesh material={ribbonMaterial} scale={[1.3, 0.45, 0.8]}>
          <torusGeometry args={[0.32, 0.08, 16, 32]} />
        </mesh>
      </group>

      {/* Front Left Ribbon Tail */}
      <mesh
        position={[-0.22, -0.22, 0.35]}
        rotation={[0.6, -0.25, -0.3]}
        material={ribbonMaterial}
      >
        <boxGeometry args={[0.22, 0.55, 0.03]} />
      </mesh>

      {/* Front Right Ribbon Tail */}
      <mesh
        position={[0.22, -0.22, 0.35]}
        rotation={[0.6, 0.25, 0.3]}
        material={ribbonMaterial}
      >
        <boxGeometry args={[0.22, 0.55, 0.03]} />
      </mesh>
    </group>
  );
}
