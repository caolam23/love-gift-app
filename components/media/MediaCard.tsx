"use client";

import { useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";
import { MediaItem } from "@/types/gift";

interface MediaCardProps {
  item: MediaItem;
  isActive: boolean;
  onToggleMute?: (muted: boolean) => void;
}

export function MediaCard({ item, isActive }: MediaCardProps) {
  const [isMuted, setIsMuted] = useState(true);

  const handleVolumeToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-[28px] glass-panel border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden select-none">
      {item.type === "video" ? (
        <div className="relative w-full h-full bg-black">
          <video
            src={item.src}
            poster={item.poster}
            playsInline
            muted={isMuted}
            loop
            preload="metadata"
            autoPlay={isActive}
            className="w-full h-full object-cover"
          />
          {/* Mute/Unmute Action Pill */}
          <button
            onClick={handleVolumeToggle}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white/80 border border-white/20 flex items-center justify-center interactive z-20"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#ff4d8d]" />}
          </button>
        </div>
      ) : (
        <div className="relative w-full h-full bg-black/40">
          <Image
            src={item.src}
            alt={item.alt || "Visual decoration"}
            fill
            sizes="(max-width: 640px) 100vw, 400px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-50" />
        </div>
      )}
    </div>
  );
}
