"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0.35 (far) to 1.0 (near)
  isAnchor: boolean;
  phase: number;
}

/**
 * Refined Swiss-editorial ambient canvas background.
 * Layers slow topographic contour curves, scroll-reactive parallax nodes,
 * faint architectural crosshair anchors, and subtle cobalt pointer illumination.
 * Strictly locked to the project's monochrome + cobalt palette (#60A5FA / #2563EB).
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
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let isDark = document.documentElement.getAttribute("data-theme") !== "light";

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false,
    };

    const computeNodeCount = (w: number, h: number) => {
      const area = w * h;
      if (w < 640) return Math.min(34, Math.max(22, Math.floor(area / 12000)));
      return Math.min(68, Math.max(40, Math.floor(area / 19000)));
    };

    let nodes: NodePoint[] = [];

    const seedNodes = () => {
      const count = computeNodeCount(width, height);
      nodes = Array.from({ length: count }, (_, i) => {
        const depth = 0.35 + ((i * 37) % 100) / 150; // evenly distributed depth layers
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24 * depth,
          vy: (Math.random() - 0.5) * 0.2 * depth,
          depth,
          isAnchor: i % 8 === 0,
          phase: Math.random() * Math.PI * 2,
        };
      });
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
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const drawContours = (time: number, accentRgb: string, lineRgb: string) => {
      const t = prefersReduced ? 0 : time * 0.00028;
      const curves = [
        { yRatio: 0.28, amp: 28, freq: 0.0022, speed: 1, alpha: isDark ? 0.07 : 0.055, cobalt: true },
        { yRatio: 0.54, amp: 34, freq: 0.0018, speed: -0.75, alpha: isDark ? 0.055 : 0.04, cobalt: false },
        { yRatio: 0.79, amp: 24, freq: 0.0025, speed: 0.6, alpha: isDark ? 0.045 : 0.035, cobalt: false },
      ];

      ctx.lineWidth = 0.9;
      for (let c = 0; c < curves.length; c++) {
        const cfg = curves[c];
        const baseY = height * cfg.yRatio - ((smoothScroll * (0.04 + c * 0.02)) % 120);
        ctx.beginPath();
        const step = width < 640 ? 28 : 20;
        for (let x = -step; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * cfg.freq + t * cfg.speed + c * 1.9) * cfg.amp +
            Math.cos(x * cfg.freq * 0.5 - t * 0.6 + c) * (cfg.amp * 0.45);
          if (x <= 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cfg.cobalt
          ? `rgba(${accentRgb}, ${cfg.alpha})`
          : `rgba(${lineRgb}, ${cfg.alpha})`;
        ctx.stroke();
      }
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer & scroll interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      smoothScroll += (scrollY - smoothScroll) * 0.08;

      const lineRgb = isDark ? "244, 244, 245" : "24, 24, 27";
      const accentRgb = isDark ? "96, 165, 250" : "37, 99, 235";

      // 1. Soft cobalt pointer wash
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          320
        );
        if (isDark) {
          grad.addColorStop(0, "rgba(96, 165, 250, 0.11)");
          grad.addColorStop(0.45, "rgba(96, 165, 250, 0.035)");
          grad.addColorStop(1, "rgba(96, 165, 250, 0)");
        } else {
          grad.addColorStop(0, "rgba(37, 99, 235, 0.075)");
          grad.addColorStop(0.45, "rgba(37, 99, 235, 0.02)");
          grad.addColorStop(1, "rgba(37, 99, 235, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Slow flowing topographic contour lines
      drawContours(time, accentRgb, lineRgb);

      // 3. Compute scroll-parallax screen positions
      const t = time * 0.0004;
      const screenPos = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx + Math.sin(t + n.phase) * 0.06 * n.depth;
          n.y += n.vy + Math.cos(t * 0.85 + n.phase) * 0.05 * n.depth;
          if (n.x < -24) n.x = width + 24;
          else if (n.x > width + 24) n.x = -24;
          if (n.y < -24) n.y = height + 24;
          else if (n.y > height + 24) n.y = -24;
        }
        // Subtle vertical wrap parallax
        const parallaxOffset = smoothScroll * 0.09 * n.depth;
        let py = (n.y - parallaxOffset) % height;
        if (py < 0) py += height;
        return { x: n.x, y: py, node: n };
      });

      const maxDist = width < 640 ? 115 : 158;
      const pointerDist = 200;

      // 4. Precision proximity edges
      ctx.lineWidth = 0.7;
      for (let i = 0; i < screenPos.length; i++) {
        const a = screenPos[i];
        for (let j = i + 1; j < screenPos.length; j++) {
          const b = screenPos[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist >= maxDist) continue;

          // Prevent wrapping artifacts across screen edges
          if (Math.abs(dy) > maxDist) continue;

          const depthFactor = (a.node.depth + b.node.depth) * 0.5;
          const baseAlpha = (1 - dist / maxDist) * (isDark ? 0.13 : 0.085) * depthFactor;

          let strokeColor = `rgba(${lineRgb}, ${baseAlpha.toFixed(3)})`;
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const pDist = Math.hypot(mx - pointer.x, my - pointer.y);
            if (pDist < pointerDist) {
              const boost = (1 - pDist / pointerDist) * (isDark ? 0.34 : 0.24);
              strokeColor = `rgba(${accentRgb}, ${(baseAlpha + boost).toFixed(3)})`;
            }
          }

          ctx.strokeStyle = strokeColor;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 5. Nodes & architectural crosshair anchors
      for (const p of screenPos) {
        const n = p.node;
        const pulse = prefersReduced ? 0 : Math.sin(time * 0.0016 + n.phase) * 0.28;
        const radius = Math.max(0.75, (n.isAnchor ? 2.1 : 1.15) * (0.65 + n.depth * 0.55) + pulse);
        let alpha = (isDark ? 0.28 : 0.22) * (0.6 + n.depth * 0.5);
        let highlight = false;

        if (pointer.active) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < pointerDist) {
            const boost = 1 - d / pointerDist;
            alpha = Math.min(0.92, alpha + boost * 0.62);
            highlight = true;
          }
        }

        ctx.fillStyle = highlight
          ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
          : `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp hairline crosshair on anchor nodes
        if (n.isAnchor) {
          const arm = highlight ? 8 : 5.5;
          ctx.strokeStyle = highlight
            ? `rgba(${accentRgb}, ${(alpha * 0.72).toFixed(3)})`
            : `rgba(${lineRgb}, ${(alpha * 0.5).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, p.y);
          ctx.lineTo(p.x + arm, p.y);
          ctx.moveTo(p.x, p.y - arm);
          ctx.lineTo(p.x, p.y + arm);
          ctx.stroke();
        }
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
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("smr-theme-change", syncTheme);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("smr-theme-change", syncTheme);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Fine architectural grid + radial dot mask */}
      <div className="bg-arch-grid absolute inset-0" />

      {/* Calm cobalt horizon glow anchored softly at top center */}
      <div className="ambient-sweep absolute -top-1/3 left-1/2 h-[740px] w-[1160px] -translate-x-1/2 rounded-full" />

      {/* Live interactive topographic contour & parallax node canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

      {/* Soft editorial edge vignette so center content stays ultra-legible */}
      <div className="ambient-vignette absolute inset-0" />
    </div>
  );
}
