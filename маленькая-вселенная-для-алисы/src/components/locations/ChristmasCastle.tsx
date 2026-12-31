import React, { useState } from 'react';
import { ArrowLeft, Gift, X, Sparkles, Check } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/assets';
import { CASTLE_LETTER, CASTLE_ORNAMENTS, CastleOrnament } from '../../data/contentData';
import { Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface ChristmasCastleProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onOpenOrnament: (id: number) => void;
  onOpenCastleLetter: () => void;
  onFindDiscovery: (id: string) => void;
}

export const ChristmasCastle: React.FC<ChristmasCastleProps> = ({
  state,
  lang,
  onBack,
  onOpenOrnament,
  onOpenCastleLetter,
  onFindDiscovery,
}) => {
  const [activeOrnament, setActiveOrnament] = useState<CastleOrnament | null>(null);
  const [letterModalOpen, setLetterModalOpen] = useState(false);

  const handleSelectOrnament = (orn: CastleOrnament) => {
    audioEngine.playChime('sparkle', state.soundEnabled);
    setActiveOrnament(orn);
    onOpenOrnament(orn.id);
  };

  const handleOpenGiftLetter = () => {
    audioEngine.playChime('gift', state.soundEnabled);
    setLetterModalOpen(true);
    onOpenCastleLetter();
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
            {lang === 'ru' ? 'Локация 01 · Праздничный зал' : 'Location 01 · Grand Hall'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Рождественский замок' : 'The Christmas Castle'}
          </h1>
        </div>
        <span className="text-xs text-[var(--text-muted)] tabular-nums">
          {lang === 'ru'
            ? `Открыто игрушек: ${state.openedOrnaments.length} / ${CASTLE_ORNAMENTS.length}`
            : `Ornaments opened: ${state.openedOrnaments.length} / ${CASTLE_ORNAMENTS.length}`}
        </span>
      </div>

      {/* Interactive Castle Painting */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1124] shadow-2xl sm:aspect-[16/9]">
        <img
          src={GENERATED_ASSETS.castle}
          alt={lang === 'ru' ? 'Внутри рождественского замка' : 'Inside the Christmas castle'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/75 via-transparent to-[#050814]/25" />

        {/* Subtle warm animated candle shimmer over fireplace */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] top-[62%] h-24 w-24 animate-pulse rounded-full bg-[#ffae52]/20 blur-2xl"
        />

        {/* Hidden Star at left gothic window */}
        <HiddenStar
          id="star_castle_window"
          found={state.discoveries.includes('star_castle_window')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute z-20"
          style={{ left: '15%', top: '34%' }}
        />

        {/* 10 Clickable Tree Ornaments */}
        {CASTLE_ORNAMENTS.map((orn) => {
          const opened = state.openedOrnaments.includes(orn.id);
          return (
            <button
              key={orn.id}
              type="button"
              onClick={() => handleSelectOrnament(orn)}
              style={{
                left: `${orn.x}%`,
                top: `${orn.y}%`,
                width: `${orn.size}px`,
                height: `${orn.size}px`,
                backgroundColor: orn.color,
              }}
              aria-label={lang === 'ru' ? `Ёлочный шар ${orn.id}` : `Ornament ${orn.id}`}
              className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#fffaf0]/80 shadow-[0_0_18px_rgba(243,223,179,0.65)] transition-transform duration-200 hover:scale-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                opened ? 'opacity-75 ring-2 ring-[#f3dfb3]' : 'animate-twinkle'
              }`}
            >
              {opened ? (
                <Check className="h-3 w-3 text-[#191d2b]" />
              ) : (
                <Sparkles className="h-3 w-3 text-[#191d2b]" />
              )}
            </button>
          );
        })}

        {/* Special Wrapped Gift Button under the tree */}
        <button
          type="button"
          onClick={handleOpenGiftLetter}
          style={{ left: '50%', top: '84%' }}
          className="absolute z-20 inline-flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-full border border-[#f3dfb3]/70 bg-[#121a33]/88 px-5 py-2.5 text-xs font-semibold text-[#f3dfb3] shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#e2c27d] hover:text-[#111524] whitespace-nowrap"
        >
          <Gift className="h-4 w-4" />
          <span>{lang === 'ru' ? 'Открыть рождественское письмо' : 'Open Christmas letter'}</span>
        </button>
      </div>

      {/* Ornament Message Display */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="surface-card rounded-2xl p-6 lg:col-span-2">
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {activeOrnament
              ? lang === 'ru'
                ? `Послание из игрушки №${activeOrnament.id}`
                : `Message from ornament #${activeOrnament.id}`
              : lang === 'ru'
              ? 'Нажми на любой огонёк на ёлке'
              : 'Click any ornament on the tree'}
          </p>
          <p className="font-display mt-3 text-2xl italic leading-relaxed text-[var(--text-primary)] sm:text-3xl">
            {activeOrnament
              ? `«${activeOrnament.message[lang]}»`
              : lang === 'ru'
              ? 'Каждый золотой шар хранит маленькое тёплое пожелание для тебя.'
              : 'Each golden ornament hides a warm little wish just for you.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CASTLE_ORNAMENTS.map((orn) => {
              const opened = state.openedOrnaments.includes(orn.id);
              const selected = activeOrnament?.id === orn.id;
              return (
                <button
                  key={orn.id}
                  type="button"
                  onClick={() => handleSelectOrnament(orn)}
                  className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-xs font-medium tabular-nums transition-all ${
                    selected
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#111524]'
                      : opened
                      ? 'border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {orn.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gift letter shortcut card */}
        <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
          <div>
            <Gift className="h-6 w-6 text-[var(--accent-gold)]" />
            <h2 className="font-display mt-4 text-2xl font-medium text-[var(--text-primary)]">
              {CASTLE_LETTER.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {lang === 'ru'
                ? 'Под большой замковой ёлкой спрятан конверт, написанный от руки специально к празднику.'
                : 'Beneath the grand castle tree rests a handwritten envelope prepared especially for the holiday.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenGiftLetter}
            className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90"
          >
            <span>{lang === 'ru' ? 'Прочитать письмо' : 'Read the letter'}</span>
          </button>
        </div>
      </div>

      {/* Handwritten Christmas Letter Modal */}
      {letterModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLetterModalOpen(false)}
        >
          <div
            className="animate-fade-in-up relative w-full max-w-xl rounded-2xl border border-[#e2c27d]/35 bg-[#faf6ee] p-7 text-[#262235] shadow-2xl sm:p-11"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLetterModalOpen(false)}
              aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6b532b] transition-colors hover:bg-[#c9a259]/15"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-medium tracking-widest text-[#9a7028]">
              {CASTLE_LETTER.title[lang]}
            </p>
            <div className="font-hand mt-6 whitespace-pre-line text-xl leading-[1.7] text-[#282438] sm:text-2xl">
              {CASTLE_LETTER.body[lang]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
