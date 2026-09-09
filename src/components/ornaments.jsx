/* Shared traditional motifs — a flourish for headings and a saree-style border band. */

export function Flourish({ className = "", tone = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 260 26"
      aria-hidden
      className={`h-4 w-auto ${className}`}
      fill="none"
      stroke={tone}
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      {/* tapering rules */}
      <path d="M2 13h74" />
      <path d="M184 13h74" />
      {/* paisley curls turning in toward the centre */}
      <path d="M76 13c8 0 12-7 18-7s9 5 5 8-11 1-11-5" />
      <path d="M184 13c-8 0-12-7-18-7s-9 5-5 8 11 1 11-5" />
      {/* centre diamond with a seed */}
      <path d="m130 3 9 10-9 10-9-10 9-10Z" />
      <circle cx="130" cy="13" r="2.2" fill={tone} stroke="none" />
      <circle cx="108" cy="13" r="1.6" fill={tone} stroke="none" />
      <circle cx="152" cy="13" r="1.6" fill={tone} stroke="none" />
    </svg>
  );
}

/* Temple-border band used to separate the big picture sections. */
export function BorderBand({ className = "" }) {
  return (
    <div
      role="presentation"
      className={`h-4 w-full bg-brand sm:h-5 ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='20' viewBox='0 0 32 20'>
             <rect width='32' height='20' fill='%2300241e'/>
             <path d='M0 4h32' stroke='%23e08a2c' stroke-width='1.4'/>
             <path d='M16 7l6 7H10l6-7Z' fill='%23e08a2c'/>
             <circle cx='0' cy='17' r='1.6' fill='%23e08a2c'/>
             <circle cx='32' cy='17' r='1.6' fill='%23e08a2c'/>
           </svg>`,
        )}")`,
        backgroundRepeat: "repeat-x",
        backgroundSize: "auto 100%",
      }}
    />
  );
}

/* Ornamental underline for the active nav item — rules meeting a small diamond. */
export function NavRule({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 10"
      aria-hidden
      className={`h-[7px] w-full ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <path d="M1 5h21" />
      <path d="M42 5h21" />
      <path d="m32 1.4 3.4 3.6L32 8.6 28.6 5 32 1.4Z" />
      <circle cx="32" cy="5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Small eyebrow label with rules either side. */
export function Eyebrow({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase ${className}`}
    >
      <span className="h-px w-8 bg-current opacity-60" />
      {children}
      <span className="h-px w-8 bg-current opacity-60" />
    </span>
  );
}

/* torn paper silhouettes — painted in the wood colour so they bite into the sheet */
const TEARS = {
  top: "M0 0H1440V26.6Q1414.8 30.4 1398.1 40.6Q1375.1 45.0 1347.7 30.3Q1328.4 30.6 1307.9 34.2Q1291.0 33.2 1268.4 27.6Q1243.3 28.7 1225.7 21.0Q1199.7 27.8 1171.9 16.2Q1153.5 23.2 1139.2 12.1Q1117.9 9.2 1090.4 20.7Q1071.3 18.3 1056.2 15.7Q1030.9 18.6 1009.5 25.8Q981.0 22.4 962.5 23.7Q942.3 25.7 926.1 34.3Q900.0 40.6 875.6 44.4Q854.3 37.9 838.0 46.7Q823.8 43.0 803.7 52.0Q783.2 51.8 770.1 48.5Q754.7 42.1 731.6 29.1Q709.1 26.8 689.3 21.5Q669.8 24.6 641.1 14.5Q622.4 16.2 601.9 23.2Q583.6 17.1 561.1 34.0Q543.7 37.1 519.2 27.4Q501.5 24.7 475.7 35.6Q456.7 31.4 443.3 21.9Q431.1 21.0 412.4 17.6Q394.9 11.7 375.2 22.6Q354.3 20.2 336.2 19.3Q319.7 22.1 304.8 32.2Q289.3 37.3 269.5 29.1Q245.0 31.0 221.3 29.8Q208.3 35.2 187.1 31.2Q167.8 32.5 141.0 27.3Q122.2 29.1 105.2 31.1Q88.0 25.8 73.8 31.2Q59.4 38.2 37.4 41.8Q21.6 42.0 0.0 35.5Z",
  bottom: "M0 0H1440V34.5Q1424.9 28.8 1401.0 42.4Q1376.5 44.1 1346.2 28.9Q1330.7 26.8 1308.1 17.1Q1290.3 18.3 1263.0 19.2Q1239.6 17.5 1223.7 30.3Q1205.7 27.5 1191.7 35.1Q1180.4 40.9 1159.3 37.6Q1138.2 43.7 1121.9 39.6Q1092.8 44.2 1069.5 29.7Q1045.6 23.2 1028.6 22.6Q1004.3 18.0 987.0 32.0Q962.0 37.0 945.7 34.8Q925.9 28.8 902.6 41.5Q872.0 38.2 850.2 36.6Q829.5 40.2 800.9 33.2Q785.0 37.8 765.9 36.1Q738.6 36.7 711.2 45.1Q687.3 49.6 661.3 38.4Q643.3 40.3 629.2 43.6Q609.3 41.9 592.0 36.7Q568.8 30.8 554.4 40.7Q524.5 47.0 502.9 40.8Q482.0 35.1 453.9 46.8Q434.6 50.5 412.1 52.0Q394.6 56.4 376.1 47.2Q353.1 41.5 331.9 41.3Q321.6 35.0 301.8 24.2Q280.1 22.4 261.1 15.1Q233.3 14.8 214.4 21.2Q193.3 21.4 180.0 21.7Q161.6 24.6 133.3 30.7Q118.1 24.2 94.7 39.6Q63.0 44.4 39.7 43.9Q19.5 47.3 2.9 36.7Q5.1 36.9 0.0 28.7Z",
};

export function TornEdge({ side = "top", tone = "earth" }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden
      className={`absolute inset-x-0 z-10 block h-8 w-full sm:h-11 ${
        side === "top" ? "top-0" : "bottom-0 rotate-180"
      }`}
    >
      <defs>
        <linearGradient id={`tear-${side}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0.0%" stopColor="#87622a" />
        <stop offset="8.3%" stopColor="#7d581e" />
        <stop offset="16.7%" stopColor="#5f470e" />
        <stop offset="25.0%" stopColor="#483d0f" />
        <stop offset="33.3%" stopColor="#3e300d" />
        <stop offset="41.7%" stopColor="#583d0f" />
        <stop offset="50.0%" stopColor="#9e571e" />
        <stop offset="58.3%" stopColor="#a75b1d" />
        <stop offset="66.7%" stopColor="#945625" />
        <stop offset="75.0%" stopColor="#ab5b1f" />
        <stop offset="83.3%" stopColor="#b25e1e" />
        <stop offset="91.7%" stopColor="#784010" />
        <stop offset="100.0%" stopColor="#5d3912" />
        </linearGradient>
      </defs>
      <path
        fill={tone === "paper" ? "var(--paper)" : `url(#tear-${side})`}
        d={TEARS[side]}
      />
    </svg>
  );
}

/* Where one sheet of paper lies over the next: the upper sheet's deckled edge,
   in paper tone, with a soft shadow falling onto the sheet below. No colour band —
   the surface simply carries on. */
export function PaperSeam({ className = "" }) {
  return (
    <div className={`parchment relative w-full ${className}`}>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden
        className="block h-7 w-full sm:h-9"
      >
        <defs>
          <filter id="seam-shadow" x="-2%" y="-40%" width="104%" height="220%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="4"
              floodColor="#5c4526"
              floodOpacity="0.28"
            />
          </filter>
        </defs>
        <path fill="var(--paper)" filter="url(#seam-shadow)" d={TEARS.top} />
      </svg>
    </div>
  );
}

/* A floral spray: a rosette of petals with a stem of leaves trailing off it, plus a
   few seeds thrown clear. Drawn in currentColor so it can be tinted per section. */
export function FloralSpray({ className = "" }) {
  const LEAF = "M0 0C11 -9 27 -9 38 0C27 9 11 9 0 0Z";
  const petals = [
    [96, 84, 168, 1.25],
    [96, 84, 205, 1.05],
    [96, 84, 243, 0.95],
    [96, 84, 300, 1.1],
    [96, 84, 338, 0.9],
    [96, 84, 20, 1.15],
    [96, 84, 120, 0.85],
  ];
  const along = [
    [150, 92, 340, 0.72],
    [176, 78, 22, 0.62],
    [206, 96, 342, 0.58],
    [236, 80, 24, 0.5],
    [266, 97, 344, 0.44],
    [296, 84, 20, 0.36],
    [324, 95, 346, 0.3],
  ];
  const seeds = [
    [352, 88, 3.4],
    [370, 78, 2.4],
    [386, 92, 1.9],
    [402, 82, 1.4],
    [64, 108, 2.6],
    [44, 96, 1.8],
  ];

  return (
    <svg viewBox="0 0 420 170" aria-hidden className={className} fill="currentColor">
      {/* the stem the leaves sit on */}
      <path
        d="M104 90C150 96 200 84 250 90C300 96 330 88 348 86"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
      {[...petals, ...along].map(([x, y, a, sc], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${sc})`}>
          <path d={LEAF} />
        </g>
      ))}
      {seeds.map(([x, y, r], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r={r} />
      ))}
      {/* a couple of buds curling up out of the rosette */}
      <path
        d="M96 84C88 66 92 48 108 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g transform="translate(108 38) rotate(285) scale(0.7)">
        <path d={LEAF} />
      </g>
      <path
        d="M96 84C82 96 66 100 52 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}
