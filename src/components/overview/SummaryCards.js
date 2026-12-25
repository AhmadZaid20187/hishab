import { ArrowDown, ArrowUp } from "lucide-react";
import { formatMoney, formatPercent } from "@/lib/format";
import { formatShortMonth } from "@/lib/month";

function Card({ title, value, children }) {
  return (
    <div className="min-w-0 rounded-2xl bg-surface p-4">
      <h2 className="text-sm text-muted">{title}</h2>
      <p className="mt-1 text-xl font-semibold tracking-tight wrap-anywhere">{value}</p>
      <div className="mt-1 text-sm text-muted">{children}</div>
    </div>
  );
}

// Compared with the month before. A percentage of 0 doesn't exist, so a
// previous month of 0 gets words instead.
function Change({ amount, previousAmount, previousMonth, isUpGood }) {
  const name = formatShortMonth(previousMonth);
  if (previousAmount === 0) return amount === 0 ? `Also ৳0 in ${name}` : `Up from ৳0 in ${name}`;

  const ratio = (amount - previousAmount) / previousAmount;
  const size = formatPercent(Math.abs(ratio));
  if (size === "0%") return `Same as ${name}`;

  const isUp = ratio > 0;
  const Arrow = isUp ? ArrowUp : ArrowDown;
  return (
    <>
      <span
        className={`inline-flex items-center gap-0.5 font-medium ${
          isUp === isUpGood ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
        }`}
      >
        <Arrow aria-hidden="true" className="size-3.5" />
        <span className="sr-only">{isUp ? "Up" : "Down"}</span>
        {size}
      </span>{" "}
      from {name}
    </>
  );
}

export default function SummaryCards({ balance, current, previous }) {
  const { income, expense } = current;
  const saved = income - expense;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card title="Total balance" value={formatMoney(balance)}>
        All time
      </Card>
      <Card title="Income" value={formatMoney(income)}>
        <Change
          amount={income}
          previousAmount={previous.income}
          previousMonth={previous.month}
          isUpGood
        />
      </Card>
      <Card title="Expenses" value={formatMoney(expense)}>
        <Change
          amount={expense}
          previousAmount={previous.expense}
          previousMonth={previous.month}
          isUpGood={false}
        />
      </Card>
      <Card title="Savings rate" value={income === 0 ? "–" : formatPercent(saved / income)}>
        {income === 0
          ? "No income this month"
          : saved < 0
            ? `${formatMoney(-saved)} overspent`
            : `${formatMoney(saved)} saved`}
      </Card>
    </div>
  );
}
