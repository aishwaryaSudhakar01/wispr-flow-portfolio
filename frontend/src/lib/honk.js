let ctx;

const getCtx = () => {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

const beep = (c, start, dur) => {
  const out = c.createGain();
  out.gain.setValueAtTime(0.0001, start);
  out.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
  out.gain.setValueAtTime(0.14, start + dur - 0.04);
  out.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1700;
  [370, 466].forEach((f) => {
    const o = c.createOscillator();
    o.type = "square";
    o.frequency.setValueAtTime(f, start);
    o.frequency.linearRampToValueAtTime(f * 0.96, start + dur);
    o.connect(filter);
    o.start(start);
    o.stop(start + dur);
  });
  filter.connect(out);
  out.connect(c.destination);
};

export const honk = () => {
  try {
    const c = getCtx();
    const t = c.currentTime + 0.02;
    beep(c, t, 0.15);
    beep(c, t + 0.22, 0.34);
  } catch (e) {
    // audio not available
  }
};
