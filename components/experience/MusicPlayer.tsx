"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music2, Volume2 } from "lucide-react";
import { AudioStatus } from "@/hooks/useAudio";

interface MusicPlayerProps {
  title: string;
  artist: string;
  isPlaying: boolean;
  audioStatus: AudioStatus;
  currentCue?: string | null;
  onTogglePlay: () => void;
}

export function MusicPlayer({
  title,
  artist,
  isPlaying,
  audioStatus,
  currentCue,
  onTogglePlay,
}: MusicPlayerProps) {
  const [showPanel, setShowPanel] = useState(false);
  const isUnavailable = audioStatus === "unavailable";

  useEffect(() => {
    if (showPanel) {
      const timer = setTimeout(() => setShowPanel(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showPanel]);

  const handleButtonClick = () => {
    if (isUnavailable) return;
    onTogglePlay();
    setShowPanel(true);
  };

  return (
    <>
      {/* Synced Cue Banner */}
      <AnimatePresence>
        {!isUnavailable && currentCue && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full glass-panel border border-[#ff4d8d]/30 text-center max-w-[85vw] pointer-events-none"
          >
            <p className="text-[11px] font-serif-title italic text-[#ff9fc3] tracking-wide">
              {currentCue}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Top-Right Circular Glass Music Button */}
      <div className="fixed top-[max(calc(env(safe-area-inset-top)+14px),18px)] right-[clamp(14px,4vw,20px)] z-50 flex flex-col items-end space-y-2 select-none">
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={handleButtonClick}
          className={`relative w-[44px] sm:w-[46px] h-[44px] sm:h-[46px] rounded-full glass-panel border border-white/15 flex items-center justify-center text-white shadow-lg backdrop-blur-xl transition-all duration-300 interactive cursor-pointer ${
            isPlaying
              ? "shadow-[0_0_20px_rgba(255,77,141,0.45)] border-[#ff4d8d]/40 opacity-100"
              : isUnavailable
              ? "opacity-55 cursor-default"
              : "opacity-85"
          }`}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {/* Pulse Ring when Playing */}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full border border-[#ff4d8d]/50 animate-ping opacity-30 pointer-events-none" />
          )}

          {isPlaying ? (
            <div className="flex items-center gap-0.5">
              <span className="w-0.5 h-3 bg-[#ff4d8d] animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-0.5 h-4 bg-[#ff4d8d] animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-0.5 h-2 bg-[#ff4d8d] animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          ) : (
            <Music2 className={`w-4 h-4 ${!isUnavailable ? "text-white/90" : "text-white/50"}`} />
          )}
        </motion.button>

        {/* Collapsible Song Info Panel */}
        <AnimatePresence>
          {!isUnavailable && showPanel && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -5 }}
              className="w-52 sm:w-56 glass-panel rounded-2xl p-3 border border-white/15 shadow-xl text-left space-y-0.5"
            >
              <div className="flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-[#ff4d8d] shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-xs font-medium text-white truncate">{title}</p>
                  <p className="text-[10px] text-white/50 truncate">{artist}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
