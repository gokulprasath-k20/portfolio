"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About me", href: "#about" },
  { name: "Portfolio", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact me", href: "#contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [morphed, setMorphed] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const { scrollTo, activeSection, scrollProgress, isNavigating } = useSmoothScroll();

  // Morph into floating pill past hero & auto-hide smoothly while scrolling down
  useEffect(() => {
    setMorphed(scrollProgress > 0.025);
  }, [scrollProgress]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      // Always keep visible near top, when drawer is open, or during navbar jump
      if (currentY < 80 || isOpen || isNavigating) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    lastScrollYRef.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen, isNavigating]);

  // Keep visible whenever a programmatic navbar navigation starts
  useEffect(() => {
    if (isNavigating) setHidden(false);
  }, [isNavigating]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleNavClick = useCallback(
    (href: string) => {
      setIsOpen(false);
      setHidden(false);
      scrollTo(href);
    },
    [scrollTo]
  );

  return (
    <>
      {/* Top-edge viewport scroll progress hairline (remains visible even when navbar hides) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#984308] via-accent to-[#ff8524] will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto flex h-20 max-w-6xl items-center justify-center px-4 sm:px-6 lg:px-8",
            hidden ? "pointer-events-none" : "pointer-events-auto"
          )}
        >
          <div
            className={cn(
              "flex w-full items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              morphed
                ? "max-w-4xl rounded-full border border-white/12 bg-surface/88 px-4 py-1.5 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-5"
                : "max-w-6xl rounded-none border border-transparent bg-transparent px-0 py-0"
            )}
          >
            {/* Custom GP Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              aria-label={`${portfolioData.personal.name} Portfolio — Home`}
              className="group flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03]"
            >
              <Image
                src="/logo.png"
                alt={`${portfolioData.personal.name} Portfolio`}
                width={130}
                height={72}
                priority
                className={cn(
                  "w-auto object-contain transition-all duration-300",
                  morphed ? "h-9 sm:h-10" : "h-11 sm:h-12"
                )}
              />
            </a>

            {/* Clean Center Text Links */}
            <div
              className={cn(
                "hidden lg:flex items-center transition-all duration-500",
                morphed ? "gap-5" : "gap-7"
              )}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap",
                      isActive ? "text-accent" : "text-fg-secondary hover:text-fg"
                    )}
                  >
                    {item.name}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-accent transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </a>
                );
              })}
            </div>

            {/* Right Solid Orange "Hire Me" Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                className={cn(
                  "btn-sweep inline-flex items-center justify-center bg-accent font-semibold text-accent-ink transition-all active:scale-[0.98] whitespace-nowrap",
                  morphed ? "rounded-full px-5 py-2 text-xs" : "rounded-lg px-6 py-2.5 text-sm"
                )}
              >
                Hire Me
              </a>
            </div>

            {/* Mobile / Tablet Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center border border-line bg-surface text-fg transition-colors hover:border-accent/50 lg:hidden",
                morphed ? "rounded-full" : "rounded-lg"
              )}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto border-b border-line bg-canvas/96 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={cn(
                        "rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent/10 text-accent"
                          : "text-fg-secondary hover:bg-surface hover:text-fg"
                      )}
                    >
                      {item.name}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className="btn-sweep mt-2 inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
