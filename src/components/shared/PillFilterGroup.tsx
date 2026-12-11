import { cn } from '@/lib/utils';

export interface PillFilterGroupProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  ariaLabel?: string;
}

/**
 * Reusable pill-style selector group for filters and single-choice categories.
 */
export function PillFilterGroup<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  ariaLabel,
}: PillFilterGroupProps<T>) {
  const paddingClass = size === 'sm' ? 'px-3.5' : 'px-4';

  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={cn(
              'cursor-pointer rounded-full py-1.5 text-xs transition-colors',
              paddingClass,
              selected
                ? 'bg-[#61dca3] font-semibold text-zinc-950'
                : 'border border-white/14 bg-zinc-900/70 text-zinc-300 hover:border-[#61dca3]/45 hover:text-white',
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
