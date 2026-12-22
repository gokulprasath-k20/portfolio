"use client";

import { useSmoothScroll } from "./SmoothScroll";
import { cn } from "@/lib/utils";

const chapters = [
  { id: "home", label: "00", title: "Home" },
  { id: "about", label: "01", title: "About me" },
  { id: "projects", label: "02", title: "Portfolio" },
  { id: "skills", label: "03", title: "Skills" },
  { id: "experience", label: "04", title: "Experience" },
  { id: "contact", label: "05", title: "Contact me" },
] as const;

export function ScrollChapterRail() {
  const { scrollTo, activeSection, scrollProgress } = useSmoothScroll();

  return (
    <aside
      aria-label="Section progress"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <div className="relative flex flex-col items-center gap-3.5 py-2">
        {/* Track */}
        <div
          className="absolute top-2 bottom-2 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white/[0.08]"
          aria-hidden="true"
        />
        {/* Active scroll-linked fill synchronized with main navbar progress */}
        <div
          className="absolute top-2 bottom-2 left-1/2 w-[2px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-[#984308] via-accent to-[#ff8524] will-change-transform"
          style={{ transform: `scaleY(${scrollProgress})` }}
          aria-hidden="true"
        />

        {chapters.map((chapter) => {
          const isActive = activeSection === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollTo(`#${chapter.id}`)}
              aria-label={`Jump to ${chapter.title}`}
              aria-current={isActive ? "location" : undefined}
              title={chapter.title}
              className="group relative z-10 flex h-5 w-5 items-center justify-center"
            >
              <span
                className={cn(
                  "block rounded-full border transition-all duration-300",
                  isActive
                    ? "h-2.5 w-2.5 border-accent bg-accent shadow-[0_0_10px_rgba(253,111,0,0.85)]"
                    : "h-2 w-2 border-white/25 bg-canvas group-hover:scale-125 group-hover:border-accent group-hover:bg-accent"
                )}
              />
              <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded border border-line bg-surface/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {chapter.label} {chapter.title}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
