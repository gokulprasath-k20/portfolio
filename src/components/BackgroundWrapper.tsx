import { ReactNode } from "react";
import { AnimatedBackground } from "./AnimatedBackground";
import { CursorSmoke } from "./CursorSmoke";

interface BackgroundWrapperProps {
  children: ReactNode;
}

export function BackgroundWrapper({ children }: BackgroundWrapperProps) {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <CursorSmoke />
      <div className="relative z-0">{children}</div>
    </div>
  );
}
