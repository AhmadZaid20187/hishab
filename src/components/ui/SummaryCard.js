// One number with a title above and a short text below
export default function SummaryCard({ title, value, children }) {
  return (
    <div className="min-w-0 rounded-2xl bg-surface p-4">
      <h2 className="text-sm text-muted">{title}</h2>
      <p className="mt-1 text-xl font-semibold tracking-tight wrap-anywhere">{value}</p>
      <div className="mt-1 text-sm text-muted">{children}</div>
    </div>
  );
}
