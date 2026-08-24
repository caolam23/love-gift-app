"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";

interface SecretMessageProps {
  isOpen: boolean;
  heading: string;
  message: string;
  onClose: () => void;
}

export function SecretMessage({ isOpen, heading, message, onClose }: SecretMessageProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-5 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full glass-panel rounded-3xl p-6 shadow-[0_0_50px_rgba(255,77,141,0.35)] text-center space-y-4 border border-[#ff4d8d]/30"
          >
            <button
              onClick={onClose}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors interactive"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#ff4d8d]/20 border border-[#ff4d8d]/40 flex items-center justify-center text-[#ff4d8d] mx-auto shadow-[0_0_20px_#ff4d8d]">
              <Heart className="w-5 h-5 fill-[#ff4d8d]" />
            </div>

            <h3 className="text-xl font-serif-title font-bold text-gradient-pink">
              {heading}
            </h3>

            <p className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/90 font-serif-title text-sm sm:text-base italic leading-relaxed">
              “{message}”
            </p>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 text-white/80 hover:text-white mx-auto flex items-center justify-center text-xs font-mono transition-colors"
            >
              ♡
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
