"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function GiftHeartEmblem({ scale = 0.18 }: { scale?: number }) {
  const extrudeSettings = useMemo(
    () => ({
      depth: 0.15,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    }),
    []
  );

  const geometry = useMemo(() => {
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

  return (
    <mesh geometry={geometry} scale={scale} rotation={[0, 0, 0]}>
      <meshStandardMaterial
        color="#E6B87D"
        emissive="#b38448"
        emissiveIntensity={0.25}
        roughness={0.12}
        metalness={0.85}
      />
    </mesh>
  );
}
