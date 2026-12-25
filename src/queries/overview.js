import "server-only";
import { addMonths } from "@/lib/month";
import { getTransactionsCollection } from "@/lib/transactions-db";
import { getCategories } from "@/queries/categories";

const CHART_MONTHS = 6;
const TOP_CATEGORIES = 5;
const RECENT_COUNT = 5;

const NO_CATEGORY = { name: "No category", icon: "other", color: "gray" };

// Every pipeline starts with $match on userId, so nobody else's money is counted

function getTotalsByType(collection, userId) {
  return collection
    .aggregate([{ $match: { userId } }, { $group: { _id: "$type", total: { $sum: "$amount" } } }])
    .toArray();
}

// Dates are "YYYY-MM-DD" text, so they compare in date order. No date is
// after "-31" in its month.
function getTotalsByMonth(collection, userId, firstMonth, lastMonth) {
  return collection
    .aggregate([
      { $match: { userId, date: { $gte: `${firstMonth}-01`, $lte: `${lastMonth}-31` } } },
      {
        $group: {
          _id: { month: { $substrBytes: ["$date", 0, 7] }, type: "$type" },
          total: { $sum: "$amount" },
        },
      },
    ])
    .toArray();
}

function getExpensesByCategory(collection, userId, month) {
  return collection
    .aggregate([
      { $match: { userId, type: "expense", date: { $gte: `${month}-01`, $lte: `${month}-31` } } },
      { $group: { _id: "$categoryId", total: { $sum: "$amount" } } },
      { $sort: { total: -1, _id: 1 } },
    ])
    .toArray();
}

function getRecent(collection, userId) {
  return collection
    .aggregate([
      { $match: { userId } },
      { $sort: { date: -1, createdAt: -1, _id: -1 } },
      { $limit: RECENT_COUNT },
    ])
    .toArray();
}

// Everything the overview page shows for one month ("2026-12"). Pass the id
// from requireUser(). All amounts are in poisha.
export async function getOverview(userId, month) {
  const collection = await getTransactionsCollection();
  const firstMonth = addMonths(month, 1 - CHART_MONTHS);

  const [allTime, byMonth, byCategory, recent, categories] = await Promise.all([
    getTotalsByType(collection, userId),
    getTotalsByMonth(collection, userId, firstMonth, month),
    getExpensesByCategory(collection, userId, month),
    getRecent(collection, userId),
    getCategories(userId),
  ]);

  const allTimeTotal = (type) => allTime.find((row) => row._id === type)?.total ?? 0;
  const monthTotal = (name, type) =>
    byMonth.find((row) => row._id.month === name && row._id.type === type)?.total ?? 0;

  // Months without transactions aren't in the result, so they become 0 here
  const months = Array.from({ length: CHART_MONTHS }, (_, index) => {
    const name = addMonths(firstMonth, index);
    return { month: name, income: monthTotal(name, "income"), expense: monthTotal(name, "expense") };
  });

  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const findCategory = (id) => categoryById.get(id.toString()) ?? NO_CATEGORY;

  const spending = byCategory.slice(0, TOP_CATEGORIES).map(({ _id, total }) => {
    const { name, color } = findCategory(_id);
    return { id: _id.toString(), name, color, amount: total };
  });
  const others = byCategory.slice(TOP_CATEGORIES);
  if (others.length > 0) {
    spending.push({
      id: "others",
      name: "Other categories",
      color: null, // not a real category, so the chart picks a neutral color
      amount: others.reduce((sum, row) => sum + row.total, 0),
    });
  }

  return {
    balance: allTimeTotal("income") - allTimeTotal("expense"),
    current: months.at(-1),
    previous: months.at(-2),
    months,
    spending,
    // Plain values only, so they can be passed to client components
    recent: recent.map(({ _id, type, amount, categoryId, note, date }) => {
      const { name, icon, color } = findCategory(categoryId);
      return { id: _id.toString(), type, amount, note, date, category: { name, icon, color } };
    }),
  };
}
