"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";
import { GiftBow } from "./GiftBow";
import { GiftHeartEmblem } from "./GiftHeartEmblem";

interface GiftBoxModelProps {
  isOpen: boolean;
}

export function GiftBoxModel({ isOpen }: GiftBoxModelProps) {
  const boxGroupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  // 1. Rich Deep Velvet Burgundy Material for main box body
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#420a1b",
        roughness: 0.36,
        metalness: 0.08,
        clearcoat: 0.4,
        clearcoatRoughness: 0.25,
      }),
    []
  );

  // 2. Slightly Lighter Burgundy for Lid with velvet sheen
  const lidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#521226",
        roughness: 0.34,
        metalness: 0.1,
        clearcoat: 0.45,
        clearcoatRoughness: 0.2,
      }),
    []
  );

  // 3. Satin Rose Gold / Champagne Ribbon Material with lustrous metallic highlight
  const ribbonMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e297a8",
        emissive: "#7a2e41",
        emissiveIntensity: 0.18,
        roughness: 0.15,
        metalness: 0.28,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
      }),
    []
  );

  // 4. Interior Velvet Cushion Material (Revealed on open)
  const cushionMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6b1b33",
        roughness: 0.75,
        metalness: 0.05,
      }),
    []
  );

  useFrame((state, delta) => {
    // Gentle Idle Rotation when box is closed
    if (boxGroupRef.current) {
      if (!isOpen) {
        boxGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
        boxGroupRef.current.scale.y = THREE.MathUtils.lerp(boxGroupRef.current.scale.y, 1, delta * 3);
        boxGroupRef.current.scale.x = THREE.MathUtils.lerp(boxGroupRef.current.scale.x, 1, delta * 3);
        boxGroupRef.current.scale.z = THREE.MathUtils.lerp(boxGroupRef.current.scale.z, 1, delta * 3);
      } else {
        // Subtle scale-up push-in when opened
        boxGroupRef.current.scale.y = THREE.MathUtils.lerp(boxGroupRef.current.scale.y, 1.04, delta * 3);
        boxGroupRef.current.scale.x = THREE.MathUtils.lerp(boxGroupRef.current.scale.x, 1.04, delta * 3);
        boxGroupRef.current.scale.z = THREE.MathUtils.lerp(boxGroupRef.current.scale.z, 1.04, delta * 3);
      }
    }

    // Physically Believable Lid Easing Animation
    if (lidRef.current) {
      if (isOpen) {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 1.28, delta * 3.8);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, -1.18, delta * 3.8);
        lidRef.current.position.z = THREE.MathUtils.lerp(lidRef.current.position.z, -0.38, delta * 3.8);
      } else {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 0.78, delta * 3.8);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, 0, delta * 3.8);
        lidRef.current.position.z = THREE.MathUtils.lerp(lidRef.current.position.z, 0, delta * 3.8);
      }
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.2}>
      <group ref={boxGroupRef} position={[0, -0.1, 0]}>
        {/* Main Base Velvet Box */}
        <RoundedBox
          args={[2.7, 1.55, 2.45]}
          radius={0.12}
          smoothness={5}
          material={bodyMaterial}
          position={[0, -0.05, 0]}
        />

        {/* Interior Velvet Cushion (Revealed when opened) */}
        <RoundedBox
          args={[2.45, 0.4, 2.2]}
          radius={0.08}
          smoothness={4}
          material={cushionMaterial}
          position={[0, 0.45, 0]}
        />

        {/* Satin Ribbons on Base Box */}
        <RoundedBox
          args={[0.32, 1.56, 2.47]}
          radius={0.04}
          smoothness={3}
          material={ribbonMaterial}
          position={[0, -0.05, 0]}
        />
        <RoundedBox
          args={[2.72, 1.56, 0.32]}
          radius={0.04}
          smoothness={3}
          material={ribbonMaterial}
          position={[0, -0.05, 0]}
        />

        {/* Metallic Heart Emblem on Front Face */}
        <group position={[0, -0.05, 1.25]}>
          <GiftHeartEmblem scale={0.18} />
        </group>

        {/* Lid Group (Includes Lid, Lid Ribbons, and Top 3D Bow) */}
        <group ref={lidRef} position={[0, 0.78, 0]}>
          <RoundedBox
            args={[2.82, 0.32, 2.57]}
            radius={0.1}
            smoothness={5}
            material={lidMaterial}
          />

          <RoundedBox
            args={[0.33, 0.33, 2.59]}
            radius={0.03}
            smoothness={3}
            material={ribbonMaterial}
          />
          <RoundedBox
            args={[2.84, 0.33, 0.33]}
            radius={0.03}
            smoothness={3}
            material={ribbonMaterial}
          />

          <GiftBow />
        </group>
      </group>
    </Float>
  );
}
