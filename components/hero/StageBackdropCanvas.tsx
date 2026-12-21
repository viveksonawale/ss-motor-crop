"use client";

import { useEffect, useRef } from "react";

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export function StageBackdropCanvas({
  energy,
  active,
}: {
  energy: number;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const energyRef = useRef(energy);
  const activeRef = useRef(active);

  useEffect(() => {
    energyRef.current = energy;
    activeRef.current = active;
  }, [energy, active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes: DustMote[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.8 + (i % 3) * 0.55,
      vx: ((i % 5) - 2) * 0.00018,
      vy: -0.00015 - (i % 4) * 0.00008,
      alpha: 0.14 + (i % 4) * 0.07,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const boost = activeRef.current ? 1 + energyRef.current * 2.8 : 1;

      for (const m of motes) {
        m.x += m.vx * boost;
        m.y += m.vy * boost;
        if (m.y < 0) m.y = 1;
        if (m.x < 0) m.x = 1;
        if (m.x > 1) m.x = 0;

        const px = m.x * width;
        const py = m.y * height;
        const distFromCenter = Math.abs(m.x - 0.5);
        const coneAlpha = Math.max(0, 1 - distFromCenter * 2.1) * m.alpha;

        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fillStyle =
          activeRef.current && energyRef.current > 0.35
            ? `rgba(229, 242, 0, ${coneAlpha * 1.15})`
            : `rgba(244, 244, 239, ${coneAlpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
