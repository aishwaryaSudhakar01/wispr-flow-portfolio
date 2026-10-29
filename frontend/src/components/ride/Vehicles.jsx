import { AVATAR } from "@/data/route";

const S = { stroke: "#0B0B0B", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const L = "#EAD7FB";
const G = "#1F4A40";
const C = "#FEFFEE";

const Tyre = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#0B0B0B" stroke={C} strokeWidth="2.5" />
    <circle cx={cx} cy={cy} r={r * 0.4} fill={C} {...S} strokeWidth="2" />
  </g>
);

export const Car = ({ color = L, className = "" }) => (
  <svg viewBox="0 0 142 72" className={className} fill="none" data-testid="traffic-car" aria-hidden="true">
    <g {...S}>
      <path d="M8 52 Q8 38 22 35 L40 18 Q46 12 56 12 H92 Q102 12 108 20 L122 35 Q134 37 134 52 V56 H8 Z" fill={color} />
      <path d="M46 20 H70 V35 H33 Z M76 20 H98 L112 35 H76 Z" fill={C} strokeWidth="2.5" />
      <circle cx="130" cy="44" r="3" fill="#FFF6B0" strokeWidth="2" />
    </g>
    <Tyre cx={36} cy={57} r={11} />
    <Tyre cx={108} cy={57} r={11} />
  </svg>
);

export const Bike = ({ className = "" }) => (
  <svg viewBox="0 0 100 92" className={className} fill="none" data-testid="traffic-bike" aria-hidden="true">
    <g {...S}>
      <path d="M22 76 Q28 52 52 56 H72 L80 76" fill={G} />
      <path d="M72 56 L68 32 L80 30" fill="none" />
      <path d="M46 30 L52 56 M48 38 L68 34 M52 56 L64 68" strokeWidth="4" />
      <circle cx="46" cy="20" r="11" fill={L} />
      <path d="M40 18 H56" strokeWidth="2" />
    </g>
    <Tyre cx={22} cy={78} r={12} />
    <Tyre cx={80} cy={78} r={12} />
  </svg>
);

export const Bus = ({ className = "" }) => (
  <svg viewBox="0 0 224 104" className={className} fill="none" data-testid="traffic-bus" aria-hidden="true">
    <g {...S}>
      <rect x="6" y="8" width="210" height="76" rx="12" fill={G} />
      {[18, 52, 86, 120, 154].map((x) => (
        <rect key={x} x={x} y="20" width="26" height="24" rx="3" fill={C} strokeWidth="2.5" />
      ))}
      <path d="M190 20 H210 V50 H190 Z" fill={L} strokeWidth="2.5" />
      <path d="M6 58 H216" stroke={L} strokeWidth="4" />
    </g>
    <text x="100" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill={C} fontFamily="Figtree, sans-serif" letterSpacing="2">BMTC</text>
    <Tyre cx={50} cy={86} r={14} />
    <Tyre cx={176} cy={86} r={14} />
  </svg>
);

export const Plane = ({ className = "" }) => (
  <svg viewBox="0 0 300 120" className={className} fill="none" data-testid="plane-svg" aria-hidden="true">
    <defs>
      <clipPath id="plane-window">
        <circle cx="236" cy="57" r="10" />
      </clipPath>
    </defs>
    <g {...S}>
      <path d="M30 48 L14 10 H40 L72 48 Z" fill={L} />
      <path d="M20 62 Q20 46 44 46 H240 Q280 48 294 64 Q282 78 246 80 H40 Q20 80 20 62 Z" fill={C} />
      <path d="M30 72 H262" stroke={G} strokeWidth="4" />
      {[70, 90, 110, 130, 150, 170, 190, 210].map((x) => (
        <circle key={x} cx={x} cy="58" r="4" fill="#0B0B0B" strokeWidth="0" />
      ))}
      <circle cx="236" cy="57" r="10" fill={L} />
      <path d="M264 54 Q278 56 284 62 H264 Z" fill="#0B0B0B" />
      <path d="M118 70 L176 70 L132 112 H110 Z" fill={G} />
      <rect x="128" y="82" width="34" height="14" rx="7" fill={L} />
    </g>
    <image href={AVATAR} x="224" y="44" width="24" height="24" clipPath="url(#plane-window)" />
    <circle cx="236" cy="57" r="10" stroke="#0B0B0B" strokeWidth="2.5" />
  </svg>
);
