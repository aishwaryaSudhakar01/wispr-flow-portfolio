import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Clock } from "lucide-react";
import { AVATAR } from "@/data/route";

const WisprMark = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="14" fill="#1F4A40" stroke="#0B0B0B" strokeWidth="2" />
    <g stroke="#FEFFEE" strokeWidth="4.5" strokeLinecap="round">
      <line x1="13" y1="29" x2="13" y2="19" />
      <line x1="21.5" y1="33" x2="21.5" y2="15" />
      <line x1="30" y1="31" x2="30" y2="17" />
      <line x1="38.5" y1="27" x2="38.5" y2="21" />
    </g>
  </svg>
);

const TOKEN_RE = /(Aish|\(Wispr Team\))/g;

const Rich = ({ text }) => (
  <>
    {text.split(TOKEN_RE).map((part, i) =>
      part === "Aish" ? (
        <span key={i} className="font-extrabold text-rust">{part}</span>
      ) : part === "(Wispr Team)" ? (
        <span key={i} className="font-extrabold text-violet-600">{part}</span>
      ) : (
        <span key={i}>{part}</span>
      )
    )}
  </>
);

const SECTIONS = [
  {
    heading: "Why Wispr",
    bullets: [
      "Wispr is building its growth team in India, and Aish wants to help grow it there",
      "She started in ops and is now an AI builder, experimenting with AI as a student and building a community as Lovable's Campus Ambassador at UCLA.",
      "Aish tried the fun roles in AI: ops, building, community. Growth is where they all come together.",
    ],
  },
  {
    heading: "Why $3,000",
    bullets: [
      "Aish needs funds for her tech stack - Claude, Wispr Flow, DigitalOcean and Lovable. Her student budget is tight.",
      "Aish wants to fly home in December to visit her parents and wants to foot the bill on her own.",
    ],
  },
  {
    heading: "Next steps",
    action: "(Wispr Team) Onboard Aish to Wispr.",
  },
];

const Skeleton = () => (
  <div className="space-y-2" data-testid="summary-generating">
    <div className="h-3 w-28 animate-pulse rounded bg-ink/10" />
    <div className="h-2.5 w-full animate-pulse rounded bg-ink/10" />
    <div className="h-2.5 w-5/6 animate-pulse rounded bg-ink/10" />
  </div>
);

export const CallSummary = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [phase, setPhase] = useState("call");
  const [callEnded, setCallEnded] = useState(false);
  const [titleShown, setTitleShown] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timers = [
      setTimeout(() => setCallEnded(true), 1200),
      setTimeout(() => setPhase("summary"), 2200),
      setTimeout(() => setTitleShown(true), 2700),
      setTimeout(() => setGenerating(true), 3300),
      setTimeout(() => { setGenerating(false); setRevealed(1); }, 3900),
      setTimeout(() => setGenerating(true), 4300),
      setTimeout(() => { setGenerating(false); setRevealed(2); }, 4900),
      setTimeout(() => setGenerating(true), 5300),
      setTimeout(() => { setGenerating(false); setRevealed(3); setDone(true); }, 5900),
    ];
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const scrollToClosing = () => {
    document.querySelector('[data-testid="closing-section"]')?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} data-testid="call-summary-section" className="relative flex min-h-[100svh] flex-col items-center justify-center bg-cream px-5 py-16 md:px-[6vw]">
      <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-moss">Debrief · Landed in LA</p>
      <div className="w-full max-w-2xl">
        <div className="h-[600px] overflow-hidden rounded-2xl border-3 border-ink bg-ink shadow-[8px_8px_0_#0B0B0B] md:h-[580px]">
          <AnimatePresence mode="wait">
            {phase === "call" ? (
              <motion.div key="call" exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="relative grid h-full grid-cols-2 gap-3 p-4 md:gap-5 md:p-6">
                <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-[#1c1c1c]">
                  <img src={AVATAR} alt="Aish" className="h-16 w-16 rounded-full object-cover md:h-24 md:w-24" />
                  <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white/70 md:text-sm">Aish</span>
                </div>
                <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-lavender">
                  <WisprMark className="h-12 w-12 md:h-16 md:w-16" />
                  <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-ink/70 md:text-sm">Wispr</span>
                </div>
                <AnimatePresence>
                  {callEnded && (
                    <motion.span
                      data-testid="call-ended-label"
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/85 px-4 py-1.5 text-xs font-bold text-white md:text-sm"
                    >
                      Call ended
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="summary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                data-testid="notetaker-summary"
                className="flex h-full flex-col overflow-y-auto bg-cream p-5 md:p-8"
              >
                <div className="flex shrink-0 items-center gap-4 border-b border-ink/10 pb-2 text-[11px] font-semibold text-ink/35 md:text-sm">
                  <span>My thoughts</span>
                  <span className="-mb-[9px] border-b-2 border-ink pb-2 text-ink">Summary</span>
                  <span>Transcript</span>
                </div>
                <div className="mt-3 inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ink/50 md:text-xs">
                  <Clock className="h-3 w-3" strokeWidth={2.5} /> 1 min read
                </div>
                {titleShown && (
                  <motion.h3
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    data-testid="summary-title"
                    className="mt-4 shrink-0 font-serif text-xl font-bold leading-snug text-ink md:text-[28px]"
                  >
                    <Rich text="Why Aish wants to work at Wispr" />
                  </motion.h3>
                )}
                <div className="mt-5 flex-1 space-y-5">
                  {SECTIONS.map((sec, i) => (
                    <div key={sec.heading} data-testid={`summary-section-${i}`}>
                      {i < revealed ? (
                        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                          <h4 className="text-sm font-extrabold text-ink md:text-base">{sec.heading}</h4>
                          {sec.bullets ? (
                            <ul className="mt-1.5 space-y-1.5">
                              {sec.bullets.map((b, bi) => (
                                <li key={bi} className="flex gap-2 text-[13px] leading-snug text-ink/80 md:text-[15px]">
                                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink/40" />
                                  <span><Rich text={b} /></span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-ink/15 bg-ink/[0.03] px-3 py-2">
                              <span className="h-4 w-4 shrink-0 rounded border-2 border-ink/30" />
                              <p className="text-[13px] font-medium leading-snug text-ink/85 md:text-[15px]"><Rich text={sec.action} /></p>
                            </div>
                          )}
                        </motion.div>
                      ) : i === revealed && generating ? (
                        <Skeleton />
                      ) : null}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mx-auto h-3 w-[64%] rounded-b-2xl border-x-3 border-b-3 border-ink bg-ink/90" />
      </div>
      <button
        type="button"
        data-testid="summary-next-button"
        disabled={!done}
        onClick={scrollToClosing}
        className="mt-8 rounded-xl bg-ink px-8 py-3 text-base font-bold text-cream transition-[opacity,transform] duration-300 hover:scale-[1.03] active:scale-95 disabled:opacity-30 disabled:hover:scale-100 md:text-lg"
      >
        Next
      </button>
    </section>
  );
};
