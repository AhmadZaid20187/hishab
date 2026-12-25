import "server-only";
import { ObjectId } from "mongodb";
import { requireUser } from "@/lib/session";
import { getTransactionsCollection } from "@/lib/transactions-db";

const PAGE_SIZE = 10;

// So "50%" or "a.b" is searched as typed, not as a regex pattern
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Each query finds the user itself, so a page can't ask for someone else's data

// One page of the signed-in user's transactions, newest first. filters come from
// parseFilters().
export async function getTransactions(filters, requestedPage) {
  const { id: userId } = await requireUser();
  const collection = await getTransactionsCollection();

  const where = { userId };
  if (filters.type) where.type = filters.type;
  if (filters.category) where.categoryId = new ObjectId(filters.category);
  if (filters.q) where.note = { $regex: escapeRegex(filters.q.normalize("NFC")), $options: "i" };
  if (filters.from || filters.to) {
    where.date = {
      ...(filters.from && { $gte: filters.from }),
      ...(filters.to && { $lte: filters.to }),
    };
  }

  // Count first: a page past the end (after a delete, say) shows the last page
  const total = await collection.countDocuments(where);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  const transactions = await collection
    .find(where)
    .sort({ date: -1, createdAt: -1, _id: -1 })
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .toArray();

  return {
    total,
    page,
    totalPages,
    // Plain values only, so they can be passed to client components
    transactions: transactions.map(({ _id, type, amount, categoryId, note, date }) => ({
      id: _id.toString(),
      type,
      amount,
      categoryId: categoryId.toString(),
      note,
      date,
    })),
  };
}

// What the signed-in user spent in one month ("2026-12") in each category, biggest first:
// [{ _id: categoryId, total }]
export async function getExpensesByCategory(month) {
  const { id: userId } = await requireUser();
  const collection = await getTransactionsCollection();
  return collection
    .aggregate([
      // Dates are text, and no date is after "-31" in its month
      { $match: { userId, type: "expense", date: { $gte: `${month}-01`, $lte: `${month}-31` } } },
      { $group: { _id: "$categoryId", total: { $sum: "$amount" } } },
      { $sort: { total: -1, _id: 1 } },
    ])
    .toArray();
}
