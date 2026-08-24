"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useMotionValue, animate } from "framer-motion";
import { MediaItem } from "@/types/gift";
import { SwipeCard } from "./SwipeCard";
import { CompletionCard } from "./CompletionCard";
import { MediaIndicator } from "./MediaIndicator";
import { triggerHaptic } from "@/lib/utils";

interface SwipeDeckProps {
  media: MediaItem[];
  onSwipeSuccess?: () => void;
}

export function SwipeDeck({ media, onSwipeSuccess }: SwipeDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragX = useMotionValue(0);
  const isAnimatingRef = useRef(false);

  const total = media ? media.length : 0;
  const canSwipe = total > 1;
  const isCompleted = activeIndex >= total;

  // Trigger parent onSwipeSuccess when user performs their first swipe
  useEffect(() => {
    if (activeIndex > 0) {
      onSwipeSuccess?.();
    }
  }, [activeIndex, onSwipeSuccess]);

  const handleNext = useCallback(() => {
    if (!canSwipe) return;
    setActiveIndex((prev) => (prev >= total ? total : prev + 1));
  }, [canSwipe, total]);

  const handlePrev = useCallback(() => {
    if (!canSwipe) return;
    setActiveIndex((prev) => (prev <= 0 ? 0 : prev - 1));
  }, [canSwipe]);

  const handleReplay = useCallback(() => {
    dragX.set(0);
    setActiveIndex(0);
    triggerHaptic(20);
  }, [dragX]);

  // Keyboard navigation accessibility
  useEffect(() => {
    if (!canSwipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimatingRef.current) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canSwipe, handleNext, handlePrev]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    if (!canSwipe || isAnimatingRef.current) return;

    const offset = info.offset.x;
    const velocity = info.velocity.x;

    const isSwipe = Math.abs(offset) > 75 || Math.abs(velocity) > 500;

    if (!isSwipe) {
      // Spring back to center smoothly
      animate(dragX, 0, {
        type: "spring",
        stiffness: 320,
        damping: 26,
        mass: 0.8,
      });
      return;
    }

    const direction = offset < 0 ? -1 : 1;

    // Prevent dragging left past the end or dragging right past the beginning
    if ((direction === 1 && activeIndex === 0) || (direction === -1 && isCompleted)) {
      animate(dragX, 0, {
        type: "spring",
        stiffness: 350,
        damping: 25,
      });
      return;
    }

    // Lock animation during card fly-out
    isAnimatingRef.current = true;
    triggerHaptic(10);

    const flyTarget = direction * Math.max(window.innerWidth, 400) * 1.2;

    animate(dragX, flyTarget, {
      duration: 0.22,
      ease: "easeOut",
    }).then(() => {
      dragX.set(0);
      if (direction === -1) {
        handleNext();
      } else {
        handlePrev();
      }
      isAnimatingRef.current = false;
    });
  };

  if (!media || media.length === 0) return null;

  // Render max 3 visible stack cards
  const visibleCount = Math.min(3, media.length - activeIndex);

  const stackItems = Array.from({ length: Math.max(0, visibleCount) }, (_, stackIndex) => {
    const realIndex = activeIndex + stackIndex;
    return {
      item: media[realIndex],
      stackIndex,
      realIndex,
    };
  });

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-3 sm:space-y-4 pointer-events-auto">
      {/* 3D Stack Container */}
      <div className="relative w-[min(78vw,320px)] aspect-[4/5] max-h-[44dvh] flex items-center justify-center pointer-events-auto">
        {/* Render Active Media Cards */}
        {!isCompleted &&
          stackItems.map(({ item, stackIndex, realIndex }) => (
            <SwipeCard
              key={`${item.id}-${realIndex}`}
              item={item}
              isActive={stackIndex === 0}
              stackIndex={stackIndex}
              canSwipe={canSwipe}
              dragX={dragX}
              onDragEnd={handleDragEnd}
            />
          ))}

        {/* Render Completion Card when all items are swiped */}
        {isCompleted && <CompletionCard onReplay={handleReplay} />}
      </div>

      {/* Compact Media Indicator */}
      {canSwipe && (
        <div className="pt-1">
          <MediaIndicator
            total={total}
            activeIndex={Math.min(activeIndex, total - 1)}
            onSelect={(i) => {
              if (isAnimatingRef.current) return;
              dragX.set(0);
              setActiveIndex(i);
            }}
          />
        </div>
      )}
    </div>
  );
}
