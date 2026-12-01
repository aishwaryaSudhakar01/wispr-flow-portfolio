import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, StickyNote, Linkedin, Mail, MessageCircle, Presentation, SkipForward, Slack, Wand2 } from "lucide-react";

const ICONS = { notes: StickyNote, linkedin: Linkedin, mail: Mail, chat: MessageCircle, presentation: Presentation, slack: Slack };

const BARS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.4, 0.65, 0.5];

export const FlowButton = ({ listening }) => (
  <div data-testid="flow-dictation-button" data-listening={listening} className="pointer-events-none fixed left-1/2 top-[122px] z-50 -translate-x-1/2 md:top-[138px]">
    {listening ? (
      <div className="flex h-11 items-center gap-3 rounded-full bg-black px-1.5 shadow-[0_0_0_4px_rgba(234,215,251,0.5),0_0_30px_rgba(234,215,251,0.85)]">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#5C5C5C]">
          <X className="h-4 w-4 text-white" strokeWidth={3} />
        </span>
        <span className="flex h-6 items-center gap-[3px]">
          {BARS.map((h, i) => (
            <motion.span
              key={i}
              className="block w-[3px] shrink-0 rounded-full bg-white"
              animate={{ height: [4, 22 * h, 6, 18 * h, 4] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.055, ease: "easeInOut" }}
            />
          ))}
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">
          <Check className="h-4 w-4 text-black" strokeWidth={3.5} />
        </span>
      </div>
    ) : (
      <div className="h-[3px] w-16 rounded-full bg-[#9A9A9A]" />
    )}
  </div>
);

const buildWords = (paragraphs) =>
  paragraphs.flatMap((p, pi) => p.split(" ").map((text, wi) => ({ text, newPara: pi > 0 && wi === 0 })));

const useTypewriter = (paragraphs, onListening, firstDelay = 350) => {
  const [count, setCount] = useState(0);
  const words = buildWords(paragraphs);
  const done = count >= words.length;

  useEffect(() => {
    onListening(true);
    return () => onListening(false);
  }, [paragraphs]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (done) {
      onListening(false);
      return undefined;
    }
    const prev = words[count - 1]?.text || "";
    const delay =
      (count === 0 ? firstDelay : 55 + Math.random() * 60) +
      (/[.,!?]$/.test(prev) ? 110 : 0) +
      (words[count]?.newPara ? 160 : 0);
    const t = setTimeout(() => {
      setCount((c) => c + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [count, done]); // eslint-disable-line react-hooks/exhaustive-deps

  const skip = () => setCount(words.length);

  return { words, count, done, skip };
};

export const DictationBubble = ({ stop, onListening, onNext }) => {
  const { words, count, done, skip } = useTypewriter(stop.text, onListening, stop.incoming ? 950 : 350);
  const Icon = ICONS[stop.icon];
  const R = 15;
  const C = 2 * Math.PI * R;

  const paragraphs = [];
  let current = [];
  words.slice(0, count).forEach((w) => {
    if (w.newPara && current.length) {
      paragraphs.push(current);
      current = [];
    }
    current.push(w);
  });
  if (current.length) paragraphs.push(current);

  return (
    <div className="pointer-events-none absolute inset-0 z-50 flex items-start pl-[36vw] pr-2 pt-[184px] md:items-center md:pl-[calc(5vw+370px)] md:pr-[5vw] md:pt-16">
    <motion.div
      data-testid="dictation-bubble"
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto w-full rounded-[26px] bg-black p-3.5 pr-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.35)] md:w-full md:max-w-[540px] md:p-6"
    >
      <div className="flex max-h-[64svh] min-w-0 min-h-0 flex-col md:block md:max-h-none">
        <div className="shrink-0 flex items-start justify-between gap-3">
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
        {stop.incoming && (
          <motion.div
            data-testid="dictation-incoming"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="mt-3 shrink-0 max-w-[80%] rounded-2xl rounded-bl-sm bg-[#2A2A2A] px-3.5 py-2 text-[15px] text-white/90 md:mt-4 md:text-base"
          >
            {stop.incoming}
          </motion.div>
        )}
        <div data-testid="dictation-text" data-lenis-prevent className="mt-3 min-h-[4em] flex-1 overflow-y-auto overscroll-contain space-y-2 text-[15.5px] font-semibold leading-snug md:mt-4 md:min-h-[6.5em] md:flex-none md:overflow-visible md:space-y-2.5 md:text-xl">
          {paragraphs.map((para, pi) => (
            <p key={pi}>
              {para.map((w, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
                  {w.text}{" "}
                </motion.span>
              ))}
            </p>
          ))}
        </div>
        <div className="mt-2 shrink-0 flex items-center justify-between gap-3">
          <p data-testid="dictation-status" className="text-[13px] text-[#9A9A9A] md:text-lg">
            {done ? `Flow typed ${words.length} words into ${stop.app}.` : "Flow is listening…"}
          </p>
          {!done && (
            <button
              type="button"
              onClick={skip}
              data-testid="dictation-skip-button"
              className="flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#9A9A9A] transition-colors duration-150 hover:text-white"
            >
              Skip ahead <SkipForward className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          )}
        </div>
        <div className="mt-3 shrink-0 flex justify-end md:mt-4">
          <button
            type="button"
            data-testid="dictation-next-button"
            disabled={!done}
            onClick={onNext}
            className="rounded-xl bg-[#EFEBE3] px-6 py-2 text-base font-medium text-ink transition-[opacity,transform] duration-200 hover:scale-[1.03] active:scale-95 disabled:opacity-40 disabled:hover:scale-100 md:py-2.5 md:text-lg"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
    </div>
  );
};

export const UberDictationBubble = ({ stop, onListening, onNext }) => {
  const { words, count, done: rawDone, skip } = useTypewriter(stop.raw, onListening, 950);
  const [cleaning, setCleaning] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const cleanupTimer = useRef(null);

  useEffect(() => () => clearTimeout(cleanupTimer.current), []);

  const rawParagraphs = [];
  let current = [];
  words.slice(0, count).forEach((w) => {
    if (w.newPara && current.length) {
      rawParagraphs.push(current);
      current = [];
    }
    current.push(w);
  });
  if (current.length) rawParagraphs.push(current);

  const runCleanup = () => {
    setCleaning(true);
    cleanupTimer.current = setTimeout(() => {
      setCleaning(false);
      setCleaned(true);
    }, 900);
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-50 flex items-start pl-[36vw] pr-2 pt-[184px] md:items-center md:pl-[calc(5vw+370px)] md:pr-[5vw] md:pt-16">
    <motion.div
      data-testid="dictation-bubble"
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto relative w-full overflow-hidden rounded-[26px] bg-black p-3.5 pr-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.35)] md:w-full md:max-w-[540px] md:p-6"
    >
      {cleaning && (
        <motion.div
          data-testid="cleanup-swoosh"
          initial={{ x: "-130%" }}
          animate={{ x: "230%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 skew-x-[-12deg] bg-gradient-to-r from-transparent via-lavender/70 to-transparent"
        />
      )}
      <div className="flex max-h-[64svh] min-w-0 min-h-0 flex-col md:block md:max-h-none">
        <div className="shrink-0 flex items-start justify-between gap-3">
          <span data-testid="dictation-app-pill" className="inline-flex items-center gap-2 rounded-lg bg-lavender px-3 py-1.5 text-sm font-medium text-ink md:text-base">
            <Mail className="h-4 w-4" strokeWidth={2.25} /> {stop.app}
          </span>
          <button type="button" onClick={cleaned ? onNext : undefined} aria-label="Close dictation" data-testid="dictation-close" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black md:h-12 md:w-12">
            <X className="relative h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
        <div data-testid="dictation-text" data-lenis-prevent className="mt-3 min-h-[4em] flex-1 overflow-y-auto overscroll-contain md:mt-4 md:min-h-[6.5em] md:flex-none md:overflow-visible">
          <AnimatePresence mode="wait">
            {!cleaned ? (
              <motion.div key="raw" exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="space-y-2">
                {rawParagraphs.map((para, pi) => (
                  <p key={pi} className="rounded-2xl rounded-bl-sm bg-[#2A2A2A] px-3.5 py-2.5 text-[14px] italic leading-snug text-white/70 md:text-[15px]">
                    {para.map((w, i) => (
                      <motion.span key={i} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.16 }}>
                        {w.text}{" "}
                      </motion.span>
                    ))}
                  </p>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="clean"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                data-testid="dictation-clean-email"
                className="space-y-1.5 text-[14.5px] font-medium leading-snug text-white/95 md:text-base"
              >
                {stop.text.map((line, i) =>
                  line === "" ? (
                    <div key={i} className="h-2" />
                  ) : line.startsWith("- ") ? (
                    <p key={i} className="flex gap-2 pl-1">
                      <span className="text-lavender">•</span>
                      <span>{line.slice(2)}</span>
                    </p>
                  ) : (
                    <p key={i}>{line}</p>
                  )
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-2 shrink-0 flex items-center justify-between gap-3">
          <p data-testid="dictation-status" className="text-[13px] text-[#9A9A9A] md:text-lg">
            {cleaned ? `Flow cleaned this into ${stop.app}.` : cleaning ? "Cleaning up…" : rawDone ? "Ready to clean up" : "Flow is listening…"}
          </p>
          {!rawDone && (
            <button
              type="button"
              onClick={skip}
              data-testid="dictation-skip-button"
              className="flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#9A9A9A] transition-colors duration-150 hover:text-white"
            >
              Skip ahead <SkipForward className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          )}
        </div>
        <div className="mt-3 shrink-0 flex justify-end md:mt-4">
          {!cleaned ? (
            <button
              type="button"
              data-testid="dictation-cleanup-button"
              disabled={!rawDone || cleaning}
              onClick={runCleanup}
              className="flex items-center gap-2 rounded-xl bg-lavender px-4 py-2 text-[13px] font-bold text-ink transition-[opacity,transform] duration-200 hover:scale-[1.03] active:scale-95 disabled:opacity-40 disabled:hover:scale-100 md:px-5 md:py-2.5 md:text-base"
            >
              <Wand2 className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              {cleaning ? "Cleaning up…" : "Clean up"}
            </button>
          ) : (
            <button
              type="button"
              data-testid="dictation-next-button"
              onClick={onNext}
              className="rounded-xl bg-[#EFEBE3] px-6 py-2 text-base font-medium text-ink transition-[opacity,transform] duration-200 hover:scale-[1.03] active:scale-95 md:py-2.5 md:text-lg"
            >
              Next
            </button>
          )}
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
