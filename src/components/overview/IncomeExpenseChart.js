"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ChartTooltip from "@/components/overview/ChartTooltip";
import { formatMoney, formatMoneyShort } from "@/lib/format";
import { formatMonth, formatShortMonth } from "@/lib/month";

// A light green and a dark red, so color-blind people can tell them apart too
const SERIES = [
  { key: "income", name: "Income", color: "#22c55e" },
  { key: "expense", name: "Expenses", color: "#b91c1c" },
];

const TICK = { fill: "var(--muted)", fontSize: 12 };

function MonthTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <ChartTooltip
      title={formatMonth(row.month)}
      rows={SERIES.map(({ key, name, color }) => ({ name, color, value: formatMoney(row[key]) }))}
    />
  );
}

export default function IncomeExpenseChart({ months }) {
  if (months.every(({ income, expense }) => income === 0 && expense === 0)) {
    return (
      <p className="flex min-h-52 flex-1 items-center justify-center text-center text-sm text-muted">
        No income or expenses in these 6 months.
      </p>
    );
  }

  return (
    <>
      <ul aria-hidden="true" className="flex gap-4 text-sm">
        {SERIES.map(({ key, name, color }) => (
          <li key={key} className="flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
            {name}
          </li>
        ))}
      </ul>

      {/* Grows when the card next to it is taller */}
      <div className="relative mt-3 min-h-56 flex-1">
        <ResponsiveContainer className="absolute inset-0">
          <BarChart
            data={months}
            barGap={2}
            barCategoryGap="28%"
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
            title="Income and expenses by month"
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="month"
              tickFormatter={formatShortMonth}
              tick={TICK}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              interval={0}
            />
            <YAxis
              tickFormatter={formatMoneyShort}
              tick={TICK}
              tickLine={false}
              axisLine={false}
              width="auto"
            />
            <Tooltip content={<MonthTooltip />} cursor={{ fill: "var(--muted)", fillOpacity: 0.1 }} />
            {SERIES.map(({ key, name, color }) => (
              <Bar
                key={key}
                dataKey={key}
                name={name}
                fill={color}
                radius={[4, 4, 0, 0]}
                maxBarSize={24}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* The same numbers for screen readers */}
      <div className="sr-only">
        <table>
          <caption>Income and expenses by month</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Income</th>
              <th scope="col">Expenses</th>
            </tr>
          </thead>
          <tbody>
            {months.map(({ month, income, expense }) => (
              <tr key={month}>
                <th scope="row">{formatMonth(month)}</th>
                <td>{formatMoney(income)}</td>
                <td>{formatMoney(expense)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
