import { motion } from "framer-motion";
import { Mail, Linkedin, Map } from "lucide-react";
import { EMAIL, LINKEDIN, PORTFOLIO } from "@/data/route";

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

const BTN = "flex items-center gap-3.5 rounded-2xl border-3 border-ink px-5 py-3 text-left shadow-[5px_5px_0_#0B0B0B] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0B0B0B] active:translate-y-0.5 active:shadow-[2px_2px_0_#0B0B0B]";
const ICON_WRAP = "grid h-10 w-10 shrink-0 place-items-center rounded-full";

export const EndOfRoad = () => (
  <section data-testid="closing-section" className="relative flex min-h-[100svh] flex-col bg-cream">
    <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-10 md:px-[6vw] md:py-14">
      <Reveal className="max-w-4xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-moss">End of the ride · UCLA, Los Angeles</p>
        <h2 data-testid="closing-message" className="text-3xl font-black leading-[1.3] tracking-[-0.03em] sm:text-4xl lg:text-6xl">
          <span className="text-moss">Meter's Stopped.</span>
          <br />
          <span className="mt-1 inline-block md:mt-2">Swalpa adjust Maadi, Wispr.</span>
          <br />
          <span className="mt-1 inline-block bg-lavender px-2 py-0.5 [box-decoration-break:clone] md:mt-2">Make room for one more on the growth team.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-8 md:mt-10">
        <div data-testid="cta-container" className="flex flex-col gap-6 rounded-[28px] border-3 border-ink bg-lavender p-6 shadow-[6px_6px_0_#0B0B0B] md:flex-row md:items-stretch md:gap-8 md:p-8">
          <div className="flex flex-col justify-center gap-3 md:w-[270px] md:shrink-0">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking your ride")}`} data-testid="book-ride-button" className={`${BTN} bg-cream text-ink`}>
              <span className={`${ICON_WRAP} bg-ink/10`}>
                <Mail className="h-5 w-5" strokeWidth={2.75} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-extrabold md:text-lg">Book this ride</span>
                <span className="text-xs font-medium text-ink/65">Start with an email.</span>
              </span>
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-testid="linkedin-button" className={`${BTN} bg-moss text-cream`}>
              <span className={`${ICON_WRAP} bg-cream/15`}>
                <Linkedin className="h-5 w-5" strokeWidth={2.75} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-extrabold md:text-lg">Grab a filter coffee</span>
                <span className="text-xs font-medium text-cream/70">Let's connect on LinkedIn.</span>
              </span>
            </a>
            <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" data-testid="portfolio-button" className={`${BTN} bg-ink text-cream`}>
              <span className={`${ICON_WRAP} bg-cream/10`}>
                <Map className="h-5 w-5" strokeWidth={2.75} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-extrabold md:text-lg">See the full map</span>
                <span className="text-xs font-medium text-cream/60">The full story.</span>
              </span>
            </a>
          </div>
          <div className="hidden w-px self-stretch bg-ink/15 md:block" />
          <div data-testid="budget-box" className="flex flex-1 flex-col justify-center">
            <h3 data-testid="budget-title" className="text-xl font-black tracking-tight md:text-2xl">What I'd do with $3,000</h3>
            <p data-testid="budget-text" className="mt-3 text-sm leading-relaxed text-ink/85 md:text-base">
              I'm a student paying for AI tools in dollars — Claude, Wispr Flow, and Lovable keep me building. Mostly, I want to fly home to Bangalore this December to see my parents.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
    <footer className="border-t-3 border-ink bg-moss px-5 py-5 text-sm font-semibold text-cream md:px-[6vw]">
      © {new Date().getFullYear()} Aishwarya · Swalpa Adjust Maadi · Made in Namma Bengaluru
    </footer>
  </section>
);
