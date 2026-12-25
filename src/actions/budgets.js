"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getBudgetsCollection } from "@/lib/budgets-db";
import { getCategoriesCollection } from "@/lib/categories-db";
import { DEMO_ERROR, isDemoUser } from "@/lib/demo";
import { addMonths, formatMonth } from "@/lib/month";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { amountSchema, idSchema, monthSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

const budgetId = idSchema("This budget is not valid.");
const detailsSchema = z.object({
  categoryId: idSchema("Choose a category."),
  limit: amountSchema,
});
const createSchema = detailsSchema.extend({ month: monthSchema });
// No month here: a budget stays in the month it was made for
const updateSchema = detailsSchema.extend({ id: budgetId });

const CATEGORY_ERROR = { error: "Choose one of your expense categories." };
const MONGO_DUPLICATE_KEY = 11000;

function saveError(error) {
  if (error?.code === MONGO_DUPLICATE_KEY) {
    return { error: "This category already has a budget for this month." };
  }
  console.error("Saving a budget failed:", error);
  return { error: "Couldn't save the budget. Please try again." };
}

// The category must be this user's own, and for expenses
async function isCategoryAllowed(userId, categoryId) {
  const categories = await getCategoriesCollection();
  return Boolean(await categories.findOne({ _id: categoryId, userId, type: "expense" }));
}

export async function createBudget(input) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = createSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { month, limit } = parsed.data;
  const categoryId = new ObjectId(parsed.data.categoryId);
  try {
    if (!(await isCategoryAllowed(user.id, categoryId))) return CATEGORY_ERROR;
    const collection = await getBudgetsCollection();
    await collection.insertOne({
      userId: user.id,
      categoryId,
      month,
      limit,
      createdAt: new Date(),
    });
  } catch (error) {
    return saveError(error);
  }

  refreshPages();
  return { ok: true };
}

export async function updateBudget(input) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, limit } = parsed.data;
  const categoryId = new ObjectId(parsed.data.categoryId);
  try {
    if (!(await isCategoryAllowed(user.id, categoryId))) return CATEGORY_ERROR;
    const collection = await getBudgetsCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { categoryId, limit } },
    );
    if (result.matchedCount === 0) return { error: "This budget no longer exists." };
  } catch (error) {
    return saveError(error);
  }

  refreshPages();
  return { ok: true };
}

export async function deleteBudget(id) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = budgetId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const collection = await getBudgetsCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a budget failed:", error);
    return { error: "Couldn't delete the budget. Please try again." };
  }

  refreshPages();
  return { ok: true };
}

// Copies the budgets of the month before into this month. Categories that
// already have a budget this month keep it. Returns { ok, copied, skipped }.
export async function copyLastMonthBudgets(input) {
  const user = await requireUser();
  if (isDemoUser(user)) return DEMO_ERROR;
  const parsed = monthSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const month = parsed.data;
  const lastMonth = addMonths(month, -1);
  let copied;
  let skipped;
  try {
    const collection = await getBudgetsCollection();
    const budgets = await collection.find({ userId: user.id, month: lastMonth }).toArray();

    const categories = await getCategoriesCollection();
    const allowed = await categories
      .find({
        _id: { $in: budgets.map((budget) => budget.categoryId) },
        userId: user.id,
        type: "expense",
      })
      .toArray();
    const allowedIds = new Set(allowed.map((category) => category._id.toString()));
    const toCopy = budgets.filter((budget) => allowedIds.has(budget.categoryId.toString()));
    if (toCopy.length === 0) return { error: `${formatMonth(lastMonth)} has no budgets to copy.` };

    const createdAt = new Date();
    // $setOnInsert changes nothing when the budget exists, so pressing the
    // button twice is safe
    const result = await collection.bulkWrite(
      toCopy.map(({ categoryId, limit }) => ({
        updateOne: {
          filter: { userId: user.id, categoryId, month },
          update: { $setOnInsert: { limit, createdAt } },
          upsert: true,
        },
      })),
      { ordered: false },
    );
    copied = result.upsertedCount;
    skipped = toCopy.length - copied;
  } catch (error) {
    console.error("Copying budgets failed:", error);
    return { error: "Couldn't copy the budgets. Please try again." };
  }

  refreshPages();
  return { ok: true, copied, skipped };
}
