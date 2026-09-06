/** Formatted for display. Intl rather than a hardcoded format. */
export function formatDate(iso: string) {
  const parsed = new Date(`${iso}T00:00:00Z`);
  // A malformed date should not take the whole build down.
  if (!iso || Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
