import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Lock, StickyNote, Linkedin, Mail, MessageCircle } from "lucide-react";
import { AVATAR } from "@/data/route";
import { flowStart, flowEnd } from "@/lib/honk";

const ICONS = { notes: StickyNote, linkedin: Linkedin, mail: Mail, chat: MessageCircle };

const BARS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.4];

export const FlowButton = ({ listening }) => (
  <div data-testid="flow-dictation-button" data-listening={listening} className="pointer-events-none fixed left-1/2 top-[82px] z-50 -translate-x-1/2 md:top-[96px]">
    <div className={`flex h-9 items-center gap-[3px] rounded-full border-2 bg-black px-4 transition-[box-shadow,border-color] duration-300 ${listening ? "border-lavender shadow-[0_0_0_4px_rgba(234,215,251,0.45),0_0_28px_rgba(234,215,251,0.8)]" : "border-black/80 opacity-70"}`}>
      {BARS.map((h, i) => (
        <motion.span
          key={i}
          className={`block w-[3px] rounded-full ${listening ? "bg-white" : "bg-white/40"}`}
          animate={listening ? { height: [4, 18 * h, 6, 14 * h, 4] } : { height: 4 }}
          transition={listening ? { duration: 0.8, repeat: Infinity, delay: i * 0.07 } : { duration: 0.3 }}
        />
      ))}
    </div>
  </div>
);

const useTypewriter = (text, muted, onListening) => {
  const [count, setCount] = useState(0);
  const words = text.split(" ");
  const done = count >= words.length;

  useEffect(() => {
    if (!muted) flowStart();
    onListening(true);
    return () => onListening(false);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (done) {
      if (!muted) flowEnd();
      onListening(false);
      return undefined;
    }
    const prev = words[count - 1] || "";
    const delay = (count === 0 ? 700 : 150 + Math.random() * 170) + (/[.,!?]$/.test(prev) ? 260 : 0);
    const t = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(t);
  }, [count, done]); // eslint-disable-line react-hooks/exhaustive-deps

  return { words, count, done };
};

const Rail = () => (
  <div className="flex w-11 shrink-0 flex-col items-center gap-2 rounded-full border border-[#E8894A]/70 py-2">
    <img src={AVATAR} alt="Aishwarya" data-testid="bubble-avatar" className="h-8 w-8 rounded-full bg-lavender object-cover object-top" />
    <span className="flex flex-col gap-[5px] py-1">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="block h-[3px] w-[3px] rounded-full bg-white/80" />
      ))}
    </span>
    <Lock className="h-4 w-4 text-[#F5C518]" strokeWidth={2.5} fill="#F5C518" />
  </div>
);

export const DictationBubble = ({ stop, muted, onListening, onNext }) => {
  const { words, count, done } = useTypewriter(stop.text, muted, onListening);
  const Icon = ICONS[stop.icon];
  const R = 15;
  const C = 2 * Math.PI * R;

  return (
    <motion.div
      data-testid="dictation-bubble"
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-3 top-[128px] z-50 flex gap-3 rounded-[26px] bg-black p-3 pr-4 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:inset-x-auto md:right-[5vw] md:top-[26%] md:w-[540px] md:gap-5 md:p-4 md:pr-6"
    >
      <Rail />
      <div className="min-w-0 flex-1 py-1">
        <div className="flex items-start justify-between gap-3">
          <span data-testid="dictation-app-pill" className="inline-flex items-center gap-2 rounded-lg bg-lavender px-3 py-1.5 text-sm font-medium text-ink md:text-base">
            <Icon className="h-4 w-4" strokeWidth={2.25} /> {stop.app}
          </span>
          <button type="button" onClick={done ? onNext : undefined} aria-label="Close dictation" data-testid="dictation-close" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black md:h-12 md:w-12">
            <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="18" cy="18" r={R} stroke="#333" strokeWidth="2" fill="none" />
              <circle cx="18" cy="18" r={R} stroke="#fff" strokeWidth="2" fill="none" strokeDasharray={C} strokeDashoffset={C * (1 - count / words.length)} style={{ transition: "stroke-dashoffset 0.25s" }} />
            </svg>
            <X className="relative h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
        <p data-testid="dictation-text" className="mt-4 min-h-[5.5em] text-[17px] font-semibold leading-snug md:text-xl">
          {words.slice(0, count).map((w, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
              {w}{" "}
            </motion.span>
          ))}
        </p>
        <p data-testid="dictation-status" className="mt-2 text-[15px] text-[#9A9A9A] md:text-lg">
          {done ? `Flow typed ${words.length} words into ${stop.app}.` : "Flow is listening…"}
        </p>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            data-testid="dictation-next-button"
            disabled={!done}
            onClick={onNext}
            className="rounded-xl bg-[#EFEBE3] px-6 py-2.5 text-lg font-medium text-ink transition-[opacity,transform] duration-200 hover:scale-[1.03] active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const HeadingLine = ({ text }) => (
  <motion.p
    data-testid="heading-line"
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    className="pointer-events-none fixed left-1/2 top-[132px] z-50 -translate-x-1/2 whitespace-nowrap rounded-full border-3 border-ink bg-cream px-4 py-1.5 text-sm font-bold text-ink shadow-[3px_3px_0_#0B0B0B] md:top-[148px] md:text-base"
  >
    {text}
  </motion.p>
);
