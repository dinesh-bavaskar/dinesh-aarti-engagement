/**
 * Romantic Instrumental Chamber Engine (Web Audio API)
 * Produces a warm felt-piano, harp arpeggio, and soft string pad progression
 * in F Major / Lydian with algorithmic stereo reverb and smooth fade-in / fade-out.
 * Starts strictly after user gesture (Android Chrome / iOS Safari compliant).
 */

const NOTE_FREQ = {
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

// Romantic progression (8 bars of 6/8 gentle waltz)
const PROGRESSION = [
  {
    bass: 'F2',
    pad: ['F3', 'A3', 'C4', 'G4'],
    arp: ['F3', 'C4', 'G4', 'A4', 'C5', 'G4'],
    melody: 'A4',
  },
  {
    bass: 'D3',
    pad: ['D3', 'A3', 'E4', 'F4'],
    arp: ['D3', 'A3', 'E4', 'F4', 'A4', 'E4'],
    melody: 'F4',
  },
  {
    bass: 'Bb2',
    pad: ['Bb3', 'D4', 'F4', 'A4'],
    arp: ['Bb2', 'F3', 'D4', 'F4', 'A4', 'F4'],
    melody: 'D5',
  },
  {
    bass: 'C3',
    pad: ['C3', 'G3', 'C4', 'E4'],
    arp: ['C3', 'G3', 'D4', 'E4', 'G4', 'E4'],
    melody: 'C5',
  },
  {
    bass: 'A2',
    pad: ['A3', 'E4', 'G4', 'C5'],
    arp: ['A2', 'E3', 'C4', 'G4', 'E4', 'C4'],
    melody: 'E5',
  },
  {
    bass: 'D3',
    pad: ['D3', 'F3', 'A3', 'E4'],
    arp: ['D3', 'A3', 'F4', 'A4', 'E5', 'A4'],
    melody: 'D5',
  },
  {
    bass: 'G2',
    pad: ['G3', 'Bb3', 'D4', 'F4'],
    arp: ['G2', 'D3', 'Bb3', 'F4', 'D4', 'Bb3'],
    melody: 'Bb4',
  },
  {
    bass: 'C3',
    pad: ['C3', 'G3', 'Bb3', 'E4'],
    arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5'],
    melody: 'G4',
  },
];

class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.reverbNode = null;
    this.toneFilter = null;
    this.isPlaying = false;
    this.timerId = null;
    this.barIndex = 0;
    this.stepIndex = 0;
    this.wasPlayingBeforeHide = false;
    this.listeners = new Set();

    if (typeof document !== 'undefined') {
      this._handleVisibility = this._handleVisibility.bind(this);
      document.addEventListener('visibilitychange', this._handleVisibility);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => this.listeners.delete(listener);
  }

  _notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  _ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    this.toneFilter = this.ctx.createBiquadFilter();
    this.toneFilter.type = 'lowpass';
    this.toneFilter.frequency.setValueAtTime(2600, this.ctx.currentTime);
    this.toneFilter.Q.setValueAtTime(0.6, this.ctx.currentTime);

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.setValueAtTime(0.65, this.ctx.currentTime);

    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this._createReverbImpulse(2.4, 2.8);

    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.45, this.ctx.currentTime);

    this.toneFilter.connect(this.dryGain);
    this.dryGain.connect(this.masterGain);

    this.toneFilter.connect(this.reverbNode);
    this.reverbNode.connect(wetGain);
    wetGain.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
    return true;
  }

  _createReverbImpulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i += 1) {
        const t = i / length;
        const white = Math.random() * 2 - 1;
        // Soft low-passed tail for warm chamber resonance
        prev = prev * 0.72 + white * 0.28;
        data[i] = prev * Math.pow(1 - t, decay);
      }
    }
    return impulse;
  }

  _playPluck(freq, time, duration, volume = 0.085, pan = 0) {
    if (!this.ctx || !freq) return;
    const oscMain = this.ctx.createOscillator();
    const oscHarm = this.ctx.createOscillator();
    const voiceFilter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, time);

    oscHarm.type = 'sine';
    oscHarm.frequency.setValueAtTime(freq * 2, time);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, time);

    voiceFilter.type = 'lowpass';
    voiceFilter.frequency.setValueAtTime(Math.min(freq * 4.5, 3200), time);
    voiceFilter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 420), time + duration);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(volume, time + 0.028);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    oscMain.connect(voiceFilter);
    oscHarm.connect(harmGain);
    harmGain.connect(voiceFilter);
    voiceFilter.connect(env);

    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(pan, time);
      env.connect(panner);
      panner.connect(this.toneFilter);
    } else {
      env.connect(this.toneFilter);
    }

    oscMain.start(time);
    oscHarm.start(time);
    oscMain.stop(time + duration + 0.05);
    oscHarm.stop(time + duration + 0.05);
  }

  _playWarmPad(freqs, time, duration, volume = 0.028) {
    if (!this.ctx) return;
    freqs.forEach((name, idx) => {
      const freq = NOTE_FREQ[name];
      if (!freq) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      // Slight lush detune between pad voices
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, time);

      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(volume, time + 0.55);
      env.gain.setValueAtTime(volume * 0.85, time + duration - 0.8);
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(env);
      env.connect(this.toneFilter);
      osc.start(time);
      osc.stop(time + duration + 0.05);
    });
  }

  _scheduleStep() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime + 0.06;
    const bar = PROGRESSION[this.barIndex];
    const stepMs = 520;

    if (this.stepIndex === 0) {
      this._playWarmPad(bar.pad, now, 3.25, 0.025);
      if (bar.bass && NOTE_FREQ[bar.bass]) {
        this._playPluck(NOTE_FREQ[bar.bass], now, 2.8, 0.075, -0.15);
      }
    }

    const arpNote = bar.arp[this.stepIndex];
    if (arpNote && NOTE_FREQ[arpNote]) {
      const pan = (this.stepIndex - 2.5) * 0.14;
      this._playPluck(NOTE_FREQ[arpNote], now, 1.85, 0.062, pan);
    }

    if (this.stepIndex === 2 && bar.melody && NOTE_FREQ[bar.melody]) {
      this._playPluck(NOTE_FREQ[bar.melody], now + 0.04, 2.4, 0.058, 0.18);
    }

    this.stepIndex += 1;
    if (this.stepIndex >= 6) {
      this.stepIndex = 0;
      this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
    }

    this.timerId = window.setTimeout(() => this._scheduleStep(), stepMs);
  }

  async start() {
    if (!this._ensureContext()) return false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.48, now + 1.4);

    this._scheduleStep();
    this._notify();
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.85);
    }
    this._notify();
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  _handleVisibility() {
    if (document.hidden) {
      if (this.isPlaying) {
        this.wasPlayingBeforeHide = true;
        this.stop();
      }
    } else if (this.wasPlayingBeforeHide) {
      this.wasPlayingBeforeHide = false;
      this.start();
    }
  }

  dispose() {
    this.stop();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._handleVisibility);
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
