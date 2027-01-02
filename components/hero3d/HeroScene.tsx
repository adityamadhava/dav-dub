"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import CameraRig from "./CameraRig";
import DroneModel from "./DroneModel";
import Orbits from "./Orbits";
import Studio from "./Studio";

/** Tells the page once the scene has actually drawn, so it can fade in. */
function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) onReady();
  });
  return null;
}

/**
 * The 3D scene on one renderer: the studio, the drone, the camera. The canvas
 * is see-through, so the page's own background is the backdrop. No
 * shadows and no post-processing; the look comes from the lights and materials.
 */
export default function HeroScene({
  active = true,
  still = false,
  compact = false,
  cameraEnabled = true,
  blueprint = false,
  onReady,
  children,
}: {
  active?: boolean;
  still?: boolean;
  compact?: boolean;
  cameraEnabled?: boolean;
  blueprint?: boolean;
  onReady?: () => void;
  children?: ReactNode;
}) {
  return (
    <Canvas
      dpr={[1, compact ? 1.5 : 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 30, near: 0.1, far: 200, position: [5, 4, -5] }}
      frameloop={active ? "always" : "never"}
    >
      <Studio dust={!compact} />
      <DroneModel blueprint={blueprint} />
      <Orbits />
      <CameraRig still={still} enabled={cameraEnabled} />
      {onReady && <Ready onReady={onReady} />}
      {children}
    </Canvas>
  );
}
