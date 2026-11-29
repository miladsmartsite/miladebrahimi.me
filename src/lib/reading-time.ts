/**
 * Simple word-count-based reading time — no dependency needed for this.
 * Strips Markdown syntax roughly (headings, emphasis, links) before
 * counting so the estimate isn't inflated by markup characters.
 */
export function readingMinutes(rawBody: string): number {
  const text = rawBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~-]/g, ' ')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function readingTime(rawBody: string): string {
  return `${readingMinutes(rawBody)} min read`;
}
