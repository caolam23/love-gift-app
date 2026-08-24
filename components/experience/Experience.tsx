"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GiftData } from "@/types/gift";
import { useAudio } from "@/hooks/useAudio";
import { useDeviceOrientation } from "@/hooks/useDeviceOrientation";

import { LoadingScreen } from "../common/LoadingScreen";
import { GlowBackground } from "../common/GlowBackground";
import { NoiseOverlay } from "../common/NoiseOverlay";
import { FloatingPetals } from "./FloatingPetals";
import { TapHearts } from "./TapHearts";
import { MusicPlayer } from "./MusicPlayer";
import { SceneProgress } from "../layout/SceneProgress";

import { IntroScene } from "../scenes/IntroScene";
import { MediaScene } from "../scenes/MediaScene";
import { WishScene } from "../scenes/WishScene";
import { GiftTeaserScene } from "../scenes/GiftTeaserScene";
import { GiftScene } from "../gift/GiftScene";
import { BraceletScene } from "../scenes/BraceletScene";
import { SecretScene } from "../scenes/SecretScene";
import { EndingScene } from "../scenes/EndingScene";

export type SceneState =
  | "intro"
  | "media"
  | "wish"
  | "teaser"
  | "gift"
  | "reveal"
  | "secret"
  | "ending";

const SCENE_ORDER: SceneState[] = [
  "intro",
  "media",
  "wish",
  "teaser",
  "gift",
  "reveal",
  "secret",
  "ending",
];

interface ExperienceProps {
  data: GiftData;
}

export function Experience({ data }: ExperienceProps) {
  const [scene, setScene] = useState<SceneState>("intro");
  const [isLoading, setIsLoading] = useState(true);
  const { requestPermission } = useDeviceOrientation();

  const {
    audioStatus,
    isPlaying,
    currentCue,
    play,
    togglePlay,
  } = useAudio({
    src: data.music.src,
    musicCues: data.music.musicCues,
  });

  const changeScene = (nextScene: SceneState) => {
    console.log(`[Experience] Transitioning scene: ${scene} -> ${nextScene}`);
    setScene(nextScene);
  };

  const handleLoadingComplete = useCallback(() => {
    console.log("[Experience] loading false");
    setIsLoading(false);
  }, []);

  const handleStartIntro = () => {
    // 1. FIRST: Start audio synchronously right inside user tap gesture
    play().catch((err) => {
      console.warn("[Experience] Non-blocking audio play error on start:", err);
    });

    // 2. Immediately transition to media scene
    changeScene("media");

    // 3. Optional capabilities (device motion permission) requested asynchronously
    requestPermission().catch(() => {});
  };

  const handleReplay = () => {
    console.log("[Experience] REPLAY triggered -> returning to intro");
    changeScene("intro");
  };

  const currentStepIndex = SCENE_ORDER.indexOf(scene) + 1;
  const isProgressHidden = scene === "gift" || scene === "ending";

  return (
    <main className="w-screen h-[100dvh] bg-[#040307] text-[#fff7fa] relative overflow-hidden select-none">
      {/* Non-blocking Preloader */}
      {isLoading && <LoadingScreen onLoaded={handleLoadingComplete} />}

      {/* Visual Background Layers */}
      <GlowBackground />
      <NoiseOverlay />
      <FloatingPetals />
      <TapHearts />

      {/* Discrete 01 / 08 Progress Counter */}
      <SceneProgress
        currentStep={currentStepIndex}
        totalSteps={SCENE_ORDER.length}
        hidden={isProgressHidden}
      />

      {/* Sleek Floating Top-Right Music Player */}
      <MusicPlayer
        title={data.music.title}
        artist={data.music.artist}
        isPlaying={isPlaying}
        audioStatus={audioStatus}
        currentCue={currentCue}
        onTogglePlay={togglePlay}
      />

      {/* FULLSCREEN SCENE STATE MACHINE */}
      <AnimatePresence mode="popLayout">
        {scene === "intro" && (
          <motion.div key="intro" className="w-full h-full">
            <IntroScene
              eyebrow={data.intro.eyebrow}
              title={data.intro.title}
              subtitle={data.intro.subtitle}
              buttonText={data.intro.buttonText}
              onStart={handleStartIntro}
            />
          </motion.div>
        )}

        {scene === "media" && (
          <motion.div key="media" className="w-full h-full">
            <MediaScene
              title={data.mediaTitle}
              media={data.media}
              onNext={() => changeScene("wish")}
            />
          </motion.div>
        )}

        {scene === "wish" && (
          <motion.div key="wish" className="w-full h-full">
            <WishScene
              wishes={data.wishes}
              onNext={() => changeScene("teaser")}
            />
          </motion.div>
        )}

        {scene === "teaser" && (
          <motion.div key="teaser" className="w-full h-full">
            <GiftTeaserScene
              eyebrow={data.teaser.eyebrow}
              title={data.teaser.title}
              buttonText={data.teaser.buttonText}
              onDiscover={() => changeScene("gift")}
            />
          </motion.div>
        )}

        {scene === "gift" && (
          <motion.div key="gift" className="w-full h-full">
            <GiftScene
              gift={{
                heading: data.gift.title,
                subtitle: data.gift.subtitle,
                buttonText: data.gift.openText,
                eyebrow: data.gift.eyebrow,
                revealTitle: data.gift.revealTitle,
                revealSubtitle: data.gift.revealSubtitle,
                image: data.gift.image,
              }}
              secret={{
                heading: data.secret.title,
                message: data.secret.message,
              }}
              onOpenedComplete={() => changeScene("reveal")}
            />
          </motion.div>
        )}

        {scene === "reveal" && (
          <motion.div key="reveal" className="w-full h-full">
            <BraceletScene
              eyebrow={data.gift.eyebrow}
              title={data.gift.revealTitle}
              subtitle={data.gift.revealSubtitle}
              image={data.gift.image}
              onSecretUnlocked={() => changeScene("secret")}
            />
          </motion.div>
        )}

        {scene === "secret" && (
          <motion.div key="secret" className="w-full h-full">
            <SecretScene
              eyebrow={data.secret.eyebrow}
              title={data.secret.title}
              message={data.secret.message}
              onNext={() => changeScene("ending")}
            />
          </motion.div>
        )}

        {scene === "ending" && (
          <motion.div key="ending" className="w-full h-full">
            <EndingScene
              eyebrow={data.ending.eyebrow}
              title={data.ending.title}
              subtitle={data.ending.subtitle}
              replayText={data.ending.replay}
              onReplay={handleReplay}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Landscape Hint Overlay */}
      <div className="hidden [@media(orientation:landscape)_and_(max-height:500px)]:flex fixed inset-0 z-50 bg-[#040307]/95 backdrop-blur-md flex-col items-center justify-center text-center p-6 space-y-2 pointer-events-none">
        <span className="text-[#ff9fc3] text-2xl">📱</span>
        <p className="text-sm font-serif-title italic text-white/90">
          Xoay điện thoại dọc để xem đẹp hơn ♡
        </p>
      </div>
    </main>
  );
}
