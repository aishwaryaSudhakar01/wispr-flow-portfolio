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
  <motion.div style={style} className="absolute inset-x-0 top-[104px] z-20 px-5 md:top-[116px] md:px-[6vw]" data-testid="hero-section">
    <h1 data-testid="hero-headline" className="font-black leading-[0.92] tracking-[-0.035em] text-ink" style={{ fontSize: "clamp(2.3rem, min(9vw, 11svh), 7.4rem)" }}>
      <Line delay={0.35}>Swalpa Adjust Maadi,</Line>
      <Line delay={0.55}>
        <span className="relative inline-block text-moss">
          Wispr.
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
      transition={{ delay: 0.75, duration: 0.8, ease: EASE }}
      className="mt-3 flex max-w-xl items-center gap-3 md:mt-4"
    >
      <CoffeeTumbler className="h-12 w-10 shrink-0 md:h-14 md:w-12" />
      <p data-testid="hero-subheading" className="text-base font-medium leading-snug text-ink/80 md:text-lg">
        <span className="font-extrabold text-ink">I'm Aish.</span> Ops taught me to fix things. Building taught me to ship them. This ride is why I'd be a good fit for Wispr's growth team.
      </p>
    </motion.div>
  </motion.div>
);
