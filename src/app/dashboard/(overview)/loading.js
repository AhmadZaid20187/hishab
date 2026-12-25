import { Skeleton } from "@heroui/react";

// This page is in the (overview) folder so this skeleton isn't also used by
// the other dashboard pages. The folder name is not part of the URL.
export default function OverviewLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading overview</span>
      <Skeleton className="h-8 w-36 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-52 max-w-full rounded-lg" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-24 rounded-2xl sm:h-28" />
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-80 rounded-2xl xl:h-104" />
        <Skeleton className="h-80 rounded-2xl xl:h-104" />
      </div>
      <Skeleton className="mt-4 h-80 rounded-2xl" />
    </div>
  );
}
