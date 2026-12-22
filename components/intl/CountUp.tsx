"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A figure that counts to its value when it scrolls into view: "120 m" runs
 * 0 → 120, and a zero counts down to itself. Values without a leading number
 * ("RO"), and readers who prefer less motion, get the value as written.
 */
export default function CountUp({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const start = target === 0 ? 12 : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!match || !node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const began = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - began) / 1600, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(Math.round(start + (target - start) * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        setShown(start);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{match && shown !== null ? `${shown}${match[2]}` : value}</span>;
}
