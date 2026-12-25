// One number with a title above and a short text below. compact makes it smaller
// on phones, so two fit next to each other.
export default function SummaryCard({ title, value, compact = false, children }) {
  return (
    <div className={`min-w-0 rounded-2xl bg-surface ${compact ? "p-3 sm:p-4" : "p-4"}`}>
      <h2 className="text-sm text-muted">{title}</h2>
      <p
        className={`mt-1 font-semibold tracking-tight wrap-anywhere ${compact ? "text-base sm:text-xl" : "text-xl"}`}
      >
        {value}
      </p>
      <div className={`mt-1 text-muted ${compact ? "text-xs sm:text-sm" : "text-sm"}`}>{children}</div>
    </div>
  );
}
