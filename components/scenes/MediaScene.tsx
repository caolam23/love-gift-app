"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ArrowLeftRight } from "lucide-react";
import { MediaItem } from "@/types/gift";
import { SceneLayout } from "../layout/SceneLayout";
import { SwipeDeck } from "../media/SwipeDeck";

interface MediaSceneProps {
  title: string;
  media: MediaItem[];
  onNext: () => void;
}

export function MediaScene({ title, media, onNext }: MediaSceneProps) {
  const [hasSwiped, setHasSwiped] = useState(false);
  const canSwipe = media && media.length > 1;

  const visualNode = (
    <div className="w-full h-full flex flex-col items-center justify-center relative pointer-events-auto">
      <SwipeDeck
        media={media}
        onSwipeSuccess={() => setHasSwiped(true)}
      />
    </div>
  );

  const subtitleNode = canSwipe ? (
    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/70 font-serif-title italic pointer-events-none">
      {!hasSwiped && (
        <motion.span
          animate={{ x: [-3, 3, -3] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#ff4d8d] shrink-0" />
        </motion.span>
      )}
      Vuốt để xem
    </span>
  ) : (
    <span className="text-xs sm:text-sm text-white/70 font-serif-title italic pointer-events-none">
      For You ♡
    </span>
  );

  const actionNode = (
    <button
      type="button"
      onClick={onNext}
      className="relative z-50 pointer-events-auto touch-manipulation select-none h-[52px] min-w-[145px] px-8 rounded-full glass-panel border border-[#ff4d8d]/35 text-white font-medium text-sm sm:text-base shadow-[0_0_25px_rgba(255,77,141,0.25)] hover:border-[#ff4d8d]/60 active:scale-96 transition-all duration-300 inline-flex items-center justify-center gap-2 interactive cursor-pointer"
    >
      Tiếp tục <ChevronRight className="w-4 h-4 text-[#ff4d8d]" />
    </button>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow="FOR YOU"
      title={title || "Dành riêng cho em ♡"}
      subtitle={subtitleNode}
      actions={actionNode}
    />
  );
}
