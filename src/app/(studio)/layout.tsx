import type { ReactNode } from 'react';
import { AmbientGlitchBackdrop } from '@/components/effects/AmbientGlitchBackdrop';

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <AmbientGlitchBackdrop variant="studio">{children}</AmbientGlitchBackdrop>
  );
}
