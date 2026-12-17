import type { ReactNode } from "react";
import { AmbientGlitchBackdrop } from "@/components/effects/ambient-glitch-backdrop";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <AmbientGlitchBackdrop variant="auth">{children}</AmbientGlitchBackdrop>
  );
}
