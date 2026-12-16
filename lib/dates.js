const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// "2025-08-14" -> Date at midnight UTC, or null if it isn't a real date
export const parseDate = (value) => {
  if (typeof value !== "string" || !DATE_PATTERN.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  // rejects dates like 2025-02-31 that Date would roll over
  if (isNaN(date) || date.toISOString().slice(0, 10) !== value) return null;
  return date;
};
