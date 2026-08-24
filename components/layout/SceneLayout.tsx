"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SceneLayoutProps {
  visual?: ReactNode;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function SceneLayout({
  visual,
  eyebrow,
  title,
  subtitle,
  actions,
  className,
}: SceneLayoutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative w-full h-[100dvh] flex flex-col justify-between items-center text-center px-5 py-6 overflow-hidden select-none pointer-events-auto",
        "pt-safe pb-safe",
        className
      )}
    >
      {/* 1. VISUAL ZONE (Top 15% -> 55%) - MUST ALLOW POINTER EVENTS FOR SWIPE DECK AND BRACELET HOLD */}
      <div className="w-full h-[45%] flex items-center justify-center relative mt-2 pointer-events-auto z-30">
        {visual}
      </div>

      {/* 2. COPY ZONE (Middle 55% -> 75%) */}
      <div className="w-full max-w-[340px] mx-auto space-y-2 flex flex-col items-center justify-center relative z-20 pointer-events-none">
        {eyebrow && (
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#ff9fc3] font-mono font-medium block">
            {eyebrow}
          </span>
        )}
        {title && (
          typeof title === "string" ? (
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-bold text-gradient-pink leading-[1.05] tracking-tight">
              {title}
            </h2>
          ) : (
            title
          )
        )}
        {subtitle && (
          <p className="text-xs sm:text-sm text-white/75 font-serif-title italic font-light leading-relaxed max-w-[300px] mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      {/* 3. ACTION ZONE (Bottom 75% -> 88%) */}
      <div className="w-full flex items-center justify-center relative z-50 pointer-events-auto mb-8 min-h-[56px]">
        {actions}
      </div>
    </motion.div>
  );
}
