import { motion, AnimatePresence } from "framer-motion";

const S = { stroke: "#0B0B0B", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

const SEAT = "M74 32 H144 Q150 32 150 38 V82 H68 V38 Q68 32 74 32 Z";

const SKIN = "#E2B08A";

const WavingHand = () => (
  <motion.g
    data-testid="avatar-wave"
    initial={{ opacity: 0, scale: 0.4 }}
    animate={{ opacity: 1, scale: 1, rotate: [-12, 16, -12] }}
    exit={{ opacity: 0, scale: 0.4 }}
    transition={{ rotate: { duration: 0.6, repeat: Infinity, ease: "easeInOut" }, default: { duration: 0.25 } }}
    style={{ transformOrigin: "132px 76px", transformBox: "view-box" }}
  >
    <path d="M132 76 L146 46" stroke="#0B0B0B" strokeWidth="9" strokeLinecap="round" />
    <path d="M132 76 L146 46" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
    <path d="M141 34 V27 M146 32 V25 M151 33 V27 M155 37 V32" stroke="#0B0B0B" strokeWidth="6" strokeLinecap="round" />
    <path d="M141 34 V27 M146 32 V25 M151 33 V27 M155 37 V32" stroke={SKIN} strokeWidth="2.6" strokeLinecap="round" />
    <ellipse cx="148" cy="41" rx="8" ry="8.5" fill={SKIN} stroke="#0B0B0B" strokeWidth="2.5" />
    <path d="M141 44 L136 39" stroke="#0B0B0B" strokeWidth="6" strokeLinecap="round" />
    <path d="M141 44 L136 39" stroke={SKIN} strokeWidth="2.6" strokeLinecap="round" />
  </motion.g>
);

const Wheel = ({ cx, cy, r, rotate }) => (
  <motion.g style={{ rotate }}>
    <circle cx={cx} cy={cy} r={r} fill="#0B0B0B" stroke="#FEFFEE" strokeWidth="2.5" />
    <circle cx={cx} cy={cy} r={r * 0.42} fill="#FEFFEE" {...S} />
    <path d={`M${cx - r * 0.42} ${cy} H${cx + r * 0.42} M${cx} ${cy - r * 0.42} V${cy + r * 0.42}`} stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
  </motion.g>
);

export const AutoRickshaw = ({ wheelRotate, running, reacting, passenger = true }) => (
  <svg viewBox="0 0 240 160" className="h-auto w-full overflow-visible" fill="none" data-testid="auto-rickshaw-svg" aria-label="Auto rickshaw">
    {running &&
      [0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx="6"
          cy="120"
          r="5"
          fill="#FEFFEE"
          initial={{ opacity: 0.7, x: 0, scale: 0.6 }}
          animate={{ opacity: 0, x: -34, y: -10, scale: 1.8 }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
        />
      ))}
    <defs>
      <clipPath id="seat-clip">
        <path d={SEAT} />
      </clipPath>
    </defs>
    <ellipse cx="122" cy="154" rx="104" ry="5" fill="#000" opacity="0.55" />
    <g {...S}>
      <path d="M20 84 Q14 44 36 24 Q48 14 70 14 L166 14 Q186 14 194 30 L208 80 Z" fill="#EAD7FB" />
      <path d="M40 24 H164" strokeWidth="2" />
      <path d={SEAT} fill="#FEFFEE" />
      <g clipPath="url(#seat-clip)" opacity={passenger ? 1 : 0} style={{ transition: "opacity 0.4s" }}>
        <motion.g animate={reacting ? { y: [0, -4, 0], rotate: [0, -3, 0] } : { y: 0, rotate: 0 }} transition={reacting ? { duration: 0.6, repeat: Infinity } : { duration: 0.3 }}>
          <image href="/aishwarya-avatar.png?v=3" x="64" y="20" width="90" height="90" data-testid="auto-avatar" />
        </motion.g>
      </g>
      <path d={SEAT} fill="none" />
      <path d="M156 30 H184 L198 80 H156 Z" fill="#FEFFEE" />
      <path d="M166 62 L186 54" />
      <path d="M18 84 L204 80 Q222 82 224 98 L226 118 Q226 128 216 128 L28 128 Q16 128 16 116 Z" fill="#1F4A40" />
      <path d="M176 128 Q178 108 196 108 Q214 108 216 128" fill="#1F4A40" />
      <path d="M16 122 H6" />
      <rect x="12" y="92" width="9" height="11" rx="2" fill="#EAD7FB" />
      <circle cx="220" cy="94" r="6" fill="#FFF6B0" />
    </g>
    <path d="M26 101 H170" stroke="#EAD7FB" strokeWidth="4" strokeLinecap="round" />
    <rect x="97" y="106" width="56" height="15" rx="3" fill="#FEFFEE" stroke="#0B0B0B" strokeWidth="2" />
    <text x="125" y="117.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0B0B0B" fontFamily="Figtree, sans-serif">KA01 AISH</text>
    <Wheel cx={60} cy={130} r={22} rotate={wheelRotate} />
    <Wheel cx={196} cy={132} r={18} rotate={wheelRotate} />
    <AnimatePresence>{reacting && <WavingHand key="wave" />}</AnimatePresence>
  </svg>
);
