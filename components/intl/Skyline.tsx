// A drawn skyline in the spirit of Dubai's: a sail-shaped hotel, a frame, twin
// pointed towers, a twisting tower, a stepped spire, a ring-shaped museum and
// a marina's worth of towers. An original illustration, used as the horizon
// of the edition's dark bands; a small drone works the spire.

// Background blocks: [x, width, height], drawn fainter behind the landmarks.
const back: [number, number, number][] = [
  [0, 70, 120], [80, 50, 170], [140, 44, 110], [280, 46, 190], [410, 54, 150], [590, 44, 210],
  [712, 40, 180], [860, 50, 230], [1000, 46, 160], [1090, 60, 250], [1200, 44, 200], [1290, 56, 280],
  [1400, 48, 170], [1470, 60, 220], [1545, 55, 130],
];

// The marina cluster on the right: [x, width, height, crown], where the crown
// is how far the roof rises to a point on one side.
const marina: [number, number, number, number][] = [
  [1040, 44, 210, 0], [1092, 38, 270, 18], [1140, 50, 180, 0], [1198, 40, 310, 24], [1246, 46, 240, 0],
  [1300, 36, 200, 14], [1344, 52, 290, 0], [1404, 40, 230, 20], [1452, 44, 160, 0], [1504, 38, 250, 16],
];

export default function Skyline({ className = "", drone = false }: { className?: string; drone?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 400"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none block w-full ${className}`}
    >
      <g fill="currentColor" opacity="0.35">
        {back.map(([x, w, h]) => (
          <rect key={x} x={x} y={400 - h} width={w} height={h} />
        ))}
      </g>

      <g fill="currentColor">
        {/* sail */}
        <path d="M188 400V118h4v30q84 52 72 252z" />
        <rect x="150" y="196" width="40" height="5" />
        {/* frame */}
        <path fillRule="evenodd" d="M330 400V248h72v152zM343 400V262h46v138z" />
        {/* twin pointed towers */}
        <path d="M468 400V172l42-54v282zM534 400V204l36-46v242z" />
        {/* twisting tower */}
        <path d="M640 400l14-252 46-10-8 262z" />
        {/* stepped spire */}
        <path d="M760 400V260h8v-60h8v-50h8v-45h7V65h5V30l4-30 4 30v35h5v40h7v45h8v50h8v60h8v140z" />
        {/* ring */}
        <path fillRule="evenodd" d="M894 356a46 34 0 1 0 92 0a46 34 0 1 0-92 0zM922 352a18 12 0 1 0 36 0a18 12 0 1 0-36 0z" />
        <rect x="900" y="384" width="80" height="16" />
        {/* marina */}
        {marina.map(([x, w, h, crown]) => (
          <path key={x} d={`M${x} 400V${400 - h}l${w}-${crown}V400z`} />
        ))}
        <rect x="0" y="396" width="1600" height="4" />
      </g>

      {drone ? (
        <g className="text-primary" stroke="currentColor" fill="none" strokeLinecap="round">
          {/* hose from the ground unit up to the drone */}
          <path d="M880 396C900 300 890 200 872 142" strokeWidth="1.5" strokeDasharray="6 6" className="animate-flow" opacity="0.9" />
          {/* drone */}
          <g strokeWidth="2.5">
            <path d="M852 132h40M846 126h14M884 126h14" />
            <rect x="864" y="130" width="16" height="8" rx="2" fill="currentColor" />
          </g>
          {/* spray */}
          <path d="M862 136l-22 8M862 138l-20 14M862 134l-22 2" strokeWidth="1.2" opacity="0.8" />
        </g>
      ) : null}
    </svg>
  );
}
