// Heading and empty state, until the page's real feature is built
export default function PlaceholderPage({ title, description, emptyTitle, emptyText }) {
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-muted">{description}</p>
      <section className="mt-6 flex min-h-64 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed px-6 py-12 text-center">
        <h2 className="font-medium">{emptyTitle}</h2>
        <p className="max-w-sm text-sm text-muted">{emptyText}</p>
      </section>
    </>
  );
}
