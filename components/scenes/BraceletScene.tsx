"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SceneLayout } from "../layout/SceneLayout";
import { triggerHaptic } from "@/lib/utils";

interface BraceletSceneProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  onSecretUnlocked: () => void;
}

export function BraceletScene({
  eyebrow,
  title,
  subtitle,
  image,
  onSecretUnlocked,
}: BraceletSceneProps) {
  const [pressProgress, setPressProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startHold = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    let current = 0;
    triggerHaptic(40);

    timerRef.current = setInterval(() => {
      current += 0.04;
      setPressProgress(Math.min(1, current));
      if (current >= 1) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        triggerHaptic(90);
        console.log("[BraceletScene] Long press complete -> unlocking secret");
        onSecretUnlocked();
      }
    }, 50);
  };

  const cancelHold = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPressProgress(0);
  };

  const visualNode = (
    <div
      data-interactive="true"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerCancel={cancelHold}
      onPointerLeave={cancelHold}
      className="relative z-30 w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-3xl glass-panel border border-[#ff4d8d]/30 shadow-[0_0_45px_rgba(255,77,141,0.3)] flex items-center justify-center p-4 cursor-pointer select-none pointer-events-auto touch-none interactive"
    >
      {/* Light Sweep Effect */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "200%" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none z-10"
      />

      {/* Progress Ring on Hold */}
      {pressProgress > 0 && (
        <svg className="absolute inset-0 w-full h-full p-1 pointer-events-none z-20" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#ff4d8d"
            strokeWidth="3"
            strokeDasharray={290}
            strokeDashoffset={290 * (1 - pressProgress)}
            strokeLinecap="round"
            className="transition-all duration-75"
          />
        </svg>
      )}

      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full pointer-events-none"
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] pointer-events-none"
        />
      </motion.div>
    </div>
  );

  const actionNode = (
    <span className="text-[11px] font-mono text-[#ff9fc3] tracking-widest uppercase animate-pulse pointer-events-none">
      Giữ món quà một chút...
    </span>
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
