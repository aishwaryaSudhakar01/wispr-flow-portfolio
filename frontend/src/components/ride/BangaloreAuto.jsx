import { motion } from "framer-motion";
import { AVATAR } from "@/data/route";

const K = "#1A1A1A";
const GREEN = "#2E8B3E";
const YELLOW = "#F5C518";
const S = { stroke: K, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const SEAT = "M40 46 H118 V84 H40 Z";

const Wheel = ({ cx, cy, r, rotate, dim }) => (
  <motion.g style={{ rotate }} opacity={dim ? 0.85 : 1}>
    <circle cx={cx} cy={cy} r={r} fill={K} stroke="#FEFFEE" strokeWidth="2" />
    <circle cx={cx} cy={cy} r={r * 0.42} fill="#D9D9D9" stroke={K} strokeWidth="2" />
    <path d={`M${cx - r * 0.42} ${cy} H${cx + r * 0.42} M${cx} ${cy - r * 0.42} V${cy + r * 0.42}`} stroke={K} strokeWidth="2" />
  </motion.g>
);

export const AutoRickshaw = ({ wheelRotate, running, passenger = true, uber = false, dictating = false }) => (
  <svg viewBox="0 0 200 150" className="h-auto w-full overflow-visible" fill="none" data-testid="auto-rickshaw-svg" aria-label="Bangalore auto rickshaw">
    <defs>
      <clipPath id="seat-clip">
        <path d={SEAT} />
      </clipPath>
    </defs>
    {running &&
      [0, 1, 2].map((i) => (
        <motion.circle key={i} cx="10" cy="116" r="4" fill="#FEFFEE" initial={{ opacity: 0.7, x: 0, scale: 0.6 }} animate={{ opacity: 0, x: -28, y: -8, scale: 1.8 }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }} />
      ))}
    <ellipse cx="104" cy="144" rx="88" ry="4" fill="#000" opacity="0.5" />
    <Wheel cx={60} cy={124} r={15} rotate={wheelRotate} dim />
    <g {...S}>
      <path d={SEAT} fill="#FFF3C4" stroke="none" />
    </g>
    <g clipPath="url(#seat-clip)" opacity={passenger ? 1 : 0} style={{ transition: "opacity 0.4s" }}>
      <image href={AVATAR} x="38" y="30" width="80" height="80" data-testid="auto-avatar" />
    </g>
    <g {...S}>
      <path d="M38 84 V58 Q38 52 44 52 H58 V84" fill="#7A4E2D" strokeWidth="2.5" />
      <path d="M22 86 C16 54 20 26 50 20 L140 18 C156 18 164 28 162 44 L40 46 C38 58 38 72 40 86 Z" fill={GREEN} />
      <path d="M46 24 H150" strokeWidth="2" />
      <path d="M118 46 V84" />
      <path d="M158 44 Q176 54 184 96 H150 L150 46 Z" fill={YELLOW} />
      <path d="M160 48 L176 92" strokeWidth="2" />
      <path d="M132 64 L148 56 M148 56 L156 86" />
      <circle cx="132" cy="64" r="3" fill={K} />
      <rect x="146" y="40" width="14" height="11" rx="2" fill={K} strokeWidth="2" />
      <path d="M149 46 H157" stroke="#FF5A4E" strokeWidth="2" />
      <path d="M16 90 Q16 84 22 84 H152 V96 H16 Z" fill={YELLOW} />
      <path d="M16 96 H152 V118 Q152 124 146 124 H24 Q16 124 16 116 Z" fill={GREEN} />
      <path d="M152 84 H184 Q192 96 188 108 L176 114 H152 Z" fill={YELLOW} />
      <path d="M178 112 L172 128" strokeWidth="4" />
      <circle cx="189" cy="96" r="6" fill="#FFF6B0" />
      <path d="M14 118 H6" />
    </g>
    {dictating && (
      <g data-testid="cabin-dictating">
        <rect x="93" y="52" width="16" height="25" rx="3" fill="#0B0B0B" stroke="#FEFFEE" strokeWidth="1.5" />
        <rect x="95.5" y="55.5" width="11" height="15" rx="1" fill="#EAD7FB" />
        <motion.circle cx="113" cy="48" r="3" fill="none" stroke="#EAD7FB" strokeWidth="2" animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0.2, 0.8] }} transition={{ duration: 1, repeat: Infinity }} />
        <motion.circle cx="113" cy="48" r="6.5" fill="none" stroke="#EAD7FB" strokeWidth="1.5" animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} />
      </g>
    )}
    {uber && (
      <g data-testid="uber-auto-sign">
        <rect x="24" y="100" width="52" height="14" rx="3" fill={K} />
        <text x="50" y="110.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff" fontFamily="Figtree, sans-serif">Uber Auto</text>
      </g>
    )}
    <rect x="88" y="100" width="54" height="14" rx="3" fill="#FEFFEE" stroke={K} strokeWidth="2" />
    <text x="115" y="110.5" textAnchor="middle" fontSize="9" fontWeight="800" fill={K} fontFamily="Figtree, sans-serif">KA01 AISH</text>
    <Wheel cx={48} cy={126} r={16} rotate={wheelRotate} />
    <Wheel cx={170} cy={130} r={13} rotate={wheelRotate} />
  </svg>
);
