import { MusicCategoryId } from '../types/universe';

export interface MusicTrack {
  id: string;
  category: MusicCategoryId;
  titleRu: string;
  titleEn: string;
  subtitleRu: string;
  subtitleEn: string;
  tempoMs: number;
  chords: number[][];
  melody: (number | null)[];
  wave: OscillatorType;
}

export const MUSIC_CATEGORIES: { id: MusicCategoryId; ru: string; en: string }[] = [
  { id: 'calm_evening', ru: 'Спокойный вечер', en: 'Calm Evening' },
  { id: 'winter_tale', ru: 'Зимняя сказка', en: 'Winter Tale' },
  { id: 'christmas_mood', ru: 'Рождественское настроение', en: 'Christmas Mood' },
  { id: 'starry_night', ru: 'Звёздная ночь', en: 'Starry Night' },
  { id: 'magic_forest', ru: 'Волшебный лес', en: 'Magical Forest' },
];

// Frequencies in Hz (warm concert pitch, piano/celesta voicings)
export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'fireplace_lullaby',
    category: 'calm_evening',
    titleRu: 'Тихий вечер у окна',
    titleEn: 'Quiet Evening by the Window',
    subtitleRu: 'Мягкое фортепиано и тёплые аккорды',
    subtitleEn: 'Soft piano and warm harmonies',
    tempoMs: 740,
    wave: 'triangle',
    chords: [
      [130.81, 196.0, 246.94, 293.66],
      [110.0, 164.81, 220.0, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [523.25, 493.88, 392.0, null, 440.0, 523.25, 392.0, null, 349.23, 392.0, 440.0, 523.25, 493.88, 440.0, 392.0, null],
  },
  {
    id: 'snow_waltz',
    category: 'winter_tale',
    titleRu: 'Вальс первого снега',
    titleEn: 'Waltz of the First Snow',
    subtitleRu: 'Хрустальная челеста и лёгкие арпеджио',
    subtitleEn: 'Crystal celesta and airy arpeggios',
    tempoMs: 560,
    wave: 'sine',
    chords: [
      [146.83, 220.0, 261.63, 349.23],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 261.63],
    ],
    melody: [587.33, 659.25, 698.46, 523.25, 587.33, 440.0, 523.25, null, 659.25, 587.33, 523.25, 440.0, 493.88, 523.25, 440.0, null],
  },
  {
    id: 'golden_ornaments',
    category: 'christmas_mood',
    titleRu: 'Огни на большой ёлке',
    titleEn: 'Lights on the Grand Tree',
    subtitleRu: 'Светлая рождественская мелодия',
    subtitleEn: 'Bright nostalgic Christmas melody',
    tempoMs: 600,
    wave: 'triangle',
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 196.0, 246.94, 329.63],
      [130.81, 196.0, 261.63, 329.63],
      [146.83, 220.0, 293.66, 369.99],
    ],
    melody: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 523.25, 493.88, 440.0, 392.0, 440.0, 523.25, 493.88, 440.0, 392.0, null],
  },
  {
    id: 'constellation_nocturne',
    category: 'starry_night',
    titleRu: 'Ноктюрн северного сияния',
    titleEn: 'Aurora Nocturne',
    subtitleRu: 'Прозрачное звучание ночного неба',
    subtitleEn: 'Crystalline notes of the night sky',
    tempoMs: 820,
    wave: 'sine',
    chords: [
      [164.81, 246.94, 329.63, 392.0],
      [130.81, 196.0, 246.94, 329.63],
      [146.83, 220.0, 293.66, 369.99],
      [123.47, 185.0, 246.94, 293.66],
    ],
    melody: [659.25, null, 587.33, 493.88, 523.25, 493.88, 392.0, null, 587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 440.0, null],
  },
  {
    id: 'frosted_pines',
    category: 'magic_forest',
    titleRu: 'Шёпот снежного леса',
    titleEn: 'Whisper of the Snowy Forest',
    subtitleRu: 'Умиротворяющая сказочная тема',
    subtitleEn: 'Peaceful enchanted forest theme',
    tempoMs: 680,
    wave: 'triangle',
    chords: [
      [110.0, 164.81, 220.0, 261.63],
      [130.81, 196.0, 261.63, 329.63],
      [146.83, 220.0, 293.66, 349.23],
      [164.81, 207.65, 246.94, 329.63],
    ],
    melody: [440.0, 523.25, 659.25, 587.33, 523.25, 493.88, 440.0, null, 587.33, 659.25, 523.25, 493.88, 440.0, 392.0, 440.0, null],
  },
];

class MagicalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private currentTrack: MusicTrack = MUSIC_TRACKS[0];
  private isPlaying = false;
  private volume = 0.28;
  private listeners = new Set<() => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      trackId: this.currentTrack.id,
      volume: this.volume,
    };
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    this.emit();
  }

  private playTone(freq: number, duration: number, gainLevel: number, wave: OscillatorType, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainLevel, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.14;

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.06);
    overtone.stop(now + duration + 0.06);
  }

  private tick() {
    if (!this.isPlaying) return;
    const t = this.currentTrack;
    const chordIdx = Math.floor(this.step / 4) % t.chords.length;
    const inChord = this.step % 4;
    const chord = t.chords[chordIdx];

    // Gentle piano arpeggio accompaniment
    const bassFreq = chord[inChord % chord.length];
    if (bassFreq) {
      this.playTone(bassFreq, (t.tempoMs / 1000) * 3.1, 0.14, 'triangle');
    }
    if (inChord === 0) {
      this.playTone(chord[0] * 0.5, (t.tempoMs / 1000) * 4.2, 0.11, 'sine');
    }

    // Expressive top melody
    const melFreq = t.melody[this.step % t.melody.length];
    if (melFreq) {
      this.playTone(melFreq, (t.tempoMs / 1000) * 2.4, 0.2, t.wave, 0.01);
    }

    this.step += 1;
  }

  playTrack(trackId?: string) {
    if (trackId) {
      const found = MUSIC_TRACKS.find((tr) => tr.id === trackId);
      if (found) this.currentTrack = found;
    }
    this.stopTimer();
    this.ensureContext();
    this.isPlaying = true;
    this.step = 0;
    this.tick();
    this.timer = window.setInterval(() => this.tick(), this.currentTrack.tempoMs);
    this.emit();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.playTrack(this.currentTrack.id);
    }
  }

  pause() {
    this.isPlaying = false;
    this.stopTimer();
    this.emit();
  }

  private stopTimer() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  // Interactive grand piano note playback
  playPianoNote(freq: number) {
    this.playTone(freq, 1.9, 0.3, 'triangle');
  }

  // Gentle chime effects
  playChime(kind: 'sparkle' | 'gift' | 'win' | 'soft' = 'sparkle', enabled = true) {
    if (!enabled) return;
    if (kind === 'soft') {
      this.playTone(523.25, 0.7, 0.12, 'sine');
      return;
    }
    if (kind === 'sparkle') {
      [587.33, 880.0, 1174.66].forEach((f, i) => this.playTone(f, 0.9, 0.12, 'sine', i * 0.07));
      return;
    }
    if (kind === 'gift') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, 1.2, 0.16, 'triangle', i * 0.08));
      return;
    }
    if (kind === 'win') {
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((f, i) =>
        this.playTone(f, 1.35, 0.16, 'sine', i * 0.09)
      );
    }
  }
}

export const audioEngine = new MagicalAudioEngine();
