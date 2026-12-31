import React, { useEffect, useRef } from 'react';
import { AtmosphereMode } from '../types/universe';

interface AmbientLayerProps {
  snowIntensity: number; // 0..100
  atmosphere: AtmosphereMode;
  goldenBoost?: boolean;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  opacity: number;
  driftPhase: number;
  isGold: boolean;
}

export const AmbientLayer: React.FC<AmbientLayerProps> = ({
  snowIntensity,
  atmosphere,
  goldenBoost = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const baseCount = Math.round((snowIntensity / 100) * (width < 768 ? 85 : 155));
    const goldCount = goldenBoost ? 28 : 10;
    const flakes: Flake[] = [];

    for (let i = 0; i < baseCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.7,
        speedY: Math.random() * 0.85 + 0.25,
        speedX: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.55 + 0.2,
        driftPhase: Math.random() * Math.PI * 2,
        isGold: false,
      });
    }

    for (let i = 0; i < goldCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.9 + 0.9,
        speedY: -(Math.random() * 0.25 + 0.08),
        speedX: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.55 + 0.22,
        driftPhase: Math.random() * Math.PI * 2,
        isGold: true,
      });
    }

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReduced) {
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(time * 0.0008 + f.driftPhase) * 0.28;
          if (!f.isGold && f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          } else if (f.isGold && f.y < -10) {
            f.y = height + 10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.isGold) {
          ctx.fillStyle =
            atmosphere === 'night'
              ? `rgba(243, 223, 179, ${f.opacity})`
              : `rgba(180, 134, 48, ${f.opacity * 0.7})`;
        } else {
          ctx.fillStyle =
            atmosphere === 'night'
              ? `rgba(242, 246, 255, ${f.opacity})`
              : `rgba(120, 145, 185, ${f.opacity * 0.45})`;
        }
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render(0);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [snowIntensity, atmosphere, goldenBoost]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
};
