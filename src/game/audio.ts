import type {Language} from './types';
import {LANGUAGE_OPTIONS} from './i18n';

class MathMasterAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopSpeech();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (!this.noiseBuffer && this.ctx) {
        const length = Math.floor(this.ctx.sampleRate * 0.2);
        const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buffer;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private triggerSingleClap(ctx: AudioContext, startTime: number, volume: number, pitchShift: number) {
    if (!this.noiseBuffer) return;

    // Short sharp layered hand-clap burst
    const offsets = [0, 0.008, 0.017];
    offsets.forEach((offset, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime((1250 + idx * 180) * pitchShift, startTime + offset);
      bandpass.Q.setValueAtTime(1.6, startTime + offset);

      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.setValueAtTime(620, startTime + offset);

      const gain = ctx.createGain();
      const t = startTime + offset;
      const peak = volume * (idx === 0 ? 0.9 : idx === 1 ? 0.65 : 0.45);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

      src.connect(bandpass);
      bandpass.connect(highpass);
      highpass.connect(gain);
      gain.connect(ctx.destination);

      src.start(t);
      src.stop(t + 0.11);
    });
  }

  public playClapCelebration() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Joyful ascending chime (bright xylophone triad)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.07;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.42);
    });

    // Cheerful group applause (clapping hands effect)
    const clapTimes = [
      {dt: 0.06, vol: 0.45, pitch: 1.0},
      {dt: 0.16, vol: 0.36, pitch: 1.15},
      {dt: 0.25, vol: 0.42, pitch: 0.92},
      {dt: 0.34, vol: 0.48, pitch: 1.06},
      {dt: 0.44, vol: 0.38, pitch: 0.96},
      {dt: 0.52, vol: 0.34, pitch: 1.12},
      {dt: 0.62, vol: 0.3, pitch: 1.02},
      {dt: 0.74, vol: 0.24, pitch: 0.9},
      {dt: 0.85, vol: 0.18, pitch: 1.08},
    ];

    clapTimes.forEach(({dt, vol, pitch}) => {
      this.triggerSingleClap(ctx, now + dt, vol, pitch);
    });
  }

  public playGentleEncourage() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tones = [
      {freq: 330, t: 0, dur: 0.18},
      {freq: 294, t: 0.14, dur: 0.24},
    ];

    tones.forEach(({freq, t, dur}) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + t;
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, start + dur);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.04);
    });
  }

  public playButtonPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.07);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  public playRoundVictory() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const melody = [
      {freq: 523.25, t: 0, dur: 0.2},
      {freq: 659.25, t: 0.12, dur: 0.2},
      {freq: 783.99, t: 0.24, dur: 0.22},
      {freq: 1046.5, t: 0.38, dur: 0.55},
    ];

    melody.forEach(({freq, t, dur}) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = now + t;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });

    // Extra applause wave for finishing a round
    for (let i = 0; i < 12; i += 1) {
      this.triggerSingleClap(
        ctx,
        now + 0.15 + i * 0.09 + (Math.random() * 0.03),
        0.34 - i * 0.015,
        0.9 + Math.random() * 0.3
      );
    }
  }

  public speak(text: string, language: Language) {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langMeta = LANGUAGE_OPTIONS.find((item) => item.code === language);
      utterance.lang = langMeta?.speechLocale ?? 'en-IN';
      utterance.rate = language === 'en' ? 0.96 : 0.92;
      utterance.pitch = 1.18; // Friendly cheerful kid-companion tone
      utterance.volume = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const exactMatch = voices.find((v) => v.lang.toLowerCase().startsWith(language));
      if (exactMatch) {
        utterance.voice = exactMatch;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis is optional; synthesized applause always plays
    }
  }

  public stopSpeech() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech cleanup issues
    }
  }
}

export const mathAudio = new MathMasterAudioEngine();
