"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionTransition({ children, className, id }: SectionTransitionProps) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={cn("w-full py-16 sm:py-24 relative z-10", className)}
    >
      {children}
    </motion.section>
  );
}
