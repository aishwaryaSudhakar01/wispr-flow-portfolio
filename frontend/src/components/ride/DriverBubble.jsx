import { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent } from "framer-motion";

const LINES = [
  { from: 0.01, to: 0.1, text: "Hold on madam, swalpa adjust maadi!" },
  { from: 0.36, to: 0.46, text: "First stop, madam. Meter-u running!" },
  { from: 0.57, to: 0.68, text: "Traffic jam-u. Just 2 minutes, madam." },
  { from: 0.78, to: 0.88, text: "Almost there. Silk Board was worse!" },
  { from: 0.89, to: 0.955, text: "LA bantu! One-and-half extra, madam?" },
];

export const usePhase = (progress, active) => {
  const [idx, setIdx] = useState(-1);
  useMotionValueEvent(progress, "change", (v) => {
    setIdx(LINES.findIndex((l) => v >= l.from && v < l.to));
  });
  return active ? idx : -1;
};

export const DriverBubble = ({ idx }) => {
  const line = LINES[idx];
  return (
    <div className="pointer-events-none absolute bottom-[88%] left-[38%] z-20 w-max max-w-[58vw] md:max-w-[300px]">
      <AnimatePresence>
        {line && (
          <motion.div
            key={line.text}
            data-testid="driver-bubble"
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -6 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            style={{ originX: 0.1, originY: 1 }}
            className="absolute bottom-0 left-0 w-max max-w-[58vw] rounded-2xl rounded-bl-sm border-3 border-ink bg-cream px-3.5 py-2 text-sm font-bold leading-snug text-ink shadow-[4px_4px_0_#EAD7FB] md:max-w-[300px] md:text-base"
          >
            {line.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
