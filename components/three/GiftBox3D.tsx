"use client";

import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { GiftBoxModel } from "./GiftBoxModel";
import { GiftSceneLights } from "./GiftSceneLights";
import { GiftParticles } from "./GiftParticles";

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
    const timer = setTimeout(() => setShowHint(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return null;

  if (hasWebGlError) {
    return (
      <div className="w-full h-64 sm:h-72 flex items-center justify-center relative pointer-events-none">
        <div
          className={`w-40 h-28 rounded-2xl bg-gradient-to-tr from-[#360916] to-[#47101F] border border-[#ff4d8d]/30 shadow-[0_0_50px_rgba(255,77,141,0.3)] flex flex-col items-center justify-center space-y-1 transition-transform duration-700 ${
            isOpen ? "scale-105 -rotate-6" : ""
          }`}
        >
          <span className="text-[#ff9fc3] text-lg">🎀</span>
          <span className="text-white/80 text-[10px] font-serif-title italic tracking-widest uppercase">
            Luxury Gift
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-72 sm:h-80 relative select-none">
      {/* Subtle Hint Overlay */}
      {showHint && !isOpen && (
        <div className="absolute top-1 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-serif-title italic text-white/80 pointer-events-none transition-opacity duration-500">
          Vuốt để xoay
        </div>
      )}

      {/* Volumetric Radial Glow Background behind box */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-[#ff4d8d] to-[#ffe1d8] blur-[90px] opacity-25 animate-pulse" />
      </div>

      <Canvas
        camera={{ position: [0, 1.8, 5.8], fov: 42 }}
        dpr={[1, 1.5]}
        onError={() => setHasWebGlError(true)}
      >
        <GiftSceneLights isOpen={isOpen} />
        <GiftBoxModel isOpen={isOpen} />
        <GiftParticles count={12} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 3.8}
          minAzimuthAngle={-Math.PI / 4.8}
          maxAzimuthAngle={Math.PI / 4.8}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
