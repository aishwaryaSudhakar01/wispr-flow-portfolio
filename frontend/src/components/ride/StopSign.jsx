export const BruinSign = () => (
  <div data-testid="stop-sign-ucla" className="relative flex flex-col items-center">
    <div className="flex flex-col items-center rounded-[28px] border-3 border-ink bg-cream px-4 pb-2 pt-3 shadow-[4px_4px_0_#0B0B0B] md:px-6">
      <svg viewBox="0 0 120 110" className="h-16 w-auto md:h-20" fill="none" aria-label="Bruin bear">
        <g stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="30" r="16" fill="#F2C46B" />
          <circle cx="92" cy="30" r="16" fill="#F2C46B" />
          <circle cx="28" cy="30" r="7" fill="#EAD7FB" strokeWidth="2" />
          <circle cx="92" cy="30" r="7" fill="#EAD7FB" strokeWidth="2" />
          <ellipse cx="60" cy="62" rx="42" ry="38" fill="#F2C46B" />
          <ellipse cx="60" cy="80" rx="19" ry="14" fill="#FEFFEE" />
          <ellipse cx="60" cy="72" rx="7" ry="5" fill="#0B0B0B" />
          <path d="M60 77 V83 M51 85 Q60 92 69 85" strokeWidth="2.5" fill="none" />
        </g>
        <circle cx="44" cy="54" r="4" fill="#0B0B0B" />
        <circle cx="76" cy="54" r="4" fill="#0B0B0B" />
      </svg>
      <p className="mt-1 text-2xl font-black tracking-[0.08em] text-ink md:text-3xl">UCLA</p>
    </div>
    <span className="block h-8 w-1 rounded-b bg-ink md:h-12" />
  </div>
);

export const StopSign = ({ stop, index }) => (
  <div data-testid={`stop-sign-${stop.id}`} className="relative flex flex-col items-center">
    <div className="rounded-xl border-3 border-ink bg-moss p-1 shadow-[4px_4px_0_#0B0B0B]">
      <div className="rounded-lg border-2 border-cream px-2.5 py-1.5 text-center text-cream md:px-4 md:py-2.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-lavender">Stop 0{index + 1}</p>
        <p className="font-kannada text-sm font-bold leading-snug md:text-lg">{stop.kn}</p>
        <p className="text-sm font-extrabold leading-tight md:text-lg">{stop.en}</p>
      </div>
    </div>
    <div className="flex w-1/2 justify-between">
      <span className="block h-8 w-1 rounded-b bg-ink md:h-12" />
      <span className="block h-8 w-1 rounded-b bg-ink md:h-12" />
    </div>
  </div>
);
