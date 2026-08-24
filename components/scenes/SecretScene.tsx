"use client";

import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { WishHeart3D } from "../three/WishHeart3D";
import { WishParticles } from "../three/WishParticles";

interface SecretSceneProps {
  eyebrow?: string;
  title?: string;
  message?: string;
  onNext: () => void;
}

export function SecretScene({ eyebrow, title, message, onNext }: SecretSceneProps) {
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
  }, []);

  if (!isMounted) return null;

  const displayEyebrow = eyebrow || "CHO NHỮNG NGÀY PHÍA TRƯỚC";
  const displayTitle = title || "Cố lên nhé em ♡";
  const displayMessage =
    message || "Cứ bình tĩnh, tự tin\nvà làm hết sức mình nhé.";

  const handleContinueClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    console.log("[07 SecretScene] Continue clicked");
    onNext();
  };

  return (
    <section className="relative w-full h-[100dvh] overflow-hidden select-none bg-[#050307] flex flex-col justify-between items-center text-center px-6 pt-safe pb-safe">
      {/* 1. SINGLE UNIFIED FULL-VIEWPORT BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(
              circle at 50% 27%,
              rgba(217, 76, 120, 0.16) 0%,
              rgba(80, 12, 40, 0.07) 35%,
              rgba(15, 4, 10, 0.02) 60%,
              #050307 85%
            )`,
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(
              circle at 50% 58%,
              rgba(120, 25, 70, 0.04) 0%,
              transparent 45%
            )`,
          }}
        />
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[35vw] max-w-[240px] h-[40vh] bg-gradient-to-b from-[#ff4d8d]/08 via-[#ff4d8d]/02 to-transparent blur-[50px] pointer-events-none" />
      </div>

      {/* 2. FULLSCREEN TRANSPARENT 3D CANVAS (INSET-0) - STRICTLY POINTER-EVENTS-NONE */}
      {!hasWebGlError && (
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 7.5], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
            style={{ background: "transparent", pointerEvents: "none" }}
            onError={() => setHasWebGlError(true)}
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[-3, 3, 4]} intensity={1.5} color="#FFE0EC" />
            <directionalLight position={[3, 1, -3]} intensity={0.8} color="#FF6D9B" />
            <pointLight position={[0, 4, 2]} intensity={1.1} color="#FFFFFF" />

            <group position={[0, 1.35, 0]}>
              <WishHeart3D />
            </group>

            <WishParticles />
          </Canvas>
        </div>
      )}

      {/* 3D WebGL Silhouette Fallback */}
      {hasWebGlError && (
        <div className="absolute top-[27%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] shadow-[0_0_40px_rgba(255,77,141,0.45)] flex items-center justify-center animate-pulse pointer-events-none">
            <span className="text-white text-2xl">♡</span>
          </div>
        </div>
      )}

      {/* 3. COPY ZONE (Middle height, pointer-events-none) */}
      <div className="relative z-20 w-full flex-1 flex flex-col items-center justify-end pb-8 pointer-events-none">
        <div className="w-full max-w-[320px] mx-auto space-y-2.5 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#efa0b7] font-mono font-medium block pointer-events-none">
            {displayEyebrow}
          </span>

          <h2 className="text-2xl sm:text-3xl font-serif-title font-semibold text-[#fff3f6] tracking-normal leading-snug pointer-events-none">
            {displayTitle}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-sm sm:text-base text-[#fff5f8]/72 font-sans font-medium text-center tracking-normal leading-[1.55] max-w-[290px] mx-auto whitespace-pre-line pointer-events-none"
          >
            {displayMessage}
          </motion.p>
        </div>
      </div>

      {/* 4. CTA ACTION ZONE - ELEVATED WITH SAFE MARGIN TO CLEAR IOS SAFARI BOTTOM BAR */}
      <div className="relative z-[100] w-full flex items-center justify-center mb-10 pb-[max(1rem,env(safe-area-inset-bottom))] pointer-events-auto">
        <button
          type="button"
          onClick={handleContinueClick}
          aria-label="Continue to ending scene"
          className="relative z-[100] pointer-events-auto touch-manipulation select-none h-[54px] min-w-[150px] px-9 rounded-full glass-panel border border-[#ff4d8d]/35 text-white font-medium text-sm sm:text-base shadow-[0_0_35px_rgba(220,70,125,0.2)] hover:border-[#ff4d8d]/60 active:scale-96 transition-all duration-300 inline-flex items-center justify-center gap-2 interactive cursor-pointer"
        >
          Tiếp tục <ChevronRight className="w-4 h-4 text-[#ff4d8d]" />
        </button>
      </div>
    </section>
  );
}
