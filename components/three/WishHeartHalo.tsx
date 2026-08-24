"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WishHeartHaloProps {
  heartWidth?: number;
}

export function WishHeartHalo({ heartWidth = 0.85 }: WishHeartHaloProps) {
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  const innerScale = heartWidth * 0.85;
  const outerScale = heartWidth * 1.15;

  useFrame((state, delta) => {
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.16;
      innerRingRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.12;
      outerRingRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  return (
    <group position={[0, 0, -0.15]}>
      {/* 1. Inner Soft Rose Ring */}
      <mesh ref={innerRingRef} scale={[innerScale, innerScale, 0.1]}>
        <torusGeometry args={[0.9, 0.009, 16, 64]} />
        <meshBasicMaterial color="#FF4D8D" transparent opacity={0.26} />
      </mesh>

      {/* 2. Outer Delicate Champagne Ring */}
      <mesh ref={outerRingRef} scale={[outerScale, outerScale, 0.1]}>
        <torusGeometry args={[0.9, 0.007, 16, 64]} />
        <meshBasicMaterial color="#FFE0EC" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}
