import { CommuniqueLogo } from '@/components/brand/CommuniqueLogo';
import { WorkstationIllustration } from './WorkstationIllustration';

export interface LoginShowcaseProps {
  quote?: string;
  quoteAuthor?: string;
}

const DEFAULT_QUOTE =
  'The art of communication is the language of leadership.';
const DEFAULT_QUOTE_AUTHOR = 'James Humes';

export function LoginShowcase({
  quote = DEFAULT_QUOTE,
  quoteAuthor = DEFAULT_QUOTE_AUTHOR,
}: LoginShowcaseProps) {
  return (
    <div className="flex h-full flex-col justify-between gap-2.5 px-1 py-1 sm:px-2 lg:px-2 lg:py-1">
      <div className="hidden items-center lg:flex">
        <CommuniqueLogo size="lg" />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-2 bottom-2 rounded-full bg-[#61dca3]/[0.05] blur-3xl"
        />
        <WorkstationIllustration />
      </div>

      <figure className="mx-auto w-full max-w-lg pb-1 text-center">
        <blockquote className="text-base leading-snug font-semibold tracking-tight text-zinc-100 sm:text-[17px] lg:text-[19px]">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className="mt-1.5 font-mono text-[11px] tracking-[0.2em] text-[#61dca3]/90 uppercase">
          {quoteAuthor}
        </figcaption>
      </figure>
    </div>
  );
}
