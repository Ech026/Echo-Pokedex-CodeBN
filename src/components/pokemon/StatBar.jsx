export default function StatBar({ label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-32 shrink-0 capitalize">
        {label.replace("-", " ")}
      </span>
      <span className="w-10 shrink-0 text-right">{value}</span>
      <div
        aria-hidden="true"
        className="h-3 flex-1 rounded bg-slate-200 dark:bg-slate-700"
      >
        <div
          className="h-3 rounded bg-emerald-600"
          style={{ width: `${(value / 255) * 100}%` }}
        />
      </div>
    </div>
  );
}
