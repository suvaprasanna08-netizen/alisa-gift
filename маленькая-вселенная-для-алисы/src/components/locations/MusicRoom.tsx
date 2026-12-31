import React, { useEffect, useState } from 'react';
import { ArrowLeft, Play, Pause, Volume2 } from 'lucide-react';
import { MUSIC_CATEGORIES, MUSIC_TRACKS, audioEngine } from '../../lib/audioEngine';
import { Language, MusicCategoryId, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';

interface MusicRoomProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onFindDiscovery: (id: string) => void;
}

const WHITE_KEYS = [
  { note: 'C4', freq: 261.63, key: 'a' },
  { note: 'D4', freq: 293.66, key: 's' },
  { note: 'E4', freq: 329.63, key: 'd' },
  { note: 'F4', freq: 349.23, key: 'f' },
  { note: 'G4', freq: 392.0, key: 'g' },
  { note: 'A4', freq: 440.0, key: 'h' },
  { note: 'B4', freq: 493.88, key: 'j' },
  { note: 'C5', freq: 523.25, key: 'k' },
  { note: 'D5', freq: 587.33, key: 'l' },
  { note: 'E5', freq: 659.25, key: ';' },
];

const BLACK_KEYS = [
  { note: 'C#4', freq: 277.18, afterIdx: 0, key: 'w' },
  { note: 'D#4', freq: 311.13, afterIdx: 1, key: 'e' },
  { note: 'F#4', freq: 369.99, afterIdx: 3, key: 't' },
  { note: 'G#4', freq: 415.3, afterIdx: 4, key: 'y' },
  { note: 'A#4', freq: 466.16, afterIdx: 5, key: 'u' },
  { note: 'C#5', freq: 554.37, afterIdx: 7, key: 'o' },
  { note: 'D#5', freq: 622.25, afterIdx: 8, key: 'p' },
];

export const MusicRoom: React.FC<MusicRoomProps> = ({
  state,
  lang,
  onBack,
  onFindDiscovery,
}) => {
  const [audioState, setAudioState] = useState(audioEngine.getState());
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<MusicCategoryId>('calm_evening');

  useEffect(() => {
    return audioEngine.subscribe(() => {
      setAudioState(audioEngine.getState());
    });
  }, []);

  const triggerNote = (note: string, freq: number) => {
    audioEngine.playPianoNote(freq);
    setActiveKey(note);
    window.setTimeout(() => {
      setActiveKey((cur) => (cur === note ? null : cur));
    }, 220);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const lower = e.key.toLowerCase();
      const w = WHITE_KEYS.find((k) => k.key === lower);
      if (w) {
        triggerNote(w.note, w.freq);
        return;
      }
      const b = BLACK_KEYS.find((k) => k.key === lower);
      if (b) triggerNote(b.note, b.freq);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentTrack = MUSIC_TRACKS.find((t) => t.id === audioState.trackId) ?? MUSIC_TRACKS[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{lang === 'ru' ? 'Вернуться в деревню' : 'Back to village'}</span>
      </button>

      <div className="relative mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Локация 09 · Рояль у заснеженного окна' : 'Location 09 · Grand piano room'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Музыкальная комната' : 'The Music Room'}
          </h1>
        </div>
        <HiddenStar
          id="star_music_piano"
          found={state.discoveries.includes('star_music_piano')}
          onFind={onFindDiscovery}
          lang={lang}
        />
      </div>

      {/* Interactive Music Player */}
      <div className="surface-card mb-8 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <p className="text-xs font-medium text-[var(--accent-gold)]">
              {lang === 'ru' ? 'Сейчас выбрано (включается вручную)' : 'Selected track (manual playback)'}
            </p>
            <h2 className="font-display mt-1 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
              {lang === 'ru' ? currentTrack.titleRu : currentTrack.titleEn}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              {lang === 'ru' ? currentTrack.subtitleRu : currentTrack.subtitleEn}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <label className="hidden items-center gap-2 text-xs text-[var(--text-muted)] sm:flex">
              <Volume2 className="h-4 w-4" />
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(audioState.volume * 100)}
                onChange={(e) => audioEngine.setVolume(Number(e.target.value) / 100)}
                className="w-24 accent-[#e2c27d]"
              />
            </label>
            <button
              type="button"
              onClick={() => audioEngine.togglePlay()}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90"
            >
              {audioState.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>
                {audioState.isPlaying
                  ? lang === 'ru'
                    ? 'Пауза'
                    : 'Pause'
                  : lang === 'ru'
                  ? 'Играть'
                  : 'Play'}
              </span>
            </button>
          </div>
        </div>

        {/* 5 Category Tracks */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MUSIC_CATEGORIES.map((cat) => {
            const track = MUSIC_TRACKS.find((t) => t.category === cat.id)!;
            const isActive = audioState.trackId === track.id;
            const isPlayingThis = isActive && audioState.isPlaying;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCat(cat.id);
                  if (isPlayingThis) {
                    audioEngine.pause();
                  } else {
                    audioEngine.playTrack(track.id);
                  }
                }}
                className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                  isActive || selectedCat === cat.id
                    ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60'
                }`}
              >
                <p className="text-[11px] font-medium text-[var(--accent-gold)]">
                  {lang === 'ru' ? cat.ru : cat.en}
                </p>
                <p className="font-display mt-1 text-lg font-medium leading-tight text-[var(--text-primary)]">
                  {lang === 'ru' ? track.titleRu : track.titleEn}
                </p>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  {isPlayingThis ? (lang === 'ru' ? 'Звучит сейчас' : 'Playing') : lang === 'ru' ? 'Включить' : 'Play'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Playable Grand Piano Keyboard */}
      <div className="surface-card overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Сыграй свою зимнюю мелодию' : 'Play the grand piano'}
          </h3>
          <span className="text-xs text-[var(--text-muted)]">
            {lang === 'ru' ? 'Нажимай клавиши мышью, касанием или буквами A–L' : 'Tap keys or press A–L on your keyboard'}
          </span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="relative mx-auto flex h-56 w-[640px] min-w-full max-w-3xl select-none overflow-hidden rounded-xl border border-[#e2c27d]/35 bg-[#0a0f1f] p-2 shadow-inner">
            {WHITE_KEYS.map((wk) => {
              const pressed = activeKey === wk.note;
              return (
                <button
                  key={wk.note}
                  type="button"
                  onPointerDown={() => triggerNote(wk.note, wk.freq)}
                  className={`relative flex flex-1 cursor-pointer flex-col items-center justify-end rounded-b-lg border border-[#2c3450]/25 pb-4 text-xs font-medium transition-transform duration-75 ${
                    pressed
                      ? 'translate-y-1 bg-[#f3dfb3] text-[#111524]'
                      : 'bg-[#faf7f0] text-[#5c6278] hover:bg-[#f2ece0]'
                  }`}
                >
                  <span className="uppercase">{wk.key}</span>
                </button>
              );
            })}

            {BLACK_KEYS.map((bk) => {
              const pressed = activeKey === bk.note;
              const leftPercent = ((bk.afterIdx + 1) / WHITE_KEYS.length) * 100;
              return (
                <button
                  key={bk.note}
                  type="button"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    triggerNote(bk.note, bk.freq);
                  }}
                  style={{ left: `calc(${leftPercent}% - 3.2%)` }}
                  className={`absolute top-2 z-20 flex h-[60%] w-[6.4%] cursor-pointer flex-col items-center justify-end rounded-b-md border border-black pb-2 text-[10px] font-medium transition-transform duration-75 ${
                    pressed
                      ? 'translate-y-1 bg-[#e2c27d] text-[#111524]'
                      : 'bg-[#171d2f] text-[#cfd6e6] hover:bg-[#252f4a]'
                  }`}
                >
                  <span className="uppercase">{bk.key}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
