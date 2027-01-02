"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { cameraRig, droneRig } from "@/lib/hero3d/rig";

/**
 * The camera operator. It reads an orbit (angle round, angle above, distance)
 * from `cameraRig`, keeps the drone in frame with a little lag so moves read
 * as moves, leans slightly with the pointer, and stands further back on tall
 * screens so the whole machine still fits.
 */
export default function CameraRig({ still = false, enabled = true }: { still?: boolean; enabled?: boolean }) {
  const size = useThree((state) => state.size);
  const v = useMemo(() => ({ tracked: new THREE.Vector3().copy(droneRig.position), aim: new THREE.Vector3(), target: new THREE.Vector3(), lean: new THREE.Vector2(), set: false }), []);

  useFrame(({ camera }, delta) => {
    if (!enabled) return;
    const dt = Math.min(Math.max(delta, 1 / 240), 0.05);
    if (!still) cameraRig.az += cameraRig.drift * dt;

    // follow the drone a beat behind it
    if (!v.set || still) {
      v.tracked.copy(droneRig.position);
      v.set = true;
    } else {
      v.tracked.lerp(droneRig.position, 1 - Math.exp(-dt * 2.4));
    }
    v.aim.copy(cameraRig.aim).applyAxisAngle(THREE.Object3D.DEFAULT_UP, droneRig.yaw);
    v.target.copy(v.tracked).add(v.aim);

    if (!still) {
      const k = 1 - Math.exp(-dt * 2);
      v.lean.x += (cameraRig.pointerX - v.lean.x) * k;
      v.lean.y += (cameraRig.pointerY - v.lean.y) * k;
    }

    const aspect = size.width / Math.max(size.height, 1);
    const stand = aspect < 0.7 ? 2.1 : aspect < 1.1 ? 1.5 : 1.06;
    // on tall screens the headline's lower line needs the space under the drone, so the drone sits higher
    if (cameraRig.dist > 3) v.target.y -= aspect < 0.7 ? 0.75 : aspect < 1.1 ? 0.3 : 0;
    const az = THREE.MathUtils.degToRad(cameraRig.az + v.lean.x * 7);
    const el = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(cameraRig.el + v.lean.y * 4, -88, 88));
    const dist = cameraRig.dist * stand;
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(v.target.x + dist * Math.sin(az) * Math.cos(el), v.target.y + dist * Math.sin(el), v.target.z - dist * Math.cos(az) * Math.cos(el));
    if (Math.abs(cam.fov - cameraRig.fov) > 0.01) {
      cam.fov = cameraRig.fov;
      cam.updateProjectionMatrix();
    }
    cam.lookAt(v.target);
  });

  return null;
}
