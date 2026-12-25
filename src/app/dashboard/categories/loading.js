import { Skeleton } from "@heroui/react";

export default function CategoriesLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading categories</span>
      <Skeleton className="h-8 w-40 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-64 max-w-full rounded-lg" />
      <Skeleton className="mt-8 h-7 w-28 rounded-lg" />
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 9 }, (_, index) => (
          <Skeleton key={index} className="h-16 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
