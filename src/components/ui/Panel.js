// A white box with a heading. With fill, the content can use the full height when
// the box next to it is taller.
export default function Panel({ title, description, action, fill = false, children }) {
  return (
    <section className={`min-w-0 rounded-2xl bg-surface p-4 sm:p-5 ${fill ? "flex flex-col" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-medium">{title}</h2>
          <p className="text-sm text-muted">{description}</p>
        </div>
        {action}
      </div>
      {children && (
        <div className={`mt-4 ${fill ? "flex flex-1 flex-col" : ""}`}>{children}</div>
      )}
    </section>
  );
}
