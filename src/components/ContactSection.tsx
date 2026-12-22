"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Send,
  Twitter,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionWrapper } from "./SectionWrapper";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "167d9351-ee23-4ef1-a78f-f5aee91d8d93";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const scopeRef = useRef<HTMLDivElement>(null);

  const { contact } = portfolioData;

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

      const heading = scope.querySelector("[data-contact-heading]");
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top 92%",
              end: "top 70%",
              scrub: 0.35,
            },
          }
        );
      }

      const fields = scope.querySelectorAll("[data-contact-field]");
      fields.forEach((field) => {
        gsap.fromTo(
          field,
          { y: 28, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: field,
              start: "top 95%",
              end: "top 72%",
              scrub: 0.6,
            },
          }
        );
      });

      const dirItems = scope.querySelectorAll("[data-contact-dir]");
      dirItems.forEach((item) => {
        gsap.fromTo(
          item,
          { x: 26, opacity: 0.12 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 94%",
              end: "top 68%",
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const socialLinks = [
    { icon: Github, href: contact.github, label: "GitHub profile" },
    { icon: Linkedin, href: contact.linkedin, label: "LinkedIn profile" },
    { icon: Twitter, href: contact.twitter, label: "Twitter profile" },
  ].filter((item): item is { icon: typeof Github; href: string; label: string } =>
    Boolean(item.href)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          replyto: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: `${formData.name} (Portfolio Contact)`,
          botcheck: "",
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setError(
          `Email service returned an unexpected response (HTTP ${response.status}). Please email ${contact.email} directly.`
        );
        return;
      }

      const result = await response.json();
      if (response.ok && result.success) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "", botcheck: false });
      } else {
        setError(
          result.message ||
            `Submission failed (HTTP ${response.status}). Please email ${contact.email} directly.`
        );
      }
    } catch {
      setError(
        `Unable to reach the email service right now. Please email ${contact.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const underlineInput =
    "w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none sm:text-base";

  return (
    <SectionWrapper id="contact">
      <div ref={scopeRef}>
        {/* Monumental Editorial CTA Headline */}
        <div className="mb-10 border-b border-line pb-9 md:mb-12 md:pb-11">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            <span className="text-fg-muted">05</span>
            <span
              data-scrub-line
              className="h-[2px] w-8 origin-left rounded-full bg-gradient-to-r from-[#984308] to-accent"
              aria-hidden="true"
            />
            <span>Contact me</span>
          </div>

          <h2
            data-contact-heading
            className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-fg sm:text-5xl lg:text-6xl will-change-transform"
          >
            Have a project or role in mind?{" "}
            <span className="text-accent">Let&apos;s talk.</span>
          </h2>

          {/* Oversized Direct Email + Copy Row */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={`mailto:${contact.email}`}
              className="break-words font-display text-lg font-medium text-fg underline decoration-accent/70 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-1.5 font-mono text-xs text-fg-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-available" aria-hidden="true" />
                  <span className="text-available">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Open Studio Split: Minimal Underline Form + Hairline Details */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className="flex flex-col items-start rounded-2xl border border-accent/30 bg-accent/[0.06] p-8"
              >
                <CheckCircle2 className="h-10 w-10 text-available" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-fg">
                  Message sent
                </h3>
                <p className="mt-2 max-w-md text-sm text-fg-secondary">
                  Thank you for reaching out. I&apos;ve received your message and will reply
                  soon.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 rounded-full border border-line-strong bg-surface px-5 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Official Web3Forms checkbox honeypot (avoids browser text autofill blocking real submissions) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, botcheck: e.target.checked }))
                  }
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div data-contact-field className="grid gap-7 sm:grid-cols-2 will-change-transform">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted"
                    >
                      01 · Your Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      autoComplete="name"
                      className={underlineInput}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted"
                    >
                      02 · Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      autoComplete="email"
                      className={underlineInput}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div data-contact-field className="will-change-transform">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted"
                  >
                    03 · Subject
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className={underlineInput}
                    placeholder="Project inquiry, role opportunity, or hello"
                  />
                </div>

                <div data-contact-field className="will-change-transform">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted"
                  >
                    04 · Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className={`${underlineInput} resize-none`}
                    placeholder="Share a few details about what we can build together..."
                  />
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-accent-secondary/50 bg-accent-secondary/15 p-3.5 text-sm text-crimson-ink"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </motion.div>
                )}

                <div data-contact-field className="will-change-transform">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-sweep inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-accent-ink disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-accent-ink/30 border-t-accent-ink"
                          aria-hidden="true"
                        />
                      ) : (
                        <Send className="h-4 w-4" aria-hidden="true" />
                      )}
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Right Minimal Directory */}
          <div className="divide-y divide-line border-t border-line lg:border-t-0">
            {contact.phone && (
              <div data-contact-dir className="py-5 lg:pt-0 will-change-transform">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                  Phone
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="mt-1.5 block text-lg font-medium text-fg transition-colors hover:text-accent"
                >
                  {contact.phone}
                </a>
              </div>
            )}

            {contact.location && (
              <div data-contact-dir className="py-5 will-change-transform">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                  Based In
                </p>
                <p className="mt-1.5 text-lg font-medium text-fg">{contact.location}</p>
              </div>
            )}

            <div data-contact-dir className="py-5 will-change-transform">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                Social
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-fg-secondary transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <social.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
