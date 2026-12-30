// Times in the game are in UTC, because a cut is felt in many time zones at once.
const DAY = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const DATE = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export const formatDate = (time: number | string): string => DATE.format(new Date(time));

/** Like "Fri, Sep 4, 05:00 UTC", to the half hour. */
export function formatMoment(time: number): string {
  const date = new Date(time);
  const hour = String(date.getUTCHours()).padStart(2, "0");
  return `${DAY.format(date)}, ${hour}:${date.getUTCMinutes() < 30 ? "00" : "30"} UTC`;
}
