"use client";

import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles, Heart } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";
import { CrystalHeart } from "../three/CrystalHeart";
import { FloatingHearts } from "../three/FloatingHearts";
import { SceneLights } from "../three/SceneLights";

interface IntroSceneProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  buttonText: string;
  onStart: () => void;
}

export function IntroScene({
  eyebrow,
  title,
  subtitle,
  buttonText,
  onStart,
}: IntroSceneProps) {
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
  }, []);

  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      {/* Deep Rose Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[90px] opacity-35 animate-pulse pointer-events-none" />
      </div>

      {isMounted && !hasWebGlError ? (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 42 }}
          dpr={[1, 1.5]}
          style={{ pointerEvents: "none" }}
          onError={() => setHasWebGlError(true)}
        >
          <SceneLights />
          <CrystalHeart scale={1.1} beatSpeed={1} />
          <FloatingHearts count={10} />
        </Canvas>
      ) : (
        <div className="w-32 h-32 rounded-full bg-[#ff4d8d]/20 border border-[#ff4d8d]/50 flex items-center justify-center text-[#ff4d8d] animate-pulse pointer-events-none">
          <Heart className="w-12 h-12 fill-[#ff4d8d]" />
        </div>
      )}
    </div>
  );

  const actionNode = (
    <button
      type="button"
      onClick={onStart}
      className="relative z-50 pointer-events-auto touch-manipulation select-none h-[54px] px-9 rounded-full bg-gradient-to-r from-[#db356d] to-[#ff4d8d] text-white font-medium text-sm sm:text-base shadow-[0_0_30px_rgba(255,77,141,0.45)] hover:shadow-[0_0_40px_rgba(255,77,141,0.7)] active:scale-96 transition-all duration-300 inline-flex items-center gap-2.5 interactive cursor-pointer"
    >
      <Sparkles className="w-4 h-4 text-white" /> {buttonText}
    </button>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      actions={actionNode}
    />
  );
}
