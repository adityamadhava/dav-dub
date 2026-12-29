"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const push = (event: string, data: Record<string, unknown> = {}) => {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
};

/**
 * Events for Google Tag Manager, on every public page:
 *   phone_click     a tel: link is clicked
 *   whatsapp_click  a WhatsApp link is clicked
 *   email_click     an email link is clicked
 *   cta_click       a button that leads to an enquiry form is clicked
 *   form_start      the first field of a form is touched (once per form per page)
 *   scroll_depth    the page is scrolled 50% and 90% of the way (once each per page)
 * generate_lead is sent by the forms themselves, only after a submission
 * has been accepted (see lib/track.ts).
 */
export default function Tracking() {
  const pathname = usePathname();

  useEffect(() => {
    const text = (el: Element) => (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) push("phone_click", { phone: href.slice(4) });
      else if (href.includes("wa.me")) push("whatsapp_click");
      else if (href.startsWith("mailto:")) push("email_click");
      else if (/(\/contact|\/oneglyde-drones-enquiry|\/drone-sales\/enquiry)([?#].*)?$/.test(href) || href === "#quote") push("cta_click", { label: text(link), destination: href });
    };

    const started = new WeakSet<HTMLFormElement>();
    const onFocus = (event: FocusEvent) => {
      const field = event.target as HTMLElement | null;
      const form = field?.closest?.("form");
      if (!form || !field?.matches("input, select, textarea") || started.has(form)) return;
      started.add(form);
      push("form_start", { field: field.id || field.getAttribute("name") || "" });
    };

    const marks = [50, 90];
    const seen = new Set<number>();
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room <= 0) return;
      const percent = (window.scrollY / room) * 100;
      for (const mark of marks) {
        if (percent >= mark && !seen.has(mark)) {
          seen.add(mark);
          push("scroll_depth", { percent: mark });
        }
      }
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
