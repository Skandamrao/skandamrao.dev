"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  phase: number;
}

/**
 * Calm, engineering-grade animated canvas background.
 * Renders drifting precision nodes with delicate proximity hairlines and
 * subtle cursor illumination — automatically adapts to dark/light themes,
 * pauses when tab is hidden, and respects prefers-reduced-motion.
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.getAttribute("data-theme") !== "light";

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const computeNodeCount = (w: number, h: number) => {
      const area = w * h;
      if (w < 640) return Math.min(34, Math.max(22, Math.floor(area / 12000)));
      return Math.min(72, Math.max(42, Math.floor(area / 18000)));
    };

    let nodes: NodePoint[] = [];

    const seedNodes = () => {
      const count = computeNodeCount(width, height);
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        baseRadius: i % 6 === 0 ? 1.85 : 1.15,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const syncTheme = () => {
      isDark = document.documentElement.getAttribute("data-theme") !== "light";
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural light wash near pointer
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          280
        );
        if (isDark) {
          grad.addColorStop(0, "rgba(96, 165, 250, 0.09)");
          grad.addColorStop(1, "rgba(96, 165, 250, 0)");
        } else {
          grad.addColorStop(0, "rgba(37, 99, 235, 0.06)");
          grad.addColorStop(1, "rgba(37, 99, 235, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const maxDist = width < 640 ? 110 : 148;
      const pointerDist = 185;
      const lineRgb = isDark ? "244, 244, 245" : "24, 24, 27";
      const accentRgb = isDark ? "96, 165, 250" : "37, 99, 235";

      // Update positions gently
      if (!prefersReduced) {
        const t = time * 0.00045;
        for (const n of nodes) {
          n.x += n.vx + Math.sin(t + n.phase) * 0.08;
          n.y += n.vy + Math.cos(t * 0.9 + n.phase) * 0.07;

          if (n.x < -20) n.x = width + 20;
          else if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          else if (n.y > height + 20) n.y = -20;
        }
      }

      // Draw delicate connecting edges
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist >= maxDist) continue;

          const baseAlpha = (1 - dist / maxDist) * (isDark ? 0.11 : 0.075);

          let nearPointer = false;
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const pDist = Math.hypot(mx - pointer.x, my - pointer.y);
            if (pDist < pointerDist) {
              nearPointer = true;
              const boost = (1 - pDist / pointerDist) * (isDark ? 0.28 : 0.2);
              ctx.strokeStyle = `rgba(${accentRgb}, ${(baseAlpha + boost).toFixed(3)})`;
            }
          }

          if (!nearPointer) {
            ctx.strokeStyle = `rgba(${lineRgb}, ${baseAlpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw nodes with gentle breathing pulse
      for (const n of nodes) {
        const pulse = prefersReduced
          ? 0
          : Math.sin(time * 0.0018 + n.phase) * 0.35;
        let alpha = isDark ? 0.28 : 0.22;
        let isAccent = false;

        if (pointer.active) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < pointerDist) {
            const boost = 1 - d / pointerDist;
            alpha = Math.min(0.85, alpha + boost * 0.55);
            isAccent = true;
          }
        }

        ctx.fillStyle = isAccent
          ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
          : `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.7, n.baseRadius + pulse), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      drawFrame(time);
      rafId = window.requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReduced) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    syncTheme();

    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("smr-theme-change", syncTheme);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("smr-theme-change", syncTheme);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural perspective grid anchored at top */}
      <div className="bg-arch-grid absolute inset-0" />

      {/* Slow drifting ambient light sweep */}
      <div className="ambient-sweep absolute -top-1/3 left-1/2 h-[720px] w-[1100px] -translate-x-1/2 rounded-full" />

      {/* Live interactive vector-node canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
