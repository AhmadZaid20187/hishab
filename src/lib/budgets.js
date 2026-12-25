// Budget rules, used in the browser and on the server. Amounts are in poisha.

// "normal" below 80%, "warning" from 80% to exactly 100%, "over" above 100%.
// Compares whole numbers, so 79.99% is never rounded up to a warning.
export function getBudgetStatus(spent, limit) {
  if (spent > limit) return "over";
  return spent * 100 >= limit * 80 ? "warning" : "normal";
}

// Spent as a share of the limit: 0.825. Rounded away from the next status, so
// the text never says 80% while it is still normal, or 100% when it is over.
export function getBudgetShare(spent, limit) {
  const round = spent > limit ? Math.ceil : Math.floor;
  return round((spent * 1000) / limit) / 1000;
}
