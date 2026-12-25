import CategoryIcon from "@/components/categories/CategoryIcon";
import Amount from "@/components/transactions/Amount";
import { formatDate } from "@/lib/format";

export default function RecentTransactions({ transactions }) {
  return (
    <ul className="flex flex-col gap-4">
      {transactions.map(({ id, type, amount, note, date, category }) => (
        <li key={id} className="flex items-center gap-3">
          <CategoryIcon {...category} />
          <div className="min-w-0 flex-1">
            <p className="font-medium wrap-anywhere">{category.name}</p>
            <p className="truncate text-sm text-muted">
              {formatDate(date)}
              {note && ` · ${note}`}
            </p>
          </div>
          <Amount type={type} amount={amount} />
        </li>
      ))}
    </ul>
  );
}
