"use client";

import { ProgressBar } from "@heroui/react";
import { CircleCheck, OctagonAlert, TriangleAlert } from "lucide-react";
import { getBudgetShare } from "@/lib/budgets";
import { formatMoney, formatPercent } from "@/lib/format";

const STATUSES = {
  normal: {
    label: "On track",
    icon: CircleCheck,
    barColor: "accent",
    textClass: "text-green-700 dark:text-green-400",
  },
  warning: {
    label: "Near limit",
    icon: TriangleAlert,
    barColor: "warning",
    textClass: "text-amber-700 dark:text-amber-400",
  },
  over: {
    label: "Over budget",
    icon: OctagonAlert,
    barColor: "danger",
    textClass: "text-red-700 dark:text-red-400",
  },
};

// Spent of limit, the bar, the status in words, and what is left
export default function BudgetProgress({ category, spent, limit, status }) {
  const { label, icon: Icon, barColor, textClass } = STATUSES[status];
  const share = getBudgetShare(spent, limit);
  const percent = formatPercent(share);

  return (
    <div className="text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 text-muted wrap-anywhere">
          <span className="font-medium text-foreground">{formatMoney(spent)}</span> of{" "}
          {formatMoney(limit)}
        </p>
        <p className="font-medium tabular-nums">{percent}</p>
      </div>
      <ProgressBar
        aria-label={`${category.name} budget used`}
        value={Math.min(share, 1) * 100} // the bar stops at full width
        valueLabel={percent}
        color={barColor}
        className="mt-2"
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className={`flex shrink-0 items-center gap-1.5 font-medium ${textClass}`}>
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </p>
        <p className={`text-end wrap-anywhere ${status === "over" ? `font-medium ${textClass}` : "text-muted"}`}>
          {status === "over" ? `${formatMoney(spent - limit)} over` : `${formatMoney(limit - spent)} left`}
        </p>
      </div>
    </div>
  );
}
