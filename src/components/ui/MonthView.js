"use client";

import { useOptimistic, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import MonthPicker from "@/components/ui/MonthPicker";

// The page heading and month picker. The rest of the page is passed in as
// children, and fades while another month loads.
export default function MonthView({ title, description, month, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  // The picker shows the new month at once, so quick presses all count
  const [shownMonth, setShownMonth] = useOptimistic(month);

  function changeMonth(nextMonth) {
    startTransition(() => {
      setShownMonth(nextMonth);
      router.push(`${pathname}?month=${nextMonth}`, { scroll: false });
    });
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-muted">{description}</p>
        </div>
        <MonthPicker month={shownMonth} onChange={changeMonth} />
      </div>
      <div
        aria-busy={isPending}
        className={`mt-6 flex flex-col gap-4 transition-opacity ${isPending ? "opacity-50" : ""}`}
      >
        {children}
      </div>
    </>
  );
}
