import { ArrowDown, ArrowUp } from "lucide-react";
import SummaryCard from "@/components/ui/SummaryCard";
import { formatMoney, formatPercent } from "@/lib/format";
import { formatShortMonth } from "@/lib/month";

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

// compact shows two cards in a row on phones too
export default function SummaryCards({ balance, current, previous, compact = false }) {
  const { income, expense } = current;
  const saved = income - expense;

  return (
    <div className={`grid sm:grid-cols-2 xl:grid-cols-4 ${compact ? "grid-cols-2 gap-3 sm:gap-4" : "gap-4"}`}>
      <SummaryCard compact={compact} title="Total balance" value={formatMoney(balance)}>
        All time
      </SummaryCard>
      <SummaryCard compact={compact} title="Income" value={formatMoney(income)}>
        <Change
          amount={income}
          previousAmount={previous.income}
          previousMonth={previous.month}
          isUpGood
        />
      </SummaryCard>
      <SummaryCard compact={compact} title="Expenses" value={formatMoney(expense)}>
        <Change
          amount={expense}
          previousAmount={previous.expense}
          previousMonth={previous.month}
          isUpGood={false}
        />
      </SummaryCard>
      <SummaryCard
        compact={compact}
        title="Savings rate"
        value={income === 0 ? "–" : formatPercent(saved / income)}
      >
        {income === 0
          ? "No income this month"
          : saved < 0
            ? `${formatMoney(-saved)} overspent`
            : `${formatMoney(saved)} saved`}
      </SummaryCard>
    </div>
  );
}
