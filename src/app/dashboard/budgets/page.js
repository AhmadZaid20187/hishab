import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Budgets" };

export default async function BudgetsPage() {
  await requireUser();

  return (
    <PlaceholderPage
      title="Budgets"
      description="Limits for your spending."
      emptyTitle="No budgets yet"
      emptyText="Your monthly spending limits will appear here."
    />
  );
}
