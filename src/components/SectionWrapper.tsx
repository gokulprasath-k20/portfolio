import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionWrapper({ children, className = "", id }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-[82px] pt-9 pb-12 md:pt-11 md:pb-14 lg:pt-11 lg:pb-16",
        className
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  accentWord?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  accentWord,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-7 md:mb-9 max-w-2xl", className)}>
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        <span className="text-fg-muted">{index}</span>
        <span
          data-scrub-line
          className="h-[2px] w-8 origin-left rounded-full bg-gradient-to-r from-[#984308] to-accent"
          aria-hidden="true"
        />
        <span>{label}</span>
      </div>
      <div className="overflow-hidden">
        <h2
          data-scrub-heading
          className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl"
        >
          {title}{" "}
          {accentWord && <span className="text-accent">{accentWord}</span>}
        </h2>
      </div>
      {description && (
        <p
          data-scrub-fade
          className="mt-3.5 text-base leading-relaxed text-fg-secondary sm:text-lg"
        >
          {description}
        </p>
      )}
    </div>
  );
}
