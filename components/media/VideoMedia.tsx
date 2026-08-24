"use client";

import { useRef, useEffect } from "react";

interface VideoMediaProps {
  src: string;
  poster?: string;
  isActive: boolean;
}

export function VideoMedia({ src, poster, isActive }: VideoMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    // Force strictly muted audio so video never interferes with background music
    videoRef.current.muted = true;
    videoRef.current.volume = 0;

    if (isActive) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isActive]);

  return (
    <div className="relative w-full h-full bg-black">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        muted
        autoPlay={isActive}
        loop
        preload="metadata"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
