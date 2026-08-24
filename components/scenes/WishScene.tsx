"use client";

import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";
import { WishHeart3D } from "../three/WishHeart3D";
import { WishParticles } from "../three/WishParticles";

interface WishSceneProps {
  wishes?: string[];
  onNext: () => void;
}

export function WishScene({ wishes, onNext }: WishSceneProps) {
  const [currentWishIndex, setCurrentWishIndex] = useState(0);
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
    });
  }, []);

  const activeWishes =
    wishes && wishes.length > 0
      ? wishes
      : [
          "Chúc em luôn vững tin.",
          "Cứ bình tĩnh và làm hết sức mình nhé.",
          "Mong mọi cố gắng của em sẽ đưa em đến nơi em thật sự muốn đến ♡",
        ];

  // Sequential Wish Carousel Timer (~2.5s per wish)
  useEffect(() => {
    if (currentWishIndex >= activeWishes.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentWishIndex((prev) => prev + 1);
    }, 2500);

    return () => clearTimeout(timer);
  }, [currentWishIndex, activeWishes.length]);

  if (!isMounted) return null;

  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      {/* Background Volumetric Spotlight */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#be245e]/30 via-[#400614]/15 to-transparent blur-[80px] animate-pulse pointer-events-none" />
      </div>

      {hasWebGlError ? (
        <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] shadow-[0_0_60px_rgba(255,77,141,0.6)] flex items-center justify-center animate-pulse pointer-events-none">
          <span className="text-white text-4xl">♡</span>
        </div>
      ) : (
        <div className="w-full h-72 sm:h-80 relative pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 7.5], fov: 38 }}
            dpr={[1, 1.5]}
            style={{ pointerEvents: "none" }}
            onError={() => setHasWebGlError(true)}
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[-3, 3, 4]} intensity={1.6} color="#FFE0EC" />
            <directionalLight position={[3, 1, -3]} intensity={0.8} color="#FF6D9B" />
            <pointLight position={[0, 4, 2]} intensity={1.2} color="#FFFFFF" />

            <group position={[0, 0.4, 0]}>
              <WishHeart3D />
            </group>
            <WishParticles />
          </Canvas>
        </div>
      )}
    </div>
  );

  const titleNode = (
    <div className="flex flex-col items-center space-y-2.5 max-w-[360px] mx-auto text-center px-4 pointer-events-none">
      {/* Heading with safe Vietnamese typography */}
      <h2 className="text-2xl sm:text-3xl font-serif-title font-semibold text-white tracking-normal leading-snug pointer-events-none">
        Một lời chúc nhỏ ♡
      </h2>

      {/* Sequential Wish Carousel Text (Animates whole sentence - NO character splitting) */}
      <div className="min-h-[52px] flex items-center justify-center overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentWishIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-sm sm:text-base text-[#ff9fc3] font-sans font-medium italic text-center tracking-normal leading-relaxed pointer-events-none"
          >
            {activeWishes[currentWishIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );

  const actionNode = (
    <button
      type="button"
      onClick={onNext}
      aria-label="Continue to next scene"
      className={`relative z-50 pointer-events-auto touch-manipulation select-none h-[52px] min-w-[145px] px-9 rounded-full glass-panel border border-[#ff4d8d]/35 text-white font-medium text-sm sm:text-base shadow-[0_0_28px_rgba(255,77,141,0.3)] hover:border-[#ff4d8d]/60 active:scale-96 transition-all duration-300 inline-flex items-center justify-center gap-2 interactive cursor-pointer ${
        currentWishIndex === activeWishes.length - 1 ? "ring-2 ring-[#ff4d8d]/60 shadow-[0_0_40px_rgba(255,77,141,0.55)]" : "opacity-85"
      }`}
    >
      Tiếp tục <ChevronRight className="w-4 h-4 text-[#ff4d8d]" />
    </button>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow="GỬI EM"
      title={titleNode}
      actions={actionNode}
      className="bg-[radial-gradient(circle_at_50%_32%,rgba(190,36,94,0.22),rgba(40,6,20,0.1)_40%,#040307_80%)]"
    />
  );
}
