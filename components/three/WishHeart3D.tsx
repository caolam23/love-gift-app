"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WishHeartHalo } from "./WishHeartHalo";

interface HeartBurstItem {
  id: number;
  direction: [number, number, number];
}

export function WishHeart3D({ onHeartTap }: { onHeartTap?: () => void }) {
  const heartGroupRef = useRef<THREE.Group>(null);
  const heartMeshRef = useRef<THREE.Mesh>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const [bursts, setBursts] = useState<HeartBurstItem[]>([]);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.35,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 2,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    }),
    []
  );

  // 1. Create Heart Shape Geometry and Center it
  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.4);
    shape.bezierCurveTo(0, 0.7, -0.5, 1.1, -1.0, 0.7);
    shape.bezierCurveTo(-1.5, 0.3, -1.3, -0.4, -0.6, -0.9);
    shape.bezierCurveTo(-0.3, -1.2, 0, -1.5, 0, -1.9);
    shape.bezierCurveTo(0, -1.5, 0.3, -1.2, 0.6, -0.9);
    shape.bezierCurveTo(1.3, -0.4, 1.5, 0.3, 1.0, 0.7);
    shape.bezierCurveTo(0.5, 1.1, 0, 0.7, 0, 0.4);
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, [extrudeSettings]);

  // 2. Measure Geometry Bounding Box and Normalize
  const { normalizedScale, rawSize } = useMemo(() => {
    heartGeometry.computeBoundingBox();
    const box = heartGeometry.boundingBox || new THREE.Box3();
    const size = new THREE.Vector3();
    box.getSize(size);

    const TARGET_HEIGHT = 0.90;
    const normScale = TARGET_HEIGHT / (size.y || 1);

    return { normalizedScale: normScale, rawSize: size };
  }, [heartGeometry]);

  const roseCrystalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#D94C78",
        emissive: "#59142b",
        emissiveIntensity: 0.2,
        roughness: 0.12,
        metalness: 0.12,
        transmission: 0.38,
        thickness: 0.65,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    []
  );

  useFrame((state) => {
    const cycle = 1.3;
    const t = (state.clock.elapsedTime % cycle) / cycle;

    // Lub-Dub Heartbeat Multiplier - Strictly capped at 1.06 max
    let beatMultiplier = 1.0;
    if (t < 0.12) {
      beatMultiplier = 1.0 + (t / 0.12) * 0.03; // Lub
    } else if (t < 0.24) {
      beatMultiplier = 1.03 - ((t - 0.12) / 0.12) * 0.018; // Recovery
    } else if (t < 0.42) {
      beatMultiplier = 1.012 + ((t - 0.24) / 0.18) * 0.048; // Dub
    } else if (t < 0.75) {
      beatMultiplier = 1.06 - ((t - 0.42) / 0.33) * 0.06; // Return
    }

    const finalScale = normalizedScale * beatMultiplier;
    if (heartMeshRef.current) {
      heartMeshRef.current.scale.set(finalScale, finalScale, finalScale);
    }

    // Controlled Y-floating & tilt (max ±6 degrees)
    if (heartGroupRef.current) {
      heartGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.025;
      heartGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.07;
    }

    // Subtle Shockwave Ring
    if (shockwaveRef.current) {
      if (t > 0.42 && t < 0.78) {
        const progress = (t - 0.42) / 0.36;
        const swScale = 0.45 + progress * 0.5;
        shockwaveRef.current.scale.set(swScale, swScale, swScale);
        (shockwaveRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - progress) * 0.18);
      } else {
        (shockwaveRef.current.material as THREE.MeshBasicMaterial).opacity = 0;
      }
    }
  });

  const handlePointerDown = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(10);
    }
    onHeartTap?.();

    const newBursts = Array.from({ length: 3 }).map((_, i) => ({
      id: Date.now() + i,
      direction: [(Math.random() - 0.5) * 1.1, Math.random() * 0.7 + 0.2, (Math.random() - 0.5) * 1.1] as [
        number,
        number,
        number
      ],
    }));
    setBursts(newBursts);
    setTimeout(() => setBursts([]), 800);
  };

  return (
    <group ref={heartGroupRef} position={[0, 0, 0]}>
      <WishHeartHalo heartWidth={rawSize.x * normalizedScale} />

      <mesh ref={shockwaveRef} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.012, 16, 64]} />
        <meshBasicMaterial color="#FF4D8D" transparent opacity={0} />
      </mesh>

      <mesh
        ref={heartMeshRef}
        geometry={heartGeometry}
        material={roseCrystalMaterial}
        scale={normalizedScale}
        onPointerDown={handlePointerDown}
      />

      {bursts.map((b) => (
        <mesh key={b.id} geometry={heartGeometry} scale={normalizedScale * 0.16} position={b.direction}>
          <meshBasicMaterial color="#FF9FC3" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}
