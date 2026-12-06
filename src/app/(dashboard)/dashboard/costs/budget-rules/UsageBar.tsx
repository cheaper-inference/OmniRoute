/** Thin usage meter; turns warning at 80% and red when the budget is used up. */
export default function UsageBar({ percent, label }: { percent: number; label: string }) {
  const color = percent >= 100 ? "bg-error" : percent >= 80 ? "bg-warning" : "bg-primary";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      className="h-2 w-full min-w-16 overflow-hidden rounded-full bg-bg"
    >
      <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} />
    </div>
  );
}
