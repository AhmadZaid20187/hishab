"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getBudgetsCollection } from "@/lib/budgets-db";
import { CATEGORY_COLORS, CATEGORY_ICONS, CATEGORY_NAME_MAX, CATEGORY_TYPES } from "@/lib/categories";
import { getCategoriesCollection } from "@/lib/categories-db";
import { DEMO_ERROR, isDemoUser } from "@/lib/demo";
import { formatMonth } from "@/lib/month";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { getTransactionsCollection } from "@/lib/transactions-db";
import { idSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

const categoryId = idSchema("This category is not valid.");

const detailsSchema = z.object({
  name: z
    .string("Enter a name.")
    .transform((name) => name.normalize("NFC").replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .min(1, "Enter a name.")
        .max(CATEGORY_NAME_MAX, `Use ${CATEGORY_NAME_MAX} characters or fewer.`),
    ),
  icon: z.enum(CATEGORY_ICONS, "Choose an icon."),
  color: z.enum(Object.keys(CATEGORY_COLORS), "Choose a color."),
});

const createSchema = detailsSchema.extend({
  type: z.enum(CATEGORY_TYPES, "Choose income or expense."),
});

// No type here: it can't be changed after a category is created
const updateSchema = detailsSchema.extend({ id: categoryId });

const MONGO_DUPLICATE_KEY = 11000;

function saveError(error, name) {
  if (error?.code === MONGO_DUPLICATE_KEY) {
    return { error: `You already have a category called "${name}" here. Choose another name.` };
  }
  console.error("Saving a category failed:", error);
  return { error: "Couldn't save the category. Please try again." };
}

export async function createCategory(input) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = createSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { name, type, icon, color } = parsed.data;
  try {
    const collection = await getCategoriesCollection();
    await collection.insertOne({ userId: user.id, name, type, icon, color, createdAt: new Date() });
  } catch (error) {
    return saveError(error, name);
  }

  refreshPages();
  return { ok: true };
}

export async function updateCategory(input) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, name, icon, color } = parsed.data;
  try {
    const collection = await getCategoriesCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { name, icon, color } },
    );
    if (result.matchedCount === 0) return { error: "This category no longer exists." };
  } catch (error) {
    return saveError(error, name);
  }

  refreshPages();
  return { ok: true };
}

// "3 transactions and 2 budgets (latest: December 2026)", or "" when not in use
async function getUsage(userId, categoryId) {
  const [transactions, budgets] = await Promise.all([
    getTransactionsCollection(),
    getBudgetsCollection(),
  ]);
  const [transactionCount, budgetCount, latestBudget] = await Promise.all([
    transactions.countDocuments({ userId, categoryId }),
    budgets.countDocuments({ userId, categoryId }),
    budgets.findOne({ userId, categoryId }, { sort: { month: -1 } }),
  ]);

  const parts = [];
  if (transactionCount > 0) {
    parts.push(`${transactionCount} ${transactionCount === 1 ? "transaction" : "transactions"}`);
  }
  if (latestBudget) {
    // The month, because the budgets page shows one month at a time
    const month = formatMonth(latestBudget.month);
    parts.push(budgetCount === 1 ? `1 budget (${month})` : `${budgetCount} budgets (latest: ${month})`);
  }
  return parts.join(" and ");
}

export async function deleteCategory(id) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = categoryId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(parsed.data);
  try {
    // A category in use can't be deleted, so nothing loses its category
    const usage = await getUsage(user.id, _id);
    if (usage) {
      return {
        error: `This category has ${usage}, so it can't be deleted. Move them to another category or delete them first.`,
      };
    }

    const collection = await getCategoriesCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id, userId: user.id });
  } catch (error) {
    console.error("Deleting a category failed:", error);
    return { error: "Couldn't delete the category. Please try again." };
  }

  refreshPages();
  return { ok: true };
}
