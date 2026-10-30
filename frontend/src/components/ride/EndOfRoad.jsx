import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { RainTree } from "./Illustrations";
import { EMAIL, LINKEDIN } from "@/data/route";

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const BTN = "inline-flex items-center justify-center gap-3 rounded-full border-3 border-ink px-6 py-3.5 text-base font-extrabold shadow-[5px_5px_0_#0B0B0B] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0B0B0B] active:translate-y-0.5 active:shadow-[2px_2px_0_#0B0B0B] md:text-lg";

export const EndOfRoad = () => (
  <section data-testid="closing-section" className="relative flex min-h-[100svh] flex-col bg-cream">
    <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-10 md:px-[6vw] md:py-14">
      <Reveal className="max-w-4xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-moss">End of the ride · UCLA, Los Angeles</p>
        <h2 data-testid="closing-message" className="text-3xl font-black leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-6xl">
          <span className="text-moss">Meter's Stopped.</span> Swalpa adjust Maadi, Wispr.{" "}
          <span className="bg-lavender px-2 [box-decoration-break:clone]">Make room for one more on the growth team.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 flex flex-col gap-5 md:mt-12 md:flex-row md:items-stretch">
        <div className="flex flex-col justify-center gap-4 md:w-[260px] md:shrink-0">
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking your ride")}`} data-testid="book-ride-button" className={`${BTN} bg-lavender text-ink`}>
            <Mail className="h-5 w-5" strokeWidth={2.75} /> Book this ride
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-testid="linkedin-button" className={`${BTN} bg-moss text-cream`}>
            <Linkedin className="h-5 w-5" strokeWidth={2.75} /> LinkedIn
          </a>
        </div>
        <div data-testid="budget-box" className="flex-1 rounded-[28px] border-3 border-ink bg-lavender p-6 shadow-[6px_6px_0_#0B0B0B] md:p-7">
          <h3 data-testid="budget-title" className="text-xl font-black tracking-tight md:text-2xl">What I'd do with $3,000</h3>
          <p data-testid="budget-text" className="mt-3 text-sm leading-relaxed text-ink/85 md:text-base">
            I'm a student paying for AI tools in dollars. Claude, Wispr Flow, and Lovable together are my dream-building setup, and this keeps all three running. More than anything, I want to fly home to Bangalore this December to see my parents and pay for the ticket myself.
          </p>
        </div>
      </Reveal>
      <RainTree className="pointer-events-none absolute right-6 top-6 hidden w-[13vw] max-w-[160px] opacity-70 xl:block" />
    </div>
    <footer className="border-t-3 border-ink bg-moss px-5 py-5 text-sm font-semibold text-cream md:px-[6vw]">
      © {new Date().getFullYear()} Aishwarya · Swalpa Adjust Maadi · Made in Namma Bengaluru
    </footer>
  </section>
);
