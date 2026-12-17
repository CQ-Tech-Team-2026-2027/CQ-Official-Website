import { cn } from '@/lib/utils';

export interface RotatingBorderLightProps {
  radiusClassName?: string;
  delaySeconds?: number;
  className?: string;
}

const BORDER_MASK_STYLE = {
  WebkitMask:
    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
  WebkitMaskComposite: 'xor',
  maskComposite: 'exclude',
} as const;

const GLOW_GRADIENT =
  'conic-gradient(from 0deg, transparent 0deg 230deg, rgba(0, 255, 102, 0.35) 275deg, #00ff66 322deg, #7cffb2 342deg, rgba(0, 255, 102, 0.45) 354deg, transparent 360deg)';

const CRISP_GRADIENT =
  'conic-gradient(from 0deg, transparent 0deg 242deg, rgba(0, 255, 102, 0.35) 280deg, #00ff66 322deg, #d6ffe7 342deg, rgba(0, 255, 102, 0.5) 354deg, transparent 360deg)';

/**
 * Renders a vivid rotating green light along the perimeter of a `@container relative overflow-hidden` parent.
 */
export function RotatingBorderLight({
  radiusClassName = 'rounded-[28px]',
  delaySeconds = 0,
  className,
}: RotatingBorderLightProps) {
  const delayStyle = delaySeconds ? `${delaySeconds}s` : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        radiusClassName,
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center p-[4px] opacity-85 blur-[6px]',
          radiusClassName,
        )}
        style={BORDER_MASK_STYLE}
      >
        <div
          className="size-[150cqmax] shrink-0 animate-[spin_7s_linear_infinite]"
          style={{
            background: GLOW_GRADIENT,
            animationDelay: delayStyle,
          }}
        />
      </div>

      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center p-[2px]',
          radiusClassName,
        )}
        style={BORDER_MASK_STYLE}
      >
        <div
          className="size-[150cqmax] shrink-0 animate-[spin_7s_linear_infinite]"
          style={{
            background: CRISP_GRADIENT,
            animationDelay: delayStyle,
          }}
        />
      </div>
    </div>
  );
}
