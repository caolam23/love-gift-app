"use client";

import { RotateCcw } from "lucide-react";
import { triggerHaptic } from "@/lib/utils";

interface ReplayButtonProps {
  buttonText?: string;
  onReplay: () => void;
}

export function ReplayButton({ buttonText = "Xem lại", onReplay }: ReplayButtonProps) {
  const handleClick = () => {
    triggerHaptic(50);
    window.scrollTo({ top: 0, behavior: "smooth" });
    onReplay();
  };

  return (
    <button
      onClick={handleClick}
      className="px-8 py-3.5 rounded-full glass-panel border border-[#ff4d8d]/30 text-white font-medium text-sm flex items-center justify-center gap-2.5 mx-auto shadow-lg hover:border-[#ff4d8d]/60 active:scale-95 transition-all duration-300 interactive cursor-pointer"
    >
      <RotateCcw className="w-4 h-4 text-[#ff4d8d]" /> {buttonText}
    </button>
  );
}
