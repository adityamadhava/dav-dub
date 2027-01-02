"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { droneRig } from "@/lib/hero3d/rig";
import { palette } from "@/lib/hero3d/palette";

/**
 * Fine survey rings that turn slowly round the drone, each with one bright
 * marker travelling on it. They follow the drone and come up with the lights.
 */
export default function Orbits() {
  const root = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Group | null)[]>([]);
  const line = useMemo(() => new THREE.MeshBasicMaterial({ color: palette.burgundy, transparent: true, opacity: 0, depthWrite: false }), []);
  const dot = useMemo(() => new THREE.MeshBasicMaterial({ color: palette.bronze, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), []);
  const set = [
    { radius: 1.75, tilt: [1.36, 0, 0.12], speed: 0.16 },
    { radius: 2.15, tilt: [1.72, 0, -0.2], speed: -0.1 },
    { radius: 2.5, tilt: [1.5, 0, 0.42], speed: 0.06 },
  ] as const;

  useFrame((_, delta) => {
    if (!root.current) return;
    root.current.position.lerp(droneRig.position, 0.06);
    rings.current.forEach((ring, i) => {
      if (ring) ring.rotation.z += set[i].speed * Math.min(delta, 0.05);
    });
    line.opacity = 0.34 * droneRig.reveal;
    dot.opacity = 0.9 * droneRig.reveal;
  });

  return (
    <group ref={root} position={droneRig.position.toArray()}>
      {set.map((ring, i) => (
        <group key={i} rotation={[ring.tilt[0], ring.tilt[1], ring.tilt[2]]}>
          <group ref={(node) => { rings.current[i] = node; }}>
            <mesh material={line}>
              <torusGeometry args={[ring.radius, 0.0035, 6, 160, Math.PI * 1.55]} />
            </mesh>
            <mesh position={[ring.radius, 0, 0]} material={dot}>
              <sphereGeometry args={[0.018, 10, 10]} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
