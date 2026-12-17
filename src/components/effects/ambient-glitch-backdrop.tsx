import type { ReactNode } from 'react';
import LetterGlitch from '@/components/react-bits/LetterGlitch';
import { cn } from '@/lib/utils';

export type AmbientGlitchVariant = 'auth' | 'studio';

export interface AmbientGlitchBackdropProps {
  variant?: AmbientGlitchVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_PRESETS = {
  auth: {
    containerClassName:
      'flex min-h-dvh w-full items-center justify-center overflow-x-hidden px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4',
    backdropPositionClassName: 'absolute inset-0',
    glitchProps: {
      baseOpacity: 0.26,
      glitchAmount: 0.5,
      speed: 0.9,
      flow: 0.5,
      clickEffect: 'tear' as const,
      centerFade: 0.12,
      edgeFade: 0.14,
    },
  },
  studio: {
    containerClassName: 'min-h-dvh w-full overflow-x-clip',
    backdropPositionClassName: 'fixed inset-0',
    glitchProps: {
      baseOpacity: 0.12,
      glitchAmount: 0.28,
      speed: 0.75,
      flow: 0.4,
      clickEffect: 'none' as const,
      centerFade: 0.62,
      edgeFade: 0.18,
    },
  },
} as const;

/**
 * Shared dark page shell with the animated LetterGlitch ambient backdrop.
 */
export function AmbientGlitchBackdrop({
  variant = 'studio',
  children,
  className,
}: AmbientGlitchBackdropProps) {
  const preset = VARIANT_PRESETS[variant];

  return (
    <main
      className={cn(
        'dark relative bg-[#09090b] text-foreground',
        preset.containerClassName,
        className,
      )}
    >
      <div aria-hidden="true" className={preset.backdropPositionClassName}>
        <LetterGlitch
          glitchColors={['#ffffff', '#61dca3']}
          backgroundColor="#09090b"
          {...preset.glitchProps}
        />
      </div>

      {children}
    </main>
  );
}
