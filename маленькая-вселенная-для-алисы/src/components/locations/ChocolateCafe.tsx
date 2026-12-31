import React, { useState } from 'react';
import { ArrowLeft, Coffee, Check } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/assets';
import { WINTER_RECIPES } from '../../data/contentData';
import { Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface ChocolateCafeProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onFindDiscovery: (id: string) => void;
}

export const ChocolateCafe: React.FC<ChocolateCafeProps> = ({
  state,
  lang,
  onBack,
  onFindDiscovery,
}) => {
  const [mugColor, setMugColor] = useState('#f4eee3');
  const [chocolate, setChocolate] = useState('#4c2b1b');
  const [marshmallows, setMarshmallows] = useState(5);
  const [cream, setCream] = useState(true);
  const [topping, setTopping] = useState<'cinnamon' | 'stars' | 'orange' | 'mint'>('cinnamon');
  const [served, setServed] = useState(false);

  const mugs = [
    { color: '#f4eee3', ru: 'Фарфор', en: 'Ivory' },
    { color: '#c8d6eb', ru: 'Ледяной', en: 'Frost blue' },
    { color: '#e8c7d2', ru: 'Нежно-розовый', en: 'Soft rose' },
    { color: '#d5ccf0', ru: 'Лавандовый', en: 'Lavender' },
  ];

  const chocolates = [
    { color: '#3b2115', ru: 'Тёмный', en: 'Dark' },
    { color: '#613824', ru: 'Молочный', en: 'Milk' },
    { color: '#efe2ce', ru: 'Белый ванильный', en: 'White vanilla' },
    { color: '#6a4b68', ru: 'Лавандовый', en: 'Lavender' },
  ];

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

      {/* Atmospheric Café Hero */}
      <div className="relative mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#140e0a] shadow-2xl">
        <div className="relative aspect-[16/7] min-h-[220px] w-full">
          <img
            src={GENERATED_ASSETS.cafe}
            alt={lang === 'ru' ? 'Шоколадное кафе' : 'Chocolate café'}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0806]/92 via-[#0b0806]/35 to-transparent" />
          <HiddenStar
            id="star_cafe_window"
            found={state.discoveries.includes('star_cafe_window')}
            onFind={onFindDiscovery}
            lang={lang}
            className="absolute right-8 top-6 z-20"
          />
          <div className="absolute bottom-6 left-6 right-6 max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#f3dfb3]">
              {lang === 'ru' ? 'Локация 05 · Тёплый уголок' : 'Location 05 · Warm corner'}
            </p>
            <h1 className="font-display mt-1 text-3xl font-medium text-[#f7f3eb] sm:text-5xl">
              {lang === 'ru' ? 'Шоколадное кафе' : 'The Chocolate Café'}
            </h1>
            <p className="font-display mt-2 text-lg italic text-[#f0e4d2] sm:text-xl">
              {lang === 'ru'
                ? '«Пусть в твоей жизни будет побольше тёплых вечеров, вкусного шоколада и приятных неожиданностей.»'
                : '“May your life hold more warm evenings, delicious chocolate, and pleasant surprises.”'}
            </p>
          </div>
        </div>
      </div>

      {/* Virtual Hot Chocolate Creator */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-8 lg:col-span-5">
          <svg viewBox="0 0 240 240" className="h-60 w-60" aria-label={lang === 'ru' ? 'Твоя чашка какао' : 'Your hot chocolate mug'}>
            {/* Animated Steam */}
            <path d="M92 64 Q86 46 96 30" fill="none" stroke="#f3dfb3" strokeWidth="3" strokeLinecap="round" className="animate-steam" opacity="0.55" />
            <path d="M118 58 Q126 38 114 22" fill="none" stroke="#f3dfb3" strokeWidth="3" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '-1s' }} opacity="0.55" />
            <path d="M144 66 Q138 48 148 32" fill="none" stroke="#f3dfb3" strokeWidth="3" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '-1.9s' }} opacity="0.55" />

            {/* Saucer */}
            <ellipse cx="120" cy="196" rx="76" ry="14" fill="#d4c7b4" opacity="0.55" />

            {/* Handle */}
            <path d="M174 114 C208 114, 208 164, 170 166" fill="none" stroke={mugColor} strokeWidth="14" strokeLinecap="round" />

            {/* Mug Body */}
            <path d="M64 96 L176 96 L166 184 Q120 200 74 184 Z" fill={mugColor} stroke="rgba(40,30,20,0.18)" strokeWidth="2" />
            {/* Gold rim ornament */}
            <path d="M72 138 Q120 152 168 138" fill="none" stroke="#c9a259" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.7" />

            {/* Liquid Inside */}
            <ellipse cx="120" cy="96" rx="56" ry="15" fill={chocolate} />

            {/* Whipped Cream */}
            {cream && (
              <g>
                <ellipse cx="120" cy="88" rx="46" ry="16" fill="#fffaf2" />
                <ellipse cx="120" cy="76" rx="33" ry="13" fill="#fffaf2" />
                <ellipse cx="120" cy="65" rx="18" ry="10" fill="#fffdf9" />
              </g>
            )}

            {/* Marshmallows */}
            {Array.from({ length: marshmallows }).map((_, i) => (
              <rect
                key={i}
                x={86 + (i % 4) * 18}
                y={cream ? 74 + Math.floor(i / 4) * 8 : 85 + (i % 2) * 5}
                width="14"
                height="10"
                rx="3"
                fill="#fff9f0"
                stroke="#e6d7c3"
                strokeWidth="1"
              />
            ))}

            {/* Toppings */}
            {topping === 'cinnamon' && (
              <rect x="142" y="54" width="10" height="46" rx="3" transform="rotate(24 147 77)" fill="#8c5432" />
            )}
            {topping === 'stars' && (
              <g fill="#e2c27d">
                <circle cx="102" cy="70" r="3" />
                <circle cx="124" cy="62" r="3.5" />
                <circle cx="140" cy="74" r="2.8" />
                <circle cx="114" cy="78" r="2.5" />
              </g>
            )}
            {topping === 'orange' && (
              <circle cx="150" cy="84" r="14" fill="#f3a653" stroke="#fff3dc" strokeWidth="2.5" />
            )}
            {topping === 'mint' && (
              <g>
                <ellipse cx="136" cy="74" rx="12" ry="6" transform="rotate(-24 136 74)" fill="#6ea57b" />
                <ellipse cx="124" cy="72" rx="10" ry="5" transform="rotate(22 124 72)" fill="#8ac297" />
              </g>
            )}
          </svg>

          {served && (
            <p className="font-display mt-3 text-center text-lg italic text-[var(--accent-gold)]">
              {lang === 'ru' ? 'Подано! Пусть каждый глоток согревает.' : 'Served warm! Enjoy every cozy sip.'}
            </p>
          )}
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Собери свой горячий шоколад' : 'Craft your hot chocolate'}
          </h2>

          <div className="mt-6 space-y-5">
            <div>
              <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                {lang === 'ru' ? 'Кружка' : 'Mug'}
              </p>
              <div className="flex flex-wrap gap-2">
                {mugs.map((m) => (
                  <button
                    key={m.color}
                    type="button"
                    onClick={() => setMugColor(m.color)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium ${
                      mugColor === m.color
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: m.color }} />
                    <span>{lang === 'ru' ? m.ru : m.en}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                {lang === 'ru' ? 'Шоколад' : 'Chocolate base'}
              </p>
              <div className="flex flex-wrap gap-2">
                {chocolates.map((c) => (
                  <button
                    key={c.color}
                    type="button"
                    onClick={() => setChocolate(c.color)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium ${
                      chocolate === c.color
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: c.color }} />
                    <span>{lang === 'ru' ? c.ru : c.en}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                  <span>{lang === 'ru' ? 'Зефирки' : 'Marshmallows'}</span>
                  <span className="tabular-nums">{marshmallows}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={marshmallows}
                  onChange={(e) => setMarshmallows(Number(e.target.value))}
                  className="w-full accent-[#e2c27d]"
                />
              </div>
              <label className="flex cursor-pointer items-center gap-2.5 self-end pb-1 text-sm text-[var(--text-primary)]">
                <input
                  type="checkbox"
                  checked={cream}
                  onChange={(e) => setCream(e.target.checked)}
                  className="accent-[#e2c27d]"
                />
                <span>{lang === 'ru' ? 'Облако взбитых сливок' : 'Whipped cream cloud'}</span>
              </label>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                {lang === 'ru' ? 'Украшение' : 'Decoration'}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['cinnamon', 'stars', 'orange', 'mint'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopping(t)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium ${
                      topping === t
                        ? 'bg-[var(--accent-gold)] text-[#111524]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {lang === 'ru'
                      ? { cinnamon: 'Палочка корицы', stars: 'Золотые звёздочки', orange: 'Долька апельсина', mint: 'Веточка мяты' }[t]
                      : { cinnamon: 'Cinnamon stick', stars: 'Gold sugar stars', orange: 'Orange slice', mint: 'Mint sprig' }[t]}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                audioEngine.playChime('gift', state.soundEnabled);
                setServed(true);
                onFindDiscovery('cafe_first_cocoa');
              }}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90"
            >
              {served ? <Check className="h-4 w-4" /> : <Coffee className="h-4 w-4" />}
              <span>{lang === 'ru' ? 'Приготовить чашку' : 'Serve hot chocolate'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Six Original Winter Recipes */}
      <section className="mt-14">
        <h2 className="font-display mb-6 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
          {lang === 'ru' ? 'Шесть зимних рецептов' : 'Six Winter Recipes'}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WINTER_RECIPES.map((rec) => (
            <article key={rec.id} className="surface-card flex flex-col overflow-hidden rounded-2xl">
              <div
                className="flex h-28 items-end p-5"
                style={{ background: `linear-gradient(135deg, ${rec.palette[0]}, ${rec.palette[1]})` }}
              >
                <span className="text-xs font-medium text-white/90">{rec.time[lang]}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                  {rec.name[lang]}
                </h3>
                <ul className="mt-3 space-y-1 text-xs text-[var(--text-muted)]">
                  {rec.ingredients.map((ing, i) => (
                    <li key={i}>· {ing[lang]}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {rec.steps[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
