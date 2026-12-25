// Gives the default categories to every user who has none.
// Safe to run more than once: users who already have categories are skipped.
//
//   node --env-file=.env.local scripts/add-default-categories.mjs

import { addDefaultCategories, getCategoriesCollection } from "../src/lib/categories-db.js";
import { client, getDb } from "../src/lib/db.js";

try {
  const db = await getDb();
  const categories = await getCategoriesCollection();
  const users = await db.collection("user").find({}, { projection: { _id: 1 } }).toArray();

  let updated = 0;
  let added = 0;
  for (const user of users) {
    const userId = user._id.toString();
    if (await categories.findOne({ userId })) continue;
    added += await addDefaultCategories(userId);
    updated += 1;
  }

  console.log(`Users checked: ${users.length}`);
  console.log(`Users given the defaults: ${updated} (${added} categories added)`);
  console.log(`Users skipped, already had categories: ${users.length - updated}`);
} catch (error) {
  console.error("Failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
