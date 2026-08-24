"use client";

import { Sparkles, ArrowDown } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";

interface GiftTeaserSceneProps {
  eyebrow: string;
  title: string;
  buttonText: string;
  onDiscover: () => void;
}

export function GiftTeaserScene({
  eyebrow,
  title,
  buttonText,
  onDiscover,
}: GiftTeaserSceneProps) {
  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      {/* Central Converging Light Point */}
      <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[100px] opacity-35 animate-pulse pointer-events-none" />
      <div className="w-10 h-10 rounded-full bg-white/20 blur-md animate-ping pointer-events-none" />
    </div>
  );

  const actionNode = (
    <button
      type="button"
      onClick={onDiscover}
      className="relative z-50 pointer-events-auto touch-manipulation select-none h-[54px] px-9 rounded-full glass-panel border border-[#ff4d8d]/40 text-white font-medium text-sm sm:text-base shadow-[0_0_30px_rgba(255,77,141,0.4)] hover:shadow-[0_0_40px_rgba(255,77,141,0.7)] active:scale-96 transition-all duration-300 inline-flex items-center gap-2.5 interactive cursor-pointer"
    >
      <Sparkles className="w-4 h-4 text-[#ff4d8d]" /> {buttonText} <ArrowDown className="w-4 h-4 text-[#ff4d8d] animate-bounce" />
    </button>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow={eyebrow}
      title={title}
      actions={actionNode}
    />
  );
}
