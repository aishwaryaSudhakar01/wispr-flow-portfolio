const S = { stroke: "#0B0B0B", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const L = "#EAD7FB";
const G = "#1F4A40";
const C = "#FEFFEE";

const Board = ({ x, y, w, name, fill = G, color = C, size = 15 }) => (
  <g>
    <rect x={x} y={y} width={w} height="28" rx="7" fill={fill} {...S} />
    <text x={x + w / 2} y={y + 19.5} textAnchor="middle" fontSize={size} fontWeight="800" fill={color} fontFamily="Figtree, sans-serif" letterSpacing="1">{name}</text>
  </g>
);

const Shopfront = ({ name, roof = L, size }) => (
  <svg viewBox="0 0 220 190" className="h-auto w-full" fill="none" aria-hidden="true">
    <g {...S}>
      <rect x="20" y="56" width="180" height="126" fill={C} />
      <path d="M12 58 L40 28 H180 L208 58 Z" fill={roof} />
      <rect x="36" y="110" width="70" height="44" rx="4" fill={L} />
      <rect x="126" y="104" width="54" height="78" rx="4" fill={G} />
      <path d="M4 182 H216" />
    </g>
    <Board x={30} y={66} w={160} name={name} size={size} />
  </svg>
);

const Towers = () => (
  <svg viewBox="0 0 220 240" className="h-auto w-full" fill="none" aria-hidden="true">
    <g {...S}>
      <rect x="30" y="40" width="56" height="192" fill={C} />
      <path d="M30 40 L58 10 L86 40 Z" fill={L} />
      <rect x="100" y="70" width="48" height="162" fill={C} />
      <rect x="160" y="100" width="40" height="132" fill={C} />
      <path d="M44 60 V220 M58 60 V220 M72 60 V220 M112 90 V220 M124 90 V220 M136 90 V220 M172 120 V220 M186 120 V220" strokeWidth="2" />
      <path d="M4 232 H216" />
    </g>
    <Board x={40} y={198} w={140} name="UB CITY" />
  </svg>
);

const Temple = () => (
  <svg viewBox="0 0 220 210" className="h-auto w-full" fill="none" aria-hidden="true">
    <g {...S}>
      <path d="M70 120 L80 90 H140 L150 120 Z" fill={L} />
      <path d="M84 90 L92 62 H128 L136 90 Z" fill={C} />
      <path d="M96 62 L102 40 H118 L124 62 Z" fill={L} />
      <path d="M104 40 Q110 22 116 40 Z" fill={G} />
      <path d="M110 22 V14" />
      <rect x="40" y="120" width="140" height="82" fill={C} />
      <path d="M96 202 V160 Q110 144 124 160 V202" fill={G} />
      <path d="M4 202 H216" />
    </g>
    <Board x={46} y={128} w={128} name="BULL TEMPLE" size={13} />
  </svg>
);

const Mall = () => (
  <svg viewBox="0 0 300 200" className="h-auto w-full" fill="none" aria-hidden="true">
    <g {...S}>
      <path d="M10 70 Q150 30 290 70 V192 H10 Z" fill={C} />
      <path d="M10 70 Q150 30 290 70" stroke={G} strokeWidth="8" />
      <path d="M40 120 H260 M40 150 H260" strokeWidth="2" />
      <rect x="120" y="150" width="60" height="42" fill={L} />
      <path d="M4 192 H296" />
    </g>
    <Board x={40} y={78} w={220} name="PHOENIX MALL OF ASIA" size={14} />
  </svg>
);

const SMALL = ["CHAI POINT", "BAKERY", "MEDICALS", "XEROX", "TENDER COCONUT", "FRUIT STALL", "STATIONERY"];

export const PLACES = [
  { left: 106, w: "w-[30vw] md:w-[13vw]", el: <Shopfront name="PIZZA 4PS" size={14} /> },
  { left: 136, w: "w-[30vw] md:w-[13vw]", el: <Shopfront name="CUBBON PARK" roof="#F2C46B" size={13} /> },
  { left: 166, w: "w-[26vw] md:w-[12vw]", el: <Towers /> },
  { left: 194, w: "w-[26vw] md:w-[12vw]", el: <Temple /> },
  { left: 340, w: "w-[30vw] md:w-[13vw]", el: <Shopfront name="BRAHMA BREWS" roof="#F2C46B" /> },
  { left: 530, w: "w-[30vw] md:w-[13vw]", el: <Shopfront name="BIG BREWSKI" /> },
  { left: 722, w: "w-[44vw] md:w-[20vw]", el: <Mall /> },
];

export const SHOPS = [372, 562, 770].map((left, i) => ({
  left,
  el: <Shopfront name={SMALL[i % SMALL.length]} roof={i % 2 ? "#F2C46B" : L} size={SMALL[i].length > 11 ? 12 : 15} />,
}));
