"use client";

import { motion } from "framer-motion";

export function GlowBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Rose Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#ff4d8d] rounded-full blur-[140px] opacity-30"
      />

      {/* Bottom Subtle Soft Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute -bottom-40 right-[-10%] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#db356d] rounded-full blur-[150px] opacity-20"
      />

      {/* Center ambient glow */}
      <div className="absolute top-1/3 left-[-10%] w-[250px] h-[250px] bg-[#932759] rounded-full blur-[130px] opacity-15" />
    </div>
  );
}
