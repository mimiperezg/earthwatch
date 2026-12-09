// date helpers for the Station Monitor pages
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// will tell user how many days ago
export const daysAgo = (value) => {
  const diff = Date.now() - new Date(value).getTime();
  const days = Math.floor(diff / MS_PER_DAY);
  if (days <= 0) return "today";
  if (days == 1) return "1 day ago";
  return `${days} days ago`;
};

// readings are stored as mightnight UTC
export const formatReadingDate = (value) => {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};
