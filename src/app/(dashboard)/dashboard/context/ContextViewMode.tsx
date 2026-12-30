import SegmentedControl from "@/shared/components/SegmentedControl";

type ViewMode = "simple" | "advanced";

export default function ContextViewMode({
  t,
  value,
  onChange,
}: {
  t: (key: "viewMode" | "simpleMode" | "advancedMode") => string;
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}) {
  return (
    <SegmentedControl
      semantics="radio"
      aria-label={t("viewMode")}
      value={value}
      onChange={(v) => onChange(v as ViewMode)}
      options={[
        { value: "simple", label: t("simpleMode") || "Simple" },
        { value: "advanced", label: t("advancedMode") || "Advanced" },
      ]}
    />
  );
}
