import React, { useState } from 'react';
import {
  X,
  Sun,
  Moon,
  Snowflake,
  Globe,
  Volume2,
  VolumeX,
  Calendar,
  Flower2,
  Mail,
  Compass,
  Check,
  Download,
  RotateCcw,
} from 'lucide-react';
import { GENERATED_ASSETS } from '../data/assets';
import { ADVENT_SURPRISES, ALL_DISCOVERIES, VILLAGE_LOCATIONS } from '../data/contentData';
import {
  AtmosphereMode,
  BouquetItem,
  Language,
  PostcardItem,
  UniverseState,
} from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

export type ExtrasTab = 'progress' | 'calendar' | 'bouquet' | 'postcard' | 'settings';

interface ExtrasDrawerProps {
  open: boolean;
  initialTab: ExtrasTab;
  state: UniverseState;
  lang: Language;
  onClose: () => void;
  onChangeTab: (tab: ExtrasTab) => void;
  onSetAtmosphere: (mode: AtmosphereMode) => void;
  onSetSnow: (val: number) => void;
  onToggleLang: () => void;
  onToggleSound: () => void;
  onOpenAdventDay: (day: number) => void;
  onSaveBouquet: (b: BouquetItem) => void;
  onSavePostcard: (p: PostcardItem) => void;
  onResetAll: () => void;
}

const FLOWER_OPTIONS = [
  { id: 'peony', ru: 'Розовый пион', en: 'Pink peony', color: '#f0b6c6' },
  { id: 'anemone', ru: 'Белый анемон', en: 'White anemone', color: '#f7f5f0' },
  { id: 'lavender', ru: 'Лаванда', en: 'Lavender sprig', color: '#b8a8e3' },
  { id: 'rose', ru: 'Кремовая роза', en: 'Ivory rose', color: '#f2e0be' },
  { id: 'pine', ru: 'Ветка ели', en: 'Pine branch', color: '#4d7c66' },
  { id: 'cotton', ru: 'Хлопок', en: 'Cotton bloom', color: '#e6ecf2' },
];

export const ExtrasDrawer: React.FC<ExtrasDrawerProps> = ({
  open,
  initialTab,
  state,
  lang,
  onClose,
  onChangeTab,
  onSetAtmosphere,
  onSetSnow,
  onToggleLang,
  onToggleSound,
  onOpenAdventDay,
  onSaveBouquet,
  onSavePostcard,
  onResetAll,
}) => {
  const [selectedAdvent, setSelectedAdvent] = useState<number | null>(null);
  const [flowers, setFlowers] = useState<string[]>(['peony', 'anemone', 'lavender', 'pine']);
  const [wrap, setWrap] = useState('#e8dcc8');
  const [bouquetNote, setBouquetNote] = useState('');
  const [cardTemplate, setCardTemplate] = useState<PostcardItem['template']>('village');
  const [cardTitle, setCardTitle] = useState('С Новым годом, Алиса!');
  const [cardMsg, setCardMsg] = useState('Пусть 2027 год принесёт много тепла, вдохновения и улыбок.');
  const [cardSender, setCardSender] = useState('От твоего друга');

  if (!open) return null;

  const visitedCount = VILLAGE_LOCATIONS.filter((l) => state.visitedLocations.includes(l.id)).length;
  const totalPct = Math.round(
    ((visitedCount / 10) * 0.4 +
      (state.discoveries.length / ALL_DISCOVERIES.length) * 0.35 +
      (state.openedGifts.length / 12) * 0.15 +
      (state.openedDoors2027.length / 12) * 0.1) *
      100
  );

  const toggleFlower = (id: string) => {
    setFlowers((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : prev.length < 7
        ? [...prev, id]
        : prev
    );
  };

  const downloadPostcard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 960, 600);
    if (cardTemplate === 'castle') {
      grad.addColorStop(0, '#18213e');
      grad.addColorStop(1, '#3e2d35');
    } else if (cardTemplate === 'aurora') {
      grad.addColorStop(0, '#09142e');
      grad.addColorStop(1, '#1e4249');
    } else if (cardTemplate === 'island') {
      grad.addColorStop(0, '#141738');
      grad.addColorStop(1, '#4b325c');
    } else {
      grad.addColorStop(0, '#0d1733');
      grad.addColorStop(1, '#26385e');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 960, 600);

    // Subtle border
    ctx.strokeStyle = 'rgba(243,223,179,0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 32, 896, 536);

    // Snowflakes dots
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.arc((i * 137) % 920 + 20, (i * 89) % 560 + 20, (i % 3) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#f3dfb3';
    ctx.textAlign = 'center';
    ctx.font = '600 54px Georgia, serif';
    ctx.fillText(cardTitle, 480, 230);

    ctx.fillStyle = '#f6f4ef';
    ctx.font = '400 26px Georgia, serif';
    const words = cardMsg.split(' ');
    let line = '';
    let y = 305;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 740) {
        ctx.fillText(line, 480, y);
        line = w;
        y += 38;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 480, y);

    ctx.fillStyle = '#d5ccf0';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText(cardSender, 480, 490);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'alisa-winter-postcard.png';
    a.click();
    audioEngine.playChime('gift', state.soundEnabled);
  };

  const tabs: { id: ExtrasTab; ru: string; en: string; Icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'progress', ru: 'Находки', en: 'Progress', Icon: Compass },
    { id: 'calendar', ru: 'Календарь', en: 'Calendar', Icon: Calendar },
    { id: 'bouquet', ru: 'Букет', en: 'Bouquet', Icon: Flower2 },
    { id: 'postcard', ru: 'Открытка', en: 'Postcard', Icon: Mail },
    { id: 'settings', ru: 'Атмосфера', en: 'Settings', Icon: Snowflake },
  ];

  const cardImg =
    cardTemplate === 'castle'
      ? GENERATED_ASSETS.castle
      : cardTemplate === 'aurora'
      ? GENERATED_ASSETS.observatory
      : cardTemplate === 'island'
      ? GENERATED_ASSETS.finale
      : GENERATED_ASSETS.village;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
          <h2 className="font-display text-2xl font-medium">
            {lang === 'ru' ? 'Шкатулка путешественницы' : 'Traveler’s Keepsake Box'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--accent-gold-soft)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[var(--border-subtle)] px-4 py-2.5">
          {tabs.map(({ id, ru, en, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                initialTab === id
                  ? 'bg-[var(--accent-gold)] text-[#111524]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{lang === 'ru' ? ru : en}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* PROGRESS & DISCOVERIES */}
          {initialTab === 'progress' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {lang === 'ru' ? 'Исследовано мира' : 'World explored'}
                  </span>
                  <span className="font-display text-3xl text-[var(--accent-gold)] tabular-nums">{totalPct}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <div className="h-full bg-[var(--accent-gold)] transition-all duration-500" style={{ width: `${totalPct}%` }} />
                </div>
              </div>

              <div>
                <h3 className="font-display mb-3 text-xl font-medium">
                  {lang === 'ru'
                    ? `Скрытые находки (${state.discoveries.length} / ${ALL_DISCOVERIES.length})`
                    : `Hidden discoveries (${state.discoveries.length} / ${ALL_DISCOVERIES.length})`}
                </h3>
                <div className="space-y-2">
                  {ALL_DISCOVERIES.map((d) => {
                    const found = state.discoveries.includes(d.id);
                    return (
                      <div
                        key={d.id}
                        className="flex items-center justify-between border-b border-[var(--border-subtle)] py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                              found ? 'bg-[var(--accent-gold)] text-[#111524]' : 'border border-[var(--border-subtle)]'
                            }`}
                          >
                            {found && <Check className="h-3 w-3" />}
                          </span>
                          <span className={found ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}>
                            {d.title[lang]}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--text-muted)]">{d.hint[lang]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* INTERACTIVE CHRISTMAS CALENDAR */}
          {initialTab === 'calendar' && (
            <div className="space-y-5">
              <p className="text-sm text-[var(--text-muted)]">
                {lang === 'ru'
                  ? 'Все 25 окошек открыты! За каждым спрятана маленькая тёплая мысль на день.'
                  : 'All 25 windows are ready to open — each holds a warm little note.'}
              </p>

              {selectedAdvent !== null && (
                <div className="rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] p-5">
                  <p className="text-xs font-medium text-[var(--accent-gold)] tabular-nums">
                    {lang === 'ru' ? `День ${selectedAdvent}` : `Day ${selectedAdvent}`}
                  </p>
                  <p className="font-display mt-2 text-2xl italic leading-snug text-[var(--text-primary)]">
                    «{ADVENT_SURPRISES[selectedAdvent - 1][lang]}»
                  </p>
                </div>
              )}

              <div className="grid grid-cols-5 gap-2.5">
                {ADVENT_SURPRISES.map((_, idx) => {
                  const day = idx + 1;
                  const opened = state.openedAdventDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        audioEngine.playChime('sparkle', state.soundEnabled);
                        setSelectedAdvent(day);
                        onOpenAdventDay(day);
                      }}
                      className={`flex aspect-square cursor-pointer items-center justify-center rounded-xl border text-base font-medium tabular-nums transition-all ${
                        selectedAdvent === day
                          ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#111524]'
                          : opened
                          ? 'border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIRTUAL BOUQUET CREATOR */}
          {initialTab === 'bouquet' && (
            <div className="space-y-5">
              <div className="flex flex-col items-center rounded-2xl bg-gradient-to-b from-[#131d3b] to-[#202d52] p-6">
                <svg viewBox="0 0 220 220" className="h-52 w-52">
                  {/* Stems */}
                  {flowers.map((fid, i) => (
                    <line
                      key={`s-${fid}`}
                      x1="110"
                      y1="190"
                      x2={70 + (i * 80) / Math.max(1, flowers.length - 1)}
                      y2={84 + (i % 2) * 16}
                      stroke="#4c7a5f"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Wrapping cone */}
                  <polygon points="110,206 54,126 166,126" fill={wrap} opacity="0.92" />
                  <rect x="92" y="160" width="36" height="8" rx="4" fill="#c9a259" />
                  {/* Blossoms */}
                  {flowers.map((fid, i) => {
                    const meta = FLOWER_OPTIONS.find((f) => f.id === fid)!;
                    const cx = 110 + Math.cos((i / flowers.length) * Math.PI * 2 - 1.5) * 34;
                    const cy = 92 + Math.sin((i / flowers.length) * Math.PI * 2 - 1.5) * 20;
                    return (
                      <g key={`b-${fid}`}>
                        <circle cx={cx} cy={cy} r="20" fill={meta.color} />
                        <circle cx={cx} cy={cy} r="7" fill="#e2c27d" opacity="0.7" />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex flex-wrap gap-2">
                {FLOWER_OPTIONS.map((f) => {
                  const active = flowers.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFlower(f.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${
                        active
                          ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: f.color }} />
                      {lang === 'ru' ? f.ru : f.en}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--text-muted)]">{lang === 'ru' ? 'Бумага:' : 'Wrap:'}</span>
                {['#e8dcc8', '#d5ccf0', '#ecc7d2', '#c8d6eb'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWrap(w)}
                    style={{ backgroundColor: w }}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 ${wrap === w ? 'border-[var(--text-primary)]' : 'border-transparent'}`}
                  />
                ))}
              </div>

              <input
                type="text"
                value={bouquetNote}
                onChange={(e) => setBouquetNote(e.target.value)}
                placeholder={lang === 'ru' ? 'Подпись к букету...' : 'Note for bouquet...'}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm focus:border-[var(--accent-gold)] focus:outline-none"
              />

              <button
                type="button"
                onClick={() => {
                  audioEngine.playChime('gift', state.soundEnabled);
                  onSaveBouquet({
                    id: `bq-${Date.now()}`,
                    flowers,
                    wrap,
                    ribbon: '#c9a259',
                    note: bouquetNote || (lang === 'ru' ? 'С теплом' : 'With warmth'),
                    createdAt: Date.now(),
                  });
                  setBouquetNote('');
                }}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 text-xs font-semibold text-[#111524]"
              >
                {lang === 'ru' ? 'Сохранить букет' : 'Save bouquet'}
              </button>

              {state.bouquets.length > 0 && (
                <p className="text-xs text-[var(--text-muted)]">
                  {lang === 'ru'
                    ? `Сохранено букетов: ${state.bouquets.length}`
                    : `Saved bouquets: ${state.bouquets.length}`}
                </p>
              )}
            </div>
          )}

          {/* DIGITAL POSTCARD CREATOR */}
          {initialTab === 'postcard' && (
            <div className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e2c27d]/35 bg-[#0a1024]">
                <img src={cardImg} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover opacity-70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060a18]/50 p-6 text-center text-[#f7f3eb]">
                  <p className="font-display text-2xl font-semibold text-[#f3dfb3]">{cardTitle}</p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed">{cardMsg}</p>
                  <p className="font-hand mt-3 text-lg text-[#e8dfcd]">{cardSender}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['village', 'castle', 'aurora', 'island'] as const).map((tpl) => (
                  <button
                    key={tpl}
                    type="button"
                    onClick={() => setCardTemplate(tpl)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ${
                      cardTemplate === tpl
                        ? 'bg-[var(--accent-gold)] text-[#111524]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {lang === 'ru'
                      ? { village: 'Деревня', castle: 'Замок', aurora: 'Сияние', island: 'Остров' }[tpl]
                      : { village: 'Village', castle: 'Castle', aurora: 'Aurora', island: 'Island' }[tpl]}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm focus:border-[var(--accent-gold)] focus:outline-none"
              />
              <textarea
                rows={2}
                value={cardMsg}
                onChange={(e) => setCardMsg(e.target.value)}
                className="w-full resize-none rounded-lg border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm focus:border-[var(--accent-gold)] focus:outline-none"
              />
              <input
                type="text"
                value={cardSender}
                onChange={(e) => setCardSender(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-transparent px-3.5 py-2 text-sm focus:border-[var(--accent-gold)] focus:outline-none"
              />

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={downloadPostcard}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 text-xs font-semibold text-[#111524]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Скачать PNG' : 'Download PNG'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSavePostcard({
                      id: `pc-${Date.now()}`,
                      template: cardTemplate,
                      title: cardTitle,
                      message: cardMsg,
                      sender: cardSender,
                      createdAt: Date.now(),
                    });
                    audioEngine.playChime('soft', state.soundEnabled);
                  }}
                  className="inline-flex h-10 cursor-pointer items-center rounded-full border border-[var(--border-subtle)] px-5 text-xs font-medium"
                >
                  {lang === 'ru' ? 'Сохранить в коллекцию' : 'Save postcard'}
                </button>
              </div>
            </div>
          )}

          {/* ATMOSPHERE & SETTINGS */}
          {initialTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                  {lang === 'ru' ? 'Атмосфера дня и ночи' : 'Day / night atmosphere'}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSetAtmosphere('night')}
                    className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium ${
                      state.atmosphere === 'night'
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    <Moon className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Зимняя ночь' : 'Winter night'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetAtmosphere('day')}
                    className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium ${
                      state.atmosphere === 'day'
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    <Sun className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Морозный рассвет' : 'Frosty dawn'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                  <span>{lang === 'ru' ? 'Интенсивность снегопада' : 'Snowfall intensity'}</span>
                  <span className="tabular-nums">{state.snowIntensity}%</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={state.snowIntensity}
                  onChange={(e) => onSetSnow(Number(e.target.value))}
                  className="w-full accent-[#e2c27d]"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 text-xs font-medium"
                >
                  <Globe className="h-4 w-4" />
                  <span>{lang === 'ru' ? 'Язык: Русский → EN' : 'Language: English → RU'}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 text-xs font-medium"
                >
                  {state.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  <span>
                    {lang === 'ru'
                      ? state.soundEnabled
                        ? 'Звуковые эффекты: вкл'
                        : 'Звуковые эффекты: выкл'
                      : state.soundEnabled
                      ? 'Sound effects: on'
                      : 'Sound effects: off'}
                  </span>
                </button>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6">
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-red-400/40 px-5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Начать путешествие заново' : 'Reset progress'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
