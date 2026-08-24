"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowDown } from "lucide-react";
import { Container } from "../common/Container";

interface GiftTeaserSceneProps {
  eyebrow: string;
  heading: string;
  buttonText: string;
  onDiscover: () => void;
}

export function GiftTeaserScene({
  eyebrow,
  heading,
  buttonText,
  onDiscover,
}: GiftTeaserSceneProps) {
  return (
    <section className="py-16 sm:py-24 relative z-10 text-center overflow-hidden">
      {/* Central Converging Spotlight */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[90px] opacity-25 animate-pulse" />
      </div>

      <Container className="relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-3"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#ff9fc3] font-mono font-medium inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#ff4d8d]" /> {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-gradient-pink leading-tight">
            {heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pt-4"
        >
          <button
            onClick={onDiscover}
            className="px-8 py-3.5 rounded-full glass-panel border border-[#ff4d8d]/40 text-white font-medium text-sm shadow-[0_0_25px_rgba(255,77,141,0.3)] hover:shadow-[0_0_35px_rgba(255,77,141,0.6)] active:scale-95 transition-all duration-300 inline-flex items-center gap-2 interactive cursor-pointer"
          >
            {buttonText} <ArrowDown className="w-4 h-4 text-[#ff4d8d] animate-bounce" />
          </button>
        </motion.div>
      </Container>
    </section>
  );
}
