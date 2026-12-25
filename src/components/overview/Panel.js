// A white box with a heading, used for each part of the overview
export default function Panel({ title, description, action, children }) {
  return (
    <section className="min-w-0 rounded-2xl bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-medium">{title}</h2>
          <p className="text-sm text-muted">{description}</p>
        </div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}
