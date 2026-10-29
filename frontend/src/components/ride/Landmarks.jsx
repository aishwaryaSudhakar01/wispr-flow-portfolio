const S = { stroke: "#0B0B0B", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const L = "#EAD7FB";
const G = "#1F4A40";
const C = "#FEFFEE";
const T = (props) => <text fontFamily="Figtree, sans-serif" textAnchor="middle" {...props} />;

export const CTRDrawing = ({ className = "" }) => (
  <svg viewBox="0 0 270 194" className={className} fill="none" data-testid="landmark-ctr" aria-hidden="true">
    <g {...S}>
      <rect x="30" y="62" width="170" height="122" fill={C} />
      <path d="M18 64 L60 30 H170 L212 64 Z" fill={L} />
      <path d="M60 30 L48 64 M90 30 L84 64 M120 30 V64 M150 30 L156 64 M170 30 L184 64" strokeWidth="2" />
      <rect x="46" y="74" width="138" height="28" rx="6" fill={G} />
      <rect x="44" y="114" width="34" height="36" fill={L} />
      <path d="M52 114 V150 M61 114 V150 M70 114 V150" strokeWidth="2" />
      <rect x="152" y="114" width="34" height="36" fill={L} />
      <path d="M160 114 V150 M169 114 V150 M178 114 V150" strokeWidth="2" />
      <path d="M96 184 V136 Q115 116 134 136 V184" fill={G} />
      <path d="M4 184 H266" />
      <ellipse cx="236" cy="176" rx="30" ry="8" fill={C} />
      <path d="M212 172 Q236 146 260 172 Z" fill="#F2C46B" />
      <rect x="230" y="154" width="11" height="9" rx="2" fill={C} strokeWidth="2" />
    </g>
    <T x="115" y="92.5" fontSize="11.5" fontWeight="800" fill={C} letterSpacing="0.5">SHRI SAGAR (C.T.R.)</T>
  </svg>
);

export const CafeDrawing = ({ className = "" }) => (
  <svg viewBox="0 0 250 200" className={className} fill="none" data-testid="landmark-sabco" aria-hidden="true">
    <g {...S}>
      <path d="M200 30 Q194 18 202 8 M214 30 Q208 18 216 8" strokeWidth="2.5" />
      <path d="M190 34 H228 L224 62 Q209 68 194 62 Z" fill={L} />
      <path d="M228 40 Q240 42 236 52 Q234 58 225 56" />
      <rect x="20" y="64" width="210" height="126" fill={C} />
      <rect x="40" y="74" width="170" height="30" rx="8" fill={G} />
      <path d="M26 108 H224 V122 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 q-12.4 12 -24.75 0 Z" fill={L} />
      <rect x="36" y="136" width="104" height="44" rx="4" fill={L} />
      <path d="M88 136 V180" strokeWidth="2" />
      <rect x="156" y="132" width="52" height="58" rx="4" fill={G} />
      <circle cx="198" cy="164" r="2.5" fill={C} />
      <path d="M50 170 h14 l-2 -12 h-10 Z M100 170 h14 l-2 -12 h-10 Z" fill={C} strokeWidth="2" />
      <path d="M4 190 H246" />
    </g>
    <T x="125" y="95" fontSize="15" fontWeight="800" fill={C} letterSpacing="3">SUBKO COFFEE</T>
  </svg>
);

export const UberOffice = ({ className = "" }) => (
  <svg viewBox="0 0 250 230" className={className} fill="none" data-testid="landmark-uber" aria-hidden="true">
    <g {...S}>
      <rect x="10" y="118" width="44" height="102" fill={G} />
      <rect x="196" y="128" width="44" height="92" fill={G} />
      <rect x="46" y="16" width="158" height="204" fill={C} />
      <path d="M72 70 V200 M98 70 V200 M124 70 V200 M150 70 V200 M176 70 V200" strokeWidth="2" />
      <path d="M46 92 H204 M46 114 H204 M46 136 H204 M46 158 H204 M46 180 H204" strokeWidth="2" />
      <rect x="82" y="30" width="86" height="30" rx="5" fill="#0B0B0B" />
      <rect x="106" y="186" width="38" height="34" fill={L} />
      <path d="M4 220 H246" />
    </g>
    <T x="125" y="52" fontSize="18" fontWeight="700" fill={C}>Uber</T>
  </svg>
);

export const AirportDrawing = ({ className = "" }) => (
  <svg viewBox="0 0 330 210" className={className} fill="none" data-testid="landmark-airport" aria-hidden="true">
    <g {...S}>
      <path d="M270 40 V20 M270 20 L282 24" />
      <rect x="262" y="64" width="16" height="136" fill={C} />
      <path d="M246 40 H294 L288 66 H252 Z" fill={L} />
      <path d="M256 50 H284" strokeWidth="2" />
      <rect x="10" y="112" width="244" height="88" fill={C} />
      <path d="M2 116 Q62 76 128 100 Q194 124 256 90 L256 116 Z" fill={G} />
      <path d="M40 132 V200 M70 132 V200 M100 132 V200 M196 132 V200 M226 132 V200" strokeWidth="2" />
      <rect x="112" y="136" width="76" height="22" rx="5" fill={G} />
      <rect x="124" y="168" width="52" height="32" fill={L} />
      <path d="M2 200 H326" />
    </g>
    <T x="150" y="151.5" fontSize="10" fontWeight="800" fill={C} letterSpacing="1.5">DEPARTURES</T>
  </svg>
);

const archWindows = (xs, y) => xs.map((x) => <path key={x} d={`M${x} ${y + 18} V${y + 6} Q${x + 5} ${y - 2} ${x + 10} ${y + 6} V${y + 18} Z`} fill={L} strokeWidth="2" />);

export const RoyceHall = ({ className = "" }) => (
  <svg viewBox="0 0 290 226" className={className} fill="none" data-testid="landmark-ucla" aria-hidden="true">
    <g {...S}>
      <rect x="10" y="124" width="56" height="92" fill={C} />
      <rect x="224" y="124" width="56" height="92" fill={C} />
      {archWindows([20, 40, 234, 254], 140)}
      <rect x="64" y="50" width="42" height="166" fill={C} />
      <rect x="184" y="50" width="42" height="166" fill={C} />
      <path d="M60 52 Q85 8 110 52 Z" fill={L} />
      <path d="M180 52 Q205 8 230 52 Z" fill={L} />
      <path d="M85 22 V12 M205 22 V12" />
      {archWindows([80, 200], 66)}
      {archWindows([80, 200], 104)}
      <rect x="106" y="96" width="78" height="120" fill={C} />
      <path d="M100 98 L145 70 L190 98 Z" fill={G} />
      {archWindows([116, 140, 164], 116)}
      <path d="M114 216 V184 Q122 170 130 184 V216 M137 216 V184 Q145 170 153 184 V216 M160 216 V184 Q168 170 176 184 V216" fill={G} />
      <path d="M2 216 H288" />
    </g>
  </svg>
);

export const Cloud = ({ className = "" }) => (
  <svg viewBox="0 0 160 70" className={className} fill="none" aria-hidden="true">
    <path d="M20 60 Q4 60 8 46 Q12 34 28 38 Q30 18 52 18 Q66 4 86 14 Q104 6 114 24 Q138 20 142 40 Q156 44 150 56 Q148 60 140 60 Z" fill={C} {...S} />
  </svg>
);
