// The small box shown when pointing at a chart.
// rows: [{ name, color, value }], with value already formatted
export default function ChartTooltip({ title, rows }) {
  return (
    <div className="w-max max-w-64 rounded-xl bg-overlay px-3 py-2 text-sm shadow-lg">
      {title && <p className="mb-1 truncate text-muted">{title}</p>}
      {rows.map(({ name, color, value }) => (
        <p key={name} className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
          <span className="max-w-40 truncate">{name}</span>
          <span className="ms-auto ps-3 font-medium tabular-nums">{value}</span>
        </p>
      ))}
    </div>
  );
}
