"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function MiniHeartMesh({
  position,
  scale,
  opacity,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  opacity: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.2,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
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

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.position.y += delta * speed;
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.z += delta * 0.2;
      if (meshRef.current.position.y > 4.5) {
        meshRef.current.position.y = -4.5;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} geometry={geometry} scale={scale}>
      <meshStandardMaterial
        color="#ff4d8d"
        emissive="#db356d"
        emissiveIntensity={0.4}
        transparent
        opacity={opacity}
        roughness={0.2}
      />
    </mesh>
  );
}

export function FloatingHearts({ count = 10 }: { count?: number }) {
  const hearts = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const isForeground = i < 2;
      const isMidground = i >= 2 && i < 6;

      const r1 = seededRandom(i + 10);
      const r2 = seededRandom(i + 50);
      const r3 = seededRandom(i + 90);
      const r4 = seededRandom(i + 130);

      const z = isForeground ? (r1 * 1.5 + 0.5) : isMidground ? (r1 * 1.5 - 0.5) : (-r1 * 2 - 1.5);
      const scale = isForeground ? 0.24 : isMidground ? 0.16 : 0.1;
      const opacity = isForeground ? 0.45 : isMidground ? 0.65 : 0.35;
      const speed = r2 * 0.35 + 0.2;

      arr.push({
        id: i,
        position: [
          (r3 - 0.5) * 4.2,
          (r4 - 0.5) * 6,
          z,
        ] as [number, number, number],
        scale,
        opacity,
        speed,
      });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {hearts.map((h) => (
        <MiniHeartMesh
          key={h.id}
          position={h.position}
          scale={h.scale}
          opacity={h.opacity}
          speed={h.speed}
        />
      ))}
    </group>
  );
}
