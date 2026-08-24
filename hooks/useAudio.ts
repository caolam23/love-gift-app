"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MusicCue } from "@/types/gift";

export type AudioStatus = "idle" | "available" | "unavailable";

interface UseAudioProps {
  src: string;
  musicCues?: MusicCue[];
}

export function useAudio({ src, musicCues = [] }: UseAudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>(
    src ? "idle" : "unavailable"
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentCue, setCurrentCue] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !src) return;

    // Reuse existing audio instance or create client-side once
    if (!audioRef.current) {
      const audio = new Audio();
      audio.volume = 1.0;
      audio.preload = "auto";
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setAudioStatus("available");
    };

    const handleTimeUpdate = () => {
      const time = audio.currentTime;
      setCurrentTime(time);

      if (musicCues.length > 0) {
        const activeCue = [...musicCues]
          .reverse()
          .find((cue) => time >= cue.time && time < cue.time + 6);
        setCurrentCue(activeCue ? activeCue.text : null);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = () => {
      setAudioStatus("unavailable");
      setIsPlaying(false);
      console.warn("[Audio] Failed to load audio src:", src);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    if (audio.src !== window.location.origin + src && audio.src !== src) {
      audio.src = src;
    }

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [src, musicCues]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) {
      setAudioStatus("unavailable");
      return false;
    }

    console.log("[Audio] BEFORE PLAY", {
      src: audio.src,
      paused: audio.paused,
      muted: audio.muted,
      volume: audio.volume,
      readyState: audio.readyState,
      networkState: audio.networkState,
      currentTime: audio.currentTime,
    });

    try {
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      console.log("[Audio] PLAY SUCCESS");
      setIsPlaying(true);
      setAudioStatus("available");

      setTimeout(() => {
        if (audioRef.current) {
          console.log("[Audio] AFTER 2S", {
            currentTime: audioRef.current.currentTime,
            paused: audioRef.current.paused,
            muted: audioRef.current.muted,
            volume: audioRef.current.volume,
          });
        }
      }, 2000);

      return true;
    } catch (error) {
      console.error(
        "[Audio] PLAY FAILED",
        error instanceof DOMException
          ? {
              name: error.name,
              message: error.message,
            }
          : error
      );
      setIsPlaying(false);
      return false;
    }
  }, []);

  const pause = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((vol: number) => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.max(0, Math.min(1, vol));
  }, []);

  return {
    audioStatus,
    isPlaying,
    currentTime,
    duration,
    hasAudio: audioStatus === "available",
    currentCue,
    play,
    pause,
    togglePlay,
    seek,
    setVolume,
  };
}
