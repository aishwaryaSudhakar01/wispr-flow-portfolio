import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INDIA_PATH =
  "M154 31 L139 57 L173 81 L156 95 L160 136 L200 161 L113 277 L78 273 L57 295 L89 374 L34 373 L17 393 L42 417 L72 415 L34 431 L79 476 L113 466 L127 436 L144 604 L221 794 L253 824 L277 796 L306 794 L292 783 L319 763 L329 613 L380 591 L449 511 L492 485 L496 455 L549 447 L535 371 L518 364 L540 350 L518 331 L525 317 L555 322 L559 345 L622 347 L595 390 L611 406 L621 385 L634 431 L646 429 L653 375 L673 373 L689 300 L715 278 L737 281 L741 254 L701 216 L599 270 L611 294 L541 302 L527 267 L513 272 L513 314 L384 290 L317 255 L338 216 L286 184 L277 154 L305 149 L289 114 L319 66 L292 53 L253 70 L206 24 Z";

const IndiaMap = ({ phase }) => (
  <motion.div
    data-testid="pune-map"
    initial={{ opacity: 0 }}
    animate={{ opacity: phase >= 2 ? 0 : 1 }}
    transition={{ duration: 0.6 }}
    className="absolute inset-0 flex items-center justify-center"
  >
    <svg viewBox="0 0 760 850" className="h-[58svh] w-auto max-w-[80vw] md:h-[64svh]" aria-hidden="true">
      <path d={INDIA_PATH} fill="#FEFFEE" stroke="#0B0B0B" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <motion.circle
        cx="253"
        cy="658"
        r="13"
        fill="#EAD7FB"
        stroke="#0B0B0B"
        strokeWidth="4"
        style={{ transformOrigin: "253px 658px" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <text x="272" y="665" className="fill-ink text-[26px] font-extrabold">Bengaluru</text>
      <motion.path
        d="M253 658 Q205 585 161 515"
        fill="none"
        stroke="#1F4A40"
        strokeWidth="5"
        strokeDasharray="3 15"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
      <motion.g
        style={{ transformOrigin: "161px 515px" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={phase >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: phase >= 1 ? 1.1 : 0, duration: 0.35, type: "spring", stiffness: 260, damping: 16 }}
      >
        <circle cx="161" cy="515" r="13" fill="#1F4A40" stroke="#0B0B0B" strokeWidth="4" />
        <text x="178" y="522" className="fill-ink text-[26px] font-extrabold">Pune</text>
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
  <svg viewBox="0 0 220 170" className={className} fill="none" aria-hidden="true">
    <g stroke="#0B0B0B" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M20 150 V95 A25 25 0 0 1 70 95 V150 Z" fill="#1F4A40" />
      <path d="M150 150 V95 A25 25 0 0 1 200 95 V150 Z" fill="#1F4A40" />
      <rect x="20" y="138" width="50" height="12" fill="#1F4A40" />
      <rect x="150" y="138" width="50" height="12" fill="#1F4A40" />
      <rect x="68" y="98" width="84" height="58" fill="#1F4A40" />
      <path d="M96 156 V128 A14 14 0 0 1 124 128 V156 Z" fill="#0B0B0B" stroke="none" />
      <rect x="58" y="68" width="104" height="34" fill="#FEFFEE" />
      <rect x="76" y="80" width="8" height="18" fill="#0B0B0B" stroke="none" />
      <rect x="106" y="80" width="8" height="18" fill="#0B0B0B" stroke="none" />
      <rect x="136" y="80" width="8" height="18" fill="#0B0B0B" stroke="none" />
      <g fill="#1F4A40">
        <rect x="58" y="60" width="12" height="10" />
        <rect x="78" y="60" width="12" height="10" />
        <rect x="98" y="60" width="12" height="10" />
        <rect x="118" y="60" width="12" height="10" />
        <rect x="138" y="60" width="12" height="10" />
        <rect x="28" y="85" width="12" height="10" />
        <rect x="48" y="85" width="12" height="10" />
        <rect x="158" y="85" width="12" height="10" />
        <rect x="178" y="85" width="12" height="10" />
      </g>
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
