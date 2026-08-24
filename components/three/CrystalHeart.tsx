"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface CrystalHeartProps {
  scale?: number;
  beatSpeed?: number;
  isEnding?: boolean;
}

export function CrystalHeart({ scale = 1, beatSpeed = 1 }: CrystalHeartProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.55,
      bevelEnabled: true,
      bevelSegments: 16,
      steps: 2,
      bevelSize: 0.22,
      bevelThickness: 0.22,
    }),
    []
  );

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.4);
    shape.bezierCurveTo(0, 0.7, -0.5, 1.1, -1.0, 0.7);
    shape.bezierCurveTo(-1.5, 0.3, -1.3, -0.4, -0.6, -0.9);
    shape.bezierCurveTo(-0.3, -1.2, 0, -1.5, 0, -1.9);
    shape.bezierCurveTo(0, -1.5, 0.3, -1.2, 0.6, -0.9);
    shape.bezierCurveTo(1.3, -0.4, 1.5, 0.3, 1.0, 0.7);
    shape.bezierCurveTo(0.5, 1.1, 0, 0.7, 0, 0.4);

    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, [extrudeSettings]);

  useFrame((state) => {
    const time = state.clock.elapsedTime * beatSpeed;

    // Realistic Lub-Dub Heartbeat Scale Logic - Strictly capped at 1.06-1.07 max
    const cycle = (time * 1.1) % 1.2;
    let beatFactor = 0;
    if (cycle < 0.12) {
      beatFactor = Math.sin((cycle / 0.12) * Math.PI) * 0.04; // Lub (small first pulse)
    } else if (cycle > 0.16 && cycle < 0.32) {
      beatFactor = Math.sin(((cycle - 0.16) / 0.16) * Math.PI) * 0.068; // Dub (main second pulse)
    }

    const currentScale = scale * (1 + beatFactor);

    if (meshRef.current) {
      meshRef.current.scale.setScalar(currentScale);
      meshRef.current.rotation.y = Math.sin(time * 0.35) * 0.12; // Controlled rotation
      meshRef.current.rotation.x = Math.cos(time * 0.25) * 0.06;
    }

    // Glow & Emissive Sync with Beat
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.4 + beatFactor * 1.8;
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.3}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          ref={materialRef}
          color="#ff4d8d"
          emissive="#a82052"
          emissiveIntensity={0.4}
          roughness={0.06}
          metalness={0.18}
          transmission={0.85}
          thickness={0.85}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.94}
          ior={1.52}
        />
      </mesh>
    </Float>
  );
}
