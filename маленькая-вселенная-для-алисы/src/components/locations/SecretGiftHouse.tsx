import React, { useState } from 'react';
import { ArrowLeft, Gift, KeyRound, Sparkles, Star, X } from 'lucide-react';
import { GiftItem, SECRET_GIFTS } from '../../data/contentData';
import { Language, UniverseState, ViewId } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface SecretGiftHouseProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onOpenGift: (id: number) => void;
  onFindKey: () => void;
  onFindDiscovery: (id: string) => void;
  onNavigate: (view: ViewId) => void;
  onOpenExtrasTab: (tab: 'bouquet' | 'postcard') => void;
}

export const SecretGiftHouse: React.FC<SecretGiftHouseProps> = ({
  state,
  lang,
  onBack,
  onOpenGift,
  onFindKey,
  onFindDiscovery,
  onNavigate,
  onOpenExtrasTab,
}) => {
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [sparkCount, setSparkCount] = useState(0);

  const handlePickGift = (gift: GiftItem) => {
    audioEngine.playChime('gift', state.soundEnabled);
    setSelectedGift(gift);
    onOpenGift(gift.id);
    if (gift.isKey) {
      onFindKey();
    }
  };

  const starWords = lang === 'ru'
    ? ['Покой', 'Удача', 'Вдохновение', 'Уют', 'Смех', 'Смелость', 'Радость']
    : ['Peace', 'Luck', 'Inspiration', 'Comfort', 'Laughter', 'Courage', 'Joy'];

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

      <div className="relative mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Локация 07 · Двенадцать сюрпризов' : 'Location 07 · Twelve surprises'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Дом тайных подарков' : 'Secret Gift House'}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            {lang === 'ru'
              ? `Открыто: ${state.openedGifts.length} / 12`
              : `Opened: ${state.openedGifts.length} / 12`}
          </span>
          <HiddenStar
            id="star_gift_rafters"
            found={state.discoveries.includes('star_gift_rafters')}
            onFind={onFindDiscovery}
            lang={lang}
          />
        </div>
      </div>

      {/* 12 Distinct Present Boxes */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {SECRET_GIFTS.map((gift) => {
          const opened = state.openedGifts.includes(gift.id);
          return (
            <button
              key={gift.id}
              type="button"
              onClick={() => handlePickGift(gift)}
              style={{
                background: `linear-gradient(150deg, ${gift.color}, #0d1326)`,
              }}
              className={`group relative flex aspect-square cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border p-5 text-center text-[#f7f3eb] shadow-xl transition-all duration-200 hover:-translate-y-1 ${
                opened ? 'border-[#e2c27d]/60' : 'border-[#dce6f4]/20 hover:border-[#f3dfb3]'
              }`}
            >
              {/* Vertical & Horizontal decorative ribbons */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 opacity-40"
                style={{ backgroundColor: gift.ribbon }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 opacity-40"
                style={{ backgroundColor: gift.ribbon }}
              />

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#090e20]/80 shadow-md transition-transform group-hover:scale-110">
                {gift.isKey ? (
                  <KeyRound className="h-5 w-5" style={{ color: gift.ribbon }} />
                ) : (
                  <Gift className="h-5 w-5" style={{ color: gift.ribbon }} />
                )}
              </div>
              <span className="relative z-10 mt-4 font-display text-2xl font-semibold tabular-nums">
                {gift.id}
              </span>
              <span className="relative z-10 mt-1 rounded-full bg-[#090e20]/75 px-2.5 py-0.5 text-[11px] text-[#e8dfcd]">
                {opened ? (lang === 'ru' ? 'Открыт' : 'Opened') : gift.kind[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gift Reveal Modal */}
      {selectedGift && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedGift(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-in-up relative w-full max-w-xl rounded-2xl border border-[#e2c27d]/40 bg-[#faf6ee] p-7 text-[#262235] shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedGift(null)}
              aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6f5220] hover:bg-[#c9a259]/15"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-medium tracking-widest text-[#9a7028]">
              {selectedGift.kind[lang]}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[#1a1826] sm:text-3xl">
              {selectedGift.title[lang]}
            </h2>

            <div
              className={`mt-5 whitespace-pre-line leading-relaxed text-[#2d293e] ${
                selectedGift.poem ? 'font-hand text-xl sm:text-2xl' : 'text-base'
              }`}
            >
              {selectedGift.content[lang]}
            </div>

            {/* Unique Interactive Extras per gift */}
            {selectedGift.actionType === 'stars' && (
              <div className="mt-6 flex flex-wrap gap-2">
                {starWords.map((w) => (
                  <span
                    key={w}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#151d36] px-3.5 py-1.5 text-xs font-medium text-[#f3dfb3]"
                  >
                    <Star className="h-3 w-3 fill-current" />
                    {w}
                  </span>
                ))}
              </div>
            )}

            {(selectedGift.actionType === 'confetti' || selectedGift.actionType === 'activity') && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playChime('win', state.soundEnabled);
                    setSparkCount((c) => c + 1);
                  }}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#151d36] px-5 text-xs font-medium text-[#f3dfb3]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {lang === 'ru'
                      ? `Зажечь искры (${sparkCount})`
                      : `Release sparks (${sparkCount})`}
                  </span>
                </button>
              </div>
            )}

            {selectedGift.actionType === 'bouquet' && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGift(null);
                    onOpenExtrasTab('bouquet');
                  }}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#151d36] px-5 text-xs font-medium text-[#f3dfb3]"
                >
                  {lang === 'ru' ? 'Собрать свой зимний букет' : 'Open bouquet creator'}
                </button>
              </div>
            )}

            {selectedGift.actionType === 'postcard' && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGift(null);
                    onOpenExtrasTab('postcard');
                  }}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#151d36] px-5 text-xs font-medium text-[#f3dfb3]"
                >
                  {lang === 'ru' ? 'Создать зимнюю открытку' : 'Open postcard studio'}
                </button>
              </div>
            )}

            {selectedGift.isKey && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGift(null);
                    onNavigate('secretLetter');
                  }}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#9a7028] px-6 text-sm font-semibold text-white hover:bg-[#7d5a1f]"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Открыть тайную комнату' : 'Enter the secret room'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
