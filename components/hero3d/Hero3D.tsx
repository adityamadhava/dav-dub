"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { cameraRig, droneRig, framing, goToShot, playFlight, resetRig, settleRig, type ShotName } from "@/lib/hero3d/rig";

// three.js and the scene never run on the server. In the browser they are fetched as soon as this
// file runs, without waiting for the page to finish waking up, so the drone is on screen sooner.
const loadScene = () => import("./HeroScene");
if (typeof window !== "undefined") void loadScene();
const HeroScene = dynamic(loadScene, { ssr: false });

/** True when the device can draw the scene on its graphics chip. Without one, the photograph is used. */
function canRender3D() {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    // software renderers draw on the processor, which would make the whole page sluggish
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

/**
 * The hero's frame: the drone in the middle of the screen, the words (passed
 * in, rendered on the server) above and below it. It owns the timelines and
 * nothing else; the drone and camera are driven through lib/hero3d/rig.
 */
export default function Hero3D({ children, fallbackAlt }: { children: ReactNode; fallbackAlt: string }) {
  const section = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "image">("pending");
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [still, setStill] = useState(false);
  const [compact, setCompact] = useState(false);
  const [showText, setShowText] = useState(false);

  // decide once, on the client, what this device gets
  useEffect(() => {
    framing.aimY = 0.16;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setCompact(window.matchMedia("(max-width: 820px), (pointer: coarse)").matches);
    if (reduced) settleRig();
    else resetRig();
    if (!canRender3D()) {
      setMode("image");
      return;
    }
    // the drone comes first: the scene starts loading at once
    setMode("3d");
  }, []);

  // the words follow the drone; they never wait more than a few seconds for it
  useEffect(() => {
    if (mode === "image") {
      setShowText(true);
      return;
    }
    const wait = window.setTimeout(() => setShowText(true), ready ? 250 : 4500);
    return () => window.clearTimeout(wait);
  }, [mode, ready]);

  // stop drawing when the hero is off screen, and tell the header when it has been passed
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px" });
    const passed = new IntersectionObserver(([entry]) => document.body.toggleAttribute("data-past-hero", !entry.isIntersecting), { rootMargin: "-96px 0px 0px 0px" });
    seen.observe(el);
    passed.observe(el);
    return () => {
      seen.disconnect();
      passed.disconnect();
      document.body.removeAttribute("data-past-hero");
    };
  }, []);

  // the camera leans a little with the pointer
  useEffect(() => {
    if (still || compact) return;
    const move = (event: PointerEvent) => {
      cameraRig.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      cameraRig.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still, compact]);

  // the film: the lights come up on the drone, the rotors start, it flies, the camera moves round it
  useEffect(() => {
    if (!ready || still) return;
    const intro = gsap.timeline();
    intro
      .to(droneRig, { reveal: 1, duration: 0.8, ease: "power2.out" }, 0)
      .call(() => goToShot("front", 3.4), [], 0.1)
      .to(droneRig, { rotors: 1, duration: 2.2, ease: "power2.in" }, 0.3)
      .to(droneRig, { hover: 1, duration: 2, ease: "sine.inOut" }, 0.8)
      .to(droneRig, { spray: 1, duration: 1.6, ease: "sine.out" }, 3.2);
    // small moves only: in the hero the drone stays the centre of the frame
    const flight = playFlight(0.45).pause();
    const takeOff = gsap.delayedCall(3.6, () => flight.play());
    // then a slow tour of the camera angles, for as long as the hero is open
    const tour: [ShotName, number][] = [["low", 8], ["side", 8], ["rear", 8], ["orbit", 15], ["front", 9]];
    let step = 0;
    let next = gsap.delayedCall(10, function advance() {
      const [shot, hold] = tour[step % tour.length];
      step += 1;
      goToShot(shot, 3.4);
      next = gsap.delayedCall(hold, advance);
    });
    return () => {
      intro.kill();
      flight.kill();
      takeOff.kill();
      next.kill();
      gsap.killTweensOf(cameraRig);
      gsap.killTweensOf(cameraRig.aim);
    };
  }, [ready, still]);

  return (
    <section ref={section} data-hero3d data-show-text={showText} className="og-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden text-[#111]">
      <div aria-hidden="true" className="og-hero-canvas" data-ready={ready}>
        {mode === "3d" && <HeroScene active={inView} still={still} compact={compact} onReady={() => setReady(true)} />}
      </div>
      {mode === "image" && <Image src="/images/hero-drone-facade.jpg" alt={fallbackAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-30" />}
      {/* without scripts nothing will lift the hold on the words, so they simply show */}
      <noscript>
        <style>{`.og-hero .og-hero-line > span, .og-hero .og-hero-fade { animation-play-state: running !important; }`}</style>
      </noscript>
      {/* the head and foot of the hero fade into the page colour, so the words always read */}
      <div aria-hidden="true" className="og-hero-shade pointer-events-none absolute inset-0" />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </section>
  );
}
