// date helpers for the Station Monitor pages
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// will tell user how many days ago. counts calendar days from the day the
// page shows for the reading (its UTC day) to today on the user's calendar.
// counting 24 hour blocks from midnight UTC said "1 day ago" for a reading
// dated today during the evening in the Americas
export const daysAgo = (value) => {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const readingDay = Math.floor(new Date(value).getTime() / MS_PER_DAY);
  const days = today / MS_PER_DAY - readingDay;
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
