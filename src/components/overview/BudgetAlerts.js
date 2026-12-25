import BudgetProgress from "@/components/budgets/BudgetProgress";
import CategoryIcon from "@/components/categories/CategoryIcon";

// The budgets that are near or over their limit, the most used first
export default function BudgetAlerts({ budgets }) {
  const alerts = budgets
    .filter((budget) => budget.status !== "normal")
    .sort((a, b) => b.spent / b.limit - a.spent / a.limit);

  if (alerts.length === 0) {
    return (
      <p className="text-sm text-muted">
        {budgets.length === 0
          ? "No budgets for this month yet."
          : "All your budgets are below 80% this month."}
      </p>
    );
  }

  return (
    <ul className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      {alerts.map((budget) => (
        <li key={budget.id} className="flex min-w-0 gap-3">
          <CategoryIcon {...budget.category} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-medium" title={budget.category.name}>
              {budget.category.name}
            </h3>
            <BudgetProgress {...budget} />
          </div>
        </li>
      ))}
    </ul>
  );
}
