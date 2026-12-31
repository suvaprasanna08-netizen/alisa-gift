import React, { useEffect, useRef } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/assets';
import { FINAL_SECRET_LOCATION } from '../data/contentData';
import { Language } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface FinalSecretLocationProps {
  lang: Language;
  soundEnabled: boolean;
  onBack: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const FinalSecretLocation: React.FC<FinalSecretLocationProps> = ({
  lang,
  soundEnabled,
  onBack,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<((x: number, y: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const colors = ['#f3dfb3', '#e2c27d', '#d5ccf0', '#ecc7d2', '#a9e2d2'];

    const burst = (bx: number, by: number) => {
      const col = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 48; i++) {
        const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: col,
        });
      }
    };
    spawnBurstRef.current = burst;

    // Gentle auto fireworks
    const timer = window.setInterval(() => {
      burst(w * (0.18 + Math.random() * 0.64), h * (0.15 + Math.random() * 0.35));
    }, 1800);

    burst(w * 0.5, h * 0.25);

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.life -= 0.014;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const triggerShow = () => {
    audioEngine.playChime('win', soundEnabled);
    if (spawnBurstRef.current) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      spawnBurstRef.current(w * 0.3, h * 0.28);
      spawnBurstRef.current(w * 0.7, h * 0.24);
      spawnBurstRef.current(w * 0.5, h * 0.18);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#050814] text-[#f7f3eb]">
      {/* Celestial floating islands artwork */}
      <img
        src={GENERATED_ASSETS.finale}
        alt={FINAL_SECRET_LOCATION.title[lang]}
        referrerPolicy="no-referrer"
        className="fixed inset-0 h-full w-full object-cover object-center opacity-70"
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#050814]/60 via-[#070b1a]/48 to-[#050814]/88" />

      {/* Celebratory Fireworks Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-10 h-full w-full" />

      <div className="relative z-20 mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <button
          type="button"
          onClick={onBack}
          className="mb-10 inline-flex cursor-pointer items-center gap-2 text-sm text-[#dce6f4]/80 transition-colors hover:text-[#f3dfb3]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'ru' ? 'Вернуться в деревню' : 'Back to village'}</span>
        </button>

        <div className="rounded-2xl border border-[#f3dfb3]/35 bg-[#080d22]/78 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-14">
          <p className="text-xs font-medium tracking-widest text-[#f3dfb3]">
            {lang === 'ru' ? 'Секретный финал путешествия' : 'The secret finale'}
          </p>
          <h1 className="font-display mt-3 text-balance text-4xl font-medium text-[#f7f3eb] sm:text-6xl">
            {FINAL_SECRET_LOCATION.title[lang]}
          </h1>

          <div className="font-display mt-8 space-y-4 whitespace-pre-line text-xl leading-[1.68] text-[#eef2fb] sm:text-2xl">
            {FINAL_SECRET_LOCATION.body[lang]}
          </div>

          <button
            type="button"
            onClick={triggerShow}
            className="mt-10 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#e2c27d] px-8 text-sm font-semibold text-[#111524] shadow-[0_12px_36px_rgba(226,194,125,0.35)] transition-transform hover:scale-105"
          >
            <Sparkles className="h-4 w-4" />
            <span>{lang === 'ru' ? 'Запустить фейерверк!' : 'Launch fireworks!'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
