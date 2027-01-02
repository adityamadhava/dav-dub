"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { droneRig, goToShot, playFlight, settleRig, shots, type ShotName } from "@/lib/hero3d/rig";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** Keeps the free-look camera turning round the drone wherever it has flown to. */
function FollowDrone({ controls }: { controls: React.RefObject<OrbitControlsImpl | null> }) {
  useFrame(() => {
    const c = controls.current;
    if (!c) return;
    c.target.lerp(droneRig.position, 0.08);
    c.update();
  });
  return null;
}

/**
 * A working preview of the drone on its own: pick a camera angle, play or
 * pause the flight, switch the spray, or drag to look round it freely.
 * For the team, not for visitors.
 */
export default function DronePreview() {
  const [shot, setShot] = useState<ShotName | "free">("front");
  const [flying, setFlying] = useState(true);
  const [spray, setSpray] = useState(true);
  const [drawing, setDrawing] = useState(false);
  const flight = useRef<gsap.core.Timeline | null>(null);
  const controls = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    settleRig();
    Object.assign(droneRig, { rotors: 1, hover: 1, spray: 1 });
    flight.current = playFlight(1);
    goToShot("front", 0.01);
    return () => {
      flight.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (flying) flight.current?.play();
    else flight.current?.pause();
  }, [flying]);
  useEffect(() => {
    gsap.to(droneRig, { spray: spray ? 1 : 0, duration: 0.8 });
  }, [spray]);
  useEffect(() => {
    gsap.to(droneRig, { reveal: drawing ? 0 : 1, duration: 1.6, ease: "power2.inOut" });
  }, [drawing]);

  const pick = (name: ShotName) => {
    setShot(name);
    goToShot(name);
  };
  const button = (on: boolean) =>
    `min-h-10 rounded-full border px-4 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${on ? "border-[#eae2d5] bg-[#eae2d5] text-[#111]" : "border-white/20 text-white/80 hover:border-white/60"}`;

  return (
    <div className="og-hero relative h-[100svh] overflow-hidden text-white">
      <div className="absolute inset-0">
        <HeroScene blueprint cameraEnabled={shot !== "free"}>
          {shot === "free" && (
            <>
              <OrbitControls ref={controls} enablePan={false} minDistance={1.2} maxDistance={14} />
              <FollowDrone controls={controls} />
            </>
          )}
        </HeroScene>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 sm:p-6 sm:pt-20">
        <div className="pointer-events-auto flex flex-wrap gap-2">
          {(Object.keys(shots) as ShotName[]).map((name) => (
            <button key={name} type="button" aria-pressed={shot === name} onClick={() => pick(name)} className={button(shot === name)}>
              {shots[name].label}
            </button>
          ))}
          <button type="button" aria-pressed={shot === "free"} onClick={() => setShot("free")} className={button(shot === "free")}>
            Free look (drag, scroll)
          </button>
        </div>
        <div className="pointer-events-auto flex flex-wrap gap-2">
          <button type="button" aria-pressed={flying} onClick={() => setFlying((v) => !v)} className={button(flying)}>
            {flying ? "Pause flight" : "Play flight"}
          </button>
          <button type="button" aria-pressed={spray} onClick={() => setSpray((v) => !v)} className={button(spray)}>
            Spray
          </button>
          <button type="button" aria-pressed={drawing} onClick={() => setDrawing((v) => !v)} className={button(drawing)}>
            Line drawing
          </button>
        </div>
      </div>
    </div>
  );
}
