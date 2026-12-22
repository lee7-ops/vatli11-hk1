// Bộ tổng hợp âm thanh Web Audio API phong cách Kahoot (không cần file mp3 bên ngoài)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmInterval = null;
    this.bgmStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) this.stopTickLoop();
  }

  playTone(freq, duration = 0.15, type = 'sine', volume = 0.14, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(540, 0.06, 'triangle', 0.12);
    this.playTone(760, 0.05, 'sine', 0.08, 0.03);
  }

  playCountdownTick(urgent = false) {
    if (urgent) {
      this.playTone(880, 0.09, 'square', 0.1);
      this.playTone(1174, 0.08, 'triangle', 0.07, 0.06);
    } else {
      this.playTone(440, 0.06, 'triangle', 0.06);
    }
  }

  playStart() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.16, 'triangle', 0.14, i * 0.08));
  }

  playCorrect(streak = 1) {
    const boost = Math.min(streak - 1, 5) * 40;
    this.playTone(523.25 + boost, 0.14, 'triangle', 0.16, 0);
    this.playTone(659.25 + boost, 0.14, 'triangle', 0.16, 0.09);
    this.playTone(783.99 + boost, 0.24, 'sine', 0.18, 0.18);
    if (streak >= 3) {
      this.playTone(1046.5 + boost, 0.3, 'sine', 0.14, 0.27);
    }
  }

  playWrong() {
    this.playTone(260, 0.18, 'sawtooth', 0.11, 0);
    this.playTone(195, 0.32, 'sawtooth', 0.12, 0.14);
  }

  playTimeout() {
    this.playTone(320, 0.12, 'sawtooth', 0.11, 0);
    this.playTone(270, 0.12, 'sawtooth', 0.11, 0.13);
    this.playTone(210, 0.35, 'sawtooth', 0.12, 0.26);
  }

  playFanfare() {
    const seq = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 659.25, d: 0.12, t: 0.12 },
      { f: 783.99, d: 0.12, t: 0.24 },
      { f: 1046.5, d: 0.26, t: 0.36 },
      { f: 783.99, d: 0.12, t: 0.64 },
      { f: 1046.5, d: 0.45, t: 0.78 }
    ];
    seq.forEach(n => this.playTone(n.f, n.d, 'triangle', 0.16, n.t));
  }

  startTickLoop(getTimeLeft) {
    this.stopTickLoop();
    const bassPattern = [220, 261.63, 293.66, 261.63, 246.94, 293.66, 329.63, 293.66];
    this.bgmStep = 0;
    this.bgmInterval = setInterval(() => {
      if (!this.enabled) return;
      const left = getTimeLeft();
      if (left <= 0) return;
      if (left <= 8) {
        this.playCountdownTick(true);
      } else {
        const freq = bassPattern[this.bgmStep % bassPattern.length];
        this.playTone(freq, 0.08, 'triangle', 0.035);
      }
      this.bgmStep++;
    }, 550);
  }

  stopTickLoop() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

window.soundEngine = new SoundEngine();
