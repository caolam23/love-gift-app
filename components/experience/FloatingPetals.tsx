"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

export function FloatingPetals() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setMounted(true);
    });
  }, []);

  const petals = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 40);
      const r3 = seededRandom(i + 80);
      const r4 = seededRandom(i + 120);

      return {
        id: i,
        left: 5 + r1 * 90,
        size: 10 + r2 * 10,
        duration: 12 + r3 * 8,
        delay: r4 * 6,
        rotate: r1 * 360,
        blur: r2 > 0.5 ? "blur-[1px]" : "blur-none",
        opacity: 0.2 + r3 * 0.35,
      };
    });
  }, []);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            y: "-10vh",
            x: `${p.left}vw`,
            rotate: p.rotate,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: [`${p.left}vw`, `${p.left + (p.id % 2 === 0 ? 6 : -6)}vw`, `${p.left}vw`],
            rotate: p.rotate + 360,
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          className={`absolute ${p.blur}`}
          style={{ width: p.size, height: p.size }}
        >
          <svg viewBox="0 0 30 30" fill="#ff4d8d" className="w-full h-full opacity-80">
            <path d="M15 0 C25 5, 30 15, 25 25 C20 30, 10 30, 5 25 C0 15, 5 5, 15 0 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
