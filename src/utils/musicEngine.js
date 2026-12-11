/**
 * Romantic Instrumental Chamber Engine (Web Audio API)
 * Uses a hardware-clock lookahead scheduler anchored to AudioContext.currentTime
 * plus a lightweight stereo delay reverb and master compressor so playback stays
 * completely smooth and glitch-free even while scrolling on mobile devices.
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

const STEP_SECONDS = 0.52;
const SCHEDULE_AHEAD_SECONDS = 0.85;
const LOOKAHEAD_MS = 160;

class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.toneFilter = null;
    this.compressor = null;
    this.isPlaying = false;
    this.schedulerId = null;
    this.nextNoteTime = 0;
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

    this.ctx = new AudioCtx({ latencyHint: 'playback' });

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Master limiter/compressor prevents speaker clipping or crackling on mobile
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
    this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
    this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
    this.compressor.attack.setValueAtTime(0.01, this.ctx.currentTime);
    this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

    this.toneFilter = this.ctx.createBiquadFilter();
    this.toneFilter.type = 'lowpass';
    this.toneFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
    this.toneFilter.Q.setValueAtTime(0.5, this.ctx.currentTime);

    const dryGain = this.ctx.createGain();
    dryGain.gain.setValueAtTime(0.75, this.ctx.currentTime);

    // Lightweight dual-delay room ambience (replaces heavy CPU ConvolverNode)
    const delayL = this.ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.29, this.ctx.currentTime);
    const delayR = this.ctx.createDelay(1.0);
    delayR.delayTime.setValueAtTime(0.41, this.ctx.currentTime);

    const feedbackL = this.ctx.createGain();
    feedbackL.gain.setValueAtTime(0.26, this.ctx.currentTime);
    const feedbackR = this.ctx.createGain();
    feedbackR.gain.setValueAtTime(0.24, this.ctx.currentTime);

    const echoFilter = this.ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(1350, this.ctx.currentTime);

    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.32, this.ctx.currentTime);

    this.toneFilter.connect(dryGain);
    dryGain.connect(this.compressor);

    this.toneFilter.connect(delayL);
    delayL.connect(feedbackL);
    feedbackL.connect(delayR);
    delayR.connect(feedbackR);
    feedbackR.connect(echoFilter);
    echoFilter.connect(delayL);

    delayL.connect(wetGain);
    delayR.connect(wetGain);
    wetGain.connect(this.compressor);

    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    return true;
  }

  _playPluck(freq, time, duration, volume = 0.085, pan = 0) {
    if (!this.ctx || !freq) return;
    const osc = this.ctx.createOscillator();
    const voiceFilter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    voiceFilter.type = 'lowpass';
    voiceFilter.frequency.setValueAtTime(Math.min(freq * 4, 2800), time);
    voiceFilter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.35, 380), time + duration);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(volume, time + 0.032);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(voiceFilter);
    voiceFilter.connect(env);

    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(pan, time);
      env.connect(panner);
      panner.connect(this.toneFilter);
    } else {
      env.connect(this.toneFilter);
    }

    osc.start(time);
    osc.stop(time + duration + 0.06);
  }

  _playWarmPad(freqs, time, duration, volume = 0.022) {
    if (!this.ctx) return;
    // Limit pad voices cleanly to 3 warm notes to minimize mobile CPU polyphony
    freqs.slice(0, 3).forEach((name, idx) => {
      const freq = NOTE_FREQ[name];
      if (!freq) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime((idx - 1) * 3, time);

      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(volume, time + 0.55);
      env.gain.setValueAtTime(volume * 0.85, time + duration - 0.75);
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(env);
      env.connect(this.toneFilter);
      osc.start(time);
      osc.stop(time + duration + 0.06);
    });
  }

  _scheduleBarStep(time) {
    const bar = PROGRESSION[this.barIndex];

    if (this.stepIndex === 0) {
      this._playWarmPad(bar.pad, time, 3.1, 0.024);
      if (bar.bass && NOTE_FREQ[bar.bass]) {
        this._playPluck(NOTE_FREQ[bar.bass], time, 2.7, 0.078, -0.14);
      }
    }

    const arpNote = bar.arp[this.stepIndex];
    if (arpNote && NOTE_FREQ[arpNote]) {
      const pan = (this.stepIndex - 2.5) * 0.14;
      this._playPluck(NOTE_FREQ[arpNote], time, 1.75, 0.06, pan);
    }

    if (this.stepIndex === 2 && bar.melody && NOTE_FREQ[bar.melody]) {
      this._playPluck(NOTE_FREQ[bar.melody], time + 0.04, 2.3, 0.056, 0.16);
    }

    this.stepIndex += 1;
    if (this.stepIndex >= 6) {
      this.stepIndex = 0;
      this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
    }
  }

  _schedulerTick() {
    if (!this.isPlaying || !this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
      return;
    }

    // If main thread stalled significantly during scroll, fast-forward cleanly without bunching notes
    if (this.nextNoteTime < this.ctx.currentTime - 0.35) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
    }

    while (this.nextNoteTime < this.ctx.currentTime + SCHEDULE_AHEAD_SECONDS) {
      this._scheduleBarStep(this.nextNoteTime);
      this.nextNoteTime += STEP_SECONDS;
    }
  }

  async start() {
    if (!this._ensureContext()) return false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.nextNoteTime = now + 0.08;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.45, now + 1.3);

    this._schedulerTick();
    this.schedulerId = window.setInterval(() => this._schedulerTick(), LOOKAHEAD_MS);
    this._notify();
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.schedulerId) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8);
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
