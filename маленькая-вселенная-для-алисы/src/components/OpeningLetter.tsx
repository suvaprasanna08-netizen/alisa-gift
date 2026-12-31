import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, ArrowRight, Globe } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/assets';
import { INTRO_TEXT } from '../data/contentData';
import { Language } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface OpeningLetterProps {
  lang: Language;
  onToggleLang: () => void;
  onEnterUniverse: () => void;
  soundEnabled: boolean;
}

export const OpeningLetter: React.FC<OpeningLetterProps> = ({
  lang,
  onToggleLang,
  onEnterUniverse,
  soundEnabled,
}) => {
  const [stage, setStage] = useState<'dark' | 'envelope' | 'opening' | 'letter'>('dark');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setStage('envelope'), 650);
    const unsub = audioEngine.subscribe(() => {
      setIsMusicPlaying(audioEngine.getState().isPlaying);
    });
    setIsMusicPlaying(audioEngine.getState().isPlaying);
    return () => {
      window.clearTimeout(t);
      unsub();
    };
  }, []);

  const handleOpenEnvelope = () => {
    audioEngine.playChime('gift', soundEnabled);
    setStage('opening');
    window.setTimeout(() => setStage('letter'), 720);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      audioEngine.pause();
    } else {
      audioEngine.playTrack('fireplace_lullaby');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#040711] px-5 py-12 text-[#f6f4ef]">
      {/* Gradually revealed winter panorama */}
      <div
        className={`pointer-events-none fixed inset-0 transition-opacity duration-[1800ms] ease-out ${
          stage === 'dark' ? 'opacity-0' : stage === 'envelope' ? 'opacity-30' : 'opacity-60'
        }`}
      >
        <img
          src={GENERATED_ASSETS.village}
          alt={lang === 'ru' ? 'Волшебная зимняя деревня' : 'Magical winter village'}
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.03] object-cover object-center transition-transform duration-[2600ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040711]/85 via-[#070b1a]/55 to-[#040711]/92" />
      </div>

      {/* Subtle top-right language & music controls */}
      <div className="fixed right-5 top-5 z-30 flex items-center gap-2">
        {stage !== 'dark' && (
          <button
            type="button"
            onClick={handleToggleMusic}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#dce6f4]/20 bg-[#0b1124]/70 px-4 text-xs font-medium text-[#f3dfb3] backdrop-blur-md transition-colors hover:border-[#e2c27d]/50 hover:bg-[#131c36]/85 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMusicPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span>{lang === 'ru' ? (isMusicPlaying ? 'Пианино вкл.' : 'Включить музыку') : isMusicPlaying ? 'Piano On' : 'Play Music'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onToggleLang}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#dce6f4]/20 bg-[#0b1124]/70 px-3.5 text-xs font-medium text-[#dce6f4] backdrop-blur-md transition-colors hover:border-[#e2c27d]/45 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{lang === 'ru' ? 'EN' : 'RU'}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-2xl text-center">
        {stage === 'dark' || stage === 'envelope' || stage === 'opening' ? (
          <div
            className={`flex flex-col items-center transition-all duration-700 ${
              stage === 'dark' ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            {/* Glowing Floating Envelope SVG */}
            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === 'opening'}
              aria-label={INTRO_TEXT.openButton[lang]}
              className={`group relative mb-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2c27d] ${
                stage === 'opening' ? 'scale-105 opacity-0 transition-all duration-700' : 'animate-float-slow'
              }`}
            >
              <div className="absolute -inset-6 rounded-full bg-[#e2c27d]/15 blur-2xl transition-opacity duration-500 group-hover:bg-[#e2c27d]/25" />
              <svg
                viewBox="0 0 280 190"
                className="animate-shimmer-glow relative h-44 w-64 sm:h-52 sm:w-76"
                fill="none"
              >
                {/* Envelope body */}
                <rect
                  x="16"
                  y="28"
                  width="248"
                  height="144"
                  rx="10"
                  fill="url(#envBody)"
                  stroke="#e2c27d"
                  strokeWidth="1.5"
                />
                {/* Bottom folds */}
                <path d="M16 168L140 94L264 168" stroke="#c9a259" strokeOpacity="0.45" strokeWidth="1.2" />
                <path d="M16 32L140 112L264 32" fill="url(#envFlap)" stroke="#e2c27d" strokeWidth="1.2" />
                {/* Subtle golden seal */}
                <circle cx="140" cy="106" r="22" fill="url(#waxSeal)" stroke="#f6e7c3" strokeWidth="1.2" />
                {/* Star engraved inside wax seal */}
                <path
                  d="M140 93L143.4 102.2L153 102.6L145.4 108.5L148 117.6L140 112.4L132 117.6L134.6 108.5L127 102.6L136.6 102.2L140 93Z"
                  fill="#493112"
                />
                {/* Corner filigree sparkles */}
                <path d="M36 50L38 44L40 50L46 52L40 54L38 60L36 54L30 52L36 50Z" fill="#f3dfb3" opacity="0.7" />
                <path d="M238 148L239.5 144L241 148L245 149.5L241 151L239.5 155L238 151L234 149.5L238 148Z" fill="#d5ccf0" opacity="0.7" />
                <defs>
                  <linearGradient id="envBody" x1="16" y1="28" x2="264" y2="172" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#faf4e8" />
                    <stop offset="1" stopColor="#e8dcc8" />
                  </linearGradient>
                  <linearGradient id="envFlap" x1="140" y1="32" x2="140" y2="112" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fffaf0" />
                    <stop offset="1" stopColor="#dfd0b6" />
                  </linearGradient>
                  <radialGradient id="waxSeal" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(134 99) rotate(45) scale(34)">
                    <stop stopColor="#f5dfa6" />
                    <stop offset="0.6" stopColor="#cfa352" />
                    <stop offset="1" stopColor="#9d7226" />
                  </radialGradient>
                </defs>
              </svg>
            </button>

            <h1 className="font-display text-balance text-3xl font-medium tracking-wide text-[#f7f2e8] sm:text-5xl leading-[1.15]">
              {INTRO_TEXT.eyebrow[lang]}
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#cfd8ea] sm:text-lg">
              {INTRO_TEXT.subline[lang]}
            </p>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === 'opening'}
              className="mt-10 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#f3dfb3]/60 bg-[#e2c27d] px-8 text-sm font-semibold text-[#111626] shadow-[0_10px_40px_rgba(226,194,125,0.28)] transition-all duration-200 hover:bg-[#f3dfb3] hover:shadow-[0_12px_48px_rgba(226,194,125,0.42)] whitespace-nowrap shrink-0"
            >
              <span>{INTRO_TEXT.openButton[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="animate-fade-in-up mx-auto max-w-xl rounded-2xl border border-[#e2c27d]/30 bg-[#faf6ee]/95 px-7 py-9 text-left text-[#232032] shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:px-12 sm:py-12">
            {/* Subtle top ornament */}
            <div className="mb-6 flex items-center justify-center gap-4 text-[#9a7028]">
              <span className="h-px w-12 bg-[#c9a259]/45" />
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 2L14.2 8.8L21 12L14.2 15.2L12 22L9.8 15.2L3 12L9.8 8.8L12 2Z" />
              </svg>
              <span className="h-px w-12 bg-[#c9a259]/45" />
            </div>

            <div className="font-hand space-y-4 whitespace-pre-line text-xl leading-[1.68] text-[#282438] sm:text-2xl">
              {INTRO_TEXT.letter[lang]}
            </div>

            <div className="mt-9 flex flex-col items-center gap-4 border-t border-[#c9a259]/25 pt-7 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={handleToggleMusic}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#9a7028]/30 px-4 text-xs font-medium text-[#6f5220] transition-colors hover:bg-[#9a7028]/10 whitespace-nowrap shrink-0"
              >
                {isMusicPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span>
                  {lang === 'ru'
                    ? isMusicPlaying
                      ? 'Пауза музыки'
                      : 'Включить пианино'
                    : isMusicPlaying
                    ? 'Pause piano'
                    : 'Enable piano'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playChime('sparkle', soundEnabled);
                  onEnterUniverse();
                }}
                className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#151d36] px-7 text-sm font-medium text-[#f7f2e8] transition-all duration-200 hover:bg-[#232f54] whitespace-nowrap shrink-0"
              >
                <span>{INTRO_TEXT.enterButton[lang]}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
