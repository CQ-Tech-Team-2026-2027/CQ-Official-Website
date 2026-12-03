import type { FormFeedback } from '../types';

export interface FormFeedbackBannerProps {
  feedback: FormFeedback | null;
  onOpenOverview?: () => void;
}

export function FormFeedbackBanner({
  feedback,
  onOpenOverview,
}: FormFeedbackBannerProps) {
  if (!feedback) return null;

  return (
    <div
      role={feedback.kind === 'error' ? 'alert' : 'status'}
      className={
        feedback.kind === 'error'
          ? 'rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300'
          : 'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#61dca3]/35 bg-[#61dca3]/10 px-4 py-3 text-xs text-[#8de8bd]'
      }
    >
      <span>{feedback.text}</span>
      {feedback.kind === 'success' && onOpenOverview ? (
        <button
          type="button"
          onClick={onOpenOverview}
          className="cursor-pointer font-semibold text-white underline underline-offset-4 hover:text-[#61dca3]"
        >
          View in Overview →
        </button>
      ) : null}
    </div>
  );
}
