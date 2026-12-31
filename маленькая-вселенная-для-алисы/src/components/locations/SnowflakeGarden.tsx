import React, { useMemo, useState } from 'react';
import { ArrowLeft, Snowflake, Trash2, DoorOpen, Save } from 'lucide-react';
import { Language, SavedSnowflake, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface SnowflakeGardenProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onSaveSnowflake: (flake: SavedSnowflake) => void;
  onDeleteSnowflake: (id: string) => void;
  onFindDiscovery: (id: string) => void;
  onOpenSecretDoor: () => void;
}

const FLAKE_MESSAGES_RU = [
  'Каждая снежинка неповторима — как и твои добрые дни впереди.',
  'Эта снежинка приносит лёгкое настроение и тихое вдохновение.',
  'Пусть в 2027 году красота находит тебя сама.',
  'Хрупкость льда напоминает, как важно бережно относиться к себе.',
  'Пусть каждая новая встреча оставляет светлый след.',
  'Эта снежинка хранит маленькое пожелание спокойной радости.',
];

const FLAKE_MESSAGES_EN = [
  'Every snowflake is one of a kind — just like the bright days ahead of you.',
  'This snowflake brings a light mood and quiet inspiration.',
  'May beauty effortlessly find you throughout 2027.',
  'Delicate crystal reminds us how lovely it is to be gentle with yourself.',
  'May every new meeting leave a warm, gentle trace.',
  'This snowflake holds a quiet wish for peaceful joy.',
];

export const SnowflakeSVG: React.FC<{
  branches: number;
  shape: SavedSnowflake['shape'];
  innerRadius: number;
  outerStyle: SavedSnowflake['outerStyle'];
  color: string;
  glow: boolean;
  size?: number;
}> = ({ branches, shape, innerRadius, outerStyle, color, glow, size = 240 }) => {
  const arms = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i < branches; i++) {
      list.push((360 / branches) * i);
    }
    return list;
  }, [branches]);

  return (
    <svg
      viewBox="-120 -120 240 240"
      width={size}
      height={size}
      className={glow ? 'drop-shadow-[0_0_16px_rgba(213,204,240,0.65)]' : ''}
    >
      <circle cx="0" cy="0" r={innerRadius * 0.45} fill={color} fillOpacity="0.35" stroke={color} strokeWidth="2" />
      {arms.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-92" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
          {shape === 'crystal' && (
            <>
              <line x1="0" y1="-34" x2="-18" y2="-50" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="-34" x2="18" y2="-50" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="-60" x2="-16" y2="-76" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
              <line x1="0" y1="-60" x2="16" y2="-76" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}
          {shape === 'fern' && (
            <>
              <line x1="0" y1="-28" x2="-14" y2="-38" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-28" x2="14" y2="-38" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-48" x2="-22" y2="-60" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-48" x2="22" y2="-60" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-68" x2="-12" y2="-79" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-68" x2="12" y2="-79" stroke={color} strokeWidth="2" strokeLinecap="round" />
            </>
          )}
          {shape === 'star' && (
            <polygon points={`0,-${innerRadius + 30} -10,-${innerRadius} 0,-${innerRadius - 12} 10,-${innerRadius}`} fill={color} fillOpacity="0.65" />
          )}
          {shape === 'floral' && (
            <ellipse cx="0" cy="-54" rx="10" ry="24" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.8" />
          )}

          {outerStyle === 'diamond' && <polygon points="0,-102 -7,-92 0,-82 7,-92" fill={color} />}
          {outerStyle === 'pearl' && <circle cx="0" cy="-94" r="6" fill={color} />}
          {outerStyle === 'arrow' && (
            <polyline points="-10,-80 0,-96 10,-80" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {outerStyle === 'crown' && (
            <>
              <line x1="0" y1="-88" x2="0" y2="-104" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="-10" y1="-84" x2="-18" y2="-98" stroke={color} strokeWidth="2" strokeLinecap="round" />
              <line x1="10" y1="-84" x2="18" y2="-98" stroke={color} strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
};

export const SnowflakeGarden: React.FC<SnowflakeGardenProps> = ({
  state,
  lang,
  onBack,
  onSaveSnowflake,
  onDeleteSnowflake,
  onFindDiscovery,
  onOpenSecretDoor,
}) => {
  const [branches, setBranches] = useState(6);
  const [shape, setShape] = useState<SavedSnowflake['shape']>('crystal');
  const [innerRadius, setInnerRadius] = useState(28);
  const [outerStyle, setOuterStyle] = useState<SavedSnowflake['outerStyle']>('diamond');
  const [color, setColor] = useState('#e6f1ff');
  const [glow, setGlow] = useState(true);
  const [name, setName] = useState('');
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [flowerNote, setFlowerNote] = useState<string | null>(null);

  const colors = ['#e6f1ff', '#f3dfb3', '#d5ccf0', '#ecc7d2', '#b8e8dc'];

  const flowerNotes = lang === 'ru'
    ? [
        'Ледяная роза: пусть спокойствие всегда возвращается к тебе легко.',
        'Хрустальный ирис: вдохновение любит тихие зимние вечера.',
        'Снежный подснежник: новое всегда начинается мягко и светло.',
      ]
    : [
        'Frosted Rose: may peace always return to you effortlessly.',
        'Crystal Iris: inspiration loves quiet winter evenings.',
        'Snowdrop: new chapters always begin softly and brightly.',
      ];

  const handleSave = () => {
    const pool = lang === 'ru' ? FLAKE_MESSAGES_RU : FLAKE_MESSAGES_EN;
    const msg = pool[(state.snowflakes.length + branches + innerRadius) % pool.length];
    const flake: SavedSnowflake = {
      id: `flake-${Date.now()}`,
      name: name.trim() || (lang === 'ru' ? `Снежинка №${state.snowflakes.length + 1}` : `Snowflake #${state.snowflakes.length + 1}`),
      branches,
      shape,
      innerRadius,
      outerStyle,
      color,
      glow,
      message: msg,
      createdAt: Date.now(),
    };
    audioEngine.playChime('sparkle', state.soundEnabled);
    onSaveSnowflake(flake);
    onFindDiscovery('garden_first_flake');
    setLastMessage(msg);
    setName('');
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
            {lang === 'ru' ? 'Локация 03 · Хрустальный сад' : 'Location 03 · Crystal Sanctuary'}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {lang === 'ru' ? 'Сад снежинок' : 'The Snowflake Garden'}
          </h1>
        </div>
        <span className="text-xs text-[var(--text-muted)] tabular-nums">
          {lang === 'ru' ? `Сохранено снежинок: ${state.snowflakes.length}` : `Saved snowflakes: ${state.snowflakes.length}`}
        </span>
      </div>

      {/* Atmospheric Illustrated Garden Banner with Butterflies, Flowers, Frozen Fountain & Hidden Door */}
      <div className="relative mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-b from-[#0b1734] via-[#13254b] to-[#1d345c] p-6 sm:p-10">
        <HiddenStar
          id="star_garden_fountain"
          found={state.discoveries.includes('star_garden_fountain')}
          onFind={onFindDiscovery}
          lang={lang}
          className="absolute right-6 top-6 z-20"
        />

        {/* Animated Winter Butterflies */}
        <svg viewBox="0 0 40 28" className="animate-butterfly pointer-events-none absolute left-[18%] top-[24%] h-7 w-10 text-[#d5ccf0]" aria-hidden="true">
          <path d="M20 14C12 4 2 2 4 14C6 22 14 22 20 14Z" fill="currentColor" fillOpacity="0.65" />
          <path d="M20 14C28 4 38 2 36 14C34 22 26 22 20 14Z" fill="#f3dfb3" fillOpacity="0.65" />
        </svg>
        <svg viewBox="0 0 40 28" className="animate-butterfly pointer-events-none absolute right-[24%] top-[34%] h-6 w-8 text-[#ecc7d2]" style={{ animationDelay: '-5s' }} aria-hidden="true">
          <path d="M20 14C12 4 2 2 4 14C6 22 14 22 20 14Z" fill="currentColor" fillOpacity="0.65" />
          <path d="M20 14C28 4 38 2 36 14C34 22 26 22 20 14Z" fill="#cde4f7" fillOpacity="0.65" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="font-display text-2xl font-medium text-[#f7f3eb] sm:text-3xl">
              {lang === 'ru' ? 'Замёрзшие цветы и потайная ледяная дверь' : 'Frosted blossoms & the hidden icy door'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#cfdaee]">
              {lang === 'ru'
                ? 'Коснись любого светящегося цветка, чтобы услышать шёпот сада, или открой скрытую ледяную арку в глубине.'
                : 'Touch any luminous flower to reveal a garden whisper, or open the hidden frosted arch tucked in the back.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {flowerNotes.map((note, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    audioEngine.playChime('soft', state.soundEnabled);
                    setFlowerNote(note);
                  }}
                  className="cursor-pointer rounded-full border border-[#dce6f4]/30 bg-[#0b132b]/65 px-4 py-2 text-xs font-medium text-[#f3dfb3] transition-colors hover:border-[#f3dfb3] hover:bg-[#19284f]"
                >
                  {lang === 'ru' ? `Цветок ${idx + 1}` : `Blossom ${idx + 1}`}
                </button>
              ))}
            </div>
            {flowerNote && (
              <p className="font-display mt-4 text-lg italic text-[#f6f1e4]">«{flowerNote}»</p>
            )}
          </div>

          <div className="flex flex-col items-start md:items-end">
            <button
              type="button"
              onClick={() => {
                audioEngine.playChime('gift', state.soundEnabled);
                onFindDiscovery('garden_secret_door');
                onOpenSecretDoor();
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#cde4f7]/45 bg-[#cde4f7]/15 px-5 py-4 text-left text-sm font-medium text-[#eef6ff] backdrop-blur-md transition-all hover:scale-[1.03] hover:border-[#f3dfb3] hover:bg-[#f3dfb3]/20"
            >
              <DoorOpen className="h-5 w-5 shrink-0 text-[#f3dfb3]" />
              <div>
                <div className="font-semibold">
                  {lang === 'ru' ? 'Тайная ледяная дверь' : 'Hidden frosted door'}
                </div>
                <div className="text-xs text-[#cfdaee]">
                  {lang === 'ru' ? 'Ведёт в самую секретную галерею' : 'Leads to a secret corner'}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Snowflake Creator */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-8 lg:col-span-5">
          <div className="flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-b from-[#0b1530] to-[#1a2b54] p-4 shadow-inner">
            <SnowflakeSVG
              branches={branches}
              shape={shape}
              innerRadius={innerRadius}
              outerStyle={outerStyle}
              color={color}
              glow={glow}
              size={220}
            />
          </div>
          {lastMessage && (
            <p className="font-display mt-5 text-center text-lg italic text-[var(--accent-gold)]">
              «{lastMessage}»
            </p>
          )}
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Конструктор своей снежинки' : 'Design your own snowflake'}
          </h2>
          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-2 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>{lang === 'ru' ? 'Количество лучей' : 'Branches'}</span>
                <span className="tabular-nums">{branches}</span>
              </label>
              <input
                type="range"
                min={4}
                max={12}
                value={branches}
                onChange={(e) => setBranches(Number(e.target.value))}
                className="w-full accent-[#e2c27d]"
              />
            </div>

            <div>
              <label className="mb-2 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>{lang === 'ru' ? 'Размер сердца снежинки' : 'Center radius'}</span>
                <span className="tabular-nums">{innerRadius}</span>
              </label>
              <input
                type="range"
                min={16}
                max={52}
                value={innerRadius}
                onChange={(e) => setInnerRadius(Number(e.target.value))}
                className="w-full accent-[#e2c27d]"
              />
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                {lang === 'ru' ? 'Узор' : 'Pattern'}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['crystal', 'fern', 'star', 'floral'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShape(s)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                      shape === s
                        ? 'bg-[var(--accent-gold)] text-[#111524]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    {lang === 'ru'
                      ? { crystal: 'Кристалл', fern: 'Папоротник', star: 'Звезда', floral: 'Лепестки' }[s]
                      : { crystal: 'Crystal', fern: 'Fern', star: 'Star', floral: 'Floral' }[s]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                {lang === 'ru' ? 'Кончики лучей' : 'Tip style'}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['diamond', 'pearl', 'arrow', 'crown'] as const).map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setOuterStyle(o)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                      outerStyle === o
                        ? 'bg-[var(--accent-gold)] text-[#111524]'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    {lang === 'ru'
                      ? { diamond: 'Ромб', pearl: 'Жемчуг', arrow: 'Стрела', crown: 'Корона' }[o]
                      : { diamond: 'Diamond', pearl: 'Pearl', arrow: 'Arrow', crown: 'Crown' }[o]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {lang === 'ru' ? 'Оттенок:' : 'Color:'}
                </span>
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    aria-label={c}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform ${
                      color === c ? 'scale-115 border-[var(--text-primary)]' : 'border-transparent'
                    }`}
                  />
                ))}
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={glow}
                  onChange={(e) => setGlow(e.target.checked)}
                  className="accent-[#e2c27d]"
                />
                <span>{lang === 'ru' ? 'Сияние' : 'Soft glow'}</span>
              </label>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'ru' ? 'Дай снежинке имя...' : 'Name your snowflake...'}
                className="flex-1 rounded-full border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                <Save className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Сохранить' : 'Save flake'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Snowflakes Gallery */}
      {state.snowflakes.length > 0 && (
        <section className="mt-12">
          <h3 className="font-display mb-5 text-2xl font-medium text-[var(--text-primary)]">
            {lang === 'ru' ? 'Твоя коллекция снежинок' : 'Your saved snowflake gallery'}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {state.snowflakes.map((fl) => (
              <div key={fl.id} className="surface-card flex flex-col justify-between rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0c1633]">
                    <SnowflakeSVG
                      branches={fl.branches}
                      shape={fl.shape}
                      innerRadius={fl.innerRadius}
                      outerStyle={fl.outerStyle}
                      color={fl.color}
                      glow={fl.glow}
                      size={56}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-[var(--text-primary)]">{fl.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{fl.branches} {lang === 'ru' ? 'лучей' : 'branches'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteSnowflake(fl.id)}
                    aria-label={lang === 'ru' ? 'Удалить' : 'Delete'}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-red-500/15 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-display mt-3 text-base italic leading-snug text-[var(--text-secondary)]">
                  «{fl.message}»
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
