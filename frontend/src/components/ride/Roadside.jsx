import { motion } from "framer-motion";
import { VidhanaSoudha, RainTree, Gulmohar, Darshini, FarSkyline } from "./Illustrations";
import { PLACES, SHOPS } from "./Bangalore";
import { CTRDrawing, CafeDrawing, UberOffice, AirportDrawing, RoyceHall, Cloud } from "./Landmarks";
import { StopSign, BruinSign } from "./StopSign";
import { STOPS } from "@/data/route";
import { StreetLight } from "./Night";

const rise = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 1, ease: [0.22, 1, 0.36, 1] },
});

const At = ({ left, className = "", delay = 0.6, children }) => (
  <motion.div {...rise(delay)} className={`absolute bottom-0 ${className}`} style={{ left }}>
    {children}
  </motion.div>
);

export const FarLayer = ({ x }) => (
  <motion.div style={{ x }} className="absolute bottom-0 left-0 h-[70px] w-[300vw] opacity-25 md:h-[110px]">
    <FarSkyline className="h-full w-full" />
  </motion.div>
);

export const MidLayer = ({ x }) => (
  <motion.div style={{ x }} className="absolute bottom-0 left-0 w-[200vw]">
    <At left="22vw" className="w-[52vw] md:!left-[56vw] md:w-[29vw] md:max-w-[460px]" delay={0.5}>
      <VidhanaSoudha className="h-auto w-full" />
    </At>
  </motion.div>
);

const ROAD_STOPS = STOPS.filter((s) => s.id !== "pune");
const ART = { ctr: CTRDrawing, hsr: CafeDrawing, uber: UberOffice, blr: AirportDrawing, ucla: RoyceHall };

const StopSet = ({ stop, index }) => {
  if (stop.id === "pune") return null;
  const Art = ART[stop.id];
  return (
    <>
      <At left={`calc(${stop.W}vw + var(--lm))`} className="w-[50vw] [--lm:2vw] md:w-[24vw] md:max-w-[420px] md:[--lm:10vw]">
        <Art className="h-auto w-full" />
      </At>
      <At left={`calc(${stop.W}vw + var(--sg))`} className="w-[40vw] [--sg:56vw] md:w-auto md:min-w-[200px] md:[--sg:38vw]">
        {stop.id === "ucla" ? <BruinSign /> : <StopSign stop={stop} index={index} />}
      </At>
    </>
  );
};

const TREES = [
  [318, RainTree], [386, Gulmohar], [500, RainTree], [592, Gulmohar], [700, RainTree], [896, Gulmohar],
];
const LIGHTS = [100, 330, 520, 712, 904, 960, 1020, 1080];
const CLOUDS = [[900, "!bottom-[30vh]"], [940, "!bottom-[12vh]"], [980, "!bottom-[36vh]"], [1020, "!bottom-[18vh]"], [1060, "!bottom-[32vh]"], [1090, "!bottom-[14vh]"]];

export const NearLayer = ({ x, night }) => (
  <motion.div style={{ x }} className="absolute bottom-0 left-0 h-0 w-[1300vw]">
    {LIGHTS.map((left) => (
      <At key={left} left={`${left}vw`} className="w-[12vw] md:w-[5vw]">
        <StreetLight glow={night} className="w-full" />
      </At>
    ))}
    {CLOUDS.map(([left, cls]) => (
      <At key={left} left={`${left}vw`} className={`w-[30vw] md:w-[12vw] ${cls}`}>
        <Cloud className="h-auto w-full" />
      </At>
    ))}
    <At left="1vw" className="w-[30vw] md:!left-[42vw] md:w-[12vw]" delay={0.7}>
      <RainTree className="h-auto w-full" />
    </At>
    <At left="74vw" className="w-[25vw] md:!left-[86vw] md:w-[12vw]" delay={0.85}>
      <Darshini className="h-auto w-full" />
    </At>
    {PLACES.map((p) => (
      <At key={p.left} left={`${p.left}vw`} className={p.w}>{p.el}</At>
    ))}
    {SHOPS.map((p) => (
      <At key={p.left} left={`${p.left}vw`} className="w-[30vw] md:w-[11vw]">{p.el}</At>
    ))}
    {TREES.map(([left, Tree]) => (
      <At key={left} left={`${left}vw`} className="w-[28vw] md:w-[14vw]"><Tree className="h-auto w-full" /></At>
    ))}
    {STOPS.map((s) => (
      <StopSet key={s.id} stop={s} index={ROAD_STOPS.findIndex((r) => r.id === s.id)} />
    ))}
  </motion.div>
);
