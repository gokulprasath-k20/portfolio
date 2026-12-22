"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageTransition, PageTransitionHandle } from "./PageTransition";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "skills",
  "experience",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
  refreshScroll: () => void;
  activeSection: SectionId;
  scrollProgress: number;
  isNavigating: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  refreshScroll: () => {},
  activeSection: "home",
  scrollProgress: 0,
  isNavigating: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function getHeaderHeight(): number {
  const nav = document.querySelector("header nav");
  if (!nav) return 80;
  return Math.ceil(nav.getBoundingClientRect().height);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const transitionRef = useRef<PageTransitionHandle>(null);
  const lockingRef = useRef<boolean>(false);
  const unlockTimerRef = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const computeActiveSection = useCallback(() => {
    const headerH = getHeaderHeight();
    const scrollY = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    setScrollProgress(maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0);

    if (lockingRef.current) return;

    // Snap to contact cleanly when at the bottom of the page
    if (maxScroll > 0 && scrollY >= maxScroll - 48) {
      setActiveSection("contact");
      return;
    }

    // Account for navbar height + comfortable reading line (18% below navbar)
    const probeY = headerH + Math.min(window.innerHeight * 0.18, 140);
    let current: SectionId = "home";

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= probeY) {
        current = id;
      }
    }

    setActiveSection(current);
  }, []);

  const refreshScroll = useCallback(() => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      computeActiveSection();
    });
  }, [computeActiveSection]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      });

      lenisRef.current = lenis;

      // Single unified frame loop: Lenis <-> GSAP ScrollTrigger
      lenis.on("scroll", () => {
        ScrollTrigger.update();
        computeActiveSection();
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener("scroll", computeActiveSection, { passive: true });
    }

    // Refresh ScrollTrigger accurately once fonts, images, and layout settle
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    window.addEventListener("resize", computeActiveSection, { passive: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        computeActiveSection();
      });
    }

    // Watch main content height changes (e.g. Skills tab filter, images loading)
    let resizeDebounce: number | null = null;
    const mainEl = document.querySelector("main");
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && mainEl
        ? new ResizeObserver(() => {
            if (resizeDebounce) window.clearTimeout(resizeDebounce);
            resizeDebounce = window.setTimeout(() => {
              ScrollTrigger.refresh();
              computeActiveSection();
            }, 120);
          })
        : null;
    if (mainEl && resizeObserver) {
      resizeObserver.observe(mainEl);
    }

    // Handle initial URL hash & browser back/forward hash navigation
    const jumpToHash = () => {
      if (!window.location.hash) return;
      const hashId = window.location.hash.slice(1);
      const targetEl = document.getElementById(hashId);
      if (!targetEl) return;
      lenis?.resize();
      const headerH = getHeaderHeight();
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const top = Math.min(
        maxScroll,
        Math.max(
          0,
          Math.round(targetEl.getBoundingClientRect().top + window.scrollY - headerH)
        )
      );
      if (lenis) {
        lenis.scrollTo(top, { immediate: true, force: true });
      } else {
        window.scrollTo({ top, behavior: "auto" });
      }
      ScrollTrigger.refresh();
      computeActiveSection();
    };

    window.addEventListener("hashchange", jumpToHash);
    if (window.location.hash) {
      window.setTimeout(jumpToHash, 120);
    } else {
      computeActiveSection();
    }

    return () => {
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      if (resizeDebounce) window.clearTimeout(resizeDebounce);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", computeActiveSection);
      window.removeEventListener("scroll", computeActiveSection);
      window.removeEventListener("hashchange", jumpToHash);
      resizeObserver?.disconnect();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [computeActiveSection]);

  const scrollTo = useCallback(
    (target: string | number) => {
      const lenis = lenisRef.current;
      // Ensure Lenis internal dimensions match live DOM before measuring target offset
      lenis?.resize();

      const headerH = getHeaderHeight();
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      let targetTop = 0;
      let nextSection: SectionId | null = null;

      if (typeof target === "number") {
        targetTop = Math.min(maxScroll, Math.max(0, Math.round(target)));
        if (targetTop === 0) nextSection = "home";
      } else {
        const cleanId = target.replace(/^#/, "");
        if (cleanId === "home") {
          targetTop = 0;
          nextSection = "home";
        } else {
          const el = document.getElementById(cleanId);
          if (!el) return;
          targetTop = Math.min(
            maxScroll,
            Math.max(
              0,
              Math.round(el.getBoundingClientRect().top + window.scrollY - headerH)
            )
          );
          if ((SECTION_IDS as readonly string[]).includes(cleanId)) {
            nextSection = cleanId as SectionId;
          }
        }
      }

      // Skip transition if already aligned at target section
      if (Math.abs(window.scrollY - targetTop) < 12) {
        if (nextSection) setActiveSection(nextSection);
        return;
      }

      if (nextSection) {
        lockingRef.current = true;
        setIsNavigating(true);
        setActiveSection(nextSection);
        if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      }

      const jumpNow = () => {
        if (lenis) {
          lenis.scrollTo(targetTop, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: targetTop, behavior: "auto" });
        }
        ScrollTrigger.refresh();
        ScrollTrigger.update();
        computeActiveSection();
      };

      const finish = () => {
        lockingRef.current = false;
        setIsNavigating(false);
        ScrollTrigger.update();
        computeActiveSection();
      };

      if (transitionRef.current) {
        transitionRef.current.play(jumpNow, finish);
        // Safety fallback unlock
        unlockTimerRef.current = window.setTimeout(finish, 1400);
      } else {
        jumpNow();
        finish();
      }
    },
    [computeActiveSection]
  );

  return (
    <SmoothScrollContext.Provider
      value={{ scrollTo, refreshScroll, activeSection, scrollProgress, isNavigating }}
    >
      {children}
      <PageTransition ref={transitionRef} />
    </SmoothScrollContext.Provider>
  );
}

export default SmoothScroll;
