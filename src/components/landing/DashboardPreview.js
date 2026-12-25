import BudgetProgress from "@/components/budgets/BudgetProgress";
import CategoryIcon from "@/components/categories/CategoryIcon";
import SpendingChart from "@/components/overview/SpendingChart";
import SummaryCards from "@/components/overview/SummaryCards";
import Panel from "@/components/ui/Panel";
import { getBudgetStatus } from "@/lib/budgets";
import { addMonths, formatMonth, getCurrentMonth } from "@/lib/month";

// Made-up amounts in poisha, shown with the real dashboard parts
const SPENDING = [
  { id: "rent", name: "Rent", color: "violet", amount: 1500000 },
  { id: "food", name: "Food", color: "orange", amount: 925000 },
  { id: "shopping", name: "Shopping", color: "pink", amount: 460000 },
  { id: "transport", name: "Transport", color: "sky", amount: 310000 },
  { id: "bills", name: "Bills", color: "amber", amount: 280000 },
];

const BUDGETS = [
  { category: { name: "Food", icon: "food", color: "orange" }, spent: 925000, limit: 1000000 },
  { category: { name: "Shopping", icon: "shopping", color: "pink" }, spent: 460000, limit: 400000 },
  { category: { name: "Transport", icon: "transport", color: "sky" }, spent: 310000, limit: 500000 },
];

export default function DashboardPreview() {
  const month = getCurrentMonth();
  const expense = SPENDING.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <figure>
      {/* One picture for screen readers and the keyboard: nothing in it works */}
      <div
        role="img"
        aria-label="The Hishab dashboard with example amounts: total balance, income, expenses, savings rate, spending by category and budgets"
        className="rounded-3xl border bg-background p-3 shadow-lg sm:p-5"
      >
        <div inert className="flex flex-col gap-4">
          <SummaryCards
            compact
            balance={18425000}
            current={{ month, income: 5500000, expense }}
            previous={{ month: addMonths(month, -1), income: 5000000, expense: 3860000 }}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Panel title="Spending by category" description={formatMonth(month)}>
              <SpendingChart spending={SPENDING} month={month} stacked />
            </Panel>
            <div className="hidden md:grid">
              <Panel title="Budgets" description={formatMonth(month)}>
                <div className="flex flex-col gap-4">
                  {BUDGETS.map((budget) => (
                    <div key={budget.category.name} className="flex gap-3">
                      <CategoryIcon {...budget.category} />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{budget.category.name}</p>
                        <BudgetProgress
                          {...budget}
                          status={getBudgetStatus(budget.spent, budget.limit)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted">
        The dashboard with example amounts
      </figcaption>
    </figure>
  );
}
