import { motion, AnimatePresence, useTransform, useSpring } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AutoRickshaw } from "./BangaloreAuto";
import { HopInLever } from "./HopInLever";
import { Car, Bike, Bus } from "./Vehicles";
import { useProgressValue, DROP_OFF, STOPS } from "@/data/route";

const painted = [
  { left: "100vw", text: "Indiranagar → Malleshwaram" },
  { left: "300vw", text: "Malleshwaram → HSR Layout" },
  { left: "500vw", text: "HSR Layout → Sarjapur Road" },
  { left: "700vw", text: "Sarjapur Road → Kempegowda Airport" },
  { left: "920vw", text: "BLR → LAX · 14,000 km" },
  { left: "1050vw", text: "Welcome to Los Angeles" },
];

const KINDS = {
  car: [Car, "w-[34vw] md:w-[13vw]", 38],
  bike: [Bike, "w-[16vw] md:w-[6vw]", 20],
  bus: [Bus, "w-[52vw] md:w-[19vw]", 56],
};
const COLORS = ["#EAD7FB", "#FEFFEE", "#F2643A"];
const TRAFFIC = (() => {
  let pos = 450;
  return ["car", "bike", "bus", "car", "bike", "car", "bike"].flatMap((k, i) => {
    const items = [{ k, left: pos, color: COLORS[i % 3], extra: false }];
    if (k !== "bike") items.push({ k: i % 2 ? "bike" : "car", left: pos + 15, color: COLORS[(i + 1) % 3], extra: true });
    pos += KINDS[k][2];
    return items;
  });
})();

const POTHOLES = [496, 516, 536, 556, 576, 596, 620, 642];

const Potholes = () => (
  <div className="absolute inset-x-0 bottom-[3%] h-[22%]" data-testid="potholes">
    {POTHOLES.map((left, i) => (
      <svg key={left} viewBox="0 0 120 40" className={`absolute ${i % 2 ? "bottom-1 w-[16vw] md:w-[6vw]" : "bottom-6 w-[12vw] md:w-[4.5vw]"}`} style={{ left: `${left}vw` }} fill="none" aria-hidden="true">
        <path d="M8 22 Q10 8 34 7 Q52 2 72 8 Q100 6 112 18 Q116 32 92 34 Q66 40 40 36 Q10 36 8 22 Z" fill="#050505" stroke="#5A5A5A" strokeWidth="3" strokeLinejoin="round" />
        <path d="M28 16 Q48 12 66 16" stroke="#7C8796" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M112 18 L118 12 M8 24 L2 30 M70 36 L74 40" stroke="#5A5A5A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ))}
  </div>
);

const Traffic = () => (
  <div className="absolute inset-x-0 top-0 z-0 h-[42%]" data-testid="traffic">
    {TRAFFIC.map((t, i) => {
      const [V, w] = KINDS[t.k];
      return (
        <div key={`${t.left}-${t.k}`} className={`idle absolute bottom-1 ${w} ${t.extra ? "hidden md:block" : ""}`} style={{ left: `${t.left}vw`, animationDelay: `${(i % 5) * 0.13}s` }}>
          <V color={t.color} className="h-auto w-full" />
        </div>
      );
    })}
  </div>
);

export const Road = ({ progress, world, stripX, dashPos, hopped, parked, onHop, mx, my }) => {
  const autoX = useTransform(progress, [0, 0.04], ["0vw", "8vw"]);
  const autoOpacity = useTransform(progress, [0.652, 0.662], [1, 0]);
  const wheelRotate = useTransform(world, (w) => w * 30);
  const passenger = useProgressValue(progress, (p) => p < DROP_OFF, true);
  const puneEnd = STOPS.find((s) => s.id === "pune").dwell[1];
  const uber = useProgressValue(progress, (p) => p >= puneEnd, false);
  const hintOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });

  return (
    <div data-testid="road-container" className="absolute inset-x-0 bottom-0 z-10 bg-road" style={{ height: "var(--road)" }}>
      <motion.div className="kerb absolute inset-x-0 top-0 h-3 border-y-3 border-ink" style={{ backgroundPosition: dashPos }} />
      <motion.div data-testid="road-asphalt" className="lane absolute inset-x-0 top-[44%] h-[6px]" style={{ backgroundPosition: dashPos }} />

      <motion.div style={{ x: stripX }} className="absolute inset-y-0 left-0 w-[1300vw]">
        <Traffic />
        <Potholes />
        {painted.map((p) => (
          <span
            key={p.text}
            className="absolute top-[12%] z-20 whitespace-nowrap text-lg font-black uppercase tracking-[0.1em] text-cream md:text-5xl"
            style={{
              left: p.left,
              textShadow:
                "0.045em 0 0 #0B0B0B, -0.045em 0 0 #0B0B0B, 0 0.045em 0 #0B0B0B, 0 -0.045em 0 #0B0B0B, 0.045em 0.045em 0 #0B0B0B, -0.045em -0.045em 0 #0B0B0B, 0.045em -0.045em 0 #0B0B0B, -0.045em 0.045em 0 #0B0B0B",
            }}
          >
            {p.text}
          </span>
        ))}
      </motion.div>

      <motion.p
        style={{ opacity: hintOpacity }}
        className="absolute left-5 top-[7%] max-w-[44vw] text-xs leading-relaxed md:top-[12%] md:max-w-none font-bold uppercase tracking-[0.22em] text-cream md:left-[6vw] md:text-sm"
        data-testid="road-hint"
      >
        {hopped ? "Meter's on · scroll to drive →" : "Auto stand · Indiranagar"}
      </motion.p>

      <motion.div style={{ x: autoX, opacity: autoOpacity }} className="absolute bottom-[4%] left-[4vw] w-[42vw] max-w-[310px] md:left-[7vw] md:w-[16vw] md:min-w-[220px]">
        <motion.div
          data-testid="auto-rickshaw-vehicle"
          initial={{ x: "-90vw" }}
          animate={{ x: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 50, damping: 14 }}
          style={{ rotateY: rotY, rotateX: rotX, transformPerspective: 900 }}
        >
          <motion.div
            animate={hopped ? { y: [0, -2.5, 0, -1.5, 0] } : { y: 0 }}
            transition={hopped ? { duration: 0.35, repeat: Infinity } : {}}
          >
            <AutoRickshaw wheelRotate={wheelRotate} running={hopped} passenger={passenger && !parked} uber={uber} />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity: hintOpacity }} className="absolute right-4 top-[6%] flex flex-col items-center md:right-[6vw] md:top-auto md:bottom-[18%]">
        <AnimatePresence>
          {!hopped && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 1.1, duration: 0.4 }} data-testid="hop-in-hint-arrow" className="mb-1.5">
              <motion.span
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                className="grid h-9 w-9 place-items-center rounded-full border-3 border-ink bg-lavender shadow-[3px_3px_0_#0B0B0B] md:h-10 md:w-10"
              >
                <ArrowDown className="h-5 w-5 text-ink" strokeWidth={3} />
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
        <HopInLever hopped={hopped} onHop={onHop} />
      </motion.div>
    </div>
  );
};
