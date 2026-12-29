"use client";

import { useEffect, useRef } from "react";

export default function StretchCurtainOverlay({
  mode = "white", // "white" | "color"
  opacity = 0.14,
  speed = 1, // 0.25 = very slow, 1 = default, 2.5 = fast
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId;
    const safeSpeed = Math.max(0, Number(speed) || 0);

    // Sparse, wide ribbons so the effect reads as subtle glass drift
    const columns = Array.from({ length: 14 }, (_, i) => ({
      baseX: i / 14,
      width: 0.035 + ((i * 19) % 7) * 0.012,
      speed: (i % 2 === 0 ? 1 : -1) * (0.006 + ((i * 7) % 5) * 0.0012),
      phase: i * 1.15,
      hue: (i * 38) % 360,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const render = (time) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const t = reducedMotion ? 0 : time * 0.00025 * safeSpeed;
      ctx.clearRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      for (const col of columns) {
        const offset = Math.sin(t * (col.speed * 35) + col.phase) * 0.035;
        const x = ((((col.baseX + offset) % 1) + 1) % 1) * w;
        const colW =
          col.width * w * (0.9 + 0.15 * Math.cos(t * 1.4 + col.phase));
        const alpha =
          opacity * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + col.phase)));

        const grad = ctx.createLinearGradient(0, 0, 0, h);
        if (mode === "color") {
          grad.addColorStop(0, `hsla(${col.hue}, 80%, 65%, ${alpha * 0.35})`);
          grad.addColorStop(
            0.5,
            `hsla(${(col.hue + 40) % 360}, 80%, 60%, ${alpha * 0.6})`
          );
          grad.addColorStop(
            1,
            `hsla(${(col.hue + 80) % 360}, 80%, 65%, ${alpha * 0.3})`
          );
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.2})`);
          grad.addColorStop(0.5, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${alpha * 0.15})`);
        }

        ctx.fillStyle = grad;
        ctx.fillRect(x, 0, colW, h);
      }

      ctx.restore();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, opacity, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}