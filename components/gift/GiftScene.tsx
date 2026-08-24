"use client";

import { useState } from "react";
import { Gift } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";
import { GiftBox3D } from "../three/GiftBox3D";
import { triggerHaptic } from "@/lib/utils";

interface GiftSceneProps {
  gift: {
    heading: string;
    subtitle: string;
    buttonText: string;
    eyebrow: string;
    revealTitle: string;
    revealSubtitle: string;
    image: string;
  };
  secret: {
    heading: string;
    message: string;
  };
  onOpenedComplete: () => void;
}

export function GiftScene({ gift, onOpenedComplete }: GiftSceneProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);

    triggerHaptic(80);
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([15, 30, 25]);
    }

    // 2.1s Scripted WOW Sequence before switching to BraceletScene
    setTimeout(() => {
      onOpenedComplete();
    }, 2100);
  };

  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      <GiftBox3D isOpen={isOpening} />
    </div>
  );

  const actionNode = (
    <div className="relative z-50 group flex items-center justify-center pointer-events-auto">
      {/* Subtle Halo Pulse Ring around Open CTA */}
      {!isOpening && (
        <span className="absolute inset-0 rounded-full border border-[#ff4d8d]/50 animate-ping opacity-25 pointer-events-none" />
      )}

      <button
        type="button"
        onClick={handleOpenGift}
        disabled={isOpening}
        aria-label="Open gift box"
        className={`relative z-50 pointer-events-auto touch-manipulation select-none h-[54px] px-9 rounded-full bg-gradient-to-r from-[#db356d] via-[#ff4d8d] to-[#ff6a9e] text-white font-medium text-sm sm:text-base shadow-[0_0_35px_rgba(255,77,141,0.45)] hover:shadow-[0_0_45px_rgba(255,77,141,0.7)] active:scale-95 transition-all duration-300 inline-flex items-center gap-2.5 interactive cursor-pointer ${
          isOpening ? "opacity-60 cursor-default scale-95" : ""
        }`}
      >
        <Gift className="w-4.5 h-4.5 text-white" />
        {isOpening ? "Đang mở quà..." : gift.buttonText || "Mở quà"}
      </button>
    </div>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow={gift.eyebrow || "FOR YOU"}
      title={gift.heading || "Món quà của em"}
      subtitle={gift.subtitle || "Anh đã chọn món quà nhỏ này cho em."}
      actions={actionNode}
    />
  );
}
