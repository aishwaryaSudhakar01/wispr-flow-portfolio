import { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent } from "framer-motion";
import { Volume2, VolumeX, Megaphone } from "lucide-react";
import { LogoMark } from "./Logo";

const TOTAL_KM = 14000;
const PER_KM = 15;

const Meter = ({ hopped, progress, onHonk }) => {
  const [km, setKm] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    if (hopped) setKm(v * TOTAL_KM);
  });
  const fare = Math.round(km * PER_KM).toLocaleString("en-IN");

  return (
    <AnimatePresence initial={false} mode="popLayout">
      {hopped ? (
        <motion.div
          key="on"
          data-testid="fare-meter"
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex items-center gap-2 rounded-full border-3 border-ink bg-ink py-1 pl-3 pr-1 text-cream"
        >
          <span data-testid="meter-amount" className="font-extrabold tabular-nums text-lavender">₹{fare}</span>
          <span data-testid="meter-distance" className="hidden text-xs font-semibold tabular-nums text-cream/80 sm:inline">
            {km.toFixed(1)} km
          </span>
          <button
            type="button"
            data-testid="honk-button"
            onClick={onHonk}
            aria-label="Honk"
            className="grid h-8 w-8 place-items-center rounded-full bg-lavender text-ink transition-transform duration-200 hover:-rotate-12 active:scale-90"
          >
            <Megaphone className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="hire"
          data-testid="meter-status-pill"
          exit={{ rotateX: 90, opacity: 0 }}
          className="rounded-full border-3 border-ink bg-moss px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-cream"
        >
          For hire
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Nav = ({ hopped, progress, muted, onToggleMute, onHonk, onLogo }) => (
  <motion.header
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    data-testid="navbar"
    className="fixed inset-x-3 top-3 z-50 md:inset-x-6 md:top-5"
  >
    <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border-3 border-ink bg-cream/85 py-1.5 pl-1.5 pr-1.5 backdrop-blur-md md:pl-2">
      <button type="button" onClick={onLogo} data-testid="nav-logo" className="flex items-center gap-2.5" aria-label="Swalpa Adjust Maadi, back to start">
        <LogoMark className="h-10 w-10 transition-transform duration-300 hover:rotate-[-8deg]" />
        <span className="hidden text-base font-extrabold tracking-tight sm:inline">Swalpa Adjust Maadi</span>
      </button>
      <div className="flex items-center gap-2" style={{ perspective: 600 }}>
        <Meter hopped={hopped} progress={progress} onHonk={onHonk} />
        <button
          type="button"
          data-testid="nav-sound-toggle"
          onClick={onToggleMute}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="grid h-10 w-10 place-items-center rounded-full border-3 border-ink bg-lavender transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {muted ? <VolumeX className="h-4 w-4" strokeWidth={2.5} /> : <Volume2 className="h-4 w-4" strokeWidth={2.5} />}
        </button>
      </div>
    </div>
  </motion.header>
);
