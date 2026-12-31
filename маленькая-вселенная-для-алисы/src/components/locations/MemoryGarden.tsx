import React, { useState } from 'react';
import { ArrowLeft, Trash2, Flame } from 'lucide-react';
import { LanternItem, LanternKind, Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface MemoryGardenProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onAddLantern: (lantern: LanternItem) => void;
  onDeleteLantern: (id: string) => void;
  onFindDiscovery: (id: string) => void;
}

const KIND_LABELS: Record<LanternKind, { ru: string; en: string; color: string }> = {
  enjoyed: { ru: 'Что понравилось', en: 'Something enjoyed', color: '#e2c27d' },
  experience: { ru: 'Что хочу попробовать', en: 'Want to experience', color: '#a9e2d2' },
  remember: { ru: 'Что запомнить', en: 'Want to remember', color: '#d5ccf0' },
  hope2027: { ru: 'Мечта на 2027', en: 'Hope for 2027', color: '#ecc7d2' },
};

export const MemoryGarden: React.FC<MemoryGardenProps> = ({
  state,
  lang,
  onBack,
  onAddLantern,
  onDeleteLantern,
  onFindDiscovery,
}) => {
  const [kind, setKind] = useState<LanternKind>('hope2027');
  const [text, setText] = useState('');
  const [selected, setSelected] = useState<LanternItem | null>(state.lanterns[0] ?? null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) return;
    const item: LanternItem = {
      id: `lantern-${Date.now()}`,
      kind,
      text: cleaned,
      createdAt: Date.now(),
      x: 12 + Math.random() * 76,
      y: 16 + Math.random() * 58,
      color: KIND_LABELS[kind].color,
    };
    audioEngine.playChime('sparkle', state.soundEnabled);
    onAddLantern(item);
    onFindDiscovery('memory_lantern');
    setSelected(item);
    setText('');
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
            {lang === 'ru' ? 'Локация 08 · Светлые воспоминания' : 'Location 08 · Quiet lantern sanctuary'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Сад памяти' : 'The Memory Garden'}
          </h1>
        </div>
        <span className="text-xs text-[var(--text-muted)] tabular-nums">
          {lang === 'ru' ? `Фонариков в саду: ${state.lanterns.length}` : `Lanterns floating: ${state.lanterns.length}`}
        </span>
      </div>

      {/* Floating Lantern Night Sky Stage */}
      <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-b from-[#060b1d] via-[#131d3d] to-[#1e294a] shadow-2xl sm:h-96">
        <HiddenStar
          id="star_memory_pond"
          found={state.discoveries.includes('star_memory_pond')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute right-5 top-5 z-20"
        />

        {/* Silhouetted Garden Horizon */}
        <svg viewBox="0 0 1200 120" className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 w-full opacity-60" preserveAspectRatio="none">
          <path d="M0 90 Q240 20 520 78 T1200 56 L1200 120 L0 120 Z" fill="#070d1e" />
        </svg>

        {state.lanterns.map((l, idx) => (
          <button
            key={l.id}
            type="button"
            onClick={() => {
              audioEngine.playChime('soft', state.soundEnabled);
              setSelected(l);
            }}
            style={{
              left: `${l.x}%`,
              top: `${l.y}%`,
              animationDelay: `${-idx * 1.4}s`,
            }}
            aria-label={l.text}
            className="animate-lantern group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f3dfb3]"
          >
            <div
              className="flex h-12 w-9 items-center justify-center rounded-t-xl rounded-b-md border border-white/40 shadow-[0_0_26px_rgba(243,223,179,0.55)] transition-transform group-hover:scale-125"
              style={{
                background: `radial-gradient(circle at 50% 62%, #fff8e6, ${l.color})`,
              }}
            >
              <Flame className="h-4 w-4 text-[#7d4e15]/80" />
            </div>
          </button>
        ))}

        {selected && (
          <div className="absolute bottom-4 left-4 right-4 z-20 max-w-lg rounded-xl border border-[#f3dfb3]/30 bg-[#080e22]/85 p-4 backdrop-blur-md">
            <p className="text-[11px] font-medium" style={{ color: selected.color }}>
              {KIND_LABELS[selected.kind][lang]}
            </p>
            <p className="font-display mt-1 text-xl italic text-[#f7f3eb]">«{selected.text}»</p>
          </div>
        )}
      </div>

      {/* Add Lantern Form + List */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleCreate} className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Зажечь новый фонарик' : 'Release a glowing lantern'}
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {(Object.keys(KIND_LABELS) as LanternKind[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(k)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  kind === k
                    ? 'bg-[var(--accent-gold)] text-[#111524]'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {KIND_LABELS[k][lang]}
              </button>
            ))}
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder={
              lang === 'ru'
                ? 'Напиши мысль, воспоминание или желание для 2027 года...'
                : 'Write a warm thought, memory, or hope for 2027...'
            }
            className="mt-4 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-transparent p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
          />

          <button
            type="submit"
            disabled={!text.trim()}
            className="mt-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Flame className="h-4 w-4" />
            <span>{lang === 'ru' ? 'Отпустить фонарик' : 'Launch lantern'}</span>
          </button>
        </form>

        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
          <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Все огни сада' : 'All saved lanterns'}
          </h3>
          <div className="mt-4 max-h-64 space-y-2.5 overflow-y-auto pr-1">
            {state.lanterns.map((l) => (
              <div key={l.id} className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
                <button
                  type="button"
                  onClick={() => setSelected(l)}
                  className="flex cursor-pointer items-start gap-2.5 text-left"
                >
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: l.color }} />
                  <div>
                    <p className="text-[11px] text-[var(--text-muted)]">{KIND_LABELS[l.kind][lang]}</p>
                    <p className="text-sm text-[var(--text-primary)]">{l.text}</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (selected?.id === l.id) setSelected(null);
                    onDeleteLantern(l.id);
                  }}
                  aria-label={lang === 'ru' ? 'Удалить' : 'Delete'}
                  className="shrink-0 cursor-pointer text-[var(--text-muted)] hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
