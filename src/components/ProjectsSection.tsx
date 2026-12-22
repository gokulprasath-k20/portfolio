"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Project } from "@/types";
import { ProjectPreview } from "./ProjectPreview";
import { SectionHeader, SectionWrapper } from "./SectionWrapper";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const activeProject = projects[activeIndex] ?? projects[0];
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Header decorative line + heading reveal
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

      // Desktop project index rows: clip-path wipe + horizontal slide (reversible)
      const indexRows = scope.querySelectorAll("[data-project-row]");
      indexRows.forEach((row) => {
        gsap.fromTo(
          row,
          { x: -28, opacity: 0.15, clipPath: "inset(0% 18% 0% 0%)" },
          {
            x: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 95%",
              end: "top 68%",
              scrub: 0.35,
            },
          }
        );
      });

      // Desktop sticky showcase card: Loopsii-inspired 3D perspective tilt + scale 0.90 -> 1.00
      const showcase = scope.querySelector("[data-project-showcase]");
      if (showcase) {
        gsap.fromTo(
          showcase,
          {
            scale: 0.9,
            rotateX: -10,
            transformOrigin: "50% 0%",
            opacity: 0.25,
            y: 36,
          },
          {
            scale: 1,
            rotateX: 0,
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: showcase,
              start: "top 94%",
              end: "top 62%",
              scrub: 0.4,
            },
          }
        );
      }

      const previewMask = scope.querySelector("[data-preview-mask]");
      if (previewMask) {
        gsap.fromTo(
          previewMask,
          { clipPath: "inset(14% 0% 0% 0% round 12px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            ease: "none",
            scrollTrigger: {
              trigger: previewMask,
              start: "top 90%",
              end: "top 52%",
              scrub: 0.7,
            },
          }
        );
      }

      // Mobile/tablet project cards: individual scale 0.90 -> 1.00 + clip-path reveal
      const mobileCards = scope.querySelectorAll("[data-mobile-project]");
      mobileCards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.9, y: 42, opacity: 0.2 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              end: "top 60%",
              scrub: 0.65,
            },
          }
        );

        const mask = card.querySelector("[data-mobile-mask]");
        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: "inset(12% 0% 0% 0% round 12px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 12px)",
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "top 56%",
                scrub: 0.65,
              },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [selectedProject]);

  return (
    <SectionWrapper id="projects" className="border-b border-line">
      <div ref={scopeRef}>
        <SectionHeader
          index="02"
          label="Portfolio"
          title="Interactive index of"
          accentWord="shipped products."
          description="Hover or select any project to preview its architecture and features live—click Case Study for the full breakdown."
        />

        {/* Desktop: Interactive Editorial Index + Sticky Live Preview Showcase */}
        <div className="hidden lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left Interactive Project Index */}
          <div className="divide-y divide-line border-y border-line">
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-project-row
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 py-6 text-left transition-all duration-200 will-change-transform",
                    isActive ? "pl-5" : "pl-0 hover:pl-3"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-4 bottom-4 left-0 w-[3px] rounded-full transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-b from-accent to-[#984308] opacity-100"
                        : "opacity-0"
                    )}
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs transition-colors",
                          isActive ? "text-accent" : "text-fg-muted"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
                        {project.category}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "mt-1.5 font-display text-3xl font-semibold tracking-tight transition-colors",
                        isActive ? "text-fg" : "text-fg-secondary group-hover:text-fg"
                      )}
                    >
                      {project.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    className={cn(
                      "h-5 w-5 shrink-0 transition-all duration-200",
                      isActive
                        ? "translate-x-0.5 -translate-y-0.5 text-accent"
                        : "text-fg-muted group-hover:text-fg"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Sticky Live Showcase Panel */}
          <div className="sticky top-28 self-start [perspective:1100px]">
            <div
              data-project-showcase
              className="overflow-hidden rounded-2xl border border-line-strong bg-surface/92 p-6 shadow-2xl shadow-black/45 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    data-preview-mask
                    className="group transition-transform duration-300 hover:scale-[1.015] will-change-transform"
                  >
                    <ProjectPreview project={activeProject} />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {activeProject.featured
                          ? "Flagship Project"
                          : activeProject.category}
                      </span>
                      <span className="font-mono text-xs text-fg-muted">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-fg">
                      {activeProject.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {activeProject.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-line bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-fg-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="btn-sweep inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
                      >
                        Case Study
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${activeProject.title}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-canvas px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </a>
                      )}

                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${activeProject.title} on GitHub`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-canvas text-fg-secondary transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet: Vertical Stack with Bidirectional Scale & Mask */}
        <div className="space-y-5 lg:hidden">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              data-mobile-project
              className="obsidian-card group rounded-2xl p-5 sm:p-6 will-change-transform"
            >
              <div data-mobile-mask>
                <ProjectPreview project={project} />
              </div>

              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {String(idx + 1).padStart(2, "0")} · {project.category}
                </span>

                <h3 className="mt-2 font-display text-xl font-semibold text-fg sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-canvas/80 px-2 py-0.5 font-mono text-[11px] text-fg-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-canvas/70 px-3 text-xs font-medium text-fg-secondary transition-colors hover:border-accent/40 hover:text-fg"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View source code for ${project.title} on GitHub`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas/70 text-fg-secondary transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              tabIndex={-1}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study dialog"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-fg-secondary transition-colors hover:border-accent/40 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {selectedProject.category}
              </p>
              <h3
                id="case-study-title"
                className="mt-2 pr-10 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5">
                <ProjectPreview project={selectedProject} />
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.architectureNote && (
                  <div className="rounded-xl border border-line bg-canvas/70 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Architecture
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {selectedProject.architectureNote}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-canvas/70 px-2.5 py-1 font-mono text-xs text-fg-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Visit Live Site
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-canvas px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View Source Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
