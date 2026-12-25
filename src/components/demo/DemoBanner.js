import Link from "next/link";

export default function DemoBanner() {
  return (
    <aside
      aria-label="Demo"
      className="flex flex-wrap items-center gap-x-3 border-b bg-accent-soft px-4 py-1 text-sm lg:px-8"
    >
      <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
        Demo
      </span>
      <p>Read-only sample data</p>
      <Link href="/register" className="py-2.5 font-medium underline underline-offset-4">
        Sign up
      </Link>
    </aside>
  );
}
