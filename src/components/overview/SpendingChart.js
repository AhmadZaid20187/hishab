"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import ChartTooltip from "@/components/overview/ChartTooltip";
import { CATEGORY_COLORS } from "@/lib/categories";
import { formatMoney, formatMoneyShort, formatPercent } from "@/lib/format";
import { formatMonth } from "@/lib/month";

// Lighter than the "gray" a category can have, so the two don't look the same
const OTHERS_COLOR = "#cbd5e1";

function formatShare(share) {
  return share < 0.001 ? "<0.1%" : formatPercent(share);
}

function SpendingTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, fill, amount, share } = payload[0].payload;
  return (
    <ChartTooltip
      title={name}
      rows={[{ name: formatShare(share), color: fill, value: formatMoney(amount) }]}
    />
  );
}

// The list is under the donut on phones, then beside it, and under it again from
// the screen size where another card sits next to this one
const STACK_CLASSES = {
  md: "md:flex-col md:justify-center md:gap-4 md:*:flex-none",
  xl: "xl:flex-col xl:justify-center xl:gap-4 xl:*:flex-none",
};

export default function SpendingChart({ spending, month, stackFrom }) {
  const total = spending.reduce((sum, { amount }) => sum + amount, 0);
  if (total === 0) {
    return (
      <p className="flex min-h-52 flex-1 items-center justify-center text-center text-sm text-muted">
        No expenses in {formatMonth(month)}.
      </p>
    );
  }

  const slices = spending.map((slice) => ({
    ...slice,
    share: slice.amount / total,
    fill: slice.color === null ? OTHERS_COLOR : (CATEGORY_COLORS[slice.color] ?? CATEGORY_COLORS.gray),
  }));

  return (
    <div
      className={`flex flex-1 flex-col items-center gap-4 sm:flex-row sm:gap-5 ${STACK_CLASSES[stackFrom]}`}
    >
      {/* Hidden from screen readers: the list has the same numbers */}
      <div aria-hidden="true" className="relative size-40 shrink-0">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-muted">Total</span>
          <span className="font-semibold">{formatMoneyShort(total)}</span>
        </div>
        <ResponsiveContainer>
          <PieChart accessibilityLayer={false}>
            <Pie
              data={slices}
              dataKey="amount"
              nameKey="name"
              innerRadius="68%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              stroke="var(--surface)"
              strokeWidth={slices.length > 1 ? 2 : 0}
              rootTabIndex={-1}
            />
            {/* May go above or below the donut, so it doesn't cover it */}
            <Tooltip content={<SpendingTooltip />} allowEscapeViewBox={{ y: true }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul className="flex w-full min-w-0 flex-1 flex-col gap-2.5 text-sm">
        {slices.map(({ id, name, fill, amount, share }) => (
          <li key={id} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: fill }}
            />
            <span className="line-clamp-2 min-w-0 flex-1 wrap-anywhere" title={name}>
              {name}
            </span>
            <span className="font-medium tabular-nums">{formatMoney(amount)}</span>
            <span className="w-12 shrink-0 text-end text-muted tabular-nums">
              {formatShare(share)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
