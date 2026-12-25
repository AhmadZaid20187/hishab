import { formatMoney } from "@/lib/format";

// Income: green with +. Expense: red with -.
export default function Amount({ type, amount }) {
  const isIncome = type === "income";
  return (
    <span
      className={`font-medium whitespace-nowrap tabular-nums ${
        isIncome ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
      }`}
    >
      {isIncome ? "+" : "-"}
      {formatMoney(amount)}
    </span>
  );
}
