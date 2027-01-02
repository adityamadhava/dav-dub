"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { droneRig } from "@/lib/hero3d/rig";
import { palette } from "@/lib/hero3d/palette";

/**
 * The studio the drone is filmed in: a soft key from the front, a champagne
 * rim from behind, a neutral fill, a little burgundy off the floor, and a
 * pale floor that only shows where the drone's shadow and a faint grid fall.
 * Every light is scaled by `droneRig.reveal`, so the machine can come up out
 * of the dark.
 */
export default function Studio({ dust = true }: { dust?: boolean }) {
  const key = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const accent = useRef<THREE.PointLight>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const motes = useRef<THREE.Points>(null);

  const floor = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uDrone: { value: new THREE.Vector3() },
          uReveal: { value: 0 },
          uLine: { value: new THREE.Color(palette.burgundy) },
          uGlow: { value: new THREE.Color(palette.burgundy) },
        },
        vertexShader: /* glsl */ `
          varying vec3 vPos;
          void main() {
            vec4 world = modelMatrix * vec4(position, 1.0);
            vPos = world.xyz;
            gl_Position = projectionMatrix * viewMatrix * world;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uDrone;
          uniform float uReveal;
          uniform vec3 uLine;
          uniform vec3 uGlow;
          varying vec3 vPos;
          void main() {
            vec2 p = vPos.xz;
            float d = distance(p, uDrone.xz);
            // a measured grid, fading out a few metres from the drone
            vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
            float line = 1.0 - min(min(g.x, g.y), 1.0);
            float reach = smoothstep(9.0, 1.5, d);
            // on the pale floor: fine burgundy grid lines, and the drone's soft shadow
            float shadow = exp(-d * d / (0.7 + uDrone.y * 0.45)) * uReveal;
            float grid = line * reach * 0.13;
            vec3 col = mix(uLine, uGlow * 0.35, clamp(shadow, 0.0, 1.0));
            gl_FragColor = vec4(col, max(grid, shadow * 0.3));
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  );

  const dustGeometry = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame(({ scene, clock }) => {
    const r = droneRig.reveal;
    if (key.current) key.current.intensity = 4.2 * r;
    if (rim.current) rim.current.intensity = 4 * r;
    if (fill.current) fill.current.intensity = 1.8 * r;
    if (accent.current) accent.current.intensity = 26 * r;
    if (ambient.current) ambient.current.intensity = 0.55 * r;
    scene.environmentIntensity = 1.7 * r;
    floor.uniforms.uDrone.value.copy(droneRig.position);
    floor.uniforms.uReveal.value = r;
    if (motes.current) {
      motes.current.rotation.y = clock.elapsedTime * 0.012;
      (motes.current.material as THREE.PointsMaterial).opacity = 0.2 * r;
    }
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0} />
      <directionalLight ref={key} position={[3, 5, -7]} intensity={0} color="#fff6ea" />
      <directionalLight ref={rim} position={[-4, 4, 7]} intensity={0} color={palette.gold} />
      <directionalLight ref={fill} position={[-6, 1.5, -3]} intensity={0} color="#dfe3ea" />
      <pointLight ref={accent} position={[2.5, 0.4, 1.5]} intensity={0} distance={9} color={palette.burgundy} />

      {/* what the metal reflects: a long soft box, a gold strip, a burgundy panel */}
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#050505"]} />
        <Lightformer form="rect" intensity={3} color="#fff6ea" position={[0, 5, -6]} scale={[12, 2, 1]} />
        <Lightformer form="rect" intensity={4} color={palette.gold} position={[-7, 2, 5]} scale={[1, 8, 1]} />
        <Lightformer form="rect" intensity={1.8} color={palette.burgundy} position={[7, -1, 2]} scale={[8, 5, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[5, 3, -3]} scale={[3, 5, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 7, 0]} scale={4} />
      </Environment>

      <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} renderOrder={-1}>
        <planeGeometry args={[60, 60]} />
      </mesh>
      {dust && (
        <points ref={motes} geometry={dustGeometry}>
          <pointsMaterial color={palette.bronze} size={0.02} sizeAttenuation transparent opacity={0} depthWrite={false} />
        </points>
      )}
    </>
  );
}
