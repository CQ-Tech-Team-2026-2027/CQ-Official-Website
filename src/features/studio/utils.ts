/**
 * Formats the current date as a concise month/day label (e.g. "Dec 3").
 */
export function formatTodayLabel(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Strips the file extension and normalizes separators into readable spaces.
 */
export function stripFileExtension(name: string): string {
  return name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
}

/**
 * Computes an approximate reading time label from plain story copy.
 */
export function estimateReadLabel(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}
