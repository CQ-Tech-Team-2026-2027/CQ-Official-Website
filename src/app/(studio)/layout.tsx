import type { ReactNode } from "react";
import { AmbientGlitchBackdrop } from "@/components/effects/ambient-glitch-backdrop";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <AmbientGlitchBackdrop variant="studio">{children}</AmbientGlitchBackdrop>
  );
}
