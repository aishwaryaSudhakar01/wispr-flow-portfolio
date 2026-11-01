import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { Pointer } from "lucide-react";

const TRAVEL = 54;

export const HopInLever = ({ hopped, onHop }) => {
  const y = useMotionValue(0);

  const pull = () => {
    if (hopped) return;
    animate(y, TRAVEL, { type: "spring", stiffness: 420, damping: 18 });
    onHop();
  };

  const release = () => {
    if (y.get() > TRAVEL * 0.6) pull();
    else animate(y, 0, { type: "spring", stiffness: 400, damping: 20 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 180, damping: 16 }}
      className="rounded-[26px] border-3 border-ink bg-lavender p-2.5 shadow-[5px_5px_0_#0B0B0B] md:p-3"
    >
      <button
        type="button"
        data-testid="hop-in-lever"
        onClick={pull}
        aria-label={hopped ? "Meter is running" : "Pull the lever to hop in"}
        className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-moss rounded-2xl"
      >
        <span className="relative block h-[104px] w-11 shrink-0 rounded-full border-3 border-ink bg-cream">
          <span className="absolute inset-x-[16px] top-4 bottom-4 rounded-full bg-ink" />
          <motion.span
            data-testid="lever-handle"
            drag={hopped ? false : "y"}
            dragConstraints={{ top: 0, bottom: TRAVEL }}
            dragElastic={0.04}
            dragMomentum={false}
            onDragEnd={release}
            style={{ y }}
            whileHover={hopped ? {} : { scale: 1.08 }}
            className="absolute left-1/2 top-1 -ml-[17px] block h-[34px] w-[34px] cursor-grab rounded-full border-3 border-ink bg-moss active:cursor-grabbing"
          />
          <AnimatePresence>
            {!hopped && (
              <motion.span
                initial={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                animate={{ y: [0, 0, TRAVEL, TRAVEL, 0], opacity: [0, 1, 1, 0, 0] }}
                transition={{ duration: 2.2, times: [0, 0.08, 0.55, 0.78, 1], repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut", delay: 1.1 }}
                data-testid="hop-in-hint-hand"
                className="pointer-events-none absolute left-1/2 top-1 -ml-[19px] grid h-[38px] w-[38px] place-items-center"
              >
                <Pointer className="h-7 w-7 -rotate-12 text-ink drop-shadow-[1px_2px_0_rgba(254,255,238,0.9)]" strokeWidth={2.5} fill="#FEFFEE" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="pr-2">
          <span data-testid="lever-status" className="block text-[11px] font-bold uppercase tracking-[0.18em] text-moss">
            {hopped ? "Meter on" : "Auto stand"}
          </span>
          <span className="block text-base font-extrabold leading-tight text-ink md:text-lg">
            {hopped ? "Scroll to ride" : "Pull to hop in"}
          </span>
        </span>
      </button>
    </motion.div>
  );
};
