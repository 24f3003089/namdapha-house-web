"use client";

import { useEffect, useRef } from "react";

type EmberCanvasProps = {
  count?: number;
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  hue: "gold" | "ember" | "spore";
};

/**
 * Lightweight 2D Canvas particle layer rendering drifting golden forest spores
 * and faint campfire embers across dark hero scenes. Respects
 * `prefers-reduced-motion` and pauses automatically when off-screen or hidden.
 */
export function EmberCanvas({ count = 42, className = "" }: EmberCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1;
    let height = 1;
    let raf = 0;
    let running = false;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (fromBottom = false): Particle => {
      const roll = Math.random();
      const hue: Particle["hue"] =
        roll < 0.5 ? "gold" : roll < 0.8 ? "ember" : "spore";
      return {
        x: Math.random() * width,
        y: fromBottom ? height + Math.random() * 40 : Math.random() * height,
        r: hue === "spore" ? 1.1 + Math.random() * 2.1 : 0.9 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -(0.16 + Math.random() * 0.42),
        alpha: 0.22 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        hue,
      };
    };

    resize();
    const particles: Particle[] = Array.from({ length: count }, () => spawn(false));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const sec = t * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(sec * 0.9 + p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -12 || p.x < -16 || p.x > width + 16) {
          particles[i] = spawn(true);
          continue;
        }

        const flicker = 0.65 + 0.35 * Math.sin(sec * 2.2 + p.phase);
        const a = p.alpha * flicker;

        const color =
          p.hue === "ember"
            ? `rgba(255, 105, 41, ${a})`
            : p.hue === "gold"
              ? `rgba(255, 181, 55, ${a})`
              : `rgba(255, 241, 212, ${a * 0.72})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = p.r * 5;
        ctx.shadowColor =
          p.hue === "ember"
            ? "rgba(255, 105, 41, 0.7)"
            : "rgba(255, 181, 55, 0.65)";
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const tick = (t: number) => {
      draw(t);
      raf = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    start();

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) start();
        else stop();
      },
      { rootMargin: "100px" },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
