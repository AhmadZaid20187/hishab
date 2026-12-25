import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16 text-center">
      <div>
        <p className="font-medium text-muted">404</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 text-muted">This page doesn&apos;t exist, or it was moved.</p>
        <Link href="/" className="button button--primary mt-6">
          Go to home page
        </Link>
      </div>
    </main>
  );
}
