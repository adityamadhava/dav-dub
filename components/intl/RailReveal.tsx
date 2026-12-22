"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Keeps the social rail out of the page's opening section: it slides in from
 * the edge once that section has scrolled away, and back out on the way up.
 */
export default function RailReveal({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("main > section");
    if (!hero) {
      setShown(true);
      return;
    }
    setShown(false);
    // "Past the hero" = its lower edge has risen above the middle of the screen, where the rail sits.
    const update = () => setShown(hero.getBoundingClientRect().bottom < window.innerHeight * 0.3);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Social media"
      dir="ltr"
      inert={!shown}
      className={`fixed end-1 top-1/2 z-30 hidden -translate-y-1/2 transition-all duration-500 md:block ${shown ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-14 opacity-0"}`}
    >
      {children}
    </aside>
  );
}
