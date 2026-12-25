"use server";

import { ObjectId } from "mongodb";
import { refresh, revalidatePath } from "next/cache";
import { z } from "zod";
import { CATEGORY_TYPES } from "@/lib/categories";
import { getCategoriesCollection } from "@/lib/categories-db";
import { isValidDate, parseAmount } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { NOTE_MAX } from "@/lib/transactions";
import { getTransactionsCollection } from "@/lib/transactions-db";
import { idSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

const createSchema = z.object({
  type: z.enum(CATEGORY_TYPES, "Choose income or expense."),
  // The text the user typed, turned into poisha
  amount: z.string("Enter an amount.").transform((text, context) => {
    const { value, error } = parseAmount(text);
    if (!error) return value;
    context.addIssue({ code: "custom", message: error });
    return z.NEVER;
  }),
  categoryId: idSchema("Choose a category."),
  note: z
    .string("Enter the note as text.")
    .transform((note) => note.normalize("NFC").trim())
    .pipe(z.string().max(NOTE_MAX, `Use ${NOTE_MAX} characters or fewer in the note.`)),
  date: z.string("Choose a date.").refine(isValidDate, "Choose a valid date."),
});

const transactionId = idSchema("This transaction is not valid.");
const updateSchema = createSchema.extend({ id: transactionId });

const SAVE_ERROR = { error: "Couldn't save the transaction. Please try again." };
const CATEGORY_ERROR = { error: "Choose one of your categories for this type." };

// Shows the change on the page the user is on, and drops any copy of the
// overview the browser has kept, because its totals have changed too.
function refreshPages() {
  revalidatePath("/dashboard");
  refresh();
}

// The category must be this user's own and have the transaction's type
async function isCategoryAllowed(userId, categoryId, type) {
  const categories = await getCategoriesCollection();
  return Boolean(await categories.findOne({ _id: categoryId, userId, type }));
}

export async function createTransaction(input) {
  const user = await requireUser();
  const parsed = createSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { type, amount, note, date } = parsed.data;
  const categoryId = new ObjectId(parsed.data.categoryId);
  try {
    if (!(await isCategoryAllowed(user.id, categoryId, type))) return CATEGORY_ERROR;
    const collection = await getTransactionsCollection();
    await collection.insertOne({
      userId: user.id,
      type,
      amount,
      categoryId,
      note,
      date,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Creating a transaction failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

export async function updateTransaction(input) {
  const user = await requireUser();
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, type, amount, note, date } = parsed.data;
  const categoryId = new ObjectId(parsed.data.categoryId);
  try {
    if (!(await isCategoryAllowed(user.id, categoryId, type))) return CATEGORY_ERROR;
    const collection = await getTransactionsCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { type, amount, categoryId, note, date } },
    );
    if (result.matchedCount === 0) return { error: "This transaction no longer exists." };
  } catch (error) {
    console.error("Updating a transaction failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

export async function deleteTransaction(id) {
  const user = await requireUser();
  const parsed = transactionId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const collection = await getTransactionsCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a transaction failed:", error);
    return { error: "Couldn't delete the transaction. Please try again." };
  }

  refreshPages();
  return { ok: true };
}
