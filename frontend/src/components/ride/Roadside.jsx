import { motion } from "framer-motion";
import { VidhanaSoudha, RainTree, Gulmohar, Darshini, Milestone, Signboard, FarSkyline } from "./Illustrations";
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

const stops = [
  { left: "176vw", title: "STOP 01", sub: "Being paved" },
  { left: "262vw", title: "STOP 02", sub: "Being paved" },
  { left: "344vw", title: "STOP 03", sub: "Being paved" },
];

export const NearLayer = ({ x, night }) => (
  <motion.div style={{ x }} className="absolute bottom-0 left-0 h-0 w-[500vw]">
    {["284vw", "330vw", "372vw", "426vw", "470vw"].map((left) => (
      <At key={left} left={left} className="w-[12vw] md:w-[5vw]">
        <StreetLight glow={night} className="w-full" />
      </At>
    ))}
    <At left="1vw" className="w-[30vw] md:!left-[42vw] md:w-[12vw]" delay={0.7}>
      <RainTree className="h-auto w-full" />
    </At>
    <At left="74vw" className="w-[25vw] md:!left-[86vw] md:w-[12vw]" delay={0.85}>
      <Darshini className="h-auto w-full" />
    </At>
    <At left="106vw" className="w-[12vw] md:w-[5vw]"><Milestone top="BLR" bottom="0 KM" className="h-auto w-full" /></At>
    <At left="122vw" className="w-[30vw] md:w-[16vw]"><RainTree className="h-auto w-full" /></At>
    <At left="150vw" className="w-[24vw] md:w-[13vw]"><Gulmohar className="h-auto w-full" /></At>
    {stops.map((s) => (
      <At key={s.title} left={s.left} className="w-[34vw] md:w-[13vw]">
        <Signboard title={s.title} sub={s.sub} className="h-auto w-full" />
      </At>
    ))}
    <At left="214vw" className="w-[30vw] md:w-[16vw]"><RainTree className="h-auto w-full" /></At>
    <At left="236vw" className="w-[12vw] md:w-[5vw]"><Milestone top="KM" bottom="4,200" className="h-auto w-full" /></At>
    <At left="300vw" className="w-[30vw] md:w-[15vw]"><Gulmohar className="h-auto w-full" /></At>
    <At left="318vw" className="w-[12vw] md:w-[5vw]"><Milestone top="KM" bottom="9,800" className="h-auto w-full" /></At>
    <At left="392vw" className="w-[26vw] md:w-[13vw]"><RainTree className="h-auto w-full" /></At>
    <At left="412vw" className="w-[24vw] md:w-[11vw]"><Gulmohar className="h-auto w-full" /></At>
    <At left="440vw" className="w-[40vw] md:w-[16vw]">
      <Signboard title="LA" sub="14,000 km. Finally." className="h-auto w-full" />
    </At>
  </motion.div>
);
