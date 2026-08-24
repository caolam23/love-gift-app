"use client";

import { ReactNode } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { MediaItem } from "@/types/gift";
import { ImageMedia } from "./ImageMedia";
import { VideoMedia } from "./VideoMedia";

interface SwipeCardProps {
  item: MediaItem;
  isActive: boolean;
  canSwipe?: boolean;
  stackIndex: number; // 0 = top active, 1 = middle, 2 = bottom
  dragX: MotionValue<number>;
  onDragEnd?: (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => void;
  children?: ReactNode;
}

export function SwipeCard({
  item,
  isActive,
  canSwipe = true,
  stackIndex,
  dragX,
  onDragEnd,
}: SwipeCardProps) {
  // Rotation physics strictly for the active top card (stackIndex === 0)
  const rotateZ = useTransform(dragX, [-220, 0, 220], [-9, 0, 9]);

  if (stackIndex > 2) return null;

  const isDragAllowed = isActive && canSwipe;

  // Stack properties per layer
  const targetScale = stackIndex === 0 ? 1 : stackIndex === 1 ? 0.95 : 0.90;
  const targetY = stackIndex === 0 ? 0 : stackIndex === 1 ? 12 : 24;
  const targetOpacity = stackIndex === 0 ? 1 : stackIndex === 1 ? 0.85 : 0.5;
  const targetZIndex = stackIndex === 0 ? 30 : stackIndex === 1 ? 20 : 10;

  return (
    <motion.div
      animate={{
        scale: targetScale,
        y: targetY,
        opacity: targetOpacity,
      }}
      transition={{
        duration: 0.25,
        ease: [0.25, 1, 0.5, 1],
      }}
      style={{
        zIndex: targetZIndex,
        x: isDragAllowed ? dragX : 0,
        rotateZ: isDragAllowed ? rotateZ : 0,
        transformStyle: "preserve-3d",
        perspective: 1000,
        willChange: isActive ? "transform" : "auto",
      }}
      drag={isDragAllowed ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={isDragAllowed ? onDragEnd : undefined}
      whileTap={{ scale: isDragAllowed ? 0.985 : targetScale }}
      className={`absolute w-[min(78vw,320px)] aspect-[4/5] max-h-[44dvh] rounded-[28px] glass-panel border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.55)] overflow-hidden select-none touch-pan-y ${
        isDragAllowed
          ? "cursor-grab active:cursor-grabbing interactive pointer-events-auto border-[#ff4d8d]/25"
          : "pointer-events-none border-white/10"
      }`}
    >
      {/* Top Gloss Highlight Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/12 via-transparent to-black/30 pointer-events-none z-20" />

      {item.type === "video" ? (
        <VideoMedia src={item.src} poster={item.poster} isActive={isActive} />
      ) : (
        <ImageMedia src={item.src} alt={item.alt} priority={isActive} />
      )}
    </motion.div>
  );
}
