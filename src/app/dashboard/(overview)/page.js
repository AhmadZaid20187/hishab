import Link from "next/link";
import BudgetAlerts from "@/components/overview/BudgetAlerts";
import IncomeExpenseChart from "@/components/overview/IncomeExpenseChart";
import RecentTransactions from "@/components/overview/RecentTransactions";
import SpendingChart from "@/components/overview/SpendingChart";
import SummaryCards from "@/components/overview/SummaryCards";
import MonthView from "@/components/ui/MonthView";
import Panel from "@/components/ui/Panel";
import { formatMonth, parseMonth } from "@/lib/month";
import { requireUser } from "@/lib/session";
import { getBudgets } from "@/queries/budgets";
import { getOverview } from "@/queries/overview";

export const metadata = { title: "Overview" };

function PanelLink({ href, children }) {
  return (
    <Link
      href={href}
      className="-my-2.5 shrink-0 rounded-lg py-2.5 text-sm font-medium text-accent hover:underline"
    >
      {children}
    </Link>
  );
}

export default async function OverviewPage({ searchParams }) {
  await requireUser();
  const month = parseMonth(await searchParams);
  const [overview, { budgets }] = await Promise.all([
    getOverview(month),
    getBudgets(month),
  ]);
  const { balance, current, previous, months, spending, recent } = overview;

  if (recent.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-1 text-muted">Your money at a glance.</p>
        <section className="mt-6 rounded-2xl border border-dashed px-6 py-16 text-center">
          <h2 className="font-medium">Nothing to show yet</h2>
          <p className="text-sm text-muted">
            Add your first income or expense and your balance and charts will appear here.
          </p>
          <Link href="/dashboard/transactions" className="button button--primary mt-4">
            Go to transactions
          </Link>
        </section>
      </>
    );
  }

  return (
    <MonthView title="Overview" description="Your money at a glance." month={month}>
      <SummaryCards balance={balance} current={current} previous={previous} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Spending by category" description={formatMonth(month)} fill>
          <SpendingChart spending={spending} month={month} stackFrom="xl" />
        </Panel>
        <Panel
          title="Income and expenses"
          description={`${formatMonth(months[0].month)} to ${formatMonth(month)}`}
          fill
        >
          <IncomeExpenseChart months={months} />
        </Panel>
      </div>
      <Panel
        title="Budgets to watch"
        description={`Near or over the limit in ${formatMonth(month)}`}
        action={
          <PanelLink href={`/dashboard/budgets?month=${month}`}>
            View all<span className="sr-only"> budgets</span>
          </PanelLink>
        }
      >
        <BudgetAlerts budgets={budgets} />
      </Panel>
      <Panel
        title="Recent transactions"
        description="The latest from any month"
        action={
          <PanelLink href="/dashboard/transactions">
            View all<span className="sr-only"> transactions</span>
          </PanelLink>
        }
      >
        <RecentTransactions transactions={recent} />
      </Panel>
    </MonthView>
  );
}
