import type { ReactNode } from "react";

// Line icons drawn on a 24px grid in the site's engineering-drawing style:
// square caps, even 1.5px strokes, colour from the text.
const glyphs = {
  facade: (
    <>
      <rect x="4" y="3" width="16" height="18" />
      <path d="M4 9h16M4 15h16M10 3v18M14 3v18" />
    </>
  ),
  highrise: (
    <>
      <path d="M8 21V4l6-1.5V21M14 9h4v12M3 21h18" />
      <path d="M10.5 7h1.5M10.5 11h1.5M10.5 15h1.5" />
    </>
  ),
  solar: (
    <>
      <path d="M3 17l3-9h15l-3 9z" />
      <path d="M8.5 8L7 17M13.5 8L12 17M18 8l-1.5 9M4.5 12.5h15" />
      <path d="M11 17v4M8 21h6" />
    </>
  ),
  spray: (
    <>
      <path d="M3 8h8v5H3zM11 10.5h3M5 13v7h3v-7" />
      <path d="M17 7l3.5-2M17 10.5h4.5M17 14l3.5 2" />
    </>
  ),
  inspection: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21M7.5 10.5h6M10.5 7.5v6" />
    </>
  ),
  contract: (
    <>
      <rect x="3.5" y="5" width="17" height="16" />
      <path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M7.5 17.5h6" />
    </>
  ),
  survey: (
    <>
      <path d="M12 21s-6.5-5.8-6.5-11.5a6.5 6.5 0 0113 0C18.5 15.2 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.25" />
    </>
  ),
  quote: (
    <>
      <path d="M5.5 3h9l4 4v14h-13z" />
      <path d="M14.5 3v4h4M8.5 11h7M8.5 14h7M8.5 17h4" />
    </>
  ),
  drone: (
    <>
      <circle cx="5.5" cy="5.5" r="2.5" />
      <circle cx="18.5" cy="5.5" r="2.5" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
      <path d="M7.5 7.5l2.5 2.5M16.5 7.5L14 10M7.5 16.5l2.5-2.5M16.5 16.5L14 14" />
      <rect x="10" y="10" width="4" height="4" />
    </>
  ),
  report: (
    <>
      <path d="M4.5 3h15v18h-15z" />
      <path d="M8.5 17v-3M12 17v-6M15.5 17V8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.8-3.3 8.3-7.5 9.5-4.2-1.2-7.5-4.7-7.5-9.5V6z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.5l3.5 2" />
    </>
  ),
  cost: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 8h7M8.5 11h7M10 8c3.5 0 3.5 4.5 0 4.5h-1l5 4" />
    </>
  ),
  droplet: <path d="M12 3s6.5 6.8 6.5 11.5a6.5 6.5 0 01-13 0C5.5 9.8 12 3 12 3z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14.5c1.9.8 3 2.8 3 5.5" />
    </>
  ),
  pump: (
    <>
      <rect x="3" y="9" width="11" height="9" />
      <circle cx="8.5" cy="13.5" r="2.5" />
      <path d="M14 12h4v-4h3M5 18v3M12 18v3M3 21h11" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="12" />
      <circle cx="12" cy="13" r="3.5" />
      <path d="M8 7l1.5-3h5L16 7" />
    </>
  ),
  hose: (
    <>
      <circle cx="9" cy="12" r="6" />
      <circle cx="9" cy="12" r="2" />
      <path d="M15 12h3a3 3 0 010 6h-2" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11L12 4l8.5 7M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  layers: (
    <>
      <path d="M12 4l8.5 4.5L12 13 3.5 8.5z" />
      <path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5" />
    </>
  ),
  more: (
    <>
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M7 5h10a3.5 3.5 0 010 7H7a3.5 3.5 0 000 7h10" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cross: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof glyphs;

export default function Icon({
  name,
  className = "h-6 w-6",
  strokeWidth = 1.5,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      className={className}
    >
      {glyphs[name]}
    </svg>
  );
}
