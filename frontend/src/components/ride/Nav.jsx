import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, CornerUpRight, MapPin } from "lucide-react";
import { LogoMark } from "./Logo";
import { STOPS, useProgressValue } from "@/data/route";

const legAt = (p) => {
  const i = STOPS.findIndex((s) => p < s.dwell[1]);
  const s = STOPS[i === -1 ? STOPS.length - 1 : i];
  const here = i === -1 || p >= s.dwell[0];
  return { label: here ? "Arrived" : "Next", place: s.en, eta: here ? s.here : s.eta };
};

const EtaLine = ({ progress }) => {
  const leg = useProgressValue(progress, legAt, legAt(0));
  const Icon = leg.label === "Arrived" ? MapPin : CornerUpRight;

  return (
    <div data-testid="nav-eta" className="relative mx-2 flex h-10 min-w-0 flex-1 items-center overflow-hidden rounded-full bg-moss pl-1 pr-3 text-cream">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lavender text-ink">
        <Icon className="h-4 w-4" strokeWidth={3} />
      </span>
      <AnimatePresence initial={false}>
        <motion.div
          key={leg.label + leg.place}
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -26, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-11 right-3 flex flex-col items-start justify-center leading-tight sm:flex-row sm:items-center sm:justify-between sm:gap-2"
        >
          <span className="block min-w-0 max-w-full truncate text-[13px] font-bold sm:text-sm md:text-base">
            <span className="hidden font-medium text-cream/75 sm:inline">{leg.label} · </span>
            <span data-testid="nav-eta-place">{leg.place}</span>
          </span>
          <span data-testid="nav-eta-time" className="shrink-0 text-[11px] font-extrabold text-lavender sm:text-xs md:text-sm">{leg.label === "Next" ? <span className="sm:hidden">Next · </span> : null}{leg.eta}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export const Nav = ({ progress, muted, onToggleMute, onLogo }) => (
  <motion.header
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    data-testid="navbar"
    className="fixed inset-x-3 top-3 z-50 md:inset-x-6 md:top-5"
  >
    <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border-3 border-ink bg-cream/85 py-1.5 pl-1.5 pr-1.5 backdrop-blur-md md:pl-2">
      <button type="button" onClick={onLogo} data-testid="nav-logo" className="shrink-0" aria-label="Swalpa Adjust Maadi, back to start">
        <LogoMark className="h-10 w-10 transition-transform duration-300 hover:rotate-[-8deg]" />
      </button>
      <EtaLine progress={progress} />
      <div className="flex shrink-0 items-center">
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
