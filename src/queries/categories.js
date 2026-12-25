import "server-only";
import { CATEGORY_COLLATION, getCategoriesCollection } from "@/lib/categories-db";
import { requireUser } from "@/lib/session";

// All of the signed-in user's categories, A to Z
export async function getCategories() {
  const { id: userId } = await requireUser();
  const collection = await getCategoriesCollection();
  const categories = await collection
    .find({ userId })
    .collation(CATEGORY_COLLATION) // same as the index, so MongoDB can use it
    .sort({ type: 1, name: 1 })
    .toArray();

  // Plain values only, so they can be passed to client components
  return categories.map(({ _id, name, type, icon, color }) => ({
    id: _id.toString(),
    name,
    type,
    icon,
    color,
  }));
}
