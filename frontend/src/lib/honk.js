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
const chime = (notes, peak = 0.2) => {
  try {
    const c = getCtx();
    notes.forEach(([f0, f1], i) => {
      const t = c.currentTime + 0.02 + i * 0.11;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + 0.4);
    });
  } catch (e) {
    // audio not available
  }
};
export const flowStart = () => chime([[520, 700], [700, 1040]]);
export const flowEnd = () => chime([[1040, 760], [700, 520]]);

export const tick = () => {
  try {
    const c = getCtx();
    const t = c.currentTime + 0.005;
    const len = Math.floor(c.sampleRate * 0.018);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    const src = c.createBufferSource();
    src.buffer = buf;
    const hp = c.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.value = 3200 + Math.random() * 900;
    const g = c.createGain();
    g.gain.value = 0.09;
    src.connect(hp);
    hp.connect(g);
    g.connect(c.destination);
    src.start(t);
  } catch (e) {
    // audio not available
  }
};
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
