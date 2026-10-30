import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { LogoMark } from "./Logo";
import { RainTree } from "./Illustrations";
import { EMAIL, LINKEDIN } from "@/data/route";

const words = ["Swalpa adjust maadi", "Benne Dosa → LA", "Next chapter: Wispr Flow", "Namma Bengaluru", "Book this ride"];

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

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const BTN = "inline-flex items-center justify-center gap-3 rounded-full border-3 border-ink px-7 py-4 text-lg font-extrabold shadow-[5px_5px_0_#0B0B0B] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0B0B0B] active:translate-y-0.5 active:shadow-[2px_2px_0_#0B0B0B]";

export const EndOfRoad = () => (
  <section data-testid="closing-section" className="relative bg-cream">
    <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-24 md:px-[6vw] md:pb-28 md:pt-36">
      <Reveal className="max-w-4xl">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-moss">End of the ride · UCLA, Los Angeles</p>
        <h2 data-testid="closing-message" className="text-4xl font-black leading-[1] tracking-[-0.03em] sm:text-5xl lg:text-7xl">
          <span className="text-moss">Meter's Stopped.</span> Swalpa adjust Maadi, Wispr.{" "}
          <span className="bg-lavender px-2 [box-decoration-break:clone]">Make room for one more on the growth team.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-12 flex max-w-sm flex-col gap-4 md:mt-16">
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking your ride")}`} data-testid="book-ride-button" className={`${BTN} bg-lavender text-ink`}>
          <Mail className="h-5 w-5" strokeWidth={2.75} /> Book this ride
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-testid="linkedin-button" className={`${BTN} bg-moss text-cream`}>
          <Linkedin className="h-5 w-5" strokeWidth={2.75} /> LinkedIn
        </a>
      </Reveal>
      <Reveal delay={0.2} className="mt-14 max-w-2xl rounded-[28px] border-3 border-ink bg-lavender p-6 shadow-[6px_6px_0_#0B0B0B] md:mt-20 md:p-8">
        <h3 data-testid="budget-title" className="text-xl font-black tracking-tight md:text-2xl">What I'd do with $3,000</h3>
        <p data-testid="budget-text" className="mt-3 text-base leading-relaxed text-ink/85 md:text-lg">
          I'm a student paying for AI tools in dollars. Claude, Wispr Flow, and Lovable together are my dream-building setup, and this keeps all three running. More than anything, I want to fly home to Bangalore this December to see my parents and pay for the ticket myself.
        </p>
      </Reveal>
      <RainTree className="pointer-events-none absolute right-6 top-10 hidden w-[16vw] max-w-[220px] lg:block" />
    </div>
    <Marquee />
    <footer className="border-t-3 border-ink bg-moss px-5 py-6 text-sm font-semibold text-cream md:px-[6vw]">
      © {new Date().getFullYear()} Aishwarya · Swalpa Adjust Maadi · Made in Namma Bengaluru
    </footer>
  </section>
);
