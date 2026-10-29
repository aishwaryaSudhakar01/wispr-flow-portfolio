import { motion } from "framer-motion";
import { Plane } from "./Vehicles";
import { AVATAR } from "@/data/route";

export const FlyingPlane = ({ style }) => (
  <motion.div style={style} data-testid="flight-plane" className="pointer-events-none absolute bottom-[2%] left-0 z-20 w-[46vw] md:w-[20vw]">
    <Plane className="h-auto w-full" />
  </motion.div>
);

export const AvatarChip = ({ style, testId, waving }) => (
  <motion.div style={style} data-testid={testId} className="pointer-events-none absolute bottom-1 left-[38vw] z-20 flex items-end gap-1 md:left-[30vw]">
    <motion.div
      animate={waving ? { y: [0, -6, 0] } : {}}
      transition={{ duration: 0.7, repeat: Infinity }}
      className="h-16 w-16 overflow-hidden rounded-full border-3 border-ink bg-lavender shadow-[3px_3px_0_#0B0B0B] md:h-20 md:w-20"
    >
      <img src={AVATAR} alt="Aishwarya" className="h-full w-full scale-[1.35] object-cover object-[50%_20%]" />
    </motion.div>
    <svg viewBox="0 0 40 48" className="h-9 w-8 md:h-11 md:w-9" fill="none" aria-hidden="true">
      <g stroke="#0B0B0B" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 10 V4 H26 V10" />
        <rect x="6" y="10" width="28" height="30" rx="5" fill="#1F4A40" />
        <path d="M14 18 V32 M26 18 V32" stroke="#EAD7FB" />
        <circle cx="12" cy="44" r="2.5" fill="#0B0B0B" />
        <circle cx="28" cy="44" r="2.5" fill="#0B0B0B" />
      </g>
    </svg>
  </motion.div>
);
