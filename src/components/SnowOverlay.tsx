import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
}

function createFlake(width: number, height: number, randomY: boolean, isForeground: boolean): Flake {
  const diameter = isForeground
    ? 3.4 + Math.random() * 1.8
    : 2.0 + Math.random() * 1.4;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 40,
    radius: diameter / 2,
    speedY: isForeground
      ? 0.55 + Math.random() * 0.4
      : 0.3 + Math.random() * 0.3,
    driftX: 0.18 + Math.random() * 0.24,
    swaySpeed: 0.008 + Math.random() * 0.01,
    phase: Math.random() * Math.PI * 2,
    opacity: isForeground
      ? 0.72 + Math.random() * 0.23
      : 0.4 + Math.random() * 0.25,
  };
}

/**
 * Always-on Slow Festive Snowfall Overlay (<canvas>, pointer-events: none, z-index: 45)
 * Gentle pure-white (#FFFFFF) snowflakes drifting slowly for a warm Christmas ambiance.
 */
export function SnowOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getTargetCount = (w: number) => (w < 640 ? 55 : 95);

    const buildFlakes = (w: number, h: number): Flake[] => {
      const count = getTargetCount(w);
      return Array.from({ length: count }, (_, i) =>
        createFlake(w, h, true, i % 10 < 4)
      );
    };

    let flakes: Flake[] = buildFlakes(width, height);

    const resize = () => {
      const prevTarget = getTargetCount(width);
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextTarget = getTargetCount(width);
      if (nextTarget !== prevTarget) {
        flakes = buildFlakes(width, height);
      } else {
        for (const flake of flakes) {
          if (flake.x > width) flake.x = Math.random() * width;
          if (flake.y > height) flake.y = Math.random() * height;
        }
      }
    };

    resize();

    let lastTime = performance.now();
    let frameTick = 0;

    const draw = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 16.6667, 0.5), 2);
      lastTime = now;
      frameTick += dt;

      ctx.clearRect(0, 0, width, height);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
      ctx.shadowBlur = 3;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        flake.x += Math.sin(frameTick * flake.swaySpeed + flake.phase) * flake.driftX * dt;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) {
          flake.x = -10;
        } else if (flake.x < -10) {
          flake.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity.toFixed(2)})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 z-[45] pointer-events-none"
    />
  );
}
