import React, { useState } from 'react';
import { ArrowLeft, Check, Sparkles, X } from 'lucide-react';
import { DOORS_2027, Door2027 } from '../data/contentData';
import { Language, UniverseState } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface TwelveDoors2027Props {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onOpenDoor: (month: number) => void;
  onCollectSouvenir: (month: number) => void;
}

export const TwelveDoors2027: React.FC<TwelveDoors2027Props> = ({
  state,
  lang,
  onBack,
  onOpenDoor,
  onCollectSouvenir,
}) => {
  const [activeDoor, setActiveDoor] = useState<Door2027 | null>(null);
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState<number | null>(null);

  const handleEnterDoor = (door: Door2027) => {
    audioEngine.playChime('gift', state.soundEnabled);
    setActiveDoor(door);
    setPickedChoiceIdx(null);
    onOpenDoor(door.month);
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

      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Магический коридор · Все двери открыты' : 'Magical corridor · All doors unlocked'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Двенадцать дверей в 2027 год' : 'Twelve Doors: A Journey Through 2027'}
          </h1>
        </div>
        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] tabular-nums">
          <span>{lang === 'ru' ? `Открыто: ${state.openedDoors2027.length}/12` : `Opened: ${state.openedDoors2027.length}/12`}</span>
          <span>·</span>
          <span>{lang === 'ru' ? `Сувениров: ${state.collectedSouvenirs2027.length}/12` : `Keepsakes: ${state.collectedSouvenirs2027.length}/12`}</span>
        </div>
      </div>

      {/* Arched Doors Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {DOORS_2027.map((door) => {
          const opened = state.openedDoors2027.includes(door.month);
          const collected = state.collectedSouvenirs2027.includes(door.month);
          return (
            <button
              key={door.month}
              type="button"
              onClick={() => handleEnterDoor(door)}
              className="group relative flex aspect-[3/4] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-t-[999px] rounded-b-xl border border-[#e2c27d]/30 p-6 text-center text-[#f7f3eb] shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#f3dfb3]"
              style={{
                background: `linear-gradient(175deg, ${door.themeColors[0]} 0%, #0b1021 100%)`,
              }}
            >
              {/* Inner subtle arched frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-lg border border-white/15"
              />

              <span className="relative z-10 mt-3 text-xs font-medium tracking-widest tabular-nums" style={{ color: door.themeColors[1] }}>
                {String(door.month).padStart(2, '0')} · 2027
              </span>

              <div className="relative z-10">
                <h2 className="font-display text-3xl font-medium tracking-wide">
                  {lang === 'ru' ? door.nameRu : door.nameEn}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs text-[#dce6f4]/80">
                  {lang === 'ru' ? door.souvenirRu : door.souvenirEn}
                </p>
              </div>

              {/* Door knob glow */}
              <div className="relative z-10 flex w-full items-center justify-between text-[11px] text-[#f3dfb3]/90">
                <span className="h-3 w-3 rounded-full shadow-[0_0_12px_rgba(243,223,179,0.7)]" style={{ backgroundColor: door.themeColors[1] }} />
                <span>
                  {collected
                    ? lang === 'ru'
                      ? 'В коллекции'
                      : 'Collected'
                    : opened
                    ? lang === 'ru'
                      ? 'Открыто'
                      : 'Opened'
                    : lang === 'ru'
                    ? 'Войти'
                    : 'Enter'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Door Interior Room Modal */}
      {activeDoor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveDoor(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-in-up relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#e2c27d]/35 bg-[#0e152c] text-[#f7f3eb] shadow-2xl"
          >
            {/* Seasonal Illustrated Header */}
            <div
              className="relative flex h-44 flex-col justify-end p-6 sm:p-8"
              style={{
                background: `linear-gradient(135deg, ${activeDoor.themeColors[0]}, ${activeDoor.themeColors[1]}55)`,
              }}
            >
              <button
                type="button"
                onClick={() => setActiveDoor(null)}
                aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
                className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/55"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-xs font-medium tracking-widest text-[#f3dfb3] tabular-nums">
                {String(activeDoor.month).padStart(2, '0')} / 2027
              </p>
              <h2 className="font-display text-4xl font-medium">
                {lang === 'ru' ? activeDoor.nameRu : activeDoor.nameEn}
              </h2>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-display text-2xl italic leading-relaxed text-[#f7f3eb]">
                «{lang === 'ru' ? activeDoor.messageRu : activeDoor.messageEn}»
              </p>

              {/* Interactive Monthly Activity */}
              <div className="mt-6 border-t border-white/12 pt-5">
                <p className="text-xs font-medium text-[#f3dfb3]">
                  {lang === 'ru' ? activeDoor.activityPromptRu : activeDoor.activityPromptEn}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeDoor.activityChoices.map((ch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        audioEngine.playChime('sparkle', state.soundEnabled);
                        setPickedChoiceIdx(idx);
                      }}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        pickedChoiceIdx === idx
                          ? 'border-[#e2c27d] bg-[#e2c27d] text-[#111524]'
                          : 'border-white/20 text-[#dce6f4] hover:border-[#e2c27d]'
                      }`}
                    >
                      {lang === 'ru' ? ch.ru : ch.en}
                    </button>
                  ))}
                </div>
                {pickedChoiceIdx !== null && (
                  <p className="mt-3 rounded-xl bg-white/8 p-3.5 text-sm leading-relaxed text-[#e8effb]">
                    {lang === 'ru'
                      ? activeDoor.activityChoices[pickedChoiceIdx].replyRu
                      : activeDoor.activityChoices[pickedChoiceIdx].replyEn}
                  </p>
                )}
              </div>

              {/* Collectible Object */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                <div>
                  <p className="text-[11px] text-[#9fb0cf]">
                    {lang === 'ru' ? 'Коллекционный сувенир месяца' : 'Monthly keepsake'}
                  </p>
                  <p className="font-display text-xl text-[#f3dfb3]">
                    {lang === 'ru' ? activeDoor.souvenirRu : activeDoor.souvenirEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playChime('win', state.soundEnabled);
                    onCollectSouvenir(activeDoor.month);
                  }}
                  disabled={state.collectedSouvenirs2027.includes(activeDoor.month)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#e2c27d] px-5 text-xs font-semibold text-[#111524] disabled:cursor-default disabled:opacity-80"
                >
                  {state.collectedSouvenirs2027.includes(activeDoor.month) ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{lang === 'ru' ? 'Сохранено' : 'Collected'}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>{lang === 'ru' ? 'Забрать сувенир' : 'Collect keepsake'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
