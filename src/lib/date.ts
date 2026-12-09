const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");

/** "01 Aug 2024": fixed month names, independent of ICU data; always UTC so dates never shift. */
export const formatShortDate = (date: Date) => `${pad(date.getUTCDate())} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

const blogDateFormatter = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const longDateFormatter = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "Nov 23, 2026": post lists and cards. */
export const formatBlogDate = (date: Date) => blogDateFormatter.format(date);

/** "November 23, 2026": the post page byline. */
export const formatLongDate = (date: Date) => longDateFormatter.format(date);
