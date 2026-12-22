"use client";

import Image from "next/image";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioData } from "@/data/portfolio";

export interface PageTransitionHandle {
  play: (onCovered: () => void, onDone?: () => void) => void;
}

const COLUMNS = [
  "bg-[#121212]",
  "bg-[#1b1b1b]/88 backdrop-blur-md",
  "bg-gradient-to-b from-[#984308] via-[#d95d00] to-[#171717]",
  "bg-[#1e1e1e]",
  "bg-[#1b1b1b]/88 backdrop-blur-md",
];

/**
 * Lightweight Valli-inspired 5-column vertical curtain transition
 * with centered transparent GP logo reveal.
 * - GPU-composited scaleY + scale + opacity only (zero layout shift)
 * - Fast ~760ms total cycle (no sluggish loading delays)
 * - Left-to-right cover wave, instant section jump under cover, right-to-left reveal wave
 */
export const PageTransition = forwardRef<PageTransitionHandle>(
  function PageTransition(_, ref) {
    const [active, setActive] = useState(false);
    const colsRef = useRef<(HTMLDivElement | null)[]>([]);
    const logoRef = useRef<HTMLDivElement>(null);
    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const isPlayingRef = useRef(false);

    useImperativeHandle(ref, () => ({
      play(onCovered: () => void, onDone?: () => void) {
        if (isPlayingRef.current) {
          // If user rapidly clicks another link mid-transition, just update destination cleanly
          onCovered();
          return;
        }

        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
          onCovered();
          onDone?.();
          return;
        }

        isPlayingRef.current = true;
        setActive(true);

        // Wait one animation frame so overlay nodes mount before tweening
        window.requestAnimationFrame(() => {
          const cols = colsRef.current.filter((n): n is HTMLDivElement => n !== null);
          const logo = logoRef.current;

          if (cols.length === 0 || !logo) {
            onCovered();
            setActive(false);
            isPlayingRef.current = false;
            onDone?.();
            return;
          }

          tlRef.current?.kill();

          gsap.set(cols, { scaleY: 0, transformOrigin: "50% 0%" });
          gsap.set(logo, { opacity: 0, scale: 0.88, y: 8 });

          const tl = gsap.timeline({
            onComplete: () => {
              setActive(false);
              isPlayingRef.current = false;
              onDone?.();
            },
          });

          // 1. Staggered left -> right downward curtain cover
          tl.to(cols, {
            scaleY: 1,
            duration: 0.3,
            stagger: { each: 0.032, from: "start" },
            ease: "power3.inOut",
          })
            // 2. Smooth GP logo reveal at peak coverage
            .to(
              logo,
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.22,
                ease: "power3.out",
              },
              "-=0.14"
            )
            // 3. Swap / align scroll position invisibly under full curtain cover
            .add(() => {
              onCovered();
            })
            // Brief crisp breath so the logo reads clearly without feeling slow
            .to({}, { duration: 0.14 })
            // 4. Logo dissolves softly out
            .to(logo, {
              opacity: 0,
              scale: 1.06,
              y: -6,
              duration: 0.18,
              ease: "power2.in",
            })
            // 5. Staggered right -> left upward reveal curtain
            .to(
              cols,
              {
                scaleY: 0,
                duration: 0.3,
                stagger: { each: 0.032, from: "end" },
                ease: "power3.inOut",
              },
              "-=0.1"
            );

          tlRef.current = tl;
        });
      },
    }));

    return (
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[120] ${
          active ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        {/* 5 equal vertical curtain strips */}
        <div className="grid h-full w-full grid-cols-5">
          {COLUMNS.map((cls, idx) => (
            <div
              key={idx}
              ref={(el) => {
                colsRef.current[idx] = el;
              }}
              className={`h-full w-full will-change-transform ${cls} border-r border-white/[0.04] last:border-r-0`}
              style={{ transform: "scaleY(0)", transformOrigin: "50% 0%" }}
            />
          ))}
        </div>

        {/* Centered GP logo overlay */}
        <div
          ref={logoRef}
          className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center will-change-transform"
          style={{ opacity: 0 }}
        >
          <div className="relative flex flex-col items-center gap-3 rounded-2xl bg-[#121212]/70 px-8 py-6 backdrop-blur-sm border border-white/[0.08] shadow-2xl shadow-black/60">
            <Image
              src="/logo.png"
              alt={`${portfolioData.personal.name} logo`}
              width={180}
              height={100}
              priority
              className="h-16 w-auto object-contain sm:h-20"
            />
            <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#984308] via-accent to-[#ff8524]" />
          </div>
        </div>
      </div>
    );
  }
);
