import TransactionsManager from "@/components/transactions/TransactionsManager";
import { requireUser } from "@/lib/session";
import { parseFilters, parsePage } from "@/lib/transaction-filters";
import { getCategories } from "@/queries/categories";
import { getTransactions } from "@/queries/transactions";

export const metadata = { title: "Transactions" };

export default async function TransactionsPage({ searchParams }) {
  await requireUser();
  const params = await searchParams;
  const filters = parseFilters(params);

  const [categories, result] = await Promise.all([
    getCategories(),
    getTransactions(filters, parsePage(params)),
  ]);

  return <TransactionsManager categories={categories} filters={filters} {...result} />;
}
