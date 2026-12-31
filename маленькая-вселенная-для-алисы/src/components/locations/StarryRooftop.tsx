import React, { useState } from 'react';
import { ArrowLeft, Star, Sparkles } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/assets';
import { Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface StarryRooftopProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onFindDiscovery: (id: string) => void;
  onOpenPostcard: () => void;
}

const ROOFTOP_STARS = [
  { id: 1, x: 20, y: 24, ru: 'Полярная звезда: пусть твой путь всегда освещается ясным светом.', en: 'Polaris: may your path always stay gently illuminated.' },
  { id: 2, x: 36, y: 18, ru: 'Вега: красивая музыка делает любой зимний вечер ближе к сказке.', en: 'Vega: good music draws any winter evening closer to wonder.' },
  { id: 3, x: 54, y: 27, ru: 'Лира: самые тёплые воспоминания часто рождаются из простых вечеров.', en: 'Lyra: the warmest memories often grow from simple evenings.' },
  { id: 4, x: 72, y: 21, ru: 'Кассиопея: никогда не переставай замечать маленькие поводы для радости.', en: 'Cassiopeia: never stop noticing tiny reasons for joy.' },
  { id: 5, x: 85, y: 31, ru: 'Альтаир: впереди ждут новые города, дороги и яркие рассветы.', en: 'Altair: new cities, roads, and bright dawns wait ahead.' },
];

export const StarryRooftop: React.FC<StarryRooftopProps> = ({
  state,
  lang,
  onBack,
  onFindDiscovery,
  onOpenPostcard,
}) => {
  const [selected, setSelected] = useState(ROOFTOP_STARS[0]);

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
            {lang === 'ru' ? 'Локация 10 · Смотровая площадка' : 'Location 10 · Quiet lookout'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Звёздная крыша' : 'The Starry Rooftop'}
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenPostcard}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold-soft)] px-5 text-xs font-semibold text-[var(--accent-gold)] hover:opacity-85"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{lang === 'ru' ? 'Сделать открытку с этим видом' : 'Create postcard from this view'}</span>
        </button>
      </div>

      {/* Rooftop Night Panorama with Interactive Constellation */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060a18] shadow-2xl sm:aspect-[16/9]">
        <img
          src={GENERATED_ASSETS.village}
          alt={lang === 'ru' ? 'Вид со звёздной крыши на деревню' : 'Rooftop view over the snowy village'}
          referrerPolicy="no-referrer"
          className="h-full w-full scale-105 object-cover object-top brightness-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/88 via-[#050814]/18 to-[#050814]/50" />

        <HiddenStar
          id="star_rooftop_chimney"
          found={state.discoveries.includes('star_rooftop_chimney')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute bottom-8 right-8 z-20"
        />

        {/* Constellation connector */}
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <polyline
            points={ROOFTOP_STARS.map((s) => `${s.x},${s.y}`).join(' ')}
            fill="none"
            stroke="#f3dfb3"
            strokeOpacity="0.4"
            strokeWidth="0.25"
            strokeDasharray="1.5 1.5"
          />
        </svg>

        {ROOFTOP_STARS.map((st) => {
          const isActive = selected.id === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                audioEngine.playChime('sparkle', state.soundEnabled);
                setSelected(st);
              }}
              style={{ left: `${st.x}%`, top: `${st.y}%` }}
              aria-label={st[lang]}
              className={`absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-125 ${
                isActive ? 'scale-125 bg-[#f3dfb3]/35 shadow-[0_0_24px_rgba(243,223,179,0.9)]' : 'bg-[#f3dfb3]/18'
              }`}
            >
              <Star className="h-4 w-4 fill-[#f3dfb3] text-[#f3dfb3]" />
            </button>
          );
        })}

        <div className="absolute bottom-6 left-6 right-6 z-10 max-w-xl rounded-xl border border-[#dce6f4]/20 bg-[#080d20]/82 p-5 backdrop-blur-md">
          <p className="text-xs font-medium tracking-widest text-[#f3dfb3]">
            {lang === 'ru' ? 'Голос звёздного неба' : 'Whisper of the night sky'}
          </p>
          <p className="font-display mt-2 text-2xl italic leading-snug text-[#f7f3eb]">
            «{selected[lang]}»
          </p>
        </div>
      </div>
    </div>
  );
};
