import React, { useState } from 'react';
import { ArrowLeft, Star, Trash2, Send } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/assets';
import { Language, UniverseState, WishItem } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface ObservatoryProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onAddWish: (wish: WishItem) => void;
  onDeleteWish: (id: string) => void;
  onFindDiscovery: (id: string) => void;
}

export const Observatory: React.FC<ObservatoryProps> = ({
  state,
  lang,
  onBack,
  onAddWish,
  onDeleteWish,
  onFindDiscovery,
}) => {
  const [wishText, setWishText] = useState('');
  const [shooting, setShooting] = useState(false);
  const [selectedWish, setSelectedWish] = useState<WishItem | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = wishText.trim();
    if (!text) return;
    const palette = ['#f3dfb3', '#d5ccf0', '#a9e2d2', '#ecc7d2', '#cde4f7'];
    const wish: WishItem = {
      id: `wish-${Date.now()}`,
      text,
      createdAt: Date.now(),
      x: 12 + Math.random() * 76,
      y: 12 + Math.random() * 52,
      color: palette[state.wishes.length % palette.length],
    };
    audioEngine.playChime('win', state.soundEnabled);
    setShooting(false);
    window.setTimeout(() => setShooting(true), 20);
    window.setTimeout(() => setShooting(false), 1450);
    onAddWish(wish);
    onFindDiscovery('observatory_wish');
    setSelectedWish(wish);
    setWishText('');
  };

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

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Локация 02 · Под куполом звёзд' : 'Location 02 · Beneath the dome'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Обсерватория северного сияния' : 'Northern Lights Observatory'}
          </h1>
        </div>
        <span className="text-xs text-[var(--text-muted)] tabular-nums">
          {lang === 'ru' ? `Звёзд желаний: ${state.wishes.length}` : `Wish stars: ${state.wishes.length}`}
        </span>
      </div>

      {/* Interactive Aurora Observatory Dome */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060c1f] shadow-2xl sm:aspect-[16/9]">
        <img
          src={GENERATED_ASSETS.observatory}
          alt={lang === 'ru' ? 'Обсерватория северного сияния' : 'Aurora observatory'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />

        {/* Animated shimmering aurora overlay */}
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -top-12 left-0 right-0 h-2/3 bg-gradient-to-r from-[#b2a3dd]/15 via-[#8de0c8]/20 to-[#f3dfb3]/15 blur-3xl"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/82 via-transparent to-[#050814]/35" />

        {/* Hidden Star */}
        <HiddenStar
          id="star_observatory_dome"
          found={state.discoveries.includes('star_observatory_dome')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute left-6 top-6 z-20"
        />

        {/* Shooting star animation */}
        {shooting && (
          <div
            aria-hidden="true"
            className="animate-shoot-star pointer-events-none absolute left-[18%] top-[14%] z-30 h-0.5 w-36 rounded-full bg-gradient-to-r from-transparent via-[#fff9e8] to-[#f3dfb3] shadow-[0_0_16px_#f3dfb3]"
          />
        )}

        {/* Constellation Lines between Saved Wishes */}
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {state.wishes.slice(1).map((w, idx) => {
            const prev = state.wishes[idx];
            return (
              <line
                key={`${prev.id}-${w.id}`}
                x1={prev.x}
                y1={prev.y}
                x2={w.x}
                y2={w.y}
                stroke="#f3dfb3"
                strokeOpacity="0.45"
                strokeWidth="0.25"
                strokeDasharray="1.2 1.2"
              />
            );
          })}
        </svg>

        {/* Wish Star Pins */}
        {state.wishes.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setSelectedWish(w)}
            style={{ left: `${w.x}%`, top: `${w.y}%` }}
            aria-label={w.text}
            className="animate-twinkle absolute z-20 inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-125"
          >
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full shadow-[0_0_18px_rgba(243,223,179,0.85)]"
              style={{ backgroundColor: w.color }}
            >
              <Star className="h-3 w-3 fill-[#111524] text-[#111524]" />
            </span>
          </button>
        ))}

        {/* Bottom Wish Overlay Caption */}
        {selectedWish && (
          <div className="absolute bottom-5 left-5 right-5 z-20 max-w-lg rounded-xl border border-[#f3dfb3]/35 bg-[#090f22]/85 p-4 backdrop-blur-md">
            <p className="text-[11px] font-medium text-[#f3dfb3]">
              {lang === 'ru' ? 'Твоя звезда в созвездии' : 'Your star in the constellation'}
            </p>
            <p className="font-display mt-1 text-xl italic text-[#f7f3eb]">«{selectedWish.text}»</p>
          </div>
        )}
      </div>

      {/* Make a Wish Form */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
            {lang === 'ru' ? 'Загадай желание' : 'Make a wish'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {lang === 'ru'
              ? 'Напиши мечту — по небу пролетит падающая звезда, а твоё желание займёт место в собственном созвездии.'
              : 'Write down a dream — a shooting star will cross the dome, placing your wish into your personal constellation.'}
          </p>
          <textarea
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
            rows={3}
            placeholder={lang === 'ru' ? 'Я мечтаю о том, чтобы...' : 'I wish for...'}
            className="mt-5 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-transparent p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!wishText.trim()}
            className="mt-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{lang === 'ru' ? 'Отправить звезде' : 'Send to the stars'}</span>
          </button>
        </form>

        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
          <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Сохранённые звёзды желаний' : 'Saved wish stars'}
          </h3>
          {state.wishes.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              {lang === 'ru'
                ? 'Небо ждёт твоего первого желания — оно сохранится прямо в этом браузере.'
                : 'The sky is waiting for your first wish — saved privately in your browser.'}
            </p>
          ) : (
            <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto pr-1">
              {state.wishes.map((w) => (
                <div
                  key={w.id}
                  className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedWish(w)}
                    className="flex cursor-pointer items-start gap-2.5 text-left"
                  >
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: w.color }} />
                    <span className="text-sm text-[var(--text-primary)]">{w.text}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedWish?.id === w.id) setSelectedWish(null);
                      onDeleteWish(w.id);
                    }}
                    aria-label={lang === 'ru' ? 'Удалить' : 'Delete'}
                    className="shrink-0 cursor-pointer text-[var(--text-muted)] hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
