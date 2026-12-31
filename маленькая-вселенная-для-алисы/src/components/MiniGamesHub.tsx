import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Trophy, Star, Gift, Snowflake, Sparkles, Check } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/assets';
import { Language, UniverseState } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface MiniGamesHubProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onSaveScore: (game: keyof UniverseState['gameScores'], score: number) => void;
  onSaveSnowman: (snowman: NonNullable<UniverseState['snowmanSaved']>) => void;
}

type GameTab = 'stars' | 'memory' | 'hidden' | 'snowman' | 'jigsaw' | 'constellation';

/* =========================================================
 * GAME 1: Catch the Falling Stars (Canvas Arcade)
 * ========================================================= */
const CatchStarsGame: React.FC<{ lang: Language; best: number; sound: boolean; onFinish: (score: number) => void }> = ({
  lang,
  best,
  sound,
  onFinish,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const basketXRef = useRef(0.5);
  const scoreRef = useRef(0);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPhase('over');
          onFinish(scoreRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, onFinish]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const W = (canvas.width = 640);
    const H = (canvas.height = 360);
    const stars: { x: number; y: number; r: number; speed: number; gold: boolean }[] = [];
    let spawnTick = 0;

    const loop = () => {
      ctx.fillStyle = '#091024';
      ctx.fillRect(0, 0, W, H);

      spawnTick++;
      if (spawnTick % 26 === 0) {
        stars.push({
          x: 24 + Math.random() * (W - 48),
          y: -12,
          r: Math.random() > 0.78 ? 13 : 9,
          speed: 2.3 + Math.random() * 2.1,
          gold: Math.random() > 0.78,
        });
      }

      const bx = basketXRef.current * W;
      const by = H - 36;

      // Basket glow
      ctx.fillStyle = '#e2c27d';
      ctx.beginPath();
      ctx.roundRect(bx - 42, by, 84, 16, 8);
      ctx.fill();

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.y += s.speed;

        // Draw star
        ctx.fillStyle = s.gold ? '#f3dfb3' : '#d5ccf0';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.y + s.r >= by && s.y - s.r <= by + 20 && Math.abs(s.x - bx) <= 46) {
          const pts = s.gold ? 3 : 1;
          scoreRef.current += pts;
          setScore(scoreRef.current);
          audioEngine.playChime('soft', sound);
          stars.splice(i, 1);
        } else if (s.y > H + 20) {
          stars.splice(i, 1);
        }
      }

      raf = window.requestAnimationFrame(loop);
    };
    loop();
    return () => window.cancelAnimationFrame(raf);
  }, [phase, sound]);

  const start = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(25);
    setPhase('playing');
  };

  const handlePointer = (clientX: number, rect: DOMRect) => {
    basketXRef.current = Math.max(0.08, Math.min(0.92, (clientX - rect.left) / rect.width));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-[var(--text-muted)]">
          {lang === 'ru'
            ? 'Двигай золотую корзину мышкой или пальцем и лови падающие звёзды!'
            : 'Slide the golden basket with your mouse or finger to catch falling stars!'}
        </p>
        <div className="flex gap-4 text-xs font-medium text-[var(--accent-gold)] tabular-nums">
          <span>{lang === 'ru' ? `Счёт: ${score}` : `Score: ${score}`}</span>
          <span>{lang === 'ru' ? `Время: ${timeLeft}с` : `Time: ${timeLeft}s`}</span>
          <span>{lang === 'ru' ? `Рекорд: ${best}` : `Best: ${best}`}</span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#091024]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => handlePointer(e.clientX, e.currentTarget.getBoundingClientRect())}
          onTouchMove={(e) => {
            if (e.touches[0]) handlePointer(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
          }}
          className="block h-[300px] w-full touch-none sm:h-[360px]"
        />
        {phase !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060a18]/80 p-6 text-center text-[#f7f3eb] backdrop-blur-xs">
            <Trophy className="h-9 w-9 text-[#e2c27d]" />
            <h3 className="font-display mt-3 text-3xl font-medium">
              {phase === 'over'
                ? lang === 'ru'
                  ? `Отлично! Поймано очков: ${score}`
                  : `Lovely! Score: ${score}`
                : lang === 'ru'
                ? 'Поймай падающие звёзды'
                : 'Catch the Falling Stars'}
            </h3>
            <button
              type="button"
              onClick={start}
              className="mt-5 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#e2c27d] px-7 text-sm font-semibold text-[#111524]"
            >
              {phase === 'over' ? <RotateCcw className="h-4 w-4" /> : <Star className="h-4 w-4" />}
              <span>{phase === 'over' ? (lang === 'ru' ? 'Сыграть ещё' : 'Play again') : lang === 'ru' ? 'Начать' : 'Start game'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
 * GAME 2: Christmas Memory Matching
 * ========================================================= */
const MEMORY_SYMBOLS = ['❄️', '🎁', '⭐', '☕', '🕯️', '🎄'];

const MemoryGame: React.FC<{ lang: Language; sound: boolean; onWin: (moves: number) => void }> = ({
  lang,
  sound,
  onWin,
}) => {
  const makeDeck = () =>
    [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, idx) => ({ id: idx, symbol, matched: false }));

  const [cards, setCards] = useState(makeDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const flip = (id: number) => {
    if (flipped.length === 2 || flipped.includes(id)) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.matched) return;
    audioEngine.playChime('soft', sound);
    const next = [...flipped, id];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [aId, bId] = next;
      const a = cards.find((c) => c.id === aId)!;
      const b = cards.find((c) => c.id === bId)!;
      if (a.symbol === b.symbol) {
        window.setTimeout(() => {
          setCards((prev) => {
            const updated = prev.map((c) => (c.id === aId || c.id === bId ? { ...c, matched: true } : c));
            if (updated.every((c) => c.matched)) {
              setWon(true);
              audioEngine.playChime('win', sound);
              onWin(moves + 1);
            }
            return updated;
          });
          setFlipped([]);
        }, 350);
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const reset = () => {
    setCards(makeDeck());
    setFlipped([]);
    setMoves(0);
    setWon(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--text-muted)]">
          {lang === 'ru' ? 'Найди все 6 пар зимних символов!' : 'Find all 6 matching winter pairs!'}
        </p>
        <div className="flex items-center gap-4 text-xs text-[var(--accent-gold)] tabular-nums">
          <span>{lang === 'ru' ? `Ходов: ${moves}` : `Moves: ${moves}`}</span>
          <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1 underline">
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === 'ru' ? 'Заново' : 'Restart'}
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-md grid-cols-4 gap-3">
        {cards.map((c) => {
          const isOpen = c.matched || flipped.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => flip(c.id)}
              className={`flex aspect-square cursor-pointer items-center justify-center rounded-xl border text-3xl transition-all duration-200 ${
                c.matched
                  ? 'border-[#e2c27d]/60 bg-[#e2c27d]/20'
                  : isOpen
                  ? 'border-[#e2c27d] bg-[#faf6ee]'
                  : 'border-[var(--border-subtle)] bg-[#131d3d] hover:border-[#e2c27d]/60'
              }`}
            >
              {isOpen ? c.symbol : '✦'}
            </button>
          );
        })}
      </div>

      {won && (
        <div className="text-center">
          <p className="font-display text-2xl text-[var(--accent-gold)]">
            {lang === 'ru' ? `Победа за ${moves} ходов!` : `Matched all pairs in ${moves} moves!`}
          </p>
        </div>
      )}
    </div>
  );
};

/* =========================================================
 * GAME 3: Find Hidden Christmas Presents
 * ========================================================= */
const HIDDEN_SPOTS = [
  { id: 1, x: 14, y: 74 },
  { id: 2, x: 31, y: 52 },
  { id: 3, x: 48, y: 82 },
  { id: 4, x: 64, y: 31 },
  { id: 5, x: 75, y: 69 },
  { id: 6, x: 88, y: 55 },
  { id: 7, x: 22, y: 38 },
];

const HiddenPresentsGame: React.FC<{ lang: Language; sound: boolean; onWin: () => void }> = ({
  lang,
  sound,
  onWin,
}) => {
  const [found, setFound] = useState<number[]>([]);
  const pick = (id: number) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    if (next.length === HIDDEN_SPOTS.length) {
      audioEngine.playChime('win', sound);
      onWin();
    } else {
      audioEngine.playChime('sparkle', sound);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-[var(--text-muted)]">
          {lang === 'ru' ? 'Найди все 7 спрятанных подарков в зимней деревне!' : 'Spot all 7 hidden gifts tucked around the village!'}
        </p>
        <div className="flex items-center gap-4 text-xs text-[var(--accent-gold)] tabular-nums">
          <span>{found.length} / {HIDDEN_SPOTS.length}</span>
          <button type="button" onClick={() => setFound([])} className="cursor-pointer underline">
            {lang === 'ru' ? 'Сначала' : 'Reset'}
          </button>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1124]">
        <img
          src={GENERATED_ASSETS.village}
          alt={lang === 'ru' ? 'Найди спрятанные подарки' : 'Find hidden presents'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        {HIDDEN_SPOTS.map((spot) => {
          const isFound = found.includes(spot.id);
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => pick(spot.id)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              aria-label={`Gift ${spot.id}`}
              className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-all ${
                isFound
                  ? 'scale-110 bg-[#e2c27d] text-[#111524] shadow-[0_0_20px_#e2c27d]'
                  : 'bg-[#e2c27d]/35 text-[#fff6e0] opacity-75 hover:opacity-100 hover:scale-125'
              }`}
            >
              {isFound ? <Check className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
            </button>
          );
        })}
      </div>

      {found.length === HIDDEN_SPOTS.length && (
        <p className="font-display text-center text-2xl text-[var(--accent-gold)]">
          {lang === 'ru' ? 'Ура! Все подарки найдены!' : 'Wonderful! Every present is found!'}
        </p>
      )}
    </div>
  );
};

/* =========================================================
 * GAME 4: Build Your Own Snowman
 * ========================================================= */
const SnowmanBuilder: React.FC<{
  lang: Language;
  saved: UniverseState['snowmanSaved'];
  sound: boolean;
  onSave: (data: NonNullable<UniverseState['snowmanSaved']>) => void;
}> = ({ lang, saved, sound, onSave }) => {
  const [hat, setHat] = useState(saved?.hat ?? 'tophat');
  const [scarf, setScarf] = useState(saved?.scarf ?? '#c94c62');
  const [nose, setNose] = useState(saved?.nose ?? 'carrot');
  const [eyes, setEyes] = useState(saved?.eyes ?? 'smile');
  const [buttons, setButtons] = useState(saved?.buttons ?? '#23293f');
  const [arms, setArms] = useState(saved?.arms ?? 'wave');
  const [didSave, setDidSave] = useState(false);

  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#101c3a] to-[#233963] p-6">
        <svg viewBox="0 0 240 280" className="h-72 w-60">
          {/* Snow ground */}
          <ellipse cx="120" cy="258" rx="95" ry="18" fill="#eef4fc" opacity="0.88" />
          {/* Twig arms */}
          <line x1="78" y1="158" x2="28" y2={arms === 'wave' ? 116 : 168} stroke="#694b34" strokeWidth="5" strokeLinecap="round" />
          <line x1="162" y1="158" x2="212" y2={arms === 'wave' ? 116 : 168} stroke="#694b34" strokeWidth="5" strokeLinecap="round" />
          {/* Body spheres */}
          <circle cx="120" cy="212" r="46" fill="#f7f9fc" />
          <circle cx="120" cy="148" r="34" fill="#fafcff" />
          <circle cx="120" cy="96" r="24" fill="#ffffff" />
          {/* Buttons */}
          {[136, 154, 198, 218].map((y) => (
            <circle key={y} cx="120" cy={y} r="4.5" fill={buttons} />
          ))}
          {/* Scarf */}
          <rect x="92" y="116" width="56" height="12" rx="6" fill={scarf} />
          <rect x="130" y="122" width="12" height="36" rx="4" fill={scarf} />
          {/* Eyes */}
          <circle cx="111" cy="90" r="3" fill="#181c2b" />
          <circle cx="129" cy="90" r="3" fill="#181c2b" />
          {eyes === 'smile' && <path d="M111 104 Q120 112 129 104" fill="none" stroke="#181c2b" strokeWidth="2.2" strokeLinecap="round" />}
          {eyes === 'shy' && <path d="M113 105 Q120 108 127 105" fill="none" stroke="#181c2b" strokeWidth="2.2" strokeLinecap="round" />}
          {/* Nose */}
          {nose === 'carrot' ? (
            <polygon points="120,94 145,98 120,102" fill="#eb8a3d" />
          ) : (
            <circle cx="120" cy="98" r="4.5" fill="#e29ba9" />
          )}
          {/* Hat */}
          {hat === 'tophat' && (
            <g>
              <rect x="94" y="72" width="52" height="6" rx="3" fill="#1c2235" />
              <rect x="103" y="42" width="34" height="32" rx="3" fill="#1c2235" />
              <rect x="103" y="64" width="34" height="5" fill="#e2c27d" />
            </g>
          )}
          {hat === 'beanie' && (
            <g>
              <path d="M96 78 Q120 42 144 78 Z" fill={scarf} />
              <circle cx="120" cy="48" r="7" fill="#fffaf2" />
            </g>
          )}
          {hat === 'crown' && (
            <polygon points="100,76 104,54 114,66 120,48 126,66 136,54 140,76" fill="#e2c27d" />
          )}
        </svg>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">{lang === 'ru' ? 'Головной убор' : 'Hat'}</p>
          <div className="flex flex-wrap gap-2">
            {(['tophat', 'beanie', 'crown'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHat(h)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium ${
                  hat === h ? 'bg-[var(--accent-gold)] text-[#111524]' : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {lang === 'ru' ? { tophat: 'Цилиндр', beanie: 'Шапка', crown: 'Корона' }[h] : { tophat: 'Top hat', beanie: 'Beanie', crown: 'Crown' }[h]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">{lang === 'ru' ? 'Шарф' : 'Scarf color'}</p>
          <div className="flex gap-2.5">
            {['#c94c62', '#4c75a8', '#8c72b8', '#d9a44b', '#528c74'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setScarf(c)}
                style={{ backgroundColor: c }}
                className={`h-8 w-8 cursor-pointer rounded-full border-2 ${scarf === c ? 'border-white scale-110' : 'border-transparent'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setNose((n) => (n === 'carrot' ? 'button' : 'carrot'))} className="cursor-pointer rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
            {lang === 'ru' ? 'Сменить носик' : 'Toggle nose'}
          </button>
          <button type="button" onClick={() => setEyes((e) => (e === 'smile' ? 'shy' : 'smile'))} className="cursor-pointer rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
            {lang === 'ru' ? 'Сменить улыбку' : 'Toggle smile'}
          </button>
          <button type="button" onClick={() => setArms((a) => (a === 'wave' ? 'down' : 'wave'))} className="cursor-pointer rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
            {lang === 'ru' ? 'Помахать' : 'Wave arms'}
          </button>
          <button type="button" onClick={() => setButtons((b) => (b === '#23293f' ? '#e2c27d' : '#23293f'))} className="cursor-pointer rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
            {lang === 'ru' ? 'Пуговицы' : 'Buttons'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playChime('gift', sound);
            onSave({ hat, scarf, nose, eyes, buttons, arms });
            setDidSave(true);
          }}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 text-sm font-semibold text-[#111524]"
        >
          {didSave ? <Check className="h-4 w-4" /> : <Snowflake className="h-4 w-4" />}
          <span>{didSave ? (lang === 'ru' ? 'Снеговик сохранён!' : 'Saved!') : lang === 'ru' ? 'Сохранить снеговика' : 'Save snowman'}</span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================
 * GAME 5: Winter Jigsaw Puzzle (3x3 Swap)
 * ========================================================= */
const JigsawGame: React.FC<{ lang: Language; sound: boolean; onWin: () => void }> = ({ lang, sound, onWin }) => {
  const shuffle = () => [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5);
  const [tiles, setTiles] = useState<number[]>(() => shuffle());
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const solved = tiles.every((v, i) => v === i);

  const clickTile = (pos: number) => {
    if (solved) return;
    if (selected === null) {
      setSelected(pos);
      return;
    }
    if (selected === pos) {
      setSelected(null);
      return;
    }
    const next = [...tiles];
    [next[selected], next[pos]] = [next[pos], next[selected]];
    setTiles(next);
    setSelected(null);
    setMoves((m) => m + 1);
    audioEngine.playChime('soft', sound);
    if (next.every((v, i) => v === i)) {
      audioEngine.playChime('win', sound);
      onWin();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-[var(--text-muted)]">
          {lang === 'ru' ? 'Нажимай на два фрагмента, чтобы поменять их местами и собрать замок!' : 'Tap two tiles to swap them and restore the castle painting!'}
        </p>
        <div className="flex items-center gap-4 text-xs text-[var(--accent-gold)] tabular-nums">
          <span>{lang === 'ru' ? `Перестановок: ${moves}` : `Swaps: ${moves}`}</span>
          <button
            type="button"
            onClick={() => {
              setTiles(shuffle());
              setSelected(null);
              setMoves(0);
            }}
            className="cursor-pointer underline"
          >
            {lang === 'ru' ? 'Перемешать' : 'Shuffle'}
          </button>
        </div>
      </div>

      <div className="mx-auto grid aspect-square max-w-md grid-cols-3 gap-1 overflow-hidden rounded-2xl border border-[#e2c27d]/35 bg-[#091024] p-1">
        {tiles.map((pieceIdx, pos) => {
          const row = Math.floor(pieceIdx / 3);
          const col = pieceIdx % 3;
          const isSel = selected === pos;
          return (
            <button
              key={pos}
              type="button"
              onClick={() => clickTile(pos)}
              style={{
                backgroundImage: `url(${GENERATED_ASSETS.castle})`,
                backgroundSize: '300% 300%',
                backgroundPosition: `${col * 50}% ${row * 50}%`,
              }}
              className={`cursor-pointer rounded-md transition-all ${
                isSel ? 'scale-95 ring-3 ring-[#f3dfb3]' : 'hover:brightness-110'
              }`}
              aria-label={`Tile ${pos + 1}`}
            />
          );
        })}
      </div>

      {solved && (
        <p className="font-display text-center text-2xl text-[var(--accent-gold)]">
          {lang === 'ru' ? 'Браво! Картина замка собрана!' : 'Bravo! The castle puzzle is complete!'}
        </p>
      )}
    </div>
  );
};

/* =========================================================
 * GAME 6: Connect the Stars
 * ========================================================= */
const CONSTELLATION_PTS = [
  { id: 1, x: 18, y: 68 },
  { id: 2, x: 30, y: 36 },
  { id: 3, x: 50, y: 54 },
  { id: 4, x: 70, y: 30 },
  { id: 5, x: 84, y: 62 },
  { id: 6, x: 50, y: 80 },
];

const ConnectStarsGame: React.FC<{ lang: Language; sound: boolean; onWin: () => void }> = ({
  lang,
  sound,
  onWin,
}) => {
  const [step, setStep] = useState(0);
  const done = step >= CONSTELLATION_PTS.length;

  const hit = (idx: number) => {
    if (idx === step) {
      audioEngine.playChime(idx === CONSTELLATION_PTS.length - 1 ? 'win' : 'sparkle', sound);
      const next = step + 1;
      setStep(next);
      if (next === CONSTELLATION_PTS.length) onWin();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-[var(--text-muted)]">
          {lang === 'ru' ? 'Нажимай звёзды по порядку от 1 до 6, чтобы зажечь созвездие!' : 'Tap the stars in order from 1 to 6 to light the constellation!'}
        </p>
        <button type="button" onClick={() => setStep(0)} className="cursor-pointer text-xs text-[var(--accent-gold)] underline">
          {lang === 'ru' ? 'Сначала' : 'Reset'}
        </button>
      </div>

      <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-b from-[#070d24] to-[#17244a]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          {step > 1 && (
            <polyline
              points={CONSTELLATION_PTS.slice(0, step).map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#f3dfb3"
              strokeWidth="0.8"
            />
          )}
          {done && (
            <line
              x1={CONSTELLATION_PTS[CONSTELLATION_PTS.length - 1].x}
              y1={CONSTELLATION_PTS[CONSTELLATION_PTS.length - 1].y}
              x2={CONSTELLATION_PTS[0].x}
              y2={CONSTELLATION_PTS[0].y}
              stroke="#f3dfb3"
              strokeWidth="0.8"
            />
          )}
        </svg>

        {CONSTELLATION_PTS.map((pt, idx) => {
          const lit = idx < step;
          const isNext = idx === step;
          return (
            <button
              key={pt.id}
              type="button"
              onClick={() => hit(idx)}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-xs font-bold tabular-nums transition-transform hover:scale-115 ${
                lit
                  ? 'bg-[#f3dfb3] text-[#111524] shadow-[0_0_24px_#f3dfb3]'
                  : isNext
                  ? 'animate-twinkle border-2 border-[#f3dfb3] bg-[#e2c27d]/30 text-[#f3dfb3]'
                  : 'border border-white/30 bg-white/10 text-white/80'
              }`}
            >
              {pt.id}
            </button>
          );
        })}
      </div>

      {done && (
        <p className="font-display flex items-center justify-center gap-2 text-center text-2xl text-[var(--accent-gold)]">
          <Sparkles className="h-5 w-5" />
          <span>{lang === 'ru' ? 'Созвездие «Зимний венец» зажглось!' : 'The Winter Crown constellation glows bright!'}</span>
        </p>
      )}
    </div>
  );
};

export const MiniGamesHub: React.FC<MiniGamesHubProps> = ({
  state,
  lang,
  onBack,
  onSaveScore,
  onSaveSnowman,
}) => {
  const [tab, setTab] = useState<GameTab>('stars');

  const tabs: { id: GameTab; ru: string; en: string }[] = [
    { id: 'stars', ru: 'Звездопад', en: 'Catch Stars' },
    { id: 'memory', ru: 'Найди пары', en: 'Memory Pairs' },
    { id: 'hidden', ru: 'Спрятанные подарки', en: 'Hidden Gifts' },
    { id: 'snowman', ru: 'Снеговик', en: 'Snowman' },
    { id: 'jigsaw', ru: 'Пазл замка', en: 'Castle Puzzle' },
    { id: 'constellation', ru: 'Соедини звёзды', en: 'Connect Stars' },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{lang === 'ru' ? 'Вернуться в деревню' : 'Back to village'}</span>
      </button>

      <div className="mb-8">
        <p className="text-xs font-medium tracking-widest text-[var(--accent-gold)]">
          {lang === 'ru' ? 'Игровой павильон' : 'Winter Arcade'}
        </p>
        <h1 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
          {lang === 'ru' ? 'Шесть зимних мини-игр' : 'Six Interactive Mini-Games'}
        </h1>
      </div>

      {/* Game Selector Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              tab === t.id
                ? 'bg-[var(--accent-gold)] text-[#111524]'
                : 'surface-card text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
            }`}
          >
            {lang === 'ru' ? t.ru : t.en}
          </button>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-6 sm:p-8">
        {tab === 'stars' && (
          <CatchStarsGame
            lang={lang}
            best={state.gameScores.stars}
            sound={state.soundEnabled}
            onFinish={(s) => onSaveScore('stars', s)}
          />
        )}
        {tab === 'memory' && (
          <MemoryGame
            lang={lang}
            sound={state.soundEnabled}
            onWin={(m) => onSaveScore('memory', m)}
          />
        )}
        {tab === 'hidden' && (
          <HiddenPresentsGame
            lang={lang}
            sound={state.soundEnabled}
            onWin={() => onSaveScore('hidden', state.gameScores.hidden + 1)}
          />
        )}
        {tab === 'snowman' && (
          <SnowmanBuilder
            lang={lang}
            saved={state.snowmanSaved}
            sound={state.soundEnabled}
            onSave={onSaveSnowman}
          />
        )}
        {tab === 'jigsaw' && (
          <JigsawGame
            lang={lang}
            sound={state.soundEnabled}
            onWin={() => onSaveScore('jigsaw', state.gameScores.jigsaw + 1)}
          />
        )}
        {tab === 'constellation' && (
          <ConnectStarsGame
            lang={lang}
            sound={state.soundEnabled}
            onWin={() => onSaveScore('constellation', state.gameScores.constellation + 1)}
          />
        )}
      </div>
    </div>
  );
};
