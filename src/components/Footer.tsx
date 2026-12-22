"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About me", href: "#about" },
  { name: "Portfolio", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact me", href: "#contact" },
];

export function Footer() {
  const { personal, contact } = portfolioData;
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const letters = personal.name.toUpperCase().split("");

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const nodes = charsRef.current.filter((n): n is HTMLSpanElement => n !== null);
      if (nodes.length === 0) return;

      // Loopsii-inspired .outro scroll-scrubbed vertical sine wave across watermark letters
      gsap.fromTo(
        nodes,
        {
          y: (i: number) => 48 + Math.sin((i / (nodes.length - 1)) * Math.PI) * 34,
          opacity: 0.15,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.025,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 98%",
            end: "bottom 99%",
            scrub: 0.35,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const socialLinks = [
    { icon: Github, href: contact.github, label: "GitHub" },
    { icon: Linkedin, href: contact.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: contact.twitter, label: "Twitter" },
    { icon: Mail, href: `mailto:${contact.email}`, label: "Email" },
  ].filter((link): link is { icon: typeof Github; href: string; label: string } =>
    Boolean(link.href)
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-line bg-canvas/85 pt-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="text-sm text-fg-secondary transition-colors hover:text-accent"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-fg-secondary transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#home")}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/45 bg-accent/15 px-3.5 font-mono text-xs text-fg transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-fg-muted">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-fg-muted">{contact.location}</p>
        </div>
      </div>

      {/* Oversized Loopsii-style wave-scrubbed outline watermark */}
      <div
        className="pointer-events-none mt-6 select-none overflow-hidden pb-1 text-center leading-none"
        aria-hidden="true"
      >
        <span className="inline-flex justify-center font-display text-[clamp(3.1rem,13.5vw,11.5rem)] font-bold uppercase tracking-[-0.04em]">
          {letters.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                charsRef.current[idx] = el;
              }}
              className="inline-block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)] will-change-transform"
            >
              {char}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
