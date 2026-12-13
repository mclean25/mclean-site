export function formatDate(date: Date | string): string {
  const parsed = date instanceof Date ? date : new Date(date);
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
