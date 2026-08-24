"use client";

import { ContactShadows } from "@react-three/drei";

export function GiftSceneLights({ isOpen }: { isOpen: boolean }) {
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[-4, 5, 5]} intensity={1.6} color="#FFE1D8" />
      <directionalLight position={[4, 1, 3]} intensity={0.85} color="#FF6D9B" />
      <directionalLight position={[0, 4, -5]} intensity={1.1} color="#FF9FC3" />
      <pointLight position={[0, 3, -4]} intensity={1.2} color="#FF3B78" />

      {/* Warm Inner Champagne Light when box opens */}
      {isOpen && (
        <pointLight position={[0, 0.4, 0]} intensity={4.2} color="#FFE2C4" distance={6} />
      )}

      {/* Soft Contact Shadows on dark ground */}
      <ContactShadows
        position={[0, -0.88, 0]}
        opacity={0.65}
        scale={8}
        blur={2.2}
        far={4}
        color="#100206"
      />

      {/* Circular Dark Glass Base Platform */}
      <mesh position={[0, -0.92, 0]}>
        <cylinderGeometry args={[2.2, 2.4, 0.06, 32]} />
        <meshPhysicalMaterial
          color="#0d0408"
          roughness={0.2}
          metalness={0.5}
          transparent
          opacity={0.3}
          clearcoat={0.8}
        />
      </mesh>
    </>
  );
}
