import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, SlidersHorizontal, Menu, X } from 'lucide-react';
import { Language, ViewId } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface HeaderNavProps {
  currentView: ViewId;
  lang: Language;
  onNavigate: (view: ViewId) => void;
  onOpenExtras: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentView,
  lang,
  onNavigate,
  onOpenExtras,
}) => {
  const [isPlaying, setIsPlaying] = useState(audioEngine.getState().isPlaying);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    return audioEngine.subscribe(() => {
      setIsPlaying(audioEngine.getState().isPlaying);
    });
  }, []);

  const navItems: { id: ViewId; ru: string; en: string }[] = [
    { id: 'village', ru: 'Деревня', en: 'Village' },
    { id: 'doors2027', ru: '12 дверей', en: '12 Doors' },
    { id: 'games', ru: 'Игры', en: 'Mini-Games' },
    { id: 'library', ru: 'Библиотека', en: 'Library' },
    { id: 'gifts', ru: 'Подарки', en: 'Gifts' },
  ];

  const handleNav = (id: ViewId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('village')}
          className="font-display cursor-pointer text-xl font-semibold tracking-wide text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-2xl"
        >
          {lang === 'ru' ? 'Для Алисы' : 'For Alisa'}
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[var(--accent-gold)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'ru' ? item.ru : item.en}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Controls & Discoveries drawer + compact audio toggle on desktop) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => audioEngine.togglePlay()}
            aria-label={isPlaying ? (lang === 'ru' ? 'Пауза музыки' : 'Pause music') : lang === 'ru' ? 'Включить музыку' : 'Play music'}
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:inline-flex"
          >
            {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenExtras}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold-soft)] px-4 text-xs font-semibold text-[var(--accent-gold)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{lang === 'ru' ? 'Шкатулка' : 'Journal'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={lang === 'ru' ? 'Меню' : 'Menu'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 md:hidden">
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 ${
                  currentView === item.id
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {lang === 'ru' ? item.ru : item.en}
              </button>
            ))}
            <button
              type="button"
              onClick={() => audioEngine.togglePlay()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-secondary)]"
            >
              {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span>{lang === 'ru' ? (isPlaying ? 'Пауза' : 'Музыка') : isPlaying ? 'Pause' : 'Music'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
