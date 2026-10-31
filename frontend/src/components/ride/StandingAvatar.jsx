import { motion } from "framer-motion";
import { AutoRickshaw } from "./BangaloreAuto";

const Lid = ({ left }) => (
  <motion.span
    className="absolute top-[16.6%] h-[2.3%] w-[10.4%] rounded-b-[60%] rounded-t-[45%] border-b-2 border-[#1a0d08] bg-[#E3A47C]"
    style={{ left, originY: 0 }}
    initial={{ scaleY: 0 }}
    animate={{ scaleY: [0, 0, 1, 0] }}
    transition={{ duration: 3.6, times: [0, 0.92, 0.96, 1], repeat: Infinity, repeatDelay: 0.4 }}
  />
);

const layer = (src, part) => src.replace(".png", `-${part}.png`);

export const StandingAvatar = ({ src, talking }) => (
  <div className="pointer-events-none absolute inset-0 z-40 flex items-end pb-[3%] md:items-center md:pb-0 md:pl-[5vw] md:pt-16">
    <motion.div
      data-testid="standing-avatar"
      initial={{ opacity: 0, x: "10vw", y: 30 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="relative aspect-[501/894] h-[30svh] md:h-[min(74svh,620px)]"
    >
      <img src={layer(src, "body")} alt="Aishwarya standing" className="absolute inset-0 h-full w-full" />
      <motion.div
        data-testid="avatar-head"
        className="absolute inset-0"
        style={{ transformOrigin: "38.1% 30%" }}
        animate={talking ? { rotate: [0, -2.2, 0, 2.2, 0] } : { rotate: 0 }}
        transition={talking ? { duration: 1.3, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
      >
        <img src={layer(src, "head")} alt="" className="absolute inset-0 h-full w-full" />
        <Lid left="24.4%" />
        <Lid left="41.2%" />
        <motion.span
          data-testid="avatar-mouth"
          className="absolute left-[34.6%] top-[24.4%] h-[1.7%] w-[5.8%] rounded-[50%] border border-[#3a1414] bg-[#6b2424]"
          style={{ originY: 0.2 }}
          animate={talking ? { scaleY: [0.15, 1, 0.35, 0.9, 0.2, 0.75, 0.15] } : { scaleY: 0 }}
          transition={talking ? { duration: 0.9, repeat: Infinity } : { duration: 0.2 }}
        />
      </motion.div>
      <img src={layer(src, "front")} alt="" className="absolute inset-0 h-full w-full" />
    </motion.div>
  </div>
);

export const StopBackdrop = () => (
  <motion.div
    data-testid="stop-backdrop"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.45 }}
    className="pointer-events-none absolute inset-0 z-[35] bg-cream/55 backdrop-blur-[7px]"
  />
);

export const AutoCabin = ({ dictating }) => (
  <div className="pointer-events-none absolute inset-0 z-40 flex items-end justify-start pb-[6%] pl-[7vw] md:items-center md:justify-start md:pb-0 md:pl-[7vw] md:pt-16">
    <motion.div
      data-testid="auto-cabin"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="w-[56vw] max-w-[300px] md:w-[24vw] md:max-w-[360px]"
    >
      <AutoRickshaw wheelRotate={0} running={false} passenger uber dictating={dictating} />
    </motion.div>
  </div>
);
