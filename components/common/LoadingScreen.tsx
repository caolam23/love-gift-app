"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onLoaded?: () => void;
}

export function LoadingScreen({ onLoaded }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const isFinishedRef = useRef(false);

  const finishLoading = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    setProgress(100);
    setTimeout(() => {
      setIsFinished(true);
      onLoaded?.();
    }, 250);
  }, [onLoaded]);

  useEffect(() => {
    console.log("[Loader] mounted");
    let current = 0;

    // 1. Smooth deterministic progress ticker (0 to 100 in ~1.6s)
    const ticker = setInterval(() => {
      current += 5;
      if (current >= 100) {
        current = 100;
        clearInterval(ticker);
        finishLoading();
      }
      setProgress(current);
    }, 80);

    // 2. Absolute safety fallback (2200ms max)
    const safetyTimeout = setTimeout(() => {
      finishLoading();
    }, 2200);

    return () => {
      clearInterval(ticker);
      clearTimeout(safetyTimeout);
    };
  }, [finishLoading]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050509] px-6 select-none"
        >
          {/* Small line-art heart icon with smooth pulsing glow */}
          <div className="relative mb-6">
            <motion.svg
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-10 h-10 text-[#ff4d8d]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </motion.svg>
            <div className="absolute inset-0 bg-[#ff4d8d] blur-md opacity-30 rounded-full" />
          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-white/70 font-light mb-6 text-center">
            Đang chuẩn bị một điều đặc biệt...
          </p>

          {/* Progress bar container */}
          <div className="w-48 sm:w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-[#db356d] to-[#ff4d8d] rounded-full shadow-[0_0_10px_#ff4d8d] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="mt-3 text-[11px] text-white/40 font-mono">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
