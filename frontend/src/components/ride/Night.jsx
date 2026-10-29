import { motion } from "framer-motion";

const STARS = [[8, 18], [18, 34], [27, 12], [36, 26], [46, 9], [55, 30], [63, 16], [72, 36], [80, 10], [88, 24], [94, 40], [14, 52], [50, 48], [68, 55]];

export const NightSky = ({ night }) => (
  <motion.div style={{ opacity: night }} className="pointer-events-none absolute inset-0 bg-[#1B2238]" data-testid="night-sky" aria-hidden="true">
    {STARS.map(([x, y], i) => (
      <motion.span
        key={`${x}-${y}`}
        className="absolute h-1.5 w-1.5 rounded-full bg-cream"
        style={{ left: `${x}%`, top: `${y}%` }}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.2 }}
      />
    ))}
    <div className="absolute right-[10%] top-[18%] h-14 w-14 rounded-full border-3 border-ink bg-lavender shadow-[0_0_60px_12px_rgba(234,215,251,0.35)] md:h-20 md:w-20">
      <span className="absolute right-2 top-3 h-3 w-3 rounded-full border-2 border-ink/40 md:h-4 md:w-4" />
      <span className="absolute bottom-3 left-4 h-2 w-2 rounded-full border-2 border-ink/40" />
    </div>
  </motion.div>
);

export const SunriseSky = ({ opacity, sunY }) => (
  <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#EAD7FB_0%,#FBDDE0_45%,#FFE2B8_100%)]" data-testid="sunrise-sky" aria-hidden="true">
    <motion.div style={{ y: sunY }} className="absolute bottom-[-12vw] left-1/2 h-[34vw] w-[34vw] -translate-x-1/2 rounded-full border-3 border-ink bg-[#FFC98A] md:bottom-[-8vw] md:h-[22vw] md:w-[22vw]" />
  </motion.div>
);

export const DrizzleTint = ({ opacity }) => (
  <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 bg-[#C9CFCB]/60" data-testid="drizzle-tint" aria-hidden="true" />
);

export const Rain = ({ opacity }) => (
  <motion.div style={{ opacity }} className="rain pointer-events-none absolute inset-0 z-30" data-testid="drizzle-rain" aria-hidden="true" />
);

export const StreetLight = ({ glow, className = "" }) => (
  <div className={`relative ${className}`} data-testid="illustration-streetlight">
    <motion.div style={{ opacity: glow }} className="absolute -top-[18%] left-[52%] h-[90%] w-[140%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,246,176,0.55),transparent)]" />
    <svg viewBox="0 0 80 200" className="relative h-auto w-full" fill="none" aria-hidden="true">
      <g stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 198 V40 Q22 16 46 16 H54" fill="none" />
        <path d="M44 16 H70 Q72 26 62 28 H52 Q42 26 44 16 Z" fill="#1F4A40" />
        <path d="M12 198 H32" />
      </g>
      <motion.ellipse cx="57" cy="30" rx="7" ry="3" fill="#FFF6B0" style={{ opacity: glow }} />
    </svg>
  </div>
);
