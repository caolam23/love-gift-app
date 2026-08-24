"use client";

import { motion } from "framer-motion";

interface SceneProgressProps {
  currentStep: number;
  totalSteps: number;
  hidden?: boolean;
}

export function SceneProgress({
  currentStep,
  totalSteps,
  hidden = false,
}: SceneProgressProps) {
  if (hidden) return null;

  const formattedCurrent = String(currentStep).padStart(2, "0");
  const formattedTotal = String(totalSteps).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed bottom-3 right-4 z-40 px-2.5 py-1 rounded-full glass-panel border border-white/10 text-[10px] font-mono text-white/50 pointer-events-none select-none tracking-widest"
    >
      <span className="text-[#ff9fc3] font-semibold">{formattedCurrent}</span> / {formattedTotal}
    </motion.div>
  );
}
