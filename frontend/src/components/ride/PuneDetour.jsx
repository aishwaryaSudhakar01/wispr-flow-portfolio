import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INDIA_PATH =
  "M140 10 L175 22 L195 15 Q225 20 250 40 Q232 55 215 58 Q232 75 240 92 Q222 118 218 130 Q226 155 215 180 L200 215 Q182 250 165 278 Q158 292 150 302 Q140 290 128 270 L108 232 L96 198 L90 165 Q75 148 68 138 Q50 128 40 118 Q55 105 68 98 Q80 80 88 65 L100 42 L118 22 Z";

const IndiaMap = ({ phase }) => (
  <motion.div
    data-testid="pune-map"
    initial={{ opacity: 0 }}
    animate={{ opacity: phase >= 2 ? 0 : 1 }}
    transition={{ duration: 0.6 }}
    className="absolute inset-0 flex items-center justify-center"
  >
    <svg viewBox="0 0 300 330" className="h-[56svh] w-auto max-w-[78vw] md:h-[62svh]" aria-hidden="true">
      <path d={INDIA_PATH} fill="#FEFFEE" stroke="#0B0B0B" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <motion.circle
        cx="155"
        cy="248"
        r="7"
        fill="#EAD7FB"
        stroke="#0B0B0B"
        strokeWidth="2.5"
        style={{ transformOrigin: "155px 248px" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <text x="167" y="252" className="fill-ink text-[13px] font-extrabold">Bengaluru</text>
      <motion.path
        d="M155 248 Q120 205 98 155"
        fill="none"
        stroke="#1F4A40"
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
      <motion.g
        style={{ transformOrigin: "98px 155px" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={phase >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: phase >= 1 ? 1.1 : 0, duration: 0.35, type: "spring", stiffness: 260, damping: 16 }}
      >
        <circle cx="98" cy="155" r="7" fill="#1F4A40" stroke="#0B0B0B" strokeWidth="2.5" />
        <text x="42" y="143" className="fill-ink text-[13px] font-extrabold">Pune</text>
      </motion.g>
    </svg>
    <AnimatePresence>
      {phase >= 1 && (
        <motion.span
          data-testid="pune-detour-tag"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="absolute left-1/2 top-[12%] -translate-x-1/2 whitespace-nowrap rounded-full border-3 border-ink bg-lavender px-4 py-1.5 text-xs font-bold text-ink shadow-[3px_3px_0_#0B0B0B] md:text-sm"
        >
          Quick detour: a consulting stint
        </motion.span>
      )}
    </AnimatePresence>
  </motion.div>
);

const ShaniwarWada = ({ className }) => (
  <svg viewBox="0 0 220 160" className={className} fill="none" aria-hidden="true">
    <g stroke="#0B0B0B" strokeWidth="3" strokeLinejoin="round">
      <rect x="4" y="46" width="212" height="100" fill="#F2C46B" />
      {[10, 40, 70, 100, 130, 160, 190].map((x) => (
        <rect key={x} x={x} y="36" width="18" height="12" fill="#1F4A40" />
      ))}
      <path d="M86 146 V96 Q86 66 110 66 Q134 66 134 96 V146" fill="#EAD7FB" strokeWidth="3.5" />
      <rect x="22" y="100" width="26" height="46" fill="#1F4A40" strokeWidth="2.5" />
      <rect x="172" y="100" width="26" height="46" fill="#1F4A40" strokeWidth="2.5" />
    </g>
  </svg>
);

const PuneScene = ({ phase }) => (
  <AnimatePresence>
    {phase >= 2 && (
      <motion.div
        data-testid="pune-scene"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.08 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[20svh] md:pb-[16svh]"
      >
        <ShaniwarWada className="h-[20svh] w-auto opacity-80 md:h-[24svh]" />
        <div data-testid="pune-sign" className="mt-3 flex flex-col items-center rounded-lg border-3 border-ink bg-moss px-4 py-1.5 text-center text-cream shadow-[4px_4px_0_#0B0B0B]">
          <p className="font-devanagari text-base font-bold leading-tight md:text-lg">पुणे</p>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] md:text-xs">Pune</p>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Entry: 0 (map + Bengaluru pin) -> 900ms -> 1 (dotted line draws to Pune, tag + pin drop) -> 2400ms -> 2 (crossfade into
// the Shaniwar Wada / Pune scene, held alone) -> onReady fires at 3900ms once the scene has settled, only then does the
// parent reveal the avatar + dictation bubble on top.
// Leaving (reverse): 2 -> 1 (Pune scene crossfades back to the map, line still drawn) -> 1200ms -> 0 (line retracts back
// toward Bengaluru) before the parent unmounts the whole overlay and releases the scroll lock.
export const PuneDetour = ({ leaving, onReady }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (leaving) {
      setPhase(1);
      const t = setTimeout(() => setPhase(0), 1200);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 2400);
    const t3 = setTimeout(() => onReady?.(), 3900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [leaving]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      data-testid="pune-detour"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pointer-events-none absolute inset-0 z-[35] overflow-hidden bg-cream/85 backdrop-blur-[7px]"
    >
      <IndiaMap phase={phase} />
      <PuneScene phase={phase} />
    </motion.div>
  );
};
