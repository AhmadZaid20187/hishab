// Relative import with .js, because scripts/seed-demo.mjs runs this with plain Node
import { getDb } from "./db.js";

let indexPromise;

// The "budgets" collection:
// { userId (string), categoryId, month ("YYYY-MM"), limit (poisha), createdAt }
// The spent amount is never saved: it is worked out from the transactions.
export async function getBudgetsCollection() {
  const collection = (await getDb()).collection("budgets");

  // One budget per category and month
  indexPromise ??= collection
    .createIndex({ userId: 1, categoryId: 1, month: 1 }, { unique: true })
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}
