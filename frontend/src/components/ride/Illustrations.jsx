import { motion } from "framer-motion";

const S = { stroke: "#0B0B0B", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const L = "#EAD7FB";
const G = "#1F4A40";
const C = "#FEFFEE";

const windows = (xs, ys) =>
  xs.flatMap((x) => ys.map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="9" rx="1.5" strokeWidth="2" />));

export const VidhanaSoudha = ({ className = "" }) => (
  <svg viewBox="0 0 360 192" className={className} fill="none" data-testid="illustration-vidhana-soudha" aria-hidden="true">
    <g {...S}>
      <path d="M180 4 V18" />
      <path d="M180 5 L194 9 L180 13" fill={L} strokeWidth="2" />
      <rect x="20" y="104" width="320" height="48" fill={C} />
      <path d="M30 104 Q30 82 44 82 Q58 82 58 104" fill={G} />
      <path d="M302 104 Q302 82 316 82 Q330 82 330 104" fill={G} />
      <path d="M44 82 V74 M316 82 V74" />
      <g>{windows([72, 86, 100], [116, 132])}</g>
      <g>{windows([254, 268, 282], [116, 132])}</g>
      <rect x="144" y="46" width="72" height="36" fill={C} />
      <path d="M156 82 V56 M168 82 V56 M180 82 V56 M192 82 V56 M204 82 V56" strokeWidth="2" />
      <path d="M150 46 Q152 16 180 16 Q208 16 210 46 Z" fill={L} />
      <rect x="114" y="82" width="132" height="14" fill={L} />
      <rect x="118" y="96" width="124" height="56" fill={C} />
      <path d="M128 96 V152 M144 96 V152 M160 96 V152 M176 96 V152 M192 96 V152 M208 96 V152 M224 96 V152" strokeWidth="2.5" />
      <rect x="10" y="152" width="340" height="12" fill={C} />
      <path d="M104 172 H256 M92 182 H268" />
      <path d="M104 164 L104 172 M256 164 L256 172 M92 172 V182 M268 172 V182" strokeWidth="2" />
    </g>
  </svg>
);

export const RainTree = ({ className = "", flower = L, testId = "illustration-rain-tree" }) => (
  <svg viewBox="0 0 200 184" className={className} fill="none" data-testid={testId} aria-hidden="true">
    <g {...S}>
      <path d="M94 92 Q96 130 88 180 M106 92 Q104 130 114 180" />
      <path d="M98 132 Q82 114 64 96 M102 122 Q124 106 142 92 M100 104 Q100 98 100 92" strokeWidth="2.5" />
      <path d="M20 80 Q8 60 34 52 Q40 28 70 34 Q86 12 112 28 Q140 16 156 40 Q186 40 182 64 Q198 82 172 90 Q150 100 100 94 Q50 100 20 80 Z" fill={G} />
      <path d="M50 70 Q64 60 78 66 M116 52 Q132 46 144 56" stroke={C} strokeWidth="2" />
    </g>
    {[[44, 58], [92, 40], [132, 36], [160, 70], [70, 82], [118, 78]].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={flower} stroke="#0B0B0B" strokeWidth="1.5" />
    ))}
  </svg>
);

const BLOOMS = [[34, 60], [52, 46], [72, 40], [96, 30], [118, 36], [140, 30], [160, 48], [172, 70], [150, 78], [124, 62], [96, 70], [64, 76], [40, 78], [110, 84]];

export const Gulmohar = ({ className = "" }) => (
  <svg viewBox="0 0 200 184" className={className} fill="none" data-testid="illustration-gulmohar" aria-hidden="true">
    <g {...S}>
      <path d="M96 90 Q92 130 86 180 M104 90 Q108 130 116 180" />
      <path d="M98 126 Q76 106 56 92 M102 116 Q128 100 150 88" strokeWidth="2.5" />
      <path d="M14 82 Q4 66 26 56 Q32 34 62 38 Q82 18 110 30 Q140 16 160 40 Q192 42 186 68 Q196 86 168 92 Q140 100 100 94 Q54 100 14 82 Z" fill={G} />
    </g>
    {BLOOMS.map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="#F2643A" stroke="#0B0B0B" strokeWidth="1.5" />
    ))}
  </svg>
);

export const CoffeeTumbler = ({ className = "" }) => (
  <svg viewBox="0 0 120 150" className={className} fill="none" data-testid="illustration-coffee" aria-hidden="true">
    {["M48 34 Q42 22 50 12 Q56 4 50 -6", "M64 34 Q58 22 66 12 Q72 4 66 -6", "M80 34 Q74 22 82 12"].map((d, i) => (
      <motion.path
        key={d}
        d={d}
        stroke="#0B0B0B"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
      />
    ))}
    <g {...S} transform="translate(0 6)">
      <path d="M38 40 L45 106 Q60 112 75 106 L82 40 Z" fill={L} />
      <ellipse cx="60" cy="40" rx="22" ry="6" fill="#3B2A20" />
      <path d="M41 62 Q60 68 79 62 M43 84 Q60 90 77 84" strokeWidth="2.5" />
      <path d="M12 104 L22 132 Q60 144 98 132 L108 104" fill={C} />
      <ellipse cx="60" cy="104" rx="48" ry="9" fill={C} />
      <path d="M45 104 Q60 110 75 104" />
    </g>
  </svg>
);

export const Darshini = ({ className = "" }) => (
  <svg viewBox="0 0 220 180" className={className} fill="none" data-testid="illustration-darshini" aria-hidden="true">
    <g {...S}>
      <path d="M34 42 V174 M186 42 V174" />
      <rect x="22" y="8" width="176" height="34" rx="9" fill={G} />
      <path d="M18 48 H202 V64 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 q-11.5 12 -23 0 Z" fill={L} />
      <path d="M64 48 V64 M110 48 V64 M156 48 V64" strokeWidth="2" />
      <path d="M52 106 Q52 86 66 86 Q80 86 80 106 Z" fill={C} />
      <path d="M80 96 L92 88 M62 86 V80 H70 V86" strokeWidth="2.5" />
      <path d="M118 106 L120 90 H131 L133 106 Z M142 106 L144 90 H155 L157 106 Z" fill={L} strokeWidth="2.5" />
      <rect x="22" y="106" width="176" height="10" rx="4" fill={C} />
      <rect x="30" y="116" width="160" height="50" rx="6" fill={G} />
      <path d="M4 174 H216" />
    </g>
    <text x="110" y="31" textAnchor="middle" fontSize="15" fontWeight="800" fill={C} fontFamily="Figtree, sans-serif" letterSpacing="1.5">NAMMA DARSHINI</text>
    <text x="110" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill={C} fontFamily="Figtree, sans-serif" letterSpacing="1.5">TIFFIN · FILTER COFFEE</text>
  </svg>
);

export const Milestone = ({ top, bottom, className = "" }) => (
  <svg viewBox="0 0 90 124" className={className} fill="none" data-testid="illustration-milestone" aria-hidden="true">
    <g {...S}>
      <path d="M14 120 V46 Q14 10 45 10 Q76 10 76 46 V120 Z" fill={C} />
      <path d="M14 46 Q14 10 45 10 Q76 10 76 46 Z" fill={L} />
    </g>
    <text x="45" y="76" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0B0B0B" fontFamily="Figtree, sans-serif">{top}</text>
    <text x="45" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B0B0B" fontFamily="Figtree, sans-serif">{bottom}</text>
  </svg>
);

export const Signboard = ({ title, sub, className = "" }) => (
  <svg viewBox="0 0 200 170" className={className} fill="none" data-testid="illustration-signboard" aria-hidden="true">
    <g {...S}>
      <path d="M50 92 V166 M150 92 V166" />
      <rect x="10" y="10" width="180" height="84" rx="18" fill={L} />
      <path d="M30 166 H70 M130 166 H170" />
    </g>
    <text x="100" y="46" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0B0B0B" fontFamily="Figtree, sans-serif">{title}</text>
    <text x="100" y="74" textAnchor="middle" fontSize="14" fontWeight="600" fill={G} fontFamily="Figtree, sans-serif">{sub}</text>
  </svg>
);

export const FarSkyline = ({ className = "" }) => (
  <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
    <path
      d="M0 120 V84 H60 V60 H110 V90 H150 V40 H190 V70 H250 V96 H300 V52 H330 V30 H360 V52 H400 V88 H470 V64 H520 V100 H580 V46 H640 V78 H700 V58 H740 V92 H800 V36 H850 V70 H900 V88 H960 V54 H1010 V80 H1070 V44 H1120 V76 H1200 V120"
      stroke="#0B0B0B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);
