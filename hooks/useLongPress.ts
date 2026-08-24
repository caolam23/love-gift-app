"use client";

import { useState, useRef, useCallback } from "react";
import { triggerHaptic } from "@/lib/utils";

interface UseLongPressOptions {
  onComplete: () => void;
  duration?: number; // default 3000ms
}

export function useLongPress({ onComplete, duration = 3000 }: UseLongPressOptions) {
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const cancel = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    timerRef.current = null;
    intervalRef.current = null;
    setIsPressing(false);
    setProgress(0);
  }, []);

  const start = useCallback(
    (e: React.TouchEvent | React.MouseEvent) => {
      e.preventDefault();
      cancel();

      setIsPressing(true);
      startTimeRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const currentProgress = Math.min(100, (elapsed / duration) * 100);
        setProgress(currentProgress);
      }, 30);

      timerRef.current = setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setProgress(100);
        setIsPressing(false);
        triggerHaptic(100);
        onComplete();
      }, duration);
    },
    [cancel, duration, onComplete]
  );

  return {
    progress,
    isPressing,
    handlers: {
      onMouseDown: start,
      onMouseUp: cancel,
      onMouseLeave: cancel,
      onTouchStart: start,
      onTouchEnd: cancel,
      onTouchCancel: cancel,
    },
  };
}
