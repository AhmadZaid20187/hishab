import { Skeleton } from "@heroui/react";

export default function BudgetsLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading budgets</span>
      <Skeleton className="h-8 w-32 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-52 max-w-full rounded-lg" />
      <Skeleton className="mt-6 h-10 w-80 max-w-full rounded-full" />
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-40 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
