import type { ReactNode } from 'react';
import { AmbientGlitchBackdrop } from '@/components/effects/AmbientGlitchBackdrop';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <AmbientGlitchBackdrop variant="auth">{children}</AmbientGlitchBackdrop>
  );
}
