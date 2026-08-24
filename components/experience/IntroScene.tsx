"use client";

import { motion } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";
import { Hero3D } from "./Hero3D";
import { Container } from "../common/Container";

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
  return (
    <section className="relative w-full h-[100dvh] flex flex-col items-center justify-between py-10 px-5 text-center overflow-hidden">
      {/* Top Eyebrow Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pt-safe"
      >
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#ff9fc3] font-mono font-medium inline-flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-[#ff4d8d]" /> {eyebrow}
        </span>
      </motion.div>

      {/* Center 3D Heart Object */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="w-full h-56 sm:h-64 my-auto relative flex items-center justify-center"
      >
        <Hero3D />
      </motion.div>

      {/* Bottom Text Content & Action */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="w-full pb-safe space-y-5"
      >
        <Container className="space-y-2">
          <h1 className="text-4xl sm:text-5xl font-serif-title font-bold text-gradient-pink tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-white/70 font-serif-title italic font-light max-w-xs mx-auto">
            {subtitle}
          </p>
        </Container>

        <div>
          <button
            onClick={onStart}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#db356d] to-[#ff4d8d] text-white font-medium text-sm shadow-[0_0_25px_rgba(255,77,141,0.4)] hover:shadow-[0_0_35px_rgba(255,77,141,0.7)] active:scale-95 transition-all duration-300 inline-flex items-center gap-2 interactive cursor-pointer"
          >
            {buttonText} <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
