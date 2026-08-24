"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function SoftSparklePoint({
  position,
  scale,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed * 1.5;
      const opacityVal = 0.15 + (Math.sin(t) + 1) * 0.35;
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = opacityVal;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[0.018, 8, 8]} />
      <meshBasicMaterial color="#FFE0EC" transparent opacity={0.4} />
    </mesh>
  );
}

function FloatingWishHeart({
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
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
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
      meshRef.current.rotation.y += delta * 0.15;
      if (meshRef.current.position.y > 2.8) {
        meshRef.current.position.y = -2.8;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} geometry={geometry} scale={scale}>
      <meshStandardMaterial
        color="#D94C78"
        emissive="#7A173B"
        emissiveIntensity={0.2}
        transparent
        opacity={opacity}
        roughness={0.2}
      />
    </mesh>
  );
}

export function WishParticles() {
  // Exactly 7 small floating hearts
  const hearts = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 7; i++) {
      const r1 = seededRandom(i + 12);
      const r2 = seededRandom(i + 42);
      const r3 = seededRandom(i + 72);

      const isForeground = i === 0;
      const z = isForeground ? 1.0 : -r1 * 1.8 - 0.2;
      const scale = isForeground ? 0.07 : 0.045;
      const opacity = isForeground ? 0.3 : 0.5;
      const speed = r2 * 0.15 + 0.08;

      arr.push({
        id: i,
        position: [(r2 - 0.5) * 3.8, (r3 - 0.5) * 3.2, z] as [number, number, number],
        scale,
        opacity,
        speed,
      });
    }
    return arr;
  }, []);

  // Exactly 12 soft round sparkle points (NO square octahedrons)
  const sparkles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const r1 = seededRandom(i + 102);
      const r2 = seededRandom(i + 132);
      const r3 = seededRandom(i + 162);

      arr.push({
        id: i,
        position: [(r1 - 0.5) * 3.2, (r2 - 0.5) * 2.8, (r3 - 0.5) * 1.5] as [number, number, number],
        scale: r1 * 0.8 + 0.6,
        speed: r2 * 0.6 + 0.3,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {hearts.map((h) => (
        <FloatingWishHeart
          key={h.id}
          position={h.position}
          scale={h.scale}
          opacity={h.opacity}
          speed={h.speed}
        />
      ))}
      {sparkles.map((s) => (
        <SoftSparklePoint
          key={`sparkle-${s.id}`}
          position={s.position}
          scale={s.scale}
          speed={s.speed}
        />
      ))}
    </group>
  );
}
