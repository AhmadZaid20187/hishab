// Relative import with .js, because scripts/seed-demo.mjs runs this with plain Node
import { getDb } from "./db.js";

let indexPromise;

// The "transactions" collection:
// { userId (string), type: "income" | "expense", amount (poisha), categoryId,
//   note, date ("YYYY-MM-DD"), createdAt }
export async function getTransactionsCollection() {
  const collection = (await getDb()).collection("transactions");

  // Newest first. createdAt and _id put transactions on the same day in order.
  indexPromise ??= collection
    .createIndex({ userId: 1, date: -1, createdAt: -1, _id: -1 })
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}
