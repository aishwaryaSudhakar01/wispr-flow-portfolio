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
