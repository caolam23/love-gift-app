"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TapHeartItem {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

export function TapHearts() {
  const [hearts, setHearts] = useState<TapHeartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setMounted(true);
    });

    const handleTap = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        target.closest("button, a, input, textarea, select, [data-interactive='true'], .interactive")
      ) {
        return;
      }

      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      const newHearts: TapHeartItem[] = Array.from({ length: 3 }).map((_, i) => ({
        id: Date.now() + i + Math.random(),
        x: clientX + (Math.random() - 0.5) * 40,
        y: clientY + (Math.random() - 0.5) * 40,
        size: Math.random() * 10 + 14,
        rotation: (Math.random() - 0.5) * 30,
      }));

      setHearts((prev) => [...prev.slice(-15), ...newHearts]);
    };

    window.addEventListener("click", handleTap);
    return () => window.removeEventListener("click", handleTap);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, scale: 0.2, x: h.x - h.size / 2, y: h.y - h.size / 2, rotate: h.rotation }}
            animate={{ scale: 1, y: h.y - 80, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            onAnimationComplete={() => {
              setHearts((prev) => prev.filter((item) => item.id !== h.id));
            }}
            className="absolute text-[#ff4d8d] drop-shadow-[0_0_8px_#ff4d8d] pointer-events-none"
            style={{ width: h.size, height: h.size }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="pointer-events-none">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
