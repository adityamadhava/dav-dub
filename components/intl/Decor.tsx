// Decorative motifs for the edition: thin drawn details in the section's own
// text colour, placed in a corner behind the content. Each section uses a
// different one. They carry no meaning, so they are hidden from screen readers.

export type DecorKind = "orbit" | "path" | "dots" | "target" | "waves" | "ruler" | "diamonds" | "brackets" | "bars" | "radar";
type Corner = "tr" | "tl" | "br" | "bl";

const corners: Record<Corner, string> = {
  tr: "end-6 top-8 lg:end-12 lg:top-12",
  tl: "start-6 top-8 lg:start-12 lg:top-12",
  br: "end-6 bottom-8 lg:end-12 lg:bottom-12",
  bl: "start-6 bottom-8 lg:start-12 lg:bottom-12",
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1 } as const;

function Art({ kind }: { kind: DecorKind }) {
  switch (kind) {
    // rings with a diamond travelling round the outer one
    case "orbit":
      return (
        <svg viewBox="0 0 240 240" className="h-56 w-56" {...stroke}>
          <circle cx="120" cy="120" r="110" strokeDasharray="2 7" />
          <circle cx="120" cy="120" r="74" opacity=".7" />
          <circle cx="120" cy="120" r="36" strokeDasharray="1 5" />
          <path d="M120 0v24M120 216v24M0 120h24M216 120h24" />
          <g className="intl-spin" style={{ transformOrigin: "120px 120px" }}>
            <rect x="115" y="5" width="10" height="10" transform="rotate(45 120 10)" fill="currentColor" />
          </g>
        </svg>
      );
    // a dashed flight path with a dot flying along it
    case "path":
      return (
        <svg viewBox="0 0 360 160" className="h-36 w-80" {...stroke}>
          <path id="intl-flight" d="M4 150C70 150 80 30 160 30s90 90 196 60" strokeDasharray="4 7" />
          <circle cx="4" cy="150" r="4" />
          <circle cx="356" cy="90" r="4" />
          <rect x="-5" y="-5" width="10" height="10" fill="currentColor" stroke="none">
            <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="M4 150C70 150 80 30 160 30s90 90 196 60" />
          </rect>
        </svg>
      );
    // a field of dots that fades toward one corner
    case "dots":
      return (
        <svg viewBox="0 0 220 220" className="h-52 w-52" fill="currentColor">
          {Array.from({ length: 100 }, (_, i) => {
            const x = i % 10;
            const y = Math.floor(i / 10);
            return <circle key={i} cx={11 + x * 22} cy={11 + y * 22} r={1.6} opacity={Math.max(0.12, 1 - (x + y) / 14)} />;
          })}
        </svg>
      );
    // a sighting target with a pulsing centre
    case "target":
      return (
        <svg viewBox="0 0 200 200" className="h-44 w-44" {...stroke}>
          <circle cx="100" cy="100" r="70" />
          <circle cx="100" cy="100" r="42" strokeDasharray="3 6" />
          <path d="M100 6v52M100 142v52M6 100h52M142 100h52" />
          <path d="M20 20h22M20 20v22M180 20h-22M180 20v22M20 180h22M20 180v-22M180 180h-22M180 180v-22" />
          <rect className="intl-blink" x="95" y="95" width="10" height="10" transform="rotate(45 100 100)" fill="currentColor" stroke="none" />
        </svg>
      );
    // water: stacked waves drifting sideways
    case "waves":
      return (
        <svg viewBox="0 0 320 120" className="h-28 w-72 overflow-hidden" {...stroke}>
          {[20, 45, 70, 95].map((y, i) => (
            <path key={y} className="intl-drift" style={{ animationDelay: `${i * -1.5}s` }} opacity={1 - i * 0.2} d={`M-80 ${y}q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`} />
          ))}
        </svg>
      );
    // a measuring scale with a height mark
    case "ruler":
      return (
        <svg viewBox="0 0 320 70" className="h-16 w-72" {...stroke}>
          <path d="M0 50h320" />
          {Array.from({ length: 33 }, (_, i) => (
            <path key={i} d={`M${i * 10} 50v${i % 8 === 0 ? -22 : i % 4 === 0 ? -14 : -7}`} />
          ))}
          <path className="intl-slide" d="M0 14l7 10h-14z" fill="currentColor" stroke="none" />
        </svg>
      );
    // a short chain of diamonds, one filled
    case "diamonds":
      return (
        <svg viewBox="0 0 260 60" className="h-12 w-56" {...stroke}>
          <path d="M0 30h260" opacity=".5" />
          {[40, 90, 140, 190, 240].map((x, i) => (
            <rect key={x} className={i === 2 ? "intl-blink" : undefined} x={x - 9} y="21" width="18" height="18" transform={`rotate(45 ${x} 30)`} fill={i === 2 ? "currentColor" : "none"} />
          ))}
        </svg>
      );
    // viewfinder brackets round an empty frame
    case "brackets":
      return (
        <svg viewBox="0 0 260 180" className="h-40 w-56" {...stroke}>
          <path d="M2 40V2h38M258 40V2h-38M2 140v38h38M258 140v38h-38" />
          <path d="M118 90h24M130 78v24" />
          <path d="M40 90h30M190 90h30" strokeDasharray="2 5" />
        </svg>
      );
    // level bars rising and falling
    case "bars":
      return (
        <svg viewBox="0 0 220 110" className="h-24 w-48" fill="currentColor">
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} className="intl-level" style={{ animationDelay: `${(i % 6) * -0.4}s` }} x={i * 12 + 2} y="10" width="3" height="96" opacity={0.35 + (i % 3) * 0.2} />
          ))}
        </svg>
      );
    // a radar sweep
    case "radar":
      return (
        <svg viewBox="0 0 220 220" className="h-48 w-48" {...stroke}>
          <circle cx="110" cy="110" r="104" />
          <circle cx="110" cy="110" r="68" opacity=".6" />
          <circle cx="110" cy="110" r="32" opacity=".4" />
          <path d="M110 6v208M6 110h208" opacity=".35" />
          <g className="intl-spin" style={{ transformOrigin: "110px 110px", animationDuration: "7s" }}>
            <path d="M110 110V6" strokeWidth="1.5" />
            <path d="M110 110V6A104 104 0 0 0 58 20z" fill="currentColor" stroke="none" opacity=".18" />
          </g>
          <rect className="intl-blink" x="150" y="62" width="8" height="8" transform="rotate(45 154 66)" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export default function Decor({ kind, at = "tr", className = "" }: { kind: DecorKind; at?: Corner; className?: string }) {
  return (
    <div aria-hidden="true" dir="ltr" className={`intl-decor pointer-events-none absolute -z-[1] hidden opacity-30 md:block ${corners[at]} ${className}`}>
      <Art kind={kind} />
    </div>
  );
}
