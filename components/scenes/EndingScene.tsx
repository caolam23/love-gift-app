"use client";

import { Canvas } from "@react-three/fiber";
import { RotateCcw } from "lucide-react";
import { SceneLayout } from "../layout/SceneLayout";
import { CrystalHeart } from "../three/CrystalHeart";
import { FloatingHearts } from "../three/FloatingHearts";
import { SceneLights } from "../three/SceneLights";

interface EndingSceneProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  replayText: string;
  onReplay: () => void;
}

export function EndingScene({
  eyebrow,
  title,
  subtitle,
  replayText,
  onReplay,
}: EndingSceneProps) {
  const handleReplayClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    console.log("[08 EndingScene] Replay clicked");
    onReplay();
  };

  const visualNode = (
    <div className="w-full h-full relative flex items-center justify-center pointer-events-none">
      {/* Night Sky Radial Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#db356d] to-[#ff4d8d] blur-[110px] opacity-30 animate-pulse pointer-events-none" />
      </div>

      <div className="w-full h-full relative pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 42 }}
          dpr={[1, 1.5]}
          style={{ pointerEvents: "none" }}
        >
          <SceneLights />
          <CrystalHeart scale={1.15} beatSpeed={0.7} isEnding={true} />
          <FloatingHearts count={10} />
        </Canvas>
      </div>
    </div>
  );

  const actionNode = (
    <div className="relative z-[100] w-full flex items-center justify-center mb-6 pb-[max(1rem,env(safe-area-inset-bottom))] pointer-events-auto">
      <button
        type="button"
        onClick={handleReplayClick}
        className="relative z-[100] pointer-events-auto touch-manipulation select-none h-[54px] min-w-[160px] px-9 rounded-full glass-panel border border-[#ff4d8d]/35 text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(255,77,141,0.25)] hover:border-[#ff4d8d]/60 active:scale-96 transition-all duration-300 interactive cursor-pointer"
      >
        <RotateCcw className="w-4 h-4 text-[#ff4d8d]" /> {replayText}
      </button>
    </div>
  );

  return (
    <SceneLayout
      visual={visualNode}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      actions={actionNode}
    />
  );
}
