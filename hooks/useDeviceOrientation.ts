"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface DeviceOrientationState {
  rotateX: number; // pitch
  rotateY: number; // roll
  isSupported: boolean;
  permissionGranted: boolean;
}

export function useDeviceOrientation() {
  const [orientation, setOrientation] = useState<DeviceOrientationState>({
    rotateX: 0,
    rotateY: 0,
    isSupported: false,
    permissionGranted: false,
  });

  const lastUpdateRef = useRef<number>(0);

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    const now = Date.now();
    if (now - lastUpdateRef.current < 32) return;
    lastUpdateRef.current = now;

    const beta = event.beta ?? 0;
    const gamma = event.gamma ?? 0;

    const clampedRotateX = Math.max(-3, Math.min(3, beta / 15));
    const clampedRotateY = Math.max(-5, Math.min(5, gamma / 10));

    setOrientation((prev) => ({
      ...prev,
      rotateX: clampedRotateX,
      rotateY: clampedRotateY,
    }));
  }, []);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const now = Date.now();
    if (now - lastUpdateRef.current < 32) return;
    lastUpdateRef.current = now;

    const { innerWidth, innerHeight } = window;
    const x = (event.clientX / innerWidth - 0.5) * 2;
    const y = (event.clientY / innerHeight - 0.5) * 2;

    setOrientation((prev) => ({
      ...prev,
      rotateX: -y * 3,
      rotateY: x * 5,
    }));
  }, []);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (typeof window === "undefined") return false;

    try {
      if (
        typeof DeviceOrientationEvent !== "undefined" &&
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        typeof (DeviceOrientationEvent as any).requestPermission === "function"
      ) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const response = await (DeviceOrientationEvent as any).requestPermission();
        if (response === "granted") {
          window.addEventListener("deviceorientation", handleOrientation);
          setOrientation((prev) => ({
            ...prev,
            permissionGranted: true,
            isSupported: true,
          }));
          return true;
        }
      } else if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
        window.addEventListener("deviceorientation", handleOrientation);
        setOrientation((prev) => ({
          ...prev,
          permissionGranted: true,
          isSupported: true,
        }));
        return true;
      }
    } catch (err) {
      console.warn("[DeviceOrientation] Non-blocking permission warning:", err);
    }

    return false;
  }, [handleOrientation]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

      if (!hasTouch) {
        window.addEventListener("mousemove", handleMouseMove);
        return () => {
          window.removeEventListener("mousemove", handleMouseMove);
        };
      } else if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const requestFunc = (DeviceOrientationEvent as any)?.requestPermission;
        if (!requestFunc) {
          window.addEventListener("deviceorientation", handleOrientation);
          requestAnimationFrame(() => {
            setOrientation((prev) => ({
              ...prev,
              permissionGranted: true,
              isSupported: true,
            }));
          });
          return () => {
            window.removeEventListener("deviceorientation", handleOrientation);
          };
        }
      }
    } catch (err) {
      console.warn("[DeviceOrientation] Non-blocking init warning:", err);
    }
  }, [handleMouseMove, handleOrientation]);

  return {
    ...orientation,
    requestPermission,
  };
}
