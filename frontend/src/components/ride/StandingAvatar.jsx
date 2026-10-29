import { motion } from "framer-motion";

const HEAD = "radial-gradient(ellipse 30% 15.1% at 37.5% 15.7%, #000 85%, transparent 100%)";
const BODY = "radial-gradient(ellipse 27% 13.6% at 37.5% 15.7%, transparent 85%, #000 100%)";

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
    <img src={src} alt="Aishwarya standing" className="absolute inset-0 h-full w-full" style={{ WebkitMaskImage: BODY, maskImage: BODY }} />
    <motion.div
      className="absolute inset-0"
      style={{ transformOrigin: "37.5% 30.4%", WebkitMaskImage: HEAD, maskImage: HEAD }}
      animate={talking ? { rotate: [0, -2.2, 0, 2.2, 0] } : { rotate: 0 }}
      transition={talking ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
    >
      <img src={src} alt="" className="absolute inset-0 h-full w-full" />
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
