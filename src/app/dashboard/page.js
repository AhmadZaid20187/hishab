import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  await requireUser();

  return (
    <PlaceholderPage
      title="Overview"
      description="Your money at a glance."
      emptyTitle="Nothing to show yet"
      emptyText="Your balance, income and spending will appear here."
    />
  );
}
