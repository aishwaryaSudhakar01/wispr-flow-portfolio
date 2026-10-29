import { motion } from "framer-motion";
import { CoffeeTumbler } from "./Illustrations";

const EASE = [0.22, 1, 0.36, 1];

const Line = ({ children, delay }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, ease: EASE, delay }}>
      {children}
    </motion.span>
  </span>
);

export const Headline = ({ style }) => (
  <motion.div style={style} className="absolute inset-x-0 top-[96px] z-20 px-5 md:top-[112px] md:px-[6vw]" data-testid="hero-section">
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.7 }}
      className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-lavender px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] md:mb-6 md:text-xs"
    >
      <span className="h-2 w-2 rounded-full bg-moss" /> An interactive portfolio · Bengaluru → LA
    </motion.p>
    <h1 data-testid="hero-headline" className="font-black leading-[0.92] tracking-[-0.035em] text-ink" style={{ fontSize: "clamp(2.6rem, min(10.5vw, 12svh), 8.4rem)" }}>
      <Line delay={0.35}>Swalpa Adjust</Line>
      <Line delay={0.5}>
        <span className="relative inline-block text-moss">
          Maadi.
          <svg viewBox="0 0 300 24" className="absolute -bottom-[0.06em] left-0 h-[0.16em] w-full overflow-visible" fill="none" aria-hidden="true">
            <motion.path
              d="M4 16 Q60 4 120 14 T 296 10"
              stroke="#EAD7FB"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
            />
          </svg>
        </span>
      </Line>
    </h1>
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
      className="mt-4 flex max-w-md items-center gap-3 md:mt-7"
    >
      <CoffeeTumbler className="h-12 w-10 shrink-0 md:h-14 md:w-12" />
      <p data-testid="hero-subheading" className="text-base font-medium leading-snug text-ink/80 md:text-lg">
        <span className="font-extrabold text-ink">Squeeze in.</span> It's a long ride from Benne Dosa to LA.
      </p>
    </motion.div>
  </motion.div>
);
