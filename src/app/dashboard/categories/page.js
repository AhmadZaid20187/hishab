import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireUser();

  return (
    <PlaceholderPage
      title="Categories"
      description="Groups for your income and expenses."
      emptyTitle="No categories yet"
      emptyText="Groups like food, rent and salary will appear here."
    />
  );
}
