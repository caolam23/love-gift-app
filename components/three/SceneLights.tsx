"use client";

export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.85} color="#fff7fa" />
      {/* Key Light (warm top-left) */}
      <directionalLight position={[-3, 5, 4]} intensity={1.6} color="#ffe0ec" />
      {/* Fill Light (soft rose) */}
      <directionalLight position={[4, -2, 2]} intensity={0.6} color="#ff9fc3" />
      {/* Rim Light (vibrant pink back light) */}
      <pointLight position={[0, 2, -4]} intensity={1.8} color="#ff4d8d" />
    </>
  );
}
