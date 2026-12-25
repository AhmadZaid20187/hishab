"use client";

import ErrorMessage from "@/components/ui/ErrorMessage";

// For the home, log in and register pages, and the dashboard's own layout
export default function RootError({ error, retry }) {
  return (
    <main className="flex flex-1 items-center">
      <ErrorMessage error={error} retry={retry} link={{ href: "/", label: "Go to home page" }} />
    </main>
  );
}
