"use client";

import { useEffect, useRef } from "react";

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  color: [number, number, number];
  alpha: number;
}

// Warm palette RGB smoke wisps (#FD6F00 orange, #CA5900 burnt amber, soft warm smoke)
const SMOKE_COLORS: [number, number, number][] = [
  [253, 111, 0],  // #FD6F00 brand orange
  [230, 0, 38],   // #E60026 subtle logo red-orange spark
  [210, 200, 190], // warm charcoal-grey mist
];

/**
 * Interactive canvas mouse smoke trail + minimal custom cursor reticle.
 * Styled to match the matte charcoal (#121212) & warm orange (#FD6F00) palette.
 */
export function CursorSmoke() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (prefersReduced || !isFinePointer) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!canvas || !ring || !dot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.body.classList.add("has-custom-cursor");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const particles: SmokeParticle[] = [];
    const MAX_PARTICLES = 125;

    let mouseX = width * 0.5;
    let mouseY = height * 0.5;
    let prevX = mouseX;
    let prevY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;
    let isPointerInside = false;
    let isHoveringInteractive = false;
    let isMouseDown = false;
    let colorCounter = 0;

    const spawnSmoke = (x: number, y: number, speed: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        colorCounter++;
        const roll = colorCounter % 10;
        const color =
          roll < 5
            ? SMOKE_COLORS[0]
            : roll < 7
              ? SMOKE_COLORS[1]
              : SMOKE_COLORS[2];

        const angle = Math.random() * Math.PI * 2;
        const spread = Math.min(speed * 0.14, 2.2) * (0.4 + Math.random() * 0.9);
        const startRadius = 10 + Math.random() * 14;
        const maxRadius = 46 + Math.random() * 52 + Math.min(speed * 0.55, 28);

        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * spread * 0.5 + (mouseX - prevX) * 0.04,
          vy: Math.sin(angle) * spread * 0.45 - (0.35 + Math.random() * 0.65),
          radius: startRadius,
          maxRadius,
          life: 0,
          maxLife: 48 + Math.random() * 42,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.04,
          color,
          alpha: color === SMOKE_COLORS[2] ? 0.08 : color === SMOKE_COLORS[0] ? 0.14 : 0.1,
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      prevX = mouseX;
      prevY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;
      isPointerInside = true;

      const dx = mouseX - prevX;
      const dy = mouseY - prevY;
      const dist = Math.hypot(dx, dy);

      if (dist > 1.5) {
        const steps = Math.min(Math.max(1, Math.floor(dist / 10)), 4);
        for (let s = 0; s < steps; s++) {
          const t = (s + 1) / steps;
          spawnSmoke(prevX + dx * t, prevY + dy * t, dist, 1);
        }
      }

      const target = e.target as HTMLElement | null;
      isHoveringInteractive = Boolean(
        target?.closest('a, button, [role="button"], [role="tab"], input, textarea')
      );
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
    };

    const handlePointerDown = () => {
      isMouseDown = true;
      spawnSmoke(mouseX, mouseY, 18, 6);
    };

    const handlePointerUp = () => {
      isMouseDown = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        p.rotation += p.vRot;
        p.vx += Math.sin(p.life * 0.09 + p.rotation) * 0.03;
        p.vx *= 0.982;
        p.vy *= 0.985;
        p.vy -= 0.012;
        p.x += p.vx;
        p.y += p.vy;
        p.radius = p.radius + (p.maxRadius - p.radius) * 0.045;

        const fadeIn = Math.min(progress / 0.16, 1);
        const fadeOut = Math.pow(1 - progress, 1.8);
        const currentAlpha = p.alpha * fadeIn * fadeOut;

        if (currentAlpha <= 0.002) continue;

        const [r, g, b] = p.color;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${currentAlpha})`);
        grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${currentAlpha * 0.52})`);
        grad.addColorStop(0.75, `rgba(${r}, ${g}, ${b}, ${currentAlpha * 0.15})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      dotX += (mouseX - dotX) * 0.45;
      dotY += (mouseY - dotY) * 0.45;
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      const opacity = isPointerInside ? "1" : "0";
      const ringScale = isMouseDown ? 0.8 : isHoveringInteractive ? 1.55 : 1;
      const ringColor = isHoveringInteractive
        ? "rgba(253, 111, 0, 0.9)"
        : "rgba(253, 111, 0, 0.48)";
      const ringBg = isHoveringInteractive
        ? "rgba(253, 111, 0, 0.09)"
        : "rgba(253, 111, 0, 0.02)";

      dot.style.opacity = opacity;
      dot.style.transform = `translate3d(${dotX - 3.5}px, ${dotY - 3.5}px, 0) scale(${isMouseDown ? 1.4 : 1})`;

      ring.style.opacity = opacity;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${ringScale})`;
      ring.style.borderColor = ringColor;
      ring.style.backgroundColor = ringBg;

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40 hidden md:block"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-9 w-9 rounded-full border transition-[border-color,background-color,opacity] duration-200 md:block"
        style={{
          opacity: 0,
          borderColor: "rgba(253, 111, 0, 0.48)",
          willChange: "transform, opacity",
        }}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_10px_rgba(253,111,0,0.85)] transition-opacity duration-200 md:block"
        style={{
          opacity: 0,
          willChange: "transform, opacity",
        }}
        aria-hidden="true"
      />
    </>
  );
}
