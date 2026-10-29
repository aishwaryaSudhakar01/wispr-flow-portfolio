import { motion } from "framer-motion";
import { VidhanaSoudha, RainTree, Gulmohar, Darshini, Milestone, FarSkyline } from "./Illustrations";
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

const ART = { ctr: CTRDrawing, hsr: CafeDrawing, uber: UberOffice, blr: AirportDrawing, ucla: RoyceHall };

const StopSet = ({ stop, index }) => {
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
  [224, RainTree], [252, Gulmohar], [400, Gulmohar], [432, RainTree], [574, RainTree], [604, Gulmohar],
];
const LIGHTS = [590, 630, 744, 800, 860, 918];
const CLOUDS = [[680, "!bottom-[30vh]"], [720, "!bottom-[12vh]"], [770, "!bottom-[36vh]"], [820, "!bottom-[18vh]"], [870, "!bottom-[32vh]"], [910, "!bottom-[14vh]"]];

export const NearLayer = ({ x, night }) => (
  <motion.div style={{ x }} className="absolute bottom-0 left-0 h-0 w-[1100vw]">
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
    <At left="102vw" className="w-[12vw] md:w-[5vw]"><Milestone top="BLR" bottom="0 KM" className="h-auto w-full" /></At>
    {TREES.map(([left, Tree]) => (
      <At key={left} left={`${left}vw`} className="w-[28vw] md:w-[14vw]"><Tree className="h-auto w-full" /></At>
    ))}
    {STOPS.map((s, i) => (
      <StopSet key={s.id} stop={s} index={i} />
    ))}
  </motion.div>
);
