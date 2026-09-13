/** Renders an ISO date as e.g. "September 6, 2026". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  // Constructed in UTC so the rendered string can't drift a day by timezone
  // between the build machine and the reader.
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Formats a set of years as either "2026" or "2024–2026". */
export function yearSpan(years: number[]): string {
  const ordered = [...new Set(years)].sort((a, b) => a - b);
  if (ordered.length === 0) return "";
  if (ordered.length === 1) return String(ordered[0]);
  return `${ordered[0]}–${ordered[ordered.length - 1]}`;
}
