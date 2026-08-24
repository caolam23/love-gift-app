"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface GiftBoxMeshProps {
  isOpen: boolean;
}

function GiftBoxMesh({ isOpen }: GiftBoxMeshProps) {
  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (boxRef.current && !isOpen) {
      boxRef.current.rotation.y += delta * 0.22;
    }
    if (lidRef.current) {
      if (isOpen) {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 2.3, delta * 3.5);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, -0.75, delta * 3.5);
      } else {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 0.85, delta * 3.5);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, 0, delta * 3.5);
      }
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={boxRef} scale={1.15}>
        {/* Base Burgundy Box Body */}
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[2, 1.7, 2]} />
          <meshStandardMaterial color="#2b0a1a" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Champagne/Pink Metallic Ribbons */}
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[2.04, 1.72, 0.35]} />
          <meshStandardMaterial color="#ff4d8d" roughness={0.12} metalness={0.65} emissive="#db356d" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.35, 1.72, 2.04]} />
          <meshStandardMaterial color="#ff4d8d" roughness={0.12} metalness={0.65} emissive="#db356d" emissiveIntensity={0.25} />
        </mesh>

        {/* Warm Interior Light Beam */}
        {isOpen && (
          <pointLight position={[0, 0.6, 0]} intensity={4.5} color="#ff9fc3" distance={5} />
        )}

        {/* Lid Group */}
        <group ref={lidRef} position={[0, 0.85, 0]}>
          <mesh>
            <boxGeometry args={[2.15, 0.35, 2.15]} />
            <meshStandardMaterial color="#3d0e25" roughness={0.25} metalness={0.75} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.18, 0.37, 0.37]} />
            <meshStandardMaterial color="#ff4d8d" roughness={0.12} metalness={0.65} emissive="#db356d" emissiveIntensity={0.25} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.37, 0.37, 2.18]} />
            <meshStandardMaterial color="#ff4d8d" roughness={0.12} metalness={0.65} emissive="#db356d" emissiveIntensity={0.25} />
          </mesh>
          {/* Metallic Bow Knot */}
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry args={[0.38, 20, 20]} />
            <meshStandardMaterial color="#ffe0ec" roughness={0.15} metalness={0.85} emissive="#ff4d8d" emissiveIntensity={0.35} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

interface GiftBox3DProps {
  isOpen: boolean;
}

export function GiftBox3D({ isOpen }: GiftBox3DProps) {
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
    const timer = setTimeout(() => setShowHint(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return null;

  if (hasWebGlError) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <div
          className={`w-36 h-36 rounded-2xl bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] shadow-[0_0_40px_#ff4d8d] flex items-center justify-center transition-transform duration-700 ${
            isOpen ? "scale-110 rotate-12" : ""
          }`}
        >
          <span className="text-white text-xs font-semibold tracking-widest uppercase">
            Gift Box
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-72 sm:h-80 relative">
      {/* Swipe Hint overlay */}
      {showHint && !isOpen && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-mono text-white/70 pointer-events-none transition-opacity duration-500">
          Vuốt để xoay 360°
        </div>
      )}

      <Canvas
        camera={{ position: [0, 1.4, 5.8], fov: 42 }}
        dpr={[1, 1.5]}
        onError={() => setHasWebGlError(true)}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 4]} intensity={1.5} color="#ffe0ec" />
        <pointLight position={[-4, -2, -4]} intensity={0.6} color="#db356d" />
        <GiftBoxMesh isOpen={isOpen} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 4}
          minAzimuthAngle={-Math.PI / 3}
          maxAzimuthAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
