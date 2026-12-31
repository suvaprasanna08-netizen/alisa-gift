import React, { useEffect, useState } from 'react';
import { ArrowLeft, Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { CINEMA_STORIES, CinemaStory } from '../../data/contentData';
import { Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface ChristmasCinemaProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onWatchStory: (id: string) => void;
  onFindDiscovery: (id: string) => void;
}

const StoryCanvasSVG: React.FC<{ story: CinemaStory; sceneIndex: number }> = ({ story, sceneIndex }) => {
  const [c1, c2, accent] = story.palette;
  return (
    <svg viewBox="0 0 800 380" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`cin-${story.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="800" height="380" fill={`url(#cin-${story.id})`} />

      {/* Distant stars */}
      {Array.from({ length: 28 }).map((_, i) => (
        <circle
          key={i}
          cx={(i * 97 + sceneIndex * 23) % 780 + 10}
          cy={(i * 53 + sceneIndex * 11) % 210 + 14}
          r={i % 4 === 0 ? 2.6 : 1.4}
          fill={i % 5 === 0 ? accent : '#f6f8ff'}
          opacity={0.45 + (i % 5) * 0.11}
        />
      ))}

      {/* Moon / Central light */}
      <circle
        cx={160 + sceneIndex * 115}
        cy={115 - (sceneIndex === 2 ? 22 : 0)}
        r={story.motif === 'star' ? 28 : 42}
        fill={accent}
        opacity="0.22"
      />
      <circle
        cx={160 + sceneIndex * 115}
        cy={115 - (sceneIndex === 2 ? 22 : 0)}
        r={story.motif === 'star' ? 14 : 24}
        fill={accent}
        opacity="0.9"
      />

      {/* Rolling snowy hills */}
      <path d="M0 300 Q200 245 420 295 T800 278 L800 380 L0 380 Z" fill="#0d1832" opacity="0.72" />
      <path d="M0 330 Q260 280 540 332 T800 315 L800 380 L0 380 Z" fill="#dce6f4" opacity="0.18" />

      {/* Motif-specific storybook focal illustration */}
      {story.motif === 'star' && (
        <g transform={`translate(${240 + sceneIndex * 80}, ${205 - sceneIndex * 24})`}>
          <path
            d="M0 -28 L8 -8 L29 -8 L12 5 L18 25 L0 12 L-18 25 L-12 5 L-29 -8 L-8 -8 Z"
            fill={accent}
          />
          <circle cx="0" cy="0" r="46" fill={accent} opacity="0.16" />
        </g>
      )}

      {story.motif === 'forest' && (
        <g>
          {[140, 260, 400, 560, 680].map((px, i) => (
            <g key={px} transform={`translate(${px}, ${295 - (i % 2) * 18})`}>
              <polygon points="0,-95 -36,0 36,0" fill="#173342" />
              <polygon points="0,-135 -28,-48 28,-48" fill="#1d4050" />
              <circle cx="0" cy="-140" r="4" fill={accent} opacity={sceneIndex >= 2 ? 0.95 : 0.35} />
            </g>
          ))}
        </g>
      )}

      {story.motif === 'train' && (
        <g transform={`translate(${80 + sceneIndex * 110}, 248)`}>
          <rect x="0" y="18" width="120" height="44" rx="8" fill="#2a1d35" stroke={accent} strokeWidth="2" />
          <rect x="132" y="24" width="90" height="38" rx="6" fill="#2a1d35" stroke={accent} strokeWidth="2" />
          <rect x="20" y="28" width="22" height="16" rx="2" fill={accent} opacity="0.9" />
          <rect x="52" y="28" width="22" height="16" rx="2" fill={accent} opacity="0.9" />
          <rect x="84" y="28" width="22" height="16" rx="2" fill={accent} opacity="0.9" />
          <rect x="148" y="32" width="24" height="14" rx="2" fill={accent} opacity="0.8" />
          <rect x="182" y="32" width="24" height="14" rx="2" fill={accent} opacity="0.8" />
          <circle cx="28" cy="64" r="10" fill={accent} opacity="0.8" />
          <circle cx="92" cy="64" r="10" fill={accent} opacity="0.8" />
          <circle cx="154" cy="64" r="9" fill={accent} opacity="0.8" />
          <circle cx="202" cy="64" r="9" fill={accent} opacity="0.8" />
          {/* Puff of glowing steam */}
          <circle cx="12" cy="0" r="10" fill="#fffaf0" opacity="0.32" />
          <circle cx="-12" cy="-14" r="14" fill="#fffaf0" opacity="0.22" />
        </g>
      )}

      {story.motif === 'snowflake' && (
        <g transform={`translate(${180 + sceneIndex * 110}, ${145 + (sceneIndex % 2) * 32}) rotate(${sceneIndex * 24})`}>
          {[0, 60, 120, 180, 240, 300].map((ang) => (
            <g key={ang} transform={`rotate(${ang})`}>
              <line x1="0" y1="0" x2="0" y2="-46" stroke="#f2f7ff" strokeWidth="4" strokeLinecap="round" />
              <line x1="0" y1="-22" x2="-12" y2="-32" stroke="#f2f7ff" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="-22" x2="12" y2="-32" stroke="#f2f7ff" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}

      {story.motif === 'miracle' && (
        <g>
          <path
            d={`M0 165 Q200 ${70 + sceneIndex * 12} 420 155 T800 120 L800 220 Q560 190 360 225 T0 205 Z`}
            fill={accent}
            opacity="0.28"
          />
          <circle cx="400" cy="240" r={45 + sceneIndex * 12} fill={accent} opacity="0.16" />
          <polygon points="400,155 442,275 358,275" fill="#17243f" />
          <circle cx="400" cy="148" r="11" fill={accent} />
        </g>
      )}
    </svg>
  );
};

export const ChristmasCinema: React.FC<ChristmasCinemaProps> = ({
  state,
  lang,
  onBack,
  onWatchStory,
  onFindDiscovery,
}) => {
  const [activeStory, setActiveStory] = useState<CinemaStory>(CINEMA_STORIES[0]);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => {
        if (prev >= activeStory.scenes.length - 1) {
          setIsPlaying(false);
          onWatchStory(activeStory.id);
          return prev;
        }
        return prev + 1;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeStory, onWatchStory]);

  const selectStory = (story: CinemaStory) => {
    audioEngine.playChime('soft', state.soundEnabled);
    setActiveStory(story);
    setSceneIdx(0);
    setIsPlaying(true);
    onWatchStory(story.id);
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

      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
            {lang === 'ru' ? 'Локация 06 · Тёплый кинозал' : 'Location 06 · Screening Room'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Рождественский кинотеатр' : 'The Christmas Cinema'}
          </h1>
        </div>
        <span className="text-xs text-[var(--text-muted)] tabular-nums">
          {lang === 'ru'
            ? `Просмотрено историй: ${state.watchedStories.length} / ${CINEMA_STORIES.length}`
            : `Stories watched: ${state.watchedStories.length} / ${CINEMA_STORIES.length}`}
        </span>
      </div>

      {/* Main Screening Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#080d1e] shadow-2xl">
        <div className="relative aspect-[16/8.2] min-h-[260px] w-full overflow-hidden">
          <div key={`${activeStory.id}-${sceneIdx}`} className="animate-fade-in-up h-full w-full">
            <StoryCanvasSVG story={activeStory} sceneIndex={sceneIdx} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/92 via-transparent to-[#050814]/35" />

          <HiddenStar
            id="star_cinema_screen"
            found={state.discoveries.includes('star_cinema_screen')}
            onFind={onFindDiscovery}
            lang={lang}
            className="absolute right-5 top-5 z-20"
          />

          <div className="absolute bottom-5 left-5 right-5 z-10 sm:bottom-8 sm:left-8 sm:right-8">
            <p className="text-xs font-medium tracking-widest text-[#f3dfb3]">
              {activeStory.title[lang]} · {lang === 'ru' ? `Сцена ${sceneIdx + 1} из ${activeStory.scenes.length}` : `Scene ${sceneIdx + 1} of ${activeStory.scenes.length}`}
            </p>
            <p className="font-display mt-2 max-w-3xl text-xl leading-snug text-[#f7f3eb] sm:text-3xl">
              {activeStory.scenes[sceneIdx].caption[lang]}
            </p>
          </div>
        </div>

        {/* Playback Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dce6f4]/12 bg-[#0b1227] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (sceneIdx >= activeStory.scenes.length - 1 && !isPlaying) {
                  setSceneIdx(0);
                  setIsPlaying(true);
                } else {
                  setIsPlaying((p) => !p);
                }
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#e2c27d] px-5 text-xs font-semibold text-[#111524] transition-opacity hover:opacity-90"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? (lang === 'ru' ? 'Пауза' : 'Pause') : lang === 'ru' ? 'Смотреть' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSceneIdx(0);
                setIsPlaying(true);
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#dce6f4]/20 px-4 text-xs text-[#dce6f4] hover:border-[#e2c27d]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'ru' ? 'Сначала' : 'Replay'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSceneIdx((p) => Math.max(0, p - 1))}
              disabled={sceneIdx === 0}
              aria-label={lang === 'ru' ? 'Предыдущая сцена' : 'Previous scene'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#dce6f4]/20 text-[#dce6f4] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {activeStory.scenes.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSceneIdx(i)}
                  aria-label={`Scene ${i + 1}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    sceneIdx === i ? 'w-7 bg-[#e2c27d]' : 'w-2 bg-[#dce6f4]/30 hover:bg-[#dce6f4]/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSceneIdx((p) => Math.min(activeStory.scenes.length - 1, p + 1))}
              disabled={sceneIdx >= activeStory.scenes.length - 1}
              aria-label={lang === 'ru' ? 'Следующая сцена' : 'Next scene'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#dce6f4]/20 text-[#dce6f4] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Film Repertoire List */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CINEMA_STORIES.map((story, idx) => {
          const active = story.id === activeStory.id;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => selectStory(story)}
              className={`surface-card flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                active ? 'border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]' : 'hover:-translate-y-0.5'
              }`}
            >
              <span className="text-xs text-[var(--accent-gold)] tabular-nums">
                0{idx + 1} · {story.duration[lang]}
              </span>
              <h3 className="font-display mt-3 text-xl font-medium leading-tight text-[var(--text-primary)]">
                {story.title[lang]}
              </h3>
            </button>
          );
        })}
      </div>
    </div>
  );
};
