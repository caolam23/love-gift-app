"use client";

import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";
import { WishHeart3D } from "../three/WishHeart3D";
import { WishParticles } from "../three/WishParticles";

interface WishSceneProps {
  wishes?: string[];
  onNext: () => void;
}

type WishPhase = "enter" | "reading" | "exit" | "done";

export function WishScene({ wishes, onNext }: WishSceneProps) {
  const [currentWishIndex, setCurrentWishIndex] = useState(0);
  const [phase, setPhase] = useState<WishPhase>("enter");
  const [ghostText, setGhostText] = useState<string | null>(null);
  const [sequenceComplete, setSequenceComplete] = useState(false);
  const [showCompletionBadge, setShowCompletionBadge] = useState(false);
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const activeWishes =
    wishes && wishes.length > 0
      ? wishes
      : [
          "Chúc em luôn vững tin.",
          "Cứ bình tĩnh và làm hết sức mình nhé.",
          "Mong mọi cố gắng của em sẽ đưa em đến nơi em thật sự muốn đến ♡",
        ];

  // Prevent SSR hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Adaptive reading duration formula
  const getReadingTime = (text: string): number => {
    return Math.min(3400, Math.max(1800, text.length * 45));
  };

  // Single State Machine Timer for Sequential Wishes
  useEffect(() => {
    if (!isMounted || sequenceComplete) return;

    let timer: NodeJS.Timeout;

    if (phase === "enter") {
      // Entrance duration (~500ms)
      timer = setTimeout(() => {
        setPhase("reading");
      }, 500);
    } else if (phase === "reading") {
      // Hold reading time adaptive to text length
      const currentText = activeWishes[currentWishIndex] || "";
      const holdTime = getReadingTime(currentText);

      timer = setTimeout(() => {
        setGhostText(currentText);
        setPhase("exit");
      }, holdTime);
    } else if (phase === "exit") {
      // Exit duration (~550ms)
      timer = setTimeout(() => {
        setGhostText(null);
        if (currentWishIndex < activeWishes.length - 1) {
          setCurrentWishIndex((prev) => prev + 1);
          setPhase("enter");
        } else {
          setPhase("done");
        }
      }, 550);
    } else if (phase === "done") {
      // Completion pause (~300ms) before unlocking CTA
      timer = setTimeout(() => {
        setSequenceComplete(true);
        setShowCompletionBadge(true);
        // Hide completion heart badge after 800ms
        setTimeout(() => setShowCompletionBadge(false), 800);
      }, 300);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [isMounted, phase, currentWishIndex, activeWishes, sequenceComplete]);

  if (!isMounted) return null;

  // 1. Visual Node (3D Heart Canvas)
  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      {/* Dimmed background glow during wish reading to focus viewer attention */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            opacity: phase === "reading" ? 0.65 : 0.85,
            scale: phase === "reading" ? 0.95 : 1,
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#be245e]/30 via-[#400614]/15 to-transparent blur-[80px] pointer-events-none"
        />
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

  // 2. Title & Sequential Wish Reading Node
  const titleNode = (
    <div className="flex flex-col items-center max-w-[340px] sm:max-w-[420px] mx-auto text-center px-4 pointer-events-none">
      {/* Elegant Vietnamese-safe Serif Title */}
      <h2 className="text-2xl sm:text-3xl font-serif-title font-semibold text-white tracking-normal leading-snug pointer-events-none mb-1">
        Một lời chúc nhỏ ♡
      </h2>

      {/* CLIPPED WISH VIEWPORT - HEART EXCLUSION ZONE GUARANTEE */}
      {/* Overflow-hidden prevents text from traveling higher into 3D heart zone */}
      <div className="relative w-full h-[84px] sm:h-[94px] overflow-hidden flex items-center justify-center my-2.5 pointer-events-none">
        {/* Soft Radial Focus Glow Behind Active Wish */}
        <AnimatePresence>
          {(phase === "enter" || phase === "reading") && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.15, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0 m-auto w-48 h-12 rounded-full bg-[#ff4d8d] blur-xl pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Faint Ghost Trail of Previous Wish (Subtle Depth) */}
        <AnimatePresence>
          {phase === "exit" && ghostText && !shouldReduceMotion && (
            <motion.p
              initial={{ opacity: 0.12, y: -12 }}
              animate={{ opacity: 0, y: -32 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute text-xs sm:text-sm text-[#ff9fc3]/40 font-sans font-medium italic text-center leading-relaxed pointer-events-none max-w-[300px] sm:max-w-[360px]"
            >
              {ghostText}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Active Animated Wish Message */}
        <AnimatePresence mode="wait">
          {phase !== "done" && (
            <motion.p
              key={currentWishIndex}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 26, scale: 0.97 }
              }
              animate={
                phase === "exit"
                  ? shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -44, scale: 0.985 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{
                duration: phase === "exit" ? 0.55 : 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-sm sm:text-base text-[#FBEFF3] font-sans font-medium text-center tracking-normal leading-[1.55] max-w-[310px] sm:max-w-[360px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] pointer-events-none px-2"
            >
              {activeWishes[currentWishIndex]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Sequential Progress Bar Indicator */}
      <div className="flex items-center justify-center gap-2 py-1 mt-1 pointer-events-none">
        {activeWishes.map((_, idx) => {
          const isActive = idx === currentWishIndex && !sequenceComplete;
          const isDone = idx < currentWishIndex || sequenceComplete;
          return (
            <motion.div
              key={idx}
              animate={{
                width: isActive ? 22 : 6,
                opacity: isActive ? 1 : isDone ? 0.65 : 0.25,
                backgroundColor: isActive ? "#ff4d8d" : isDone ? "#ff9fc3" : "#ffffff",
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="h-1.5 rounded-full"
            />
          );
        })}
      </div>
    </div>
  );

  // 3. Action Node (Continue Button with Lock/Unlock States)
  const actionNode = (
    <div className="relative flex flex-col items-center">
      {/* Optional Completion Heart Badge above CTA */}
      <AnimatePresence>
        {showCompletionBadge && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.8 }}
            animate={{ opacity: 1, y: -12, scale: 1.1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="absolute -top-6 text-[#ff4d8d] text-lg pointer-events-none"
          >
            ♡
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        disabled={!sequenceComplete}
        onClick={sequenceComplete ? onNext : undefined}
        aria-label="Continue to next scene"
        animate={{
          opacity: sequenceComplete ? 1 : 0.45,
          scale: sequenceComplete ? 1 : 0.98,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative z-50 touch-manipulation select-none h-[52px] min-w-[155px] px-8 rounded-full glass-panel border font-medium text-sm sm:text-base transition-all duration-300 inline-flex items-center justify-center gap-2.5 ${
          sequenceComplete
            ? "pointer-events-auto cursor-pointer border-[#ff4d8d]/60 text-white shadow-[0_0_32px_rgba(255,77,141,0.45)] ring-2 ring-[#ff4d8d]/50 hover:border-[#ff4d8d] hover:shadow-[0_0_40px_rgba(255,77,141,0.65)] active:scale-96"
            : "pointer-events-none cursor-not-allowed border-white/15 text-white/60 shadow-none"
        }`}
      >
        <span>Tiếp tục</span>
        {!sequenceComplete ? (
          /* Locked State Subtle Animated Dots */
          <span className="inline-flex items-center gap-1 ml-1 opacity-70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d8d] animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d8d] animate-pulse [animation-delay:200ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d8d] animate-pulse [animation-delay:400ms]" />
          </span>
        ) : (
          /* Unlocked State Interactive Arrow */
          <ChevronRight className="w-4 h-4 text-[#ff4d8d] transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </motion.button>
    </div>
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

