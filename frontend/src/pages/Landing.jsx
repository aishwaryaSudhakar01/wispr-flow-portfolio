import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useScroll, useTransform, useMotionValue } from "framer-motion";
import { honk } from "@/lib/honk";
import { Nav } from "@/components/ride/Nav";
import { Headline } from "@/components/ride/Headline";
import { FarLayer, MidLayer, NearLayer } from "@/components/ride/Roadside";
import { Road } from "@/components/ride/Road";
import { EndOfRoad } from "@/components/ride/EndOfRoad";
import { NightSky, SunriseSky, DrizzleTint, Rain } from "@/components/ride/Night";
import { FlyingPlane, AvatarChip } from "@/components/ride/Flight";
import { WORLD_IN, WORLD_OUT } from "@/data/route";

export default function Landing() {
  const [hopped, setHopped] = useState(false);
  const [muted, setMuted] = useState(false);
  const lenisRef = useRef(null);
  const rideRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = new Lenis({ lerp: 0.08 });
    lenisRef.current = lenis;
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    if (hopped) l.start();
    else l.stop();
  }, [hopped]);

  const { scrollYProgress: progress } = useScroll({ target: rideRef, offset: ["start start", "end end"] });
  const world = useTransform(progress, WORLD_IN, WORLD_OUT);
  const stripX = useTransform(world, (v) => `${-v}vw`);
  const midX = useTransform(world, (v) => `${-v * 0.7}vw`);
  const farX = useTransform(world, (v) => `${-v * 0.12}vw`);
  const dashPos = useTransform(world, (v) => `${-v}vw 0`);
  const headOpacity = useTransform(progress, [0, 0.07], [1, 0]);
  const headY = useTransform(progress, [0, 0.07], [0, -90]);
  const night = useTransform(progress, [0.53, 0.68, 0.84, 0.9], [0, 1, 1, 0]);
  const sunrise = useTransform(progress, [0.84, 0.9, 0.97], [0, 1, 0.55]);
  const sunY = useTransform(progress, [0.84, 0.96], ["70%", "0%"]);
  const drizzle = useTransform(progress, [0.36, 0.41, 0.53, 0.58], [0, 1, 1, 0]);
  const plane = {
    opacity: useTransform(progress, [0.705, 0.72, 0.955, 0.968], [0, 1, 1, 0]),
    x: useTransform(progress, [0.72, 0.8, 0.88, 0.94, 0.968], ["6vw", "30vw", "40vw", "34vw", "110vw"]),
    y: useTransform(progress, [0.72, 0.79, 0.88, 0.94], ["0vh", "-32vh", "-30vh", "0vh"]),
    rotate: useTransform(progress, [0.72, 0.74, 0.79, 0.88, 0.91, 0.94], [0, -14, 0, 0, 10, 0]),
  };
  const dropChip = {
    opacity: useTransform(progress, [0.675, 0.69, 0.712, 0.722], [0, 1, 1, 0]),
    x: useTransform(progress, [0.69, 0.72], ["0vw", "-16vw"]),
  };
  const uclaChip = { opacity: useTransform(progress, [0.955, 0.975], [0, 1]) };

  const beep = () => {
    if (!muted) honk();
  };
  const hopIn = () => {
    setHopped(true);
    beep();
  };
  const toStart = () => lenisRef.current?.scrollTo(0, { duration: 2.2 });
  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <div className="bg-cream font-sans text-ink">
      <Nav progress={progress} muted={muted} onToggleMute={() => setMuted((m) => !m)} onLogo={toStart} />
      <section ref={rideRef} data-testid="ride-section" className="relative" style={{ height: "1000vh" }}>
        <div onPointerMove={onMove} className="sticky top-0 h-[100svh] overflow-hidden" style={{ "--road": "clamp(260px, 40svh, 420px)" }}>
          <div className="absolute inset-x-0 top-0" style={{ bottom: "var(--road)" }}>
            <DrizzleTint opacity={drizzle} />
            <NightSky night={night} />
            <SunriseSky opacity={sunrise} sunY={sunY} />
            <FarLayer x={farX} />
            <MidLayer x={midX} />
            <NearLayer x={stripX} night={night} />
            <FlyingPlane style={plane} />
            <AvatarChip style={dropChip} testId="avatar-dropoff" />
            <AvatarChip style={uclaChip} testId="avatar-ucla" waving />
          </div>
          <Headline style={{ opacity: headOpacity, y: headY }} />
          <Road progress={progress} world={world} stripX={stripX} dashPos={dashPos} hopped={hopped} onHop={hopIn} mx={mx} my={my} />
          <Rain opacity={drizzle} />
        </div>
      </section>
      <EndOfRoad />
    </div>
  );
}
