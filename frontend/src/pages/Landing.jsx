import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useScroll, useTransform, useMotionValue, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { honk, setAmbience } from "@/lib/honk";
import { Nav } from "@/components/ride/Nav";
import { Headline } from "@/components/ride/Headline";
import { FarLayer, MidLayer, NearLayer } from "@/components/ride/Roadside";
import { Road } from "@/components/ride/Road";
import { EndOfRoad } from "@/components/ride/EndOfRoad";
import { CallSummary } from "@/components/ride/CallSummary";
import { NightSky, DrizzleTint, Rain } from "@/components/ride/Night";
import { FlyingPlane } from "@/components/ride/Flight";
import { StandingAvatar, StopBackdrop, AutoCabin } from "@/components/ride/StandingAvatar";
import { PuneDetour } from "@/components/ride/PuneDetour";
import { FlowButton, DictationBubble, UberDictationBubble } from "@/components/ride/Dictation";
import { WORLD_IN, WORLD_OUT, STOPS, useProgressValue } from "@/data/route";

export default function Landing() {
  const [hopped, setHopped] = useState(false);
  const [muted, setMuted] = useState(false);
  const lenisRef = useRef(null);
  const rideRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const [active, setActive] = useState(-1);
  const [listening, setListening] = useState(false);
  const [puneLeaving, setPuneLeaving] = useState(false);
  const [puneReady, setPuneReady] = useState(false);
  const [rideFinished, setRideFinished] = useState(false);
  const visited = useRef(0);
  const lockY = useRef(null);
  const activeTimer = useRef(null);

  useEffect(() => {
    STOPS.forEach((s) => {
      if (s.cabin) return;
      ["body", "head", "front"].forEach((part) => {
        const img = new Image();
        img.src = s.pose.replace(".png", `-${part}.png`);
        img.decode?.().catch(() => {});
      });
    });
  }, []);

  useEffect(() => {
    let id;
    const tick = () => {
      id = requestAnimationFrame(tick);
      const el = rideRef.current;
      if (!el) return;
      if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
      if (lockY.current != null) {
        if (Math.abs(window.scrollY - lockY.current) > 2) window.scrollTo(0, lockY.current);
        return;
      }
      const range = el.offsetHeight - window.innerHeight;
      const p = (window.scrollY - el.offsetTop) / range;
      const s = STOPS[visited.current];
      if (!s || p < s.dwell[0]) return;
      const y = Math.round(el.offsetTop + s.at * range);
      lockY.current = y;
      lenisRef.current?.scrollTo(y, { immediate: true, force: true });
      lenisRef.current?.stop();
      window.scrollTo(0, y);
      document.documentElement.classList.add("ride-paused");
      const stopIndex = visited.current;
      activeTimer.current = setTimeout(() => setActive(stopIndex), 1500);
    };
    const block = (e) => {
      if (lockY.current == null || !e.cancelable) return;
      if (e.target.closest?.('[data-testid="dictation-text"]')) return;
      e.preventDefault();
    };
    const keys = (e) => {
      if (lockY.current != null && [" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "End", "Home"].includes(e.key) && e.target === document.body) e.preventDefault();
    };
    id = requestAnimationFrame(tick);
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", keys);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(activeTimer.current);
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", keys);
    };
  }, []);


  const continueRide = () => {
    if (visited.current === STOPS.length - 1) setRideFinished(true);
    visited.current += 1;
    lockY.current = null;
    clearTimeout(activeTimer.current);
    document.documentElement.classList.remove("ride-paused");
    setActive(-1);
    setListening(false);
    setPuneReady(false);
    lenisRef.current?.start();
    lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
  };
  const handleNext = () => {
    if (STOPS[active]?.id === "pune") {
      setPuneLeaving(true);
      setTimeout(() => {
        setPuneLeaving(false);
        continueRide();
      }, 2500);
    } else {
      continueRide();
    }
  };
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
  const headlineGone = useProgressValue(progress, (p) => p > 0.07, false);
  const night = useTransform(progress, [0.53, 0.68, 0.84, 0.9], [0, 1, 1, 0]);
  const drizzle = useTransform(progress, [0.4, 0.45, 0.53, 0.58], [0, 1, 1, 0]);
  useMotionValueEvent(drizzle, "change", (v) => {
    if (hopped) setAmbience(muted ? 0 : v);
  });
  useEffect(() => {
    if (hopped) setAmbience(muted ? 0 : drizzle.get());
  }, [muted, hopped, drizzle]);
  const plane = {
    opacity: useTransform(progress, [0.705, 0.72, 0.955, 0.968], [0, 1, 1, 0]),
    x: useTransform(progress, [0.72, 0.8, 0.88, 0.94, 0.968], ["6vw", "30vw", "40vw", "34vw", "110vw"]),
    y: useTransform(progress, [0.72, 0.79, 0.88, 0.94], ["0vh", "-32vh", "-30vh", "0vh"]),
    rotate: useTransform(progress, [0.72, 0.74, 0.79, 0.88, 0.91, 0.94], [0, -14, 0, 0, 10, 0]),
  };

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
      {hopped && headlineGone && !rideFinished && <FlowButton listening={listening} />}
      <section ref={rideRef} data-testid="ride-section" className="relative" style={{ height: "1000vh" }}>
        <div onPointerMove={onMove} className="sticky top-0 h-[100svh] overflow-hidden" style={{ "--road": "clamp(260px, 40svh, 420px)" }}>
          <div className="absolute inset-x-0 top-0" style={{ bottom: "var(--road)" }}>
            <DrizzleTint opacity={drizzle} />
            <NightSky night={night} />
            <FarLayer x={farX} />
            <MidLayer x={midX} />
            <NearLayer x={stripX} night={night} />
            <FlyingPlane style={plane} />
          </div>
          <Headline style={{ opacity: headOpacity, y: headY }} />
          <Road progress={progress} world={world} stripX={stripX} dashPos={dashPos} hopped={hopped} parked={active >= 0} onHop={hopIn} mx={mx} my={my} />
          <Rain opacity={drizzle} />
          <AnimatePresence>
            {active >= 0 && (STOPS[active].id === "pune" ? <PuneDetour key="pune-detour" leaving={puneLeaving} onReady={() => setPuneReady(true)} /> : <StopBackdrop key="backdrop" />)}
          </AnimatePresence>
          <AnimatePresence>
            {active >= 0 && !puneLeaving && (STOPS[active].id !== "pune" || puneReady) && (
              STOPS[active].cabin ? (
                <AutoCabin key="uber-cabin" dictating={listening} />
              ) : (
                <StandingAvatar key={STOPS[active].id} src={STOPS[active].pose} talking={listening} />
              )
            )}
          </AnimatePresence>
          <AnimatePresence>
            {active >= 0 && !puneLeaving && (STOPS[active].id !== "pune" || puneReady) && (
              STOPS[active].cabin ? (
                <UberDictationBubble key="uber-dictation" stop={STOPS[active]} onListening={setListening} onNext={handleNext} />
              ) : (
                <DictationBubble key={STOPS[active].id} stop={STOPS[active]} onListening={setListening} onNext={handleNext} />
              )
            )}
          </AnimatePresence>
        </div>
      </section>
      <CallSummary />
      <EndOfRoad />
    </div>
  );
}
