import CategoriesManager from "@/components/categories/CategoriesManager";
import { requireUser } from "@/lib/session";
import { getCategories } from "@/queries/categories";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireUser();
  const categories = await getCategories();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Categories</h1>
      <p className="mt-1 text-muted">Groups for your income and expenses.</p>
      <CategoriesManager categories={categories} />
    </>
  );
}
