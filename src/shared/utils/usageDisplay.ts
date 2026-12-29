/**
 * Labels only the exceptions: a bare count was reported by the provider.
 * Missing provenance is historical, not evidence that the value was reported.
 */
export function formatUsageCounter(
  value: number | null | undefined,
  evidence: { source: string; method?: string } | null | undefined,
  t: (key: string) => string
): string {
  if (evidence?.source === "unknown" || value == null || !Number.isFinite(value) || value < 0)
    return t("unknown");
  const count = value.toLocaleString();
  if (evidence?.source === "reported") return count;
  if (evidence?.source !== "estimated") return `${count} (${t("unknownSource")})`;
  const method = evidence.method ? `: ${evidence.method}` : "";
  return `${count} (${t("estimated")}${method})`;
}
