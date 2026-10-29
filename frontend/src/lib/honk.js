let ctx;

const getCtx = () => {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

const beep = (c, start, dur, peak = 0.14, cutoff = 1700, freqs = [370, 466]) => {
  const out = c.createGain();
  out.gain.setValueAtTime(0.0001, start);
  out.gain.exponentialRampToValueAtTime(peak, start + 0.02);
  out.gain.setValueAtTime(peak, start + dur - 0.04);
  out.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = cutoff;
  freqs.forEach((f) => {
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

let rain;
const chime = (notes) => {
  try {
    const c = getCtx();
    notes.forEach((f, i) => {
      const t = c.currentTime + 0.02 + i * 0.09;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + 0.34);
    });
  } catch (e) {
    // audio not available
  }
};
export const flowStart = () => chime([659, 880]);
export const flowEnd = () => chime([880, 587]);
let level = 0;

const startRain = (c) => {
  const len = c.sampleRate * 2;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i += 1) {
    last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04;
    d[i] = last * 3.5;
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1200;
  const gain = c.createGain();
  gain.gain.value = 0;
  src.connect(lp);
  lp.connect(gain);
  gain.connect(c.destination);
  src.start();
  return gain;
};

const scheduleHorn = () => {
  setTimeout(() => {
    if (level > 0.4) {
      const c = getCtx();
      const t = c.currentTime + 0.02;
      const f = 300 + Math.random() * 160;
      beep(c, t, 0.18, 0.012 * level, 650, [f, f * 1.26]);
      if (Math.random() > 0.5) beep(c, t + 0.26, 0.28, 0.01 * level, 650, [f, f * 1.26]);
    }
    scheduleHorn();
  }, 2600 + Math.random() * 3800);
};

export const setAmbience = (v) => {
  try {
    const c = getCtx();
    if (!rain) {
      rain = startRain(c);
      scheduleHorn();
    }
    level = v;
    rain.gain.setTargetAtTime(v * 0.05, c.currentTime, 0.4);
  } catch (e) {
    // audio not available
  }
};
