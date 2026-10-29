import { motion, useTransform, useSpring } from "framer-motion";
import { AutoRickshaw } from "./AutoRickshaw";
import { HopInLever } from "./HopInLever";
import { DriverBubble, usePhase } from "./DriverBubble";

const painted = [
  { left: "100vw", text: "Swalpa adjust maadi" },
  { left: "180vw", text: "Stop 01 · coming soon" },
  { left: "266vw", text: "Stop 02 · coming soon" },
  { left: "348vw", text: "Stop 03 · coming soon" },
  { left: "444vw", text: "Welcome to LA →" },
];

export const Road = ({ progress, stripX, dashPos, hopped, onHop, mx, my }) => {
  const autoX = useTransform(progress, [0, 0.06, 0.95, 1], ["0vw", "8vw", "8vw", "105vw"]);
  const wheelRotate = useTransform(progress, [0, 1], [0, 360 * 40]);
  const hintOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const phase = usePhase(progress, hopped);

  return (
    <div data-testid="road-container" className="absolute inset-x-0 bottom-0 z-10 bg-road" style={{ height: "var(--road)" }}>
      <motion.div className="kerb absolute inset-x-0 top-0 h-3 border-y-3 border-ink" style={{ backgroundPosition: dashPos }} />
      <motion.div data-testid="road-asphalt" className="lane absolute inset-x-0 top-[36%] h-[6px]" style={{ backgroundPosition: dashPos }} />

      <motion.div style={{ x: stripX }} className="absolute left-0 top-[12%] h-0 w-[500vw]">
        {painted.map((p) => (
          <span key={p.text} className="absolute whitespace-nowrap text-lg font-black uppercase tracking-[0.1em] text-cream md:text-5xl" style={{ left: p.left }}>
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

      <motion.div style={{ x: autoX }} className="absolute bottom-[6%] left-[3vw] w-[48vw] max-w-[320px] md:left-[7vw] md:w-[24vw]">
        <DriverBubble idx={phase} />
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
            <AutoRickshaw wheelRotate={wheelRotate} running={hopped} reacting={phase > 0} />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity: hintOpacity }} className="absolute right-4 top-[6%] md:right-[6vw] md:top-auto md:bottom-[18%]">
        <HopInLever hopped={hopped} onHop={onHop} />
      </motion.div>
    </div>
  );
};
