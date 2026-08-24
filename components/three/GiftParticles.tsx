"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function HeartParticleMesh({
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
      depth: 0.15,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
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

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.position.y += delta * speed;
      meshRef.current.rotation.y += delta * 0.3;
      if (meshRef.current.position.y > 4) {
        meshRef.current.position.y = -3.5;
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

export function GiftParticles({ count = 12 }: { count?: number }) {
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(i + 5);
      const r2 = seededRandom(i + 35);
      const r3 = seededRandom(i + 65);

      const isForeground = i < 2;
      const z = isForeground ? r1 * 1.2 + 1.2 : -r1 * 2.5 - 0.5;
      const scale = isForeground ? 0.16 : 0.09;
      const opacity = isForeground ? 0.4 : 0.6;
      const speed = r2 * 0.3 + 0.15;

      arr.push({
        id: i,
        position: [(r2 - 0.5) * 5, (r3 - 0.5) * 5, z] as [number, number, number],
        scale,
        opacity,
        speed,
      });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {particles.map((p) => (
        <HeartParticleMesh
          key={p.id}
          position={p.position}
          scale={p.scale}
          opacity={p.opacity}
          speed={p.speed}
        />
      ))}
    </group>
  );
}
