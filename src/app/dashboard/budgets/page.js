import BudgetsManager from "@/components/budgets/BudgetsManager";
import MonthView from "@/components/ui/MonthView";
import { parseMonth } from "@/lib/month";
import { requireUser } from "@/lib/session";
import { getBudgets } from "@/queries/budgets";

export const metadata = { title: "Budgets" };

export default async function BudgetsPage({ searchParams }) {
  const user = await requireUser();
  const month = parseMonth(await searchParams);
  const { budgets, availableCategories } = await getBudgets(user.id, month);

  return (
    <MonthView title="Budgets" description="Limits for your spending." month={month}>
      {/* The key clears old messages when the month changes */}
      <BudgetsManager
        key={month}
        month={month}
        budgets={budgets}
        availableCategories={availableCategories}
      />
    </MonthView>
  );
}
