"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { triggerHaptic } from "@/lib/utils";

function FinalGlassHeartMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.5,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 2,
      bevelSize: 0.2,
      bevelThickness: 0.2,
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
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} geometry={geometry} scale={0.95}>
        <meshPhysicalMaterial
          color="#ff4d8d"
          emissive="#db356d"
          emissiveIntensity={0.6}
          roughness={0.12}
          metalness={0.2}
          transmission={0.75}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

export function FinalHeart3D() {
  const [tapCount, setTapCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
  }, []);

  const handleHeartClick = () => {
    const nextCount = tapCount + 1;
    setTapCount(nextCount);
    triggerHaptic(40);

    if (nextCount >= 5) {
      setShowEasterEgg(true);
      triggerHaptic(100);
      setTimeout(() => setShowEasterEgg(false), 3500);
      setTapCount(0);
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className="w-full h-64 sm:h-72 relative cursor-pointer interactive select-none"
      onClick={handleHeartClick}
    >
      {!hasWebGlError ? (
        <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.5]} onError={() => setHasWebGlError(true)}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ff9fc3" />
          <pointLight position={[-4, -4, -4]} intensity={0.8} color="#db356d" />
          <FinalGlassHeartMesh />
        </Canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-md opacity-80 animate-pulse" />
        </div>
      )}

      {/* Easter Egg Toast */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -10 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 z-30 px-5 py-2 rounded-full glass-panel border border-[#ff4d8d]/40 text-xs font-serif-title italic text-[#ff9fc3] shadow-xl"
          >
            Anh biết em sẽ bấm mà ♡
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
