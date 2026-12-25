import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Transactions" };

export default async function TransactionsPage() {
  await requireUser();

  return (
    <PlaceholderPage
      title="Transactions"
      description="Everything you earn and spend."
      emptyTitle="No transactions yet"
      emptyText="Your income and expenses will be listed here."
    />
  );
}
