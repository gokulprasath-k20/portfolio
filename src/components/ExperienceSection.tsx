"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, SectionWrapper } from "./SectionWrapper";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const { experience } = portfolioData;
  const scopeRef = useRef<HTMLDivElement>(null);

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

      // Scroll-controlled vertical timeline spine (progresses forward & reverses backward!)
      const spine = scope.querySelector("[data-exp-spine]");
      const timelineBox = scope.querySelector("[data-exp-timeline]");
      if (spine && timelineBox) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineBox,
              start: "top 85%",
              end: "bottom 58%",
              scrub: 0.65,
            },
          }
        );
      }

      // Experience cards: smooth scale 0.90 -> 1.00 + vertical glide + dot pop
      const cards = scope.querySelectorAll("[data-exp-card]");
      cards.forEach((card, idx) => {
        const dot = card.querySelector("[data-exp-dot]");
        const accentBar = card.querySelector("[data-exp-bar]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 95%",
            end: "top 66%",
            scrub: 0.35,
          },
        });

        tl.fromTo(
          card,
          {
            scale: 0.9,
            rotateX: -10,
            transformOrigin: "50% 0%",
            y: 40,
            x: idx % 2 === 0 ? -16 : 16,
            opacity: 0.18,
          },
          { scale: 1, rotateX: 0, y: 0, x: 0, opacity: 1, ease: "none" },
          0
        );

        if (accentBar) {
          tl.fromTo(accentBar, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.1);
        }

        if (dot) {
          tl.fromTo(dot, { scale: 0 }, { scale: 1, ease: "none" }, 0.15);
        }
      });

      // Education banner: smooth clip-path mask + scale reveal (reversible)
      const edu = scope.querySelector("[data-exp-education]");
      if (edu) {
        gsap.fromTo(
          edu,
          {
            scale: 0.92,
            y: 36,
            opacity: 0.2,
            clipPath: "inset(0% 0% 18% 0% round 16px)",
          },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            ease: "none",
            scrollTrigger: {
              trigger: edu,
              start: "top 92%",
              end: "top 60%",
              scrub: 0.65,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <SectionWrapper id="experience" className="border-b border-line">
      <div ref={scopeRef}>
        <SectionHeader
          index="04"
          label="Experience"
          title="Roles &"
          accentWord="education."
          description="Practical experience combining creative video editing with hospital application development."
        />

        {/* Dual Architectural Split with Scroll-Controlled Center Timeline Spine */}
        <div data-exp-timeline className="relative">
          {/* Desktop center spine track + scroll-drawn progress line */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-px -translate-x-1/2 bg-line md:block"
            aria-hidden="true"
          />
          <div
            data-exp-spine
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#984308] via-accent to-[#ff8524] md:block will-change-transform"
            aria-hidden="true"
          />

          <div className="grid gap-6 md:grid-cols-2 md:gap-12 [perspective:1000px]">
            {experience.map((exp, index) => {
              const isPrimary = index % 2 === 0;
              return (
                <article
                  key={`${exp.company}-${exp.position}`}
                  data-exp-card
                  className="obsidian-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 will-change-transform"
                >
                  {/* Animated top accent bar */}
                  <div
                    data-exp-bar
                    className={
                      isPrimary
                        ? "absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-accent via-accent/65 to-transparent will-change-transform"
                        : "absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#984308] via-accent/70 to-transparent will-change-transform"
                    }
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                        <span
                          data-exp-dot
                          className="h-2 w-2 rounded-full bg-accent will-change-transform"
                          aria-hidden="true"
                        />
                        {exp.period}
                      </span>
                      <span className="font-display text-4xl font-bold leading-none text-white/[0.06] select-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-fg sm:text-2xl">
                          {exp.position}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-fg-secondary">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {exp.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-fg-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Full-Width Horizontal Education Banner */}
        <div
          data-exp-education
          className="relative mt-8 overflow-hidden rounded-2xl border border-line-strong bg-surface/90 p-6 sm:p-8 will-change-transform"
        >
          <div
            className="pointer-events-none absolute right-0 bottom-0 top-0 w-1/2 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 100% 50%, rgba(253, 111, 0, 0.14), transparent 72%)",
            }}
            aria-hidden="true"
          />
          <div className="relative grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Education &amp; Learning
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-fg">
                  B.Tech in Information Technology
                </h3>
                <p className="mt-1 font-mono text-xs text-fg-muted">Currently pursuing</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-fg-secondary sm:text-[0.98rem]">
              Continuously expanding my knowledge through online courses, workshops, and
              hands-on projects. I believe learning never stops—especially across modern
              web development, AI tooling, and creative media production.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
