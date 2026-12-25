import { Skeleton } from "@heroui/react";

export default function TransactionsLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading transactions</span>
      <Skeleton className="h-8 w-44 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-56 max-w-full rounded-lg" />
      <Skeleton className="mt-6 h-28 rounded-2xl lg:h-16" />
      <div className="mt-6 flex flex-col gap-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-16 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
