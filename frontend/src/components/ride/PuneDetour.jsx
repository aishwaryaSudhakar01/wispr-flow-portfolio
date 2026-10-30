import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IndiaMap = ({ phase }) => (
  <motion.div
    data-testid="pune-map"
    initial={{ opacity: 0 }}
    animate={{ opacity: phase >= 2 ? 0 : 1 }}
    transition={{ duration: 0.6 }}
    className="absolute inset-0 flex items-center justify-center"
  >
    <svg viewBox="0 0 320 380" className="h-[58svh] w-auto max-w-[82vw] md:h-[64svh]" aria-hidden="true">
      <path
        d="M128 18 Q164 4 192 24 Q206 42 198 64 Q232 70 244 98 Q266 112 258 138 Q282 152 272 178 Q294 196 280 220 Q296 248 270 262 Q276 290 246 298 Q244 324 214 326 Q206 350 178 342 Q168 364 142 350 Q126 336 134 314 Q104 306 110 280 Q82 272 90 244 Q64 232 78 206 Q58 184 78 160 Q66 132 92 116 Q82 86 112 72 Q104 44 128 18 Z"
        fill="#FEFFEE"
        stroke="#0B0B0B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <motion.circle
        cx="212"
        cy="276"
        r="7"
        fill="#EAD7FB"
        stroke="#0B0B0B"
        strokeWidth="2.5"
        style={{ transformOrigin: "212px 276px" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <text x="224" y="280" className="fill-ink text-[13px] font-extrabold">Bengaluru</text>
      <motion.path
        d="M212 276 Q172 232 140 182"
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
        style={{ transformOrigin: "140px 182px" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={phase >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: phase >= 1 ? 1.1 : 0, duration: 0.35, type: "spring", stiffness: 260, damping: 16 }}
      >
        <circle cx="140" cy="182" r="7" fill="#1F4A40" stroke="#0B0B0B" strokeWidth="2.5" />
        <text x="114" y="170" className="fill-ink text-[13px] font-extrabold">Pune</text>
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

export const PuneDetour = ({ leaving }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (leaving) {
      setPhase(1);
      const t = setTimeout(() => setPhase(0), 950);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setPhase(1), 850);
    const t2 = setTimeout(() => setPhase(2), 2250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [leaving]);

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
