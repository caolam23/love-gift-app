"use client";

import { motion } from "framer-motion";
import { FinalHeart3D } from "./FinalHeart3D";
import { ReplayButton } from "./ReplayButton";
import { Container } from "../common/Container";

interface EndingSceneProps {
  eyebrow: string;
  heading: string;
  subtitle: string;
  buttonText: string;
  onReplay: () => void;
}

export function EndingScene({
  eyebrow,
  heading,
  subtitle,
  buttonText,
  onReplay,
}: EndingSceneProps) {
  return (
    <section className="py-16 sm:py-24 text-center relative z-10 min-h-[85dvh] flex flex-col justify-between overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[100px] opacity-25 animate-pulse" />
      </div>

      <Container className="my-auto space-y-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-2.5"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#ff9fc3] font-mono font-medium block">
            {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-gradient-pink leading-tight">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-white/75 font-serif-title italic font-light max-w-xs mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        {/* 3D Crystal Heart / Glass Orb Centerpiece */}
        <FinalHeart3D />

        {/* Single Replay Button */}
        <div className="pt-2">
          <ReplayButton buttonText={buttonText} onReplay={onReplay} />
        </div>
      </Container>
    </section>
  );
}
