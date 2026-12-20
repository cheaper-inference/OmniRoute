import { Progress } from "@/shared/components";

/** Thin usage meter; turns warning at 80% and red when the budget is used up. */
export default function UsageBar({ percent, label }: { percent: number; label: string }) {
  const tone = percent >= 100 ? "danger" : percent >= 80 ? "warning" : "default";
  return (
    <Progress
      className="min-w-16"
      size="sm"
      animate={false}
      semantics="meter"
      aria-label={label}
      aria-valuetext={`${Math.round(percent)}%`}
      value={Math.min(100, Math.max(0, percent))}
      tone={tone}
    />
  );
}
