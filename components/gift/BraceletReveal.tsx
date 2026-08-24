"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { scaleIn } from "@/lib/motion";

interface BraceletRevealProps {
  title: string;
  subtitle: string;
  image: string;
  eyebrow?: string;
}

export function BraceletReveal({
  title,
  subtitle,
  image,
  eyebrow = "FOR YOU",
}: BraceletRevealProps) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="w-full max-w-sm mx-auto text-center space-y-4"
    >
      {/* Product Display Card with Light Sweep Effect */}
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-3xl overflow-hidden glass-panel border border-[#ff4d8d]/30 shadow-[0_0_45px_rgba(255,77,141,0.3)] flex items-center justify-center p-4">
        {/* Light Sweep Animation Line */}
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none z-10"
        />

        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
          />
        </motion.div>
      </div>

      {/* Meta Text */}
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-[#ff9fc3] tracking-[0.2em] font-mono uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#ff4d8d]" /> {eyebrow}
        </span>
        <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-gradient-pink">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-white/75 font-light font-serif-title italic leading-relaxed max-w-xs mx-auto">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}
