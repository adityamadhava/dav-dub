import gsap from "gsap";
import { Vector3 } from "three";

/**
 * The drone's and the camera's controls, kept outside React so anything can
 * drive them: the hero's timelines today, a GSAP ScrollTrigger scrub later
 * (`gsap.to(droneRig.position, { x: 4, scrollTrigger: { scrub: true } })`).
 * The scene reads these every frame; nothing here causes a re-render.
 */
export const droneRig = {
  /** Where the drone is, in metres. The studio floor is y = 0. */
  position: new Vector3(0, 2.2, 0),
  /** Which way its nose points, in radians (0 is towards -z). */
  yaw: 0,
  /** How much it wanders in place, 0 (rigid) to 1 (a real hover). */
  hover: 1,
  /** Cleaning spray, 0 (off) to 1. */
  spray: 0,
  /** Rotor speed, 0 (stopped) to 1. */
  rotors: 0,
  /** Overall size; 1 is a 1.9 m machine. */
  scale: 1,
  /** 0 is the drawing (lines only, no light); 1 is the finished machine, lit. */
  reveal: 0,
};

/** The camera, as an orbit around the drone: angle round it, angle above it, distance. */
export const cameraRig = {
  /** Degrees round the drone, measured from its nose: 0 in front, 90 beside, 180 behind. */
  az: 38,
  /** Degrees above the drone's height; negative looks up from below. */
  el: 12,
  /** Metres from the point it looks at. */
  dist: 6,
  fov: 30,
  /** The point it looks at, relative to the drone. */
  aim: new Vector3(0, -0.3, 0),
  /** Degrees a second it keeps drifting round, for slow orbits. */
  drift: 0,
  pointerX: 0,
  pointerY: 0,
};

/**
 * Where the drone sits in the picture for the wide shots: the height, relative
 * to the drone, that the camera looks at. Lower values lift the drone up the
 * frame. The hero raises it so the machine sits between the two headline lines.
 */
export const framing = { aimY: -0.1 };

type Shot = { label: string; az: number; el: number; dist: number; fov?: number; aim?: [number, number, number]; drift?: number };

/** The camera positions: the eight from the brief, with the three close-ups split out. */
export const shots = {
  front: { label: "Front three-quarter", az: 40, el: 12, dist: 4.5, drift: 4 },
  low: { label: "Low-angle hero", az: 32, el: -20, dist: 4.3, drift: -2 },
  side: { label: "Side profile", az: 90, el: 0, dist: 4.9 },
  rear: { label: "Rear three-quarter", az: 142, el: 18, dist: 4.6, drift: 3 },
  top: { label: "Top-down", az: 0, el: 88, dist: 6.2 },
  under: { label: "Underside", az: 20, el: -78, dist: 3.8, drift: 6 },
  motor: { label: "Close-up: motor", az: 118, el: 16, dist: 1.5, fov: 26, aim: [0.95, 0.06, 0] },
  nozzle: { label: "Close-up: spray wand", az: 55, el: 2, dist: 1.7, fov: 26, aim: [0, -0.28, 1.05] },
  body: { label: "Close-up: body", az: 24, el: 20, dist: 2, fov: 26, aim: [0, -0.08, -0.05] },
  orbit: { label: "Full orbit", az: 0, el: 9, dist: 5, drift: 26 },
} satisfies Record<string, Shot>;

export type ShotName = keyof typeof shots;

/** Move the camera to a shot along the shorter way round, easing in and out. */
export function goToShot(name: ShotName, duration = 2.6) {
  const shot: Shot = shots[name];
  const turns = Math.round((cameraRig.az - shot.az) / 360);
  const aim = shot.aim ?? [0, framing.aimY, 0];
  gsap.killTweensOf(cameraRig);
  gsap.killTweensOf(cameraRig.aim);
  cameraRig.drift = 0;
  gsap.to(cameraRig, { az: shot.az + turns * 360, el: shot.el, dist: shot.dist, fov: shot.fov ?? 30, duration, ease: "power2.inOut" });
  gsap.to(cameraRig.aim, { x: aim[0], y: aim[1], z: aim[2], duration, ease: "power2.inOut" });
  gsap.to(cameraRig, { drift: shot.drift ?? 0, duration: 1.6, delay: duration * 0.7, ease: "sine.inOut" });
}

/**
 * The flight: lift, forward, a banked turn, a change of direction, a sidestep,
 * down again, and back to a hover where it began. It loops. The lean into each
 * move is not animated here: the drone works it out from how fast it is going.
 * `reach` scales how far it travels, so the hero can keep it near the middle.
 */
export function playFlight(reach = 1) {
  const p = droneRig.position;
  const home = { x: 0, y: 2.2, z: 0 };
  const timeline = gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } });
  timeline
    .to(p, { y: home.y + 0.7 * reach, duration: 3 }, "+=1.2")
    .to(p, { z: -1.6 * reach, duration: 3.4 })
    .to(droneRig, { yaw: -0.9, duration: 3 }, "<0.8")
    .to(p, { x: 1.5 * reach, z: -2.2 * reach, duration: 3.2 }, "<0.6")
    .to(droneRig, { yaw: 0.5, duration: 3.2 }, ">-0.6")
    .to(p, { x: -1.4 * reach, duration: 4 }, "<0.4")
    .to(p, { y: home.y - 0.25 * reach, z: -0.4 * reach, duration: 3.4 })
    .to(droneRig, { yaw: 0, duration: 3 }, "<")
    .to(p, { x: home.x, y: home.y, z: home.z, duration: 3.2 })
    .to({}, { duration: 1.5 });
  return timeline;
}

/** The start: a drawing of the drone, rotors still, before anything plays. */
export function resetRig() {
  Object.assign(droneRig, { yaw: 0, hover: 0, spray: 0, rotors: 0, scale: 1, reveal: 0 });
  droneRig.position.set(0, 2.2, 0);
  Object.assign(cameraRig, { az: 62, el: 20, dist: 5.6, fov: 30, drift: 0 });
  cameraRig.aim.set(0, framing.aimY, 0);
}

/** The finished frame with nothing moving: for visitors who ask for reduced motion. */
export function settleRig() {
  Object.assign(droneRig, { yaw: 0, hover: 0, spray: 0, rotors: 0, scale: 1, reveal: 1 });
  droneRig.position.set(0, 2.2, 0);
  Object.assign(cameraRig, { az: 38, el: 12, dist: 4.5, fov: 30, drift: 0 });
  cameraRig.aim.set(0, framing.aimY, 0);
}
