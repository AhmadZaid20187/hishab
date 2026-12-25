import Link from "next/link";
import IncomeExpenseChart from "@/components/overview/IncomeExpenseChart";
import MonthView from "@/components/overview/MonthView";
import Panel from "@/components/overview/Panel";
import RecentTransactions from "@/components/overview/RecentTransactions";
import SpendingChart from "@/components/overview/SpendingChart";
import SummaryCards from "@/components/overview/SummaryCards";
import { formatMonth, parseMonth } from "@/lib/month";
import { requireUser } from "@/lib/session";
import { getOverview } from "@/queries/overview";

export const metadata = { title: "Overview" };

export default async function OverviewPage({ searchParams }) {
  const user = await requireUser();
  const month = parseMonth(await searchParams);
  const { balance, current, previous, months, spending, recent } = await getOverview(user.id, month);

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
    <MonthView month={month}>
      <SummaryCards balance={balance} current={current} previous={previous} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Spending by category" description={formatMonth(month)}>
          <SpendingChart spending={spending} month={month} />
        </Panel>
        <Panel
          title="Income and expenses"
          description={`${formatMonth(months[0].month)} to ${formatMonth(month)}`}
        >
          <IncomeExpenseChart months={months} />
        </Panel>
      </div>
      <Panel
        title="Recent transactions"
        description="The latest from any month"
        action={
          <Link
            href="/dashboard/transactions"
            className="shrink-0 rounded-lg text-sm font-medium text-accent hover:underline"
          >
            View all<span className="sr-only"> transactions</span>
          </Link>
        }
      >
        <RecentTransactions transactions={recent} />
      </Panel>
    </MonthView>
  );
}
