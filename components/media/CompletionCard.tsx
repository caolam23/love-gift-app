"use client";

import { motion } from "framer-motion";
import { Sparkles, RotateCcw } from "lucide-react";

interface CompletionCardProps {
  onReplay: () => void;
}

export function CompletionCard({ onReplay }: CompletionCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 15 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="absolute w-[min(78vw,320px)] aspect-[4/5] max-h-[44dvh] rounded-[28px] glass-panel border border-[#ff4d8d]/35 shadow-[0_20px_60px_rgba(255,77,141,0.25)] flex flex-col items-center justify-center p-6 text-center space-y-4 select-none pointer-events-auto z-30 overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff4d8d]/10 via-transparent to-black/40 pointer-events-none z-10" />

      {/* Sparkling Heart Emblem */}
      <div className="relative z-20 w-14 h-14 rounded-full bg-[#ff4d8d]/20 border border-[#ff4d8d]/40 flex items-center justify-center text-[#ff4d8d] shadow-[0_0_30px_rgba(255,77,141,0.35)]">
        <Sparkles className="w-7 h-7 animate-pulse" />
      </div>

      {/* Title & Message */}
      <div className="relative z-20 space-y-1.5">
        <h4 className="text-white font-medium text-base sm:text-lg tracking-wide">
          Đã xem hết kỷ niệm ♡
        </h4>
        <p className="text-white/80 text-xs sm:text-sm font-serif-title italic leading-relaxed px-2">
          Tất cả những khoảnh khắc tuyệt vời nhất dành riêng cho em.
        </p>
      </div>

      {/* Replay Button */}
      <div className="relative z-20 pt-1">
        <button
          type="button"
          onClick={onReplay}
          className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/25 text-white text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 interactive cursor-pointer shadow-lg"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#ff4d8d]" />
          Xem lại từ đầu
        </button>
      </div>
    </motion.div>
  );
}
