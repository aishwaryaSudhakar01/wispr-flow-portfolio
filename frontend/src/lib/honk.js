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
const clips = {};
const clip = (name) => {
  if (!clips[name]) {
    clips[name] = new Audio(`/sounds/${name}.mp3`);
    clips[name].preload = "auto";
  }
  return clips[name];
};
export const unlockFlowSounds = () => {
  ["wispr-start", "wispr-end"].forEach((n) => {
    const a = clip(n);
    a.muted = true;
    a.play()
      .then(() => {
        a.pause();
        a.currentTime = 0;
        a.muted = false;
      })
      .catch(() => {
        a.muted = false;
      });
  });
};
const lastPlayed = {};
const playClip = (n) => {
  const now = Date.now();
  if (now - (lastPlayed[n] || 0) < 400) return;
  lastPlayed[n] = now;
  const a = clip(n);
  a.muted = false;
  a.currentTime = 0;
  a.play().catch(() => {});
};
export const flowStart = () => playClip("wispr-start");
export const flowEnd = () => playClip("wispr-end");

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
