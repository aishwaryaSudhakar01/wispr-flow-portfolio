import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Check, StickyNote, Linkedin, Mail, MessageCircle } from "lucide-react";
import { flowStart, flowEnd, tick } from "@/lib/honk";

const ICONS = { notes: StickyNote, linkedin: Linkedin, mail: Mail, chat: MessageCircle };

const BARS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.4, 0.65, 0.5];

export const FlowButton = ({ listening }) => (
  <div data-testid="flow-dictation-button" data-listening={listening} className="pointer-events-none fixed left-1/2 top-[82px] z-50 -translate-x-1/2 md:top-[96px]">
    <div className={`flex h-11 items-center gap-3 rounded-full bg-black px-1.5 transition-[box-shadow,opacity] duration-300 ${listening ? "shadow-[0_0_0_4px_rgba(234,215,251,0.5),0_0_30px_rgba(234,215,251,0.85)]" : "opacity-75"}`}>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#5C5C5C]">
        <X className="h-4 w-4 text-white" strokeWidth={3} />
      </span>
      <span className="flex h-6 items-center gap-[3px]">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            className={`block w-[3px] rounded-full ${listening ? "bg-white" : "bg-white/70"}`}
            animate={listening ? { height: [3, 20 * h, 5, 15 * h, 3] } : { height: 3 }}
            transition={listening ? { duration: 0.8, repeat: Infinity, delay: i * 0.06 } : { duration: 0.3 }}
          />
        ))}
      </span>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
        <Check className="h-4 w-4 text-black" strokeWidth={3.5} />
      </span>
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
    const t = setTimeout(() => {
      if (!muted) tick();
      setCount((c) => c + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [count, done]); // eslint-disable-line react-hooks/exhaustive-deps

  return { words, count, done };
};

export const DictationBubble = ({ stop, muted, onListening, onNext }) => {
  const { words, count, done } = useTypewriter(stop.text, muted, onListening);
  const Icon = ICONS[stop.icon];
  const R = 15;
  const C = 2 * Math.PI * R;

  return (
    <div className="pointer-events-none absolute inset-0 z-50 flex items-start justify-center px-3 pt-[138px] md:items-center md:px-0 md:pt-0">
    <motion.div
      data-testid="dictation-bubble"
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto w-full rounded-[26px] bg-black p-4 pr-5 text-white shadow-[0_24px_70px_rgba(0,0,0,0.35)] md:w-[540px] md:p-6"
    >
      <div className="min-w-0">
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
    </div>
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
