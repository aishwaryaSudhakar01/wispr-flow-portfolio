import { motion } from "framer-motion";

const Lid = ({ left }) => (
  <motion.span
    className="absolute top-[16.6%] h-[2.3%] w-[10.4%] rounded-b-[60%] rounded-t-[45%] border-b-2 border-[#1a0d08] bg-[#E3A47C]"
    style={{ left, originY: 0 }}
    initial={{ scaleY: 0 }}
    animate={{ scaleY: [0, 0, 1, 0] }}
    transition={{ duration: 3.6, times: [0, 0.92, 0.96, 1], repeat: Infinity, repeatDelay: 0.4 }}
  />
);

export const StandingAvatar = ({ src, talking }) => (
  <motion.div
    key={src}
    data-testid="standing-avatar"
    initial={{ opacity: 0, x: "12vw", y: 30 }}
    animate={{ opacity: 1, x: 0, y: 0 }}
    exit={{ opacity: 0, y: 30 }}
    transition={{ type: "spring", stiffness: 120, damping: 18 }}
    className="pointer-events-none absolute bottom-[3%] left-0 z-40 aspect-[501/894] h-[46svh] md:left-[1vw] md:h-[min(64svh,560px)]"
  >
    <motion.div
      className="absolute inset-0"
      style={{ transformOrigin: "40% 100%" }}
      animate={talking ? { rotate: [0, -1.4, 0, 1.4, 0] } : { rotate: 0 }}
      transition={talking ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" } : { duration: 0.5 }}
    >
      <img src={src} alt="Aishwarya standing" className="absolute inset-0 h-full w-full" />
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
  </motion.div>
);
