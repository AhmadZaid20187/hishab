"use client";

import "./globals.css";

// Only used when the root layout itself fails, so it needs its own <html>
export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong | Hishab</title>
        <main role="alert" className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="mt-2 text-muted">Hishab couldn&apos;t be loaded. Please try again.</p>
          <button type="button" onClick={() => retry()} className="button button--primary mt-6">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
