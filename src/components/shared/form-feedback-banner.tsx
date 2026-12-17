export interface FormFeedback {
  kind: 'error' | 'success' | 'info';
  text: string;
}

export interface FormFeedbackBannerProps {
  feedback: FormFeedback | null;
  actionLabel?: string;
  onAction?: () => void;
}

const FEEDBACK_STYLES: Record<FormFeedback['kind'], string> = {
  error:
    'rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300',
  success:
    'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#61dca3]/35 bg-[#61dca3]/10 px-4 py-3 text-xs text-[#8de8bd]',
  info:
    'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs text-zinc-200',
};

/**
 * Accessible status/error banner with an optional follow-up action button.
 */
export function FormFeedbackBanner({
  feedback,
  actionLabel,
  onAction,
}: FormFeedbackBannerProps) {
  if (!feedback) return null;

  return (
    <div
      role={feedback.kind === 'error' ? 'alert' : 'status'}
      className={FEEDBACK_STYLES[feedback.kind]}
    >
      <span>{feedback.text}</span>
      {feedback.kind === 'success' && actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="cursor-pointer font-semibold text-white underline underline-offset-4 hover:text-[#61dca3]"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
