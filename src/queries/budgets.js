import "server-only";
import { getBudgetStatus } from "@/lib/budgets";
import { getBudgetsCollection } from "@/lib/budgets-db";
import { NO_CATEGORY } from "@/lib/categories";
import { requireUser } from "@/lib/session";
import { getCategories } from "@/queries/categories";
import { getExpensesByCategory } from "@/queries/transactions";

// One month's budgets with what was spent, in category order A to Z, and the
// expense categories that don't have a budget yet
export async function getBudgets(month) {
  const { id: userId } = await requireUser();
  const collection = await getBudgetsCollection();
  const [rows, expenses, categories] = await Promise.all([
    collection.find({ userId, month }).toArray(),
    getExpensesByCategory(month),
    getCategories(),
  ]);

  const spentById = new Map(expenses.map(({ _id, total }) => [_id.toString(), total]));
  const order = new Map(categories.map((category, index) => [category.id, index]));
  const position = (budget) => order.get(budget.categoryId) ?? categories.length;

  // Plain values only, so they can be passed to client components
  const budgets = rows
    .map(({ _id, categoryId, limit }) => {
      const id = categoryId.toString();
      const spent = spentById.get(id) ?? 0;
      const { name, icon, color } = categories[order.get(id)] ?? NO_CATEGORY;
      return {
        id: _id.toString(),
        categoryId: id,
        category: { name, icon, color },
        limit,
        spent,
        status: getBudgetStatus(spent, limit),
      };
    })
    .sort((a, b) => position(a) - position(b));

  const used = new Set(budgets.map((budget) => budget.categoryId));
  const availableCategories = categories
    .filter((category) => category.type === "expense" && !used.has(category.id))
    .map(({ id, name }) => ({ id, name }));

  return { budgets, availableCategories };
}
