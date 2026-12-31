import React, { useState } from 'react';
import {
  MapPin,
  Lock,
  Unlock,
  KeyRound,
  ArrowRight,
  Compass,
  Gamepad2,
  DoorOpen,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { GENERATED_ASSETS } from '../data/assets';
import { VILLAGE_LOCATIONS } from '../data/contentData';
import { Language, UniverseState, ViewId } from '../types/universe';
import { HiddenStar } from './HiddenStar';

interface VillageHubProps {
  state: UniverseState;
  lang: Language;
  onNavigate: (view: ViewId) => void;
  onFindDiscovery: (id: string) => void;
  onFindKey: () => void;
}

export const VillageHub: React.FC<VillageHubProps> = ({
  state,
  lang,
  onNavigate,
  onFindDiscovery,
  onFindKey,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hoveredLoc, setHoveredLoc] = useState<string | null>(null);

  const visitedCount = VILLAGE_LOCATIONS.filter((l) => state.visitedLocations.includes(l.id)).length;
  const finaleUnlocked = visitedCount >= 5 || state.discoveries.length >= 8;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -10, y: ny * -8 });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      {/* Quiet Editorial Intro */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Интерактивная карта зимнего мира' : 'Interactive winter world map'}
          </p>
          <h1 className="font-display mt-1 text-balance text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Рождественская деревня' : 'The Christmas Village'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] tabular-nums">
          <span>
            {lang === 'ru'
              ? `Мест открыто: ${visitedCount} / 10`
              : `Locations visited: ${visitedCount} / 10`}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'ru'
              ? `Находок: ${state.discoveries.length} / 24`
              : `Discoveries: ${state.discoveries.length} / 24`}
          </span>
        </div>
      </div>

      {/* Panoramic Interactive Village Scene */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1124] shadow-2xl sm:aspect-[16/9]"
      >
        <img
          src={GENERATED_ASSETS.village}
          alt={lang === 'ru' ? 'Панорама рождественской деревни' : 'Christmas village panorama'}
          referrerPolicy="no-referrer"
          style={{
            transform: `scale(1.06) translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out"
        />

        {/* Soft contrast scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-[#050814]/10 to-[#050814]/35" />

        {/* Subtle hidden clickable stars */}
        <HiddenStar
          id="star_village_bridge"
          found={state.discoveries.includes('star_village_bridge')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute z-20"
          style={{ left: '47%', top: '81%' }}
        />
        <HiddenStar
          id="star_village_peak"
          found={state.discoveries.includes('star_village_peak')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute z-20"
          style={{ left: '25%', top: '16%' }}
        />
        <HiddenStar
          id="star_village_pine"
          found={state.discoveries.includes('star_village_pine')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute z-20"
          style={{ left: '91%', top: '69%' }}
        />

        {/* Hidden Golden Key shimmering near the snowy pine bridge */}
        {!state.secretKeyFound && (
          <button
            type="button"
            onClick={onFindKey}
            title={lang === 'ru' ? 'Что-то золотое блестит в снегу...' : 'Something golden glints in the snow...'}
            aria-label={lang === 'ru' ? 'Поднять золотой ключ' : 'Pick up the golden key'}
            style={{ left: '61%', top: '85%' }}
            className="animate-twinkle absolute z-20 inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#e2c27d]/25 text-[#f3dfb3] shadow-[0_0_24px_rgba(226,194,125,0.8)] transition-transform hover:scale-125"
          >
            <KeyRound className="h-4 w-4" />
          </button>
        )}

        {/* 10 Interactive Village Landmark Pins */}
        {VILLAGE_LOCATIONS.map((loc) => {
          const visited = state.visitedLocations.includes(loc.id);
          const isHovered = hoveredLoc === loc.id;
          return (
            <div
              key={loc.id}
              style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              onMouseEnter={() => setHoveredLoc(loc.id)}
              onMouseLeave={() => setHoveredLoc(null)}
            >
              <button
                type="button"
                onClick={() => onNavigate(loc.id)}
                className="group flex cursor-pointer items-center gap-2 rounded-full border border-[#f6f4ef]/35 bg-[#090f22]/78 px-2.5 py-1.5 text-left text-xs font-medium text-[#f7f3eb] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#e2c27d] hover:bg-[#101933]/92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2c27d] sm:px-3.5 sm:py-2"
              >
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-[#111524]"
                  style={{ backgroundColor: loc.accent }}
                >
                  {visited ? <CheckCircle2 className="h-3.5 w-3.5" /> : loc.num}
                </span>
                <span className="hidden whitespace-nowrap lg:inline">{loc.name[lang]}</span>
                <span className="sr-only lg:hidden">{loc.name[lang]}</span>
              </button>

              {isHovered && (
                <div className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden w-56 -translate-x-1/2 rounded-xl border border-[#dce6f4]/20 bg-[#090f22]/94 p-3 text-left shadow-2xl backdrop-blur-xl sm:block">
                  <p className="font-display text-base font-semibold text-[#f3dfb3]">{loc.name[lang]}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#cfd8ea]">{loc.subtitle[lang]}</p>
                </div>
              )}
            </div>
          );
        })}

        {/* Quiet bottom caption inside panorama */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs text-[#e5ecf8]/85 sm:bottom-5 sm:left-6 sm:right-6">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-[#f3dfb3]" />
            {lang === 'ru'
              ? 'Выбери любое место — путешествовать можно в свободном порядке'
              : 'Choose any landmark — explore freely in any order'}
          </span>
        </div>
      </div>

      {/* Special Wing Shortcuts (12 Doors of 2027, 6 Mini-Games, Secret Letter, Final Sanctuary) */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('doors2027')}
          className="surface-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
        >
          <div>
            <DoorOpen className="h-6 w-6 text-[var(--accent-gold)]" />
            <h2 className="font-display mt-4 text-2xl font-medium text-[var(--text-primary)]">
              {lang === 'ru' ? '12 дверей в 2027 год' : '12 Doors to 2027'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {lang === 'ru'
                ? 'Все месяцы открыты: послание, интерактив и сувенир за каждой дверью.'
                : 'Every month unlocked: a message, activity, and keepsake behind each door.'}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs font-medium text-[var(--accent-gold)]">
            <span className="tabular-nums">{state.openedDoors2027.length} / 12</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('games')}
          className="surface-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
        >
          <div>
            <Gamepad2 className="h-6 w-6 text-[var(--accent-gold)]" />
            <h2 className="font-display mt-4 text-2xl font-medium text-[var(--text-primary)]">
              {lang === 'ru' ? '6 зимних мини-игр' : '6 Winter Mini-Games'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {lang === 'ru'
                ? 'Лови звёзды, собирай пазл, соединяй созвездия и лепи снеговика.'
                : 'Catch stars, solve a puzzle, connect constellations, and build a snowman.'}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs font-medium text-[var(--accent-gold)]">
            <span>{lang === 'ru' ? 'Играть' : 'Play now'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            if (state.secretKeyFound) {
              onNavigate('secretLetter');
            } else {
              onNavigate('gifts');
            }
          }}
          className="surface-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
        >
          <div>
            {state.secretKeyFound ? (
              <Unlock className="h-6 w-6 text-[var(--accent-gold)]" />
            ) : (
              <Lock className="h-6 w-6 text-[var(--text-muted)]" />
            )}
            <h2 className="font-display mt-4 text-2xl font-medium text-[var(--text-primary)]">
              {lang === 'ru' ? 'Тайное письмо' : 'Secret Letter'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {state.secretKeyFound
                ? lang === 'ru'
                  ? 'Золотой ключ найден — дверь в личную комнату открыта.'
                  : 'The golden key is found — the hidden room is unlocked.'
                : lang === 'ru'
                ? 'Отыщи золотой ключ в снегу деревни или в Доме подарков (№11).'
                : 'Find the golden key in the village snow or Gift House (#11).'}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs font-medium text-[var(--accent-gold)]">
            <span>
              {state.secretKeyFound
                ? lang === 'ru'
                  ? 'Открыть комнату'
                  : 'Open room'
                : lang === 'ru'
                ? 'Найти ключ'
                : 'Find the key'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            if (finaleUnlocked) onNavigate('finale');
          }}
          disabled={!finaleUnlocked}
          className={`surface-card group flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 ${
            finaleUnlocked
              ? 'cursor-pointer border-[var(--accent-gold)]/50 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]'
              : 'cursor-not-allowed opacity-75'
          }`}
        >
          <div>
            <Sparkles className={`h-6 w-6 ${finaleUnlocked ? 'text-[var(--accent-gold)]' : 'text-[var(--text-muted)]'}`} />
            <h2 className="font-display mt-4 text-2xl font-medium text-[var(--text-primary)]">
              {lang === 'ru' ? 'Место, которого нет на карте' : 'Not on Any Map'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {finaleUnlocked
                ? lang === 'ru'
                  ? 'Секретный остров над звёздами готов принять тебя.'
                  : 'The celestial island above the stars is open.'
                : lang === 'ru'
                ? `Открой ${Math.max(0, 5 - visitedCount)} локаций или найди больше звёзд, чтобы проявить дорогу.`
                : `Visit ${Math.max(0, 5 - visitedCount)} more locations or find more stars to reveal the path.`}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs font-medium text-[var(--accent-gold)]">
            <span className="tabular-nums">
              {finaleUnlocked
                ? lang === 'ru'
                  ? 'Войти в финал'
                  : 'Enter finale'
                : `${visitedCount}/5`}
            </span>
            {finaleUnlocked && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
          </div>
        </button>
      </div>

      {/* Curated Directory of All 10 Village Locations (accessible on every device & screen size) */}
      <section className="mt-14">
        <div className="mb-6 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
            {lang === 'ru' ? 'Десять уголков деревни' : 'Ten Corners of the Village'}
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            {lang === 'ru' ? 'Полный путеводитель' : 'Full directory'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
          {VILLAGE_LOCATIONS.map((loc) => {
            const visited = state.visitedLocations.includes(loc.id);
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onNavigate(loc.id)}
                className="group flex cursor-pointer items-start justify-between gap-4 border-b border-[var(--border-subtle)] py-4 text-left transition-colors hover:border-[var(--accent-gold)]"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display mt-0.5 text-lg font-medium text-[var(--accent-gold)] tabular-nums">
                    {loc.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)]">
                      {loc.name[lang]}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">{loc.subtitle[lang]}</p>
                  </div>
                </div>
                <span className="mt-1.5 inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  {visited ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                      <span>{lang === 'ru' ? 'Открыто' : 'Visited'}</span>
                    </>
                  ) : (
                    <MapPin className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
