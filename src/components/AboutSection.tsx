"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    num: "01",
    title: "Clean Code",
    description:
      "Maintainable, well-structured applications built with clear architecture and practical engineering standards.",
  },
  {
    num: "02",
    title: "UI/UX Focus",
    description:
      "Intuitive interfaces shaped by strong visual hierarchy, thoughtful spacing, and an eye for craft.",
  },
  {
    num: "03",
    title: "Performance",
    description:
      "Fast, responsive web experiences optimized for real-world devices and smooth interactions.",
  },
  {
    num: "04",
    title: "Collaboration",
    description:
      "Clear communication working across developers, healthcare staff, and creative teams.",
  },
];

export function AboutSection() {
  const { contact } = portfolioData;
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Decorative line expands/contracts strictly with scroll progress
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
              end: "top 55%",
              scrub: 0.6,
            },
          }
        );
      }

      // Masked heading line reveal
      const heading = scope.querySelector("[data-about-heading]");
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

      // Narrative paragraphs staggered vertical reveal (reversible)
      const paragraphs = scope.querySelectorAll("[data-about-para]");
      gsap.fromTo(
        paragraphs,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: paragraphs[0],
            start: "top 88%",
            end: "bottom 58%",
            scrub: 0.7,
          },
        }
      );

      // Horizontal slide-in key facts rows (reversible)
      const factRows = scope.querySelectorAll("[data-about-fact]");
      gsap.fromTo(
        factRows,
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: factRows[0],
            start: "top 90%",
            end: "bottom 64%",
            scrub: 0.7,
          },
        }
      );

      // Core Principles rows: Loopsii-inspired 3D perspective fold + clip-path reveal (reversible!)
      const pillarRows = scope.querySelectorAll("[data-about-pillar]");
      pillarRows.forEach((row) => {
        gsap.fromTo(
          row,
          {
            y: 34,
            opacity: 0.15,
            rotateX: -12,
            scale: 0.95,
            transformOrigin: "50% 0%",
            clipPath: "inset(0% 0% 18% 0%)",
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              end: "top 68%",
              scrub: 0.35,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const facts = [
    { label: "Location", value: contact.location || "Salem, Tamil Nadu, India" },
    { label: "Education", value: "B.Tech Information Technology (Pursuing)" },
    { label: "Current Role", value: "Video Editor — Trident Creative Lab" },
    { label: "Focus", value: "Next.js, React, AI & Visual Media" },
  ];

  return (
    <SectionWrapper id="about" className="border-y border-line">
      <div
        ref={scopeRef}
        className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
      >
        {/* Left Sticky Narrative Column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            <span className="text-fg-muted">01</span>
            <span
              data-scrub-line
              className="h-[2px] w-8 origin-left rounded-full bg-gradient-to-r from-[#984308] to-accent"
              aria-hidden="true"
            />
            <span>About me</span>
          </div>

          <div className="overflow-hidden">
            <h2
              data-about-heading
              className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-4xl lg:text-5xl will-change-transform"
            >
              Engineering rigor meets{" "}
              <span className="text-accent">visual storytelling.</span>
            </h2>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-fg-secondary sm:text-[0.98rem]">
            <p data-about-para className="will-change-transform">
              My journey began with a strong passion for both technology and storytelling.
              Working as a Video Editor at Trident Creative Lab has sharpened my eye for
              pacing, visual clarity, and brand identity.
            </p>
            <p data-about-para className="will-change-transform">
              Alongside creative work, I build full-stack web applications as a freelancer
              and gained hands-on experience developing hospital application systems at
              Valli Super Speciality Hospital.
            </p>
            <p data-about-para className="will-change-transform">
              Blending development with video editing allows me to approach products from
              both angles: dependable engineering paired with engaging, modern visuals.
            </p>
          </div>

          {/* Minimal Hairline Key Facts */}
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <div
                key={fact.label}
                data-about-fact
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between will-change-transform"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-fg sm:text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Hairline Numbered Principles */}
        <div className="lg:pt-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
            Core Principles
          </p>
          <div className="divide-y divide-line border-y border-line [perspective:900px]">
            {pillars.map((pillar) => (
              <div
                key={pillar.num}
                data-about-pillar
                className="group flex items-start gap-5 py-6 transition-colors hover:bg-white/[0.02] sm:gap-7 sm:px-3 will-change-transform"
              >
                <span className="font-mono text-sm font-medium text-accent">
                  {pillar.num}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-fg transition-colors group-hover:text-accent sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-fg-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-fg-secondary">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
