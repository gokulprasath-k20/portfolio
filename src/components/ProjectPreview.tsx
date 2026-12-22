import Image from "next/image";
import {
  Bot,
  Code2,
  Film,
  Globe,
  Music2,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  project: Project;
  featured?: boolean;
}

/**
 * Renders a real project screenshot if project.hasImage && project.image are set,
 * otherwise renders a clean, architectural wireframe mockup tailored to the
 * project's verified domain (zero fake metrics or invented user numbers).
 */
export function ProjectPreview({ project, featured = false }: ProjectPreviewProps) {
  if (project.hasImage && project.image) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-line bg-canvas",
          featured ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px]" : "aspect-[16/10]"
        )}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-[#121212] p-4 transition-colors duration-300 group-hover:border-accent/35",
        featured ? "min-h-[260px] lg:min-h-[320px]" : "aspect-[16/10]"
      )}
      aria-hidden="true"
    >
      {/* Subtle warm orange top glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "radial-gradient(ellipse 65% 80% at 25% 0%, rgba(253, 111, 0, 0.14), transparent 70%), radial-gradient(ellipse 55% 80% at 88% 0%, rgba(230, 0, 38, 0.08), transparent 70%)",
        }}
      />

      {/* Minimal browser frame header */}
      <div className="relative mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent/85" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="truncate font-mono text-[10px] text-fg-muted">
          {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>

      {/* Domain-specific schematic */}
      <div className="relative flex flex-1 flex-col justify-between">
        {project.previewVariant === "funhub" && (
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col gap-2 rounded-lg border border-white/[0.07] bg-surface/80 p-3">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-accent/20" />
                <div className="h-2 w-24 rounded-full bg-white/15" />
              </div>
              <div className="flex flex-1 items-center justify-center rounded-md border border-white/[0.06] bg-canvas/80 p-4">
                <div className="flex items-center gap-3 text-accent/80">
                  <Film className="h-5 w-5" />
                  <Music2 className="h-5 w-5 text-accent-secondary/80" />
                  <ShoppingBag className="h-5 w-5 text-fg-secondary" />
                </div>
              </div>
              <div className="flex gap-1.5">
                <span className="h-1.5 w-12 rounded-full bg-accent/40" />
                <span className="h-1.5 w-16 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex flex-1 flex-col justify-between rounded-lg border border-accent/20 bg-accent/[0.06] p-2.5">
                <Bot className="h-4 w-4 text-accent" />
                <div>
                  <div className="font-mono text-[10px] text-accent">Gemini AI</div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-accent/25" />
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-surface/80 p-2.5">
                <div className="h-1.5 w-10 rounded-full bg-white/15" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-white/10" />
                  <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === "nexus" && (
          <div className="grid flex-1 grid-cols-[1fr_1.4fr] gap-2.5">
            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-surface/80 p-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-accent">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>RBAC Roles</span>
              </div>
              <div className="space-y-1.5">
                <div className="rounded border border-white/[0.06] bg-canvas/70 px-2 py-1 font-mono text-[9px] text-fg-secondary">
                  Student
                </div>
                <div className="rounded border border-white/[0.06] bg-canvas/70 px-2 py-1 font-mono text-[9px] text-fg-secondary">
                  Admin
                </div>
                <div className="rounded border border-accent/25 bg-accent/[0.08] px-2 py-1 font-mono text-[9px] text-accent">
                  Super Admin
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-canvas/90 p-3 font-mono text-[10px]">
              <div className="flex items-center gap-1.5 text-fg-muted">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span>evaluator.ts</span>
              </div>
              <div className="space-y-1.5 text-fg-secondary/80">
                <div className="h-1.5 w-4/5 rounded-full bg-accent/35" />
                <div className="h-1.5 w-3/5 rounded-full bg-white/15" />
                <div className="h-1.5 w-11/12 rounded-full bg-white/10" />
                <div className="h-1.5 w-2/3 rounded-full bg-accent-secondary/35" />
              </div>
              <div className="flex items-center gap-1 text-[9px] text-available">
                <span className="h-1.5 w-1.5 rounded-full bg-available" />
                Partial scoring active
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === "skilltojob" && (
          <div className="flex flex-1 flex-col justify-between gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/[0.06] px-3 py-2">
              <Sparkles className="h-4 w-4 shrink-0 text-accent" />
              <div className="h-1.5 flex-1 rounded-full bg-accent/30" />
              <span className="font-mono text-[9px] text-accent">AI Match</span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-surface/80 p-2.5">
                <div className="h-1.5 w-12 rounded-full bg-white/20" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-white/10" />
                  <div className="h-1.5 w-4/5 rounded-full bg-accent/30" />
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-surface/80 p-2.5">
                <div className="h-1.5 w-14 rounded-full bg-white/20" />
                <div className="space-y-1">
                  <div className="h-1.5 w-11/12 rounded-full bg-white/10" />
                  <div className="h-1.5 w-3/5 rounded-full bg-accent-secondary/35" />
                </div>
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === "tgstreams" && (
          <div className="flex flex-1 flex-col justify-between gap-2">
            <div className="relative flex flex-1 items-center justify-center rounded-lg border border-white/[0.07] bg-surface/80">
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded border border-available/30 bg-available/10 px-1.5 py-0.5 font-mono text-[9px] text-available">
                <Radio className="h-2.5 w-2.5" />
                WebRTC
              </span>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                <Video className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-white/10" />
              <div className="h-2 w-12 rounded-full bg-accent/35" />
              <div className="h-2 w-8 rounded-full bg-white/15" />
            </div>
          </div>
        )}

        {project.previewVariant === "zentrix" && (
          <div className="flex flex-1 flex-col justify-between gap-2.5 rounded-lg border border-white/[0.07] bg-surface/70 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-fg-secondary">
                <Globe className="h-3.5 w-3.5 text-accent" />
                <span>Solutions Platform</span>
              </div>
              <Code2 className="h-3.5 w-3.5 text-fg-muted" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded-full bg-white/20" />
              <div className="h-2 w-1/2 rounded-full bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded border border-white/[0.06] bg-canvas/70" />
              <div className="h-8 rounded border border-accent/20 bg-accent/[0.07]" />
              <div className="h-8 rounded border border-white/[0.06] bg-canvas/70" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
