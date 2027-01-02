"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { droneRig } from "@/lib/hero3d/rig";
import { palette } from "@/lib/hero3d/palette";

/**
 * The One Glyde drone: the burgundy hexacopter model, loaded from its GLB.
 * Six booms round a sculpted burgundy shell, an ivory lower enclosure, twin
 * skids, and one long spray wand reaching forward from under the body.
 *
 * One instance serves the whole site: where it is, how it turns and what it
 * is doing all come from `droneRig`. The model's own baked rotor animation is
 * not played; each rotor is turned here, so its speed can follow the rig.
 */

const MODEL = "/models/burgundy-hexacopter.glb";
/** The model is built with its rotors 2.165 units out; the scene wants them 0.95 m out. */
const SCALE = 0.95 / 2.165;
const BLADE = 0.64; // blade length, in the model's units
const SPRAY = 420;
/** The tip of the spray wand, in the model's units, and the way the wand points (forward and a little down). */
const TIP = new THREE.Vector3(0, -0.672, 2.69).multiplyScalar(SCALE);
const AIM = new THREE.Vector3(0, -0.141, 0.99).normalize();

/** Draws every part's outline as a fine line: the drone as a drawing, before it is lit. */
function useBlueprint(root: React.RefObject<THREE.Group | null>, enabled: boolean) {
  const material = useMemo(() => new THREE.LineBasicMaterial({ color: palette.black, transparent: true, opacity: 0, depthWrite: false }), []);
  useEffect(() => {
    const group = root.current;
    if (!group || !enabled) return;
    const added: THREE.LineSegments[] = [];
    group.traverse((node) => {
      const mesh = node as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.noLines) return;
      const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 32), material);
      lines.userData.noLines = true;
      mesh.add(lines);
      added.push(lines);
    });
    return () => {
      added.forEach((lines) => {
        lines.removeFromParent();
        lines.geometry.dispose();
      });
    };
  }, [root, material, enabled]);
  return material;
}

/** The jet from the wand's tip: it leaves as a narrow stream, opens into a cone and falls away. A part of its own: it can be switched without the airframe. */
export function Spray() {
  const points = useRef<THREE.Points>(null);
  const drops = useMemo(() => {
    const seeds = new Float32Array(SPRAY * 4);
    for (let i = 0; i < SPRAY; i++) {
      // a start in its life, a place across the cone (angle and distance from the middle), and its own pace
      seeds[i * 4] = Math.random();
      seeds[i * 4 + 1] = Math.random() * Math.PI * 2;
      seeds[i * 4 + 2] = Math.sqrt(Math.random());
      seeds[i * 4 + 3] = 0.7 + Math.random() * 0.6;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SPRAY * 3), 3));
    return { geometry, seeds };
  }, []);

  useFrame(({ clock }) => {
    const cloud = points.current;
    if (!cloud) return;
    const amount = droneRig.spray * droneRig.reveal;
    cloud.visible = amount > 0.01;
    if (!cloud.visible) return;
    (cloud.material as THREE.PointsMaterial).opacity = 0.75 * amount;
    const attr = cloud.geometry.getAttribute("position") as THREE.BufferAttribute;
    const { seeds } = drops;
    const t = clock.elapsedTime;
    for (let i = 0; i < SPRAY; i++) {
      const life = (t * 1.1 * seeds[i * 4 + 3] + seeds[i * 4]) % 1;
      const reach = life * 0.62;
      const wide = (0.004 + life * life * 0.2) * seeds[i * 4 + 2];
      const around = seeds[i * 4 + 1];
      // the wand lies in the drone's own fore-and-aft plane, so "across" is x and "up" is nearly y
      attr.setXYZ(
        i,
        TIP.x + Math.cos(around) * wide,
        TIP.y + AIM.y * reach + Math.sin(around) * wide - life * life * 0.16,
        TIP.z + AIM.z * reach,
      );
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} geometry={drops.geometry} visible={false} frustumCulled={false} userData={{ noLines: true }}>
      <pointsMaterial color="#7f95a6" size={0.017} sizeAttenuation transparent opacity={0} depthWrite={false} />
    </points>
  );
}

/** `blueprint` also builds the line drawing of every part; it costs time on load, so only the preview asks for it. */
export default function DroneModel({ blueprint = false }: { blueprint?: boolean }) {
  const { scene } = useGLTF(MODEL, false, true);
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const last = useRef({ x: 0, z: 0, yaw: 0, set: false });

  // find the rotors and the propeller material, and give each rotor the disc that stands in for its blades at speed
  const parts = useMemo(() => {
    const blur = new THREE.MeshBasicMaterial({ color: palette.black, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const rotors: THREE.Object3D[] = [];
    let blade: THREE.Material | null = null;
    scene.traverse((node) => {
      if (/^Rotor \d+ \| pivot$/.test(node.name) || /^Rotor_\d+_pivot$/.test(node.name)) rotors.push(node);
      const mesh = node as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshStandardMaterial;
      if (/propeller/i.test(material.name)) blade = material;
      // the nozzle caps are green in the file; on this site they are cream
      if (/green/i.test(material.name)) material.color.set(palette.cream);
    });
    // three.js renames nodes on load, so fall back to any node that carries blades
    if (!rotors.length) scene.traverse((node) => { if (/pivot/i.test(node.name) && /rotor/i.test(node.name)) rotors.push(node); });
    rotors.forEach((rotor) => {
      if (rotor.getObjectByName("blur")) return;
      const disc = new THREE.Mesh(new THREE.CircleGeometry(BLADE + 0.02, 40), blur);
      disc.name = "blur";
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.012;
      disc.userData.noLines = true;
      rotor.add(disc);
    });
    return { rotors, blur, blade: blade as THREE.Material | null };
  }, [scene]);

  const lines = useBlueprint(body, blueprint);

  useFrame(({ clock }, delta) => {
    const group = root.current;
    const frame = body.current;
    if (!group || !frame) return;
    const t = clock.elapsedTime;
    const dt = Math.min(Math.max(delta, 1 / 240), 0.05);
    const bob = droneRig.hover;

    // where it is: its position, plus the small wander of a machine holding station
    const x = droneRig.position.x + Math.sin(t * 0.7) * 0.035 * bob;
    const y = droneRig.position.y + (Math.sin(t * 1.15) * 0.045 + Math.sin(t * 2.3) * 0.008) * bob;
    const z = droneRig.position.z + Math.cos(t * 0.55) * 0.025 * bob;
    group.position.set(x, y, z);
    group.rotation.y = droneRig.yaw;
    group.scale.setScalar(droneRig.scale);

    // it leans into whatever way it is moving, and into its turns, then levels out
    const prev = last.current;
    const vx = prev.set ? (x - prev.x) / dt : 0;
    const vz = prev.set ? (z - prev.z) / dt : 0;
    const turn = prev.set ? (droneRig.yaw - prev.yaw) / dt : 0;
    Object.assign(prev, { x, z, yaw: droneRig.yaw, set: true });
    const cos = Math.cos(droneRig.yaw);
    const sin = Math.sin(droneRig.yaw);
    const sideways = vx * cos - vz * sin;
    const forwards = vx * sin + vz * cos;
    const roll = THREE.MathUtils.clamp(-sideways * 0.22 + turn * 0.3, -0.42, 0.42) + Math.sin(t * 0.9) * 0.012 * bob;
    const pitch = THREE.MathUtils.clamp(forwards * 0.2, -0.3, 0.3) + Math.cos(t * 0.75) * 0.01 * bob;
    const ease = 1 - Math.exp(-dt * 3.2);
    frame.rotation.z += (roll - frame.rotation.z) * ease;
    frame.rotation.x += (pitch - frame.rotation.x) * ease;

    // each rotor turns on its own, neighbours opposite ways, as on the real machine
    const spin = dt * 34 * droneRig.rotors;
    parts.rotors.forEach((rotor, i) => {
      rotor.rotation.y += i % 2 ? spin : -spin;
    });
    // the blur that replaces the blades at speed, and the drawing fading into the machine
    parts.blur.opacity = 0.085 * droneRig.rotors * droneRig.reveal;
    if (parts.blade) {
      parts.blade.opacity = 1 - 0.55 * droneRig.rotors;
      parts.blade.transparent = droneRig.rotors > 0.02;
    }
    lines.opacity = (1 - droneRig.reveal) * 0.7;
    lines.visible = lines.opacity > 0.01;
  });

  return (
    <group ref={root}>
      <group ref={body}>
        <group scale={SCALE}>
          <primitive object={scene} />
        </group>
        <Spray />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL, false, true);
