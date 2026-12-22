"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, Code2, Palette, Server } from "lucide-react";
import { portfolioData, skillCategories } from "@/data/portfolio";
import { SkillCategory } from "@/types";
import { SectionHeader, SectionWrapper } from "./SectionWrapper";
import { useSmoothScroll } from "./SmoothScroll";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const categoryMeta: Record<
  SkillCategory,
  { index: string; label: string; summary: string; icon: typeof Code2 }
> = {
  frontend: {
    index: "01",
    label: "Frontend",
    summary: "Responsive interfaces & interactive web applications",
    icon: Code2,
  },
  backend: {
    index: "02",
    label: "Backend",
    summary: "APIs, databases, real-time media & cloud storage",
    icon: Server,
  },
  ai: {
    index: "03",
    label: "AI & ML",
    summary: "Python workflows, ML toolkits & generative AI integrations",
    icon: Brain,
  },
  creative: {
    index: "04",
    label: "Creative",
    summary: "Video editing, motion graphics, design & visual storytelling",
    icon: Palette,
  },
};

const orderedCategories: SkillCategory[] = ["frontend", "backend", "ai", "creative"];

export function SkillsSection() {
  const { skills } = portfolioData;
  const { refreshScroll } = useSmoothScroll();
  const [activeFilter, setActiveFilter] = useState<SkillCategory | "all">("all");
  const scopeRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeFilter === "all" ? orderedCategories : [activeFilter];

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const line = scope.querySelector("[data-scrub-line]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top 88%",
              end: "top 58%",
              scrub: 0.6,
            },
          }
        );
      }

      const heading = scope.querySelector("[data-scrub-heading]");
      if (heading) {
        gsap.fromTo(
          heading,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.35,
            },
          }
        );
      }

      const desc = scope.querySelector("[data-scrub-fade]");
      if (desc) {
        gsap.fromTo(
          desc,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top 90%",
              end: "top 68%",
              scrub: 0.35,
            },
          }
        );
      }

      // Loopsii-inspired orbital arc icon rotation + wave-staggered skill pills (reversible!)
      const rows = scope.querySelectorAll("[data-skill-row]");
      rows.forEach((row) => {
        const icon = row.querySelector("[data-skill-icon]");
        const bar = row.querySelector("[data-skill-bar]");
        const pills = row.querySelectorAll("[data-skill-pill]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 95%",
            end: "top 64%",
            scrub: 0.35,
          },
        });

        if (icon) {
          tl.fromTo(
            icon,
            { scale: 0.72, rotate: -45, opacity: 0.15 },
            { scale: 1, rotate: 0, opacity: 1, ease: "none" },
            0
          );
        }

        if (bar) {
          tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.04);
        }

        if (pills.length > 0) {
          tl.fromTo(
            pills,
            {
              y: (i: number) => 22 + Math.sin(i * 0.9) * 14,
              scale: 0.88,
              opacity: 0.15,
            },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.06,
              ease: "none",
            },
            0.05
          );
        }
      });
    });

    return () => mm.revert();
  }, [activeFilter]);

  const handleFilterChange = (id: SkillCategory | "all") => {
    setActiveFilter(id);
    window.setTimeout(() => refreshScroll(), 320);
  };

  return (
    <SectionWrapper id="skills" className="border-b border-line">
      <div ref={scopeRef}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            label="Skills"
            title="Technical &"
            accentWord="creative stack."
            description="Organized as a crisp discipline ledger—switch tabs to focus on any area."
            className="mb-0 md:mb-0"
          />

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {skillCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(cat.id)}
                  className={cn(
                    "relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "border-accent/55 text-fg"
                      : "border-line bg-surface/60 text-fg-secondary hover:border-line-strong hover:text-fg"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-accent/20"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Editorial Discipline Ledger */}
        <div className="mt-10 divide-y divide-line border-y border-line">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const meta = categoryMeta[category];
              const Icon = meta.icon;
              const categorySkills = skills.filter((s) => s.category === category);

              return (
                <motion.div
                  key={category}
                  data-skill-row
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-5 py-7 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-10 md:py-8"
                >
                  {/* Left Discipline Title + Scroll-controlled Indicator Bar */}
                  <div className="flex items-start gap-4">
                    <div
                      data-skill-icon
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-surface text-accent will-change-transform"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        <span>{meta.index}</span>
                        <span className="text-fg-muted">
                          · {categorySkills.length} skills
                        </span>
                      </div>
                      <h3 className="mt-0.5 font-display text-2xl font-semibold text-fg">
                        {meta.label}
                      </h3>
                      <p className="mt-1 text-sm text-fg-secondary">{meta.summary}</p>
                      <div className="mt-3 h-[2px] w-full max-w-[200px] overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          data-skill-bar
                          className="h-full w-full origin-left bg-gradient-to-r from-[#984308] via-accent to-[#ff8524] will-change-transform"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Staggered Skill Pills */}
                  <div className="flex flex-wrap gap-2.5">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.name}
                        data-skill-pill
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/85 px-4 py-2 font-display text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/55 hover:bg-surface-hover hover:text-accent will-change-transform"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
