// Money and date helpers, used in the browser and on the server.
// Money is a whole number of poisha: ৳1,250.50 is 125050.
// Dates are "YYYY-MM-DD" text, so a timezone can't move them to another day.

// ---------- Money ----------

const MAX_TAKA_DIGITS = 11; // up to ৳99,999,999,999.99

// "1250.50" or "1,250.50" -> { value: 125050 }, or { error: "message" }.
// Works on the text itself, because 1250.50 * 100 can be slightly wrong.
export function parseAmount(text) {
  const clean = String(text ?? "").trim();
  if (!clean) return { error: "Enter an amount." };
  if (/^[\d,]*\.\d{3,}$/.test(clean)) return { error: "Use no more than 2 decimal places." };

  // Digits, or digits with commas (1,250 and 1,25,000), then up to 2 decimals
  const match = clean.match(/^(\d+|\d{1,3}(?:,\d{2,3})*,\d{3})(?:\.(\d{1,2}))?$/);
  if (!match) return { error: "Enter an amount like 1250.50." };

  const taka = match[1].replaceAll(",", "").replace(/^0+(?=\d)/, "");
  const poisha = (match[2] ?? "").padEnd(2, "0");
  if (taka.length > MAX_TAKA_DIGITS) return { error: "This amount is too large." };

  const value = Number(taka + poisha);
  if (value === 0) return { error: "Enter an amount above 0." };
  return { value };
}

// 125050 -> "1250.50", for the edit form
export function amountToText(amount) {
  const digits = String(amount).padStart(3, "0");
  return `${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

const groupTaka = new Intl.NumberFormat("en-IN"); // 1,25,000

// 12500050 -> "৳1,25,000.50"
export function formatMoney(amount) {
  const [taka, poisha] = amountToText(Math.abs(amount)).split(".");
  return `${amount < 0 ? "-" : ""}৳${groupTaka.format(Number(taka))}.${poisha}`;
}

// Short, for chart axes: 15000000 -> "৳1.5L". K is thousand, L lakh, Cr crore.
export function formatMoneyShort(amount) {
  const taka = Math.abs(amount) / 100; // only shown, never added up or saved
  const [size, unit] =
    taka >= 1e7 ? [1e7, "Cr"] : taka >= 1e5 ? [1e5, "L"] : taka >= 1e3 ? [1e3, "K"] : [1, ""];
  const number = Number((taka / size).toFixed(2));
  return `${amount < 0 ? "-" : ""}৳${groupTaka.format(number)}${unit}`;
}

// ---------- Percentages ----------

const percent = new Intl.NumberFormat("en-IN", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "negative", // "0%", never "-0%"
});

// 0.256 -> "25.6%"
export function formatPercent(ratio) {
  return percent.format(ratio);
}

// ---------- Dates ----------

export const MIN_DATE = "1900-01-01";
export const MAX_DATE = "2100-12-31";

// A real day in the allowed range: "2026-02-30" is not
export function isValidDate(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  if (text < MIN_DATE || text > MAX_DATE) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

// Today on the user's own clock. Only call this in the browser: the server's
// clock can be on a different day.
export function getLocalToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC", // the text is read as UTC below, so it must be shown as UTC
});

// "2026-12-25" -> "25 Dec 2026"
export function formatDate(text) {
  return dateFormat.format(new Date(`${text}T00:00:00Z`));
}
