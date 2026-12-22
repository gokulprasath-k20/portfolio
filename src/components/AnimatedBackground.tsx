"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Matte charcoal (#121212) backdrop with GSAP ScrollTrigger scrub parallax
 * driven by the unified Lenis ticker + subtle mouse-responsive warm light.
 */
export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const warmGlowRef = useRef<HTMLDivElement>(null);
  const depthGlowRef = useRef<HTMLDivElement>(null);
  const mouseGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const warm = warmGlowRef.current;
    const depth = depthGlowRef.current;
    const pointer = mouseGlowRef.current;
    if (!container || !warm || !depth) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(warm, {
        yPercent: 34,
        xPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      gsap.to(depth, {
        yPercent: -28,
        xPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      if (pointer && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
        const xTo = gsap.quickTo(pointer, "x", { duration: 0.9, ease: "power3.out" });
        const yTo = gsap.quickTo(pointer, "y", { duration: 0.9, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          xTo(e.clientX - window.innerWidth * 0.5);
          yTo(e.clientY - window.innerHeight * 0.5);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden bg-canvas pointer-events-none"
      aria-hidden="true"
    >
      {/* Signature warm orange glow */}
      <div
        ref={warmGlowRef}
        className="absolute top-[6%] left-[2%] h-[62vh] w-[58vw] will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 65% 58% at 45% 45%, rgba(253, 111, 0, 0.14), rgba(152, 67, 8, 0.05) 48%, transparent 74%)",
        }}
      />

      {/* Subtle warm ember depth on lower right */}
      <div
        ref={depthGlowRef}
        className="absolute -bottom-[16%] -right-[6%] h-[60vh] w-[56vw] will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 55% 55%, rgba(202, 89, 0, 0.12), rgba(230, 0, 38, 0.045) 50%, transparent 75%)",
        }}
      />

      {/* Subtle mouse-responsive warm haze (desktop only) */}
      <div
        ref={mouseGlowRef}
        className="absolute top-1/2 left-1/2 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(253, 111, 0, 0.055), transparent 65%)",
        }}
      />

      {/* Subtle local film grain */}
      <div className="absolute inset-0 film-grain opacity-[0.025] mix-blend-soft-light" />
    </div>
  );
}
