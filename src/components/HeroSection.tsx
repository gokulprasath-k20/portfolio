"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { personal, contact, experience, projects } = portfolioData;
  const { scrollTo } = useSmoothScroll();
  const [resumeNote, setResumeNote] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitCircleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const hero = heroRef.current;
    const left = leftColRef.current;
    const portraitWrap = portraitWrapRef.current;
    const portraitCircle = portraitCircleRef.current;
    const statsEl = statsRef.current;
    if (!hero || !left || !portraitWrap || !portraitCircle || !statsEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Crisp cinematic mount reveal (only initial arrival above the fold)
      const introLines = left.querySelectorAll("[data-hero-intro]");
      gsap.fromTo(
        introLines,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        portraitCircle,
        { scale: 0.92, opacity: 0, clipPath: "circle(0% at 50% 50%)" },
        {
          scale: 1,
          opacity: 1,
          clipPath: "circle(52% at 50% 50%)",
          duration: 0.95,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
        }
      );

      // Gentle count-up for hero stats on mount
      const targets = [experience.length, projects.length, 10];
      const suffixes = ["", "", "+"];
      targets.forEach((target, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 0.95,
          delay: 0.35 + idx * 0.08,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffixes[idx]}`;
          },
        });
      });

      // Bidirectional Loopsii-inspired orbital detach exit timeline
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      exitTl
        .to(
          left.querySelectorAll("[data-hero-intro]"),
          {
            y: (i: number) => -(28 + i * 16),
            opacity: 0.12,
            stagger: 0.03,
            ease: "none",
          },
          0
        )
        .to(
          portraitWrap,
          {
            y: 88,
            scale: 0.86,
            rotate: -4,
            opacity: 0.18,
            ease: "none",
          },
          0
        )
        .to(
          statsEl,
          {
            y: -46,
            scale: 0.96,
            ease: "none",
          },
          0
        );

      // Subtle mouse-responsive parallax depth on portrait (desktop fine-pointer)
      if (window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
        const xTo = gsap.quickTo(portraitCircle, "x", {
          duration: 0.7,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(portraitCircle, "y", {
          duration: 0.7,
          ease: "power3.out",
        });
        const onMove = (e: PointerEvent) => {
          const rx = (e.clientX / window.innerWidth - 0.5) * 18;
          const ry = (e.clientY / window.innerHeight - 0.5) * 14;
          xTo(rx);
          yTo(ry);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    });

    return () => mm.revert();
  }, [experience.length, projects.length]);

  const handleResumeClick = () => {
    if (personal.hasResume) {
      window.open(personal.resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setResumeNote(true);
    window.setTimeout(() => setResumeNote(false), 5000);
  };

  const socialLinks = [
    { icon: Github, href: contact.github, label: "GitHub profile" },
    { icon: Linkedin, href: contact.linkedin, label: "LinkedIn profile" },
    { icon: Twitter, href: contact.twitter, label: "Twitter profile" },
    { icon: Mail, href: `mailto:${contact.email}`, label: "Send email" },
  ].filter((item): item is { icon: typeof Github; href: string; label: string } =>
    Boolean(item.href)
  );

  const stats = [
    { value: experience.length, suffix: "", label: "Experiences" },
    { value: projects.length, suffix: "", label: "Project done" },
    { value: 10, suffix: "+", label: "Happy Clients" },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center pt-24 pb-12 lg:pt-24 lg:pb-10"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Left Column */}
          <div ref={leftColRef} className="will-change-transform">
            <p
              data-hero-intro
              className="text-base font-medium text-fg-muted sm:text-lg"
            >
              Hi I am
            </p>

            <p
              data-hero-intro
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg/90 sm:text-3xl"
            >
              {personal.name}
            </p>

            <div className="overflow-hidden">
              <h1
                data-hero-intro
                className="text-orange-gradient mt-2 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
              >
                Full-Stack Developer
              </h1>
            </div>

            <p
              data-hero-intro
              className="mt-2 font-display text-base font-medium text-fg-secondary sm:text-lg"
            >
              &amp; Creative Technologist
            </p>

            {/* Circular Outlined Social Icons */}
            <div data-hero-intro className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/60 text-fg-secondary transition-all hover:border-accent hover:text-accent"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* CTAs with Magnetic pull on Hire Me */}
            <div data-hero-intro className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact");
                  }}
                  className="btn-sweep inline-flex items-center justify-center rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-accent-ink active:scale-[0.98] sm:text-base"
                >
                  Hire Me
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center justify-center rounded-lg border border-fg-secondary/60 bg-transparent px-7 py-3 text-sm font-medium text-fg-secondary transition-all hover:border-accent hover:text-accent active:scale-[0.98] sm:text-base"
              >
                Download CV
              </button>
            </div>

            {resumeNote && (
              <p
                role="status"
                className="mt-3 max-w-md rounded-lg border border-accent/30 bg-accent/[0.08] px-3.5 py-2 text-xs text-fg-secondary"
              >
                CV PDF isn&apos;t uploaded yet.{" "}
                <a
                  href={`mailto:${contact.email}?subject=CV%20Request%20-%20Gokulprasath`}
                  className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Request a copy via email
                </a>
                .
              </p>
            )}

            {/* Inline 3-Column Dark Stats Box */}
            <div
              ref={statsRef}
              data-hero-intro
              className="mt-9 grid max-w-md grid-cols-3 divide-x divide-white/15 rounded-xl bg-surface p-5 sm:mt-11 sm:max-w-[490px] sm:p-6 will-change-transform"
            >
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx === 0 ? "pr-4 sm:pr-6" : "px-4 sm:px-6"}
                >
                  <div className="font-display text-2xl font-bold text-accent sm:text-[1.7rem]">
                    <span
                      ref={(el) => {
                        counterRefs.current[idx] = el;
                      }}
                      className="tabular-nums"
                    >
                      {stat.value}
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-fg/85 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dark Circle Backing + Monochrome-to-Color Portrait */}
          <div
            ref={portraitWrapRef}
            className="relative mx-auto flex w-full max-w-[340px] items-center justify-center sm:max-w-[420px] lg:ml-auto lg:mr-0 lg:max-w-[450px] will-change-transform"
          >
            <div
              ref={portraitCircleRef}
              className="relative flex aspect-square w-full items-center justify-center rounded-full bg-[#1C1C1C] p-6 sm:p-8 will-change-transform"
            >
              <div className="group relative h-full w-full overflow-hidden rounded-full border border-white/[0.08] bg-zinc-900 shadow-2xl shadow-black/60">
                <Image
                  src={personal.avatar}
                  alt={`Portrait of ${personal.name}`}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 390px"
                  className="object-cover object-top grayscale contrast-[1.08] brightness-[0.88] transition-all duration-500 group-hover:grayscale-0 group-hover:brightness-95"
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, transparent 48%, rgba(28, 28, 28, 0.55) 100%)",
                  }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
