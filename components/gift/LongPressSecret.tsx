"use client";

import { ReactNode } from "react";
import { useLongPress } from "@/hooks/useLongPress";

interface LongPressSecretProps {
  children: ReactNode;
  hint: string;
  onComplete: () => void;
}

export function LongPressSecret({ children, hint, onComplete }: LongPressSecretProps) {
  const { progress, isPressing, handlers } = useLongPress({
    onComplete,
    duration: 3000,
  });

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-block my-4 select-none touch-none">
      {/* Target Area */}
      <div {...handlers} className="relative cursor-pointer interactive">
        {children}

        {/* Circular Progress Overlay when Holding */}
        {isPressing && (
          <div className="absolute inset-0 rounded-3xl bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none z-20">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r={radius}
                className="text-white/20"
                strokeWidth="4"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                className="text-[#ff4d8d]"
                strokeWidth="4"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>
            <span className="text-white text-xs font-mono font-bold mt-1">
              {Math.ceil(3 - (progress / 100) * 3)}s
            </span>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-white/50 font-light italic font-serif-title text-center">
        {hint}
      </p>
    </div>
  );
}
