"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useDeviceOrientation } from "@/hooks/useDeviceOrientation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PhoneParallaxProps {
  children: ReactNode;
  className?: string;
}

export function PhoneParallax({ children, className }: PhoneParallaxProps) {
  const { rotateX, rotateY } = useDeviceOrientation();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
      }}
      style={{ perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
