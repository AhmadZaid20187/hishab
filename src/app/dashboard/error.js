"use client";

import ErrorMessage from "@/components/ui/ErrorMessage";

// For every dashboard page. The sidebar and top bar stay, so the other pages
// can still be opened.
export default function DashboardError({ error, retry }) {
  return (
    <ErrorMessage error={error} retry={retry} link={{ href: "/dashboard", label: "Go to overview" }} />
  );
}
