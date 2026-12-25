// Relative imports with .js, because scripts/add-default-categories.mjs runs
// this file with plain Node, which doesn't know the "@/" shortcut.
import { getDb } from "./db.js";
import { DEFAULT_CATEGORIES } from "./categories.js";

// Strength 2 ignores upper/lower case: "Food" and "food" are the same name
export const CATEGORY_COLLATION = { locale: "en", strength: 2 };

let indexPromise;

// The "categories" collection:
// { userId (string), name, type: "income" | "expense", icon, color, createdAt }
export async function getCategoriesCollection() {
  const collection = (await getDb()).collection("categories");

  // Once per server start. MongoDB does nothing if the index already exists.
  indexPromise ??= collection
    .createIndex({ userId: 1, type: 1, name: 1 }, { unique: true, collation: CATEGORY_COLLATION })
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}

// Adds the defaults a user doesn't have yet, so running it twice is safe.
// Returns how many were added.
export async function addDefaultCategories(userId) {
  const collection = await getCategoriesCollection();
  const createdAt = new Date();

  const result = await collection.bulkWrite(
    DEFAULT_CATEGORIES.map(({ type, name, icon, color }) => ({
      updateOne: {
        filter: { userId, type, name },
        update: { $setOnInsert: { icon, color, createdAt } },
        upsert: true,
        collation: CATEGORY_COLLATION,
      },
    })),
    { ordered: false },
  );
  return result.upsertedCount;
}
