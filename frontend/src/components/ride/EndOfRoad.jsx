import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { LogoMark } from "./Logo";
import { RainTree } from "./Illustrations";

const words = ["Swalpa adjust maadi", "Benne Dosa → LA", "Meter is running", "One-and-a-half after 10pm", "Chapters loading", "Namma Bengaluru"];

const Marquee = () => (
  <div data-testid="editorial-marquee" className="overflow-hidden border-y-3 border-ink bg-lavender py-4 md:py-6">
    <div className="marquee flex w-max">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {words.map((w) => (
            <span key={w} className="flex items-center gap-6 pr-6 text-3xl font-black uppercase tracking-tight md:gap-10 md:pr-10 md:text-6xl">
              {w}
              <LogoMark className="h-8 w-8 md:h-12 md:w-12" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const EndOfRoad = ({ onRestart }) => (
  <section data-testid="end-of-road" className="relative bg-cream">
    <Marquee />
    <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-[6vw] md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-moss">End of the road, for now</p>
        <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-7xl">
          The stops are still being paved.
        </h2>
        <p className="mt-6 max-w-lg text-base text-ink/75 md:text-lg">Every chapter of the ride lands here soon. Till then, swalpa adjust maadi.</p>
        <button
          type="button"
          data-testid="back-to-stand-button"
          onClick={onRestart}
          className="mt-10 inline-flex items-center gap-3 rounded-full border-3 border-ink bg-moss px-6 py-3.5 font-extrabold text-cream shadow-[5px_5px_0_#0B0B0B] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0B0B0B] active:translate-y-0.5 active:shadow-[2px_2px_0_#0B0B0B]"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={3} /> Back to the auto stand
        </button>
      </motion.div>
      <RainTree className="pointer-events-none absolute bottom-0 right-4 hidden w-[22vw] max-w-[300px] md:block" />
    </div>
    <footer className="border-t-3 border-ink bg-moss px-5 py-6 text-sm font-semibold text-cream md:px-[6vw]">
      © {new Date().getFullYear()} Swalpa Adjust Maadi · Made in Namma Bengaluru
    </footer>
  </section>
);
