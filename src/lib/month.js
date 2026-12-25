// Month helpers, used in the browser and on the server.
// Relative import with .js, because scripts/seed-demo.mjs runs this with plain Node.
// A month is "YYYY-MM" text, the first part of a transaction's date.

import { MAX_DATE, MIN_DATE } from "./format.js";

export const MIN_MONTH = MIN_DATE.slice(0, 7);
export const MAX_MONTH = MAX_DATE.slice(0, 7);

const dhakaDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Dhaka",
});

// The date it is now in Bangladesh ("2026-12-25"), whatever timezone the server is in
export function getDhakaToday(now = new Date()) {
  const parts = dhakaDate.formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

// The month it is now in Bangladesh
export function getCurrentMonth(now) {
  return getDhakaToday(now).slice(0, 7);
}

export function isValidMonth(text) {
  return (
    typeof text === "string" &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(text) &&
    text >= MIN_MONTH &&
    text <= MAX_MONTH
  );
}

// Reads ?month= from the page's searchParams. Anything invalid gives the
// current month, because people can type whatever they like in the URL.
export function parseMonth(params) {
  const month = Array.isArray(params.month) ? params.month[0] : params.month;
  return isValidMonth(month) ? month : getCurrentMonth();
}

// ("2026-01", -1) -> "2025-12"
export function addMonths(month, count) {
  const [year, number] = month.split("-").map(Number);
  const total = year * 12 + (number - 1) + count;
  const nextYear = String(Math.floor(total / 12)).padStart(4, "0");
  return `${nextYear}-${String((total % 12) + 1).padStart(2, "0")}`;
}

// The text is read as UTC below, so it must be shown as UTC
const longFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const shortFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const toDate = (month) => new Date(`${month}-01T00:00:00Z`);

// "2026-12" -> "December 2026"
export function formatMonth(month) {
  return longFormat.format(toDate(month));
}

// "2026-12" -> "Dec"
export function formatShortMonth(month) {
  return shortFormat.format(toDate(month));
}
