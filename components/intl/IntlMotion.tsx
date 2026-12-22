"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Quiet motion for every page of the edition: headings, cards and list rows
 * rise into place as they scroll into view, a beat apart. Nothing is hidden
 * without JavaScript or for readers who prefer less motion.
 */
export default function IntlMotion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const targets = [...main.querySelectorAll<HTMLElement>("section h2, section article, section li, section [data-reveal]")].filter(
      (el) => !el.parentElement?.closest("li, article") && !el.closest("[data-no-motion]") && el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add("intl-in");
          // Once it has arrived, hand the element back to its own styles.
          timers.push(
            window.setTimeout(() => {
              el.classList.remove("intl-pre", "intl-in");
              el.style.transitionDelay = "";
            }, 1600),
          );
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of targets) {
      const siblings = el.parentElement ? [...el.parentElement.children].filter((child) => child.tagName === el.tagName) : [el];
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 90}ms`;
      el.classList.add("intl-pre");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      for (const el of targets) {
        el.classList.remove("intl-pre", "intl-in");
        el.style.transitionDelay = "";
      }
    };
  }, [pathname]);

  // A hairline under the header that fills as the page is read.
  return <div ref={bar} aria-hidden="true" className="intl-progress" />;
}
