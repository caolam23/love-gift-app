"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function CrystalHeartMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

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

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.06;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={meshRef} geometry={geometry} scale={1.1}>
        <meshPhysicalMaterial
          color="#ff4d8d"
          emissive="#db356d"
          emissiveIntensity={0.5}
          roughness={0.08}
          metalness={0.15}
          transmission={0.8}
          thickness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.92}
          ior={1.5}
        />
      </mesh>
    </Float>
  );
}

function FloatingParticles({ count = 30 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(i * 3 + 1);
      const r2 = seededRandom(i * 3 + 2);
      const r3 = seededRandom(i * 3 + 3);
      positions[i * 3] = (r1 - 0.5) * 10;
      positions[i * 3 + 1] = (r2 - 0.5) * 10;
      positions[i * 3 + 2] = (r3 - 0.5) * 6;
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#ff9fc3"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function Hero3D() {
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
  }, []);

  if (!isMounted) return null;

  if (hasWebGlError) {
    return (
      <div className="w-full h-full flex items-center justify-center relative pointer-events-none">
        <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-2xl opacity-40 animate-pulse" />
        <div className="w-24 h-24 rounded-full bg-[#ff4d8d]/20 border border-[#ff4d8d]/50 flex items-center justify-center text-[#ff4d8d]">
          ♡
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative pointer-events-none">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[80px] opacity-35 animate-pulse" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        onError={() => setHasWebGlError(true)}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 4]} intensity={1.6} color="#ffe0ec" />
        <pointLight position={[-4, -4, -4]} intensity={0.8} color="#db356d" />
        <CrystalHeartMesh />
        <FloatingParticles count={35} />
      </Canvas>
    </div>
  );
}
