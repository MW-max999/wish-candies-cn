export class Sound {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.noise = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noise = buf;
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on && this.ctx) this.ctx.suspend().catch(() => {});
    if (on) this.ensure();
  }

  noiseBurst({ dur = 0.2, gain = 0.08, freq = 1800, q = 0.8, type = "bandpass", delay = 0, attack = 0.005 } = {}) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  tone({ freq = 600, dur = 0.12, gain = 0.04, type = "sine", delay = 0, slide = 0 } = {}) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  rustle() { this.noiseBurst({ dur: 0.28, gain: 0.05, freq: 2600, q: 0.6 }); }
  slip() { this.noiseBurst({ dur: 0.5, gain: 0.055, freq: 2200, q: 0.7 }); this.tone({ freq: 220, dur: 0.18, gain: 0.015, type: "triangle" }); }
  glue() { this.noiseBurst({ dur: 0.18, gain: 0.04, freq: 1200, q: 1.8 }); this.tone({ freq: 420, dur: 0.1, gain: 0.015, type: "sawtooth" }); }
  roll() { this.noiseBurst({ dur: 0.55, gain: 0.05, freq: 1700, q: 0.7 }); }
  pinch() { this.noiseBurst({ dur: 0.12, gain: 0.04, freq: 900, q: 1.2 }); }
  crimp() { for (let i = 0; i < 5; i++) this.noiseBurst({ dur: 0.06, gain: 0.03, freq: 1600, q: 2.2, delay: i * 0.07 }); }
  snip() {
    this.noiseBurst({ dur: 0.06, gain: 0.08, freq: 5200, q: 2.5 });
    this.tone({ freq: 1900, dur: 0.05, gain: 0.02, type: "square" });
    this.noiseBurst({ dur: 0.06, gain: 0.07, freq: 4600, q: 2.5, delay: 0.1 });
    this.tone({ freq: 1600, dur: 0.05, gain: 0.018, type: "square", delay: 0.1 });
  }
  sticker() { this.tone({ freq: 900, dur: 0.09, gain: 0.04, type: "sine", slide: 400 }); }
  lid() { this.noiseBurst({ dur: 0.22, gain: 0.06, freq: 700, q: 1.2 }); this.tone({ freq: 120, dur: 0.16, gain: 0.03, type: "sine" }); }
  tear() {
    this.noiseBurst({ dur: 0.45, gain: 0.09, freq: 3400, q: 0.6 });
    this.noiseBurst({ dur: 0.3, gain: 0.06, freq: 5200, q: 0.8, delay: 0.12 });
    this.tone({ freq: 300, dur: 0.3, gain: 0.02, type: "sawtooth", slide: -120 });
  }
  chime() {
    [523.25, 659.25, 783.99].forEach((f, i) => this.tone({ freq: f, dur: 0.55, gain: 0.03, type: "sine", delay: i * 0.09 }));
  }
}
