import { getBudgetsCollection } from "@/lib/budgets-db";
import { getCategoriesCollection } from "@/lib/categories-db";
import { client } from "@/lib/db";
import { getTransactionsCollection } from "@/lib/transactions-db";

// Deletes everything one user has saved. Better Auth calls this just before it
// deletes the account itself (see auth.js). If you add a collection with a
// userId, add it here too.
export async function deleteUserData(userId) {
  // Without this check, a missing id could match rows that aren't this user's
  if (typeof userId !== "string" || !userId) throw new Error("deleteUserData needs a user id");

  const collections = await Promise.all([
    getTransactionsCollection(),
    getBudgetsCollection(),
    getCategoriesCollection(),
  ]);

  // One transaction: all of it is deleted, or none of it
  await client.withSession((session) =>
    session.withTransaction(async () => {
      for (const collection of collections) await collection.deleteMany({ userId }, { session });
    }),
  );
}
