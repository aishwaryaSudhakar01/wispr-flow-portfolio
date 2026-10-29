import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useScroll, useTransform, useMotionValue } from "framer-motion";
import { honk } from "@/lib/honk";
import { Nav } from "@/components/ride/Nav";
import { Headline } from "@/components/ride/Headline";
import { FarLayer, MidLayer, NearLayer } from "@/components/ride/Roadside";
import { Road } from "@/components/ride/Road";
import { EndOfRoad } from "@/components/ride/EndOfRoad";
import { NightSky } from "@/components/ride/Night";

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
  const stripX = useTransform(progress, [0, 1], ["0vw", "-400vw"]);
  const midX = useTransform(progress, [0, 1], ["0vw", "-140vw"]);
  const farX = useTransform(progress, [0, 1], ["0vw", "-60vw"]);
  const dashPos = useTransform(progress, (v) => `${-v * 400}vw 0`);
  const headOpacity = useTransform(progress, [0, 0.07], [1, 0]);
  const headY = useTransform(progress, [0, 0.07], [0, -90]);
  const night = useTransform(progress, [0.6, 0.9], [0, 1]);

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
      <Nav hopped={hopped} progress={progress} muted={muted} onToggleMute={() => setMuted((m) => !m)} onHonk={beep} onLogo={toStart} />
      <section ref={rideRef} data-testid="ride-section" className="relative" style={{ height: "600vh" }}>
        <div onPointerMove={onMove} className="sticky top-0 h-[100svh] overflow-hidden" style={{ "--road": "clamp(260px, 40svh, 420px)" }}>
          <div className="absolute inset-x-0 top-0" style={{ bottom: "var(--road)" }}>
            <NightSky night={night} />
            <FarLayer x={farX} />
            <MidLayer x={midX} />
            <NearLayer x={stripX} night={night} />
          </div>
          <Headline style={{ opacity: headOpacity, y: headY }} />
          <Road progress={progress} stripX={stripX} dashPos={dashPos} hopped={hopped} onHop={hopIn} mx={mx} my={my} />
        </div>
      </section>
      <EndOfRoad onRestart={toStart} />
    </div>
  );
}
