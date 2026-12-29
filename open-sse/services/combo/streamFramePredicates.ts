type JsonRecord = Record<string, unknown>;

export function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function isPopulated(value: unknown): boolean {
  if (value === null || value === undefined || value === false) return false;
  if (typeof value === "string") return value.length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/** Frames the gateway injects itself: a ping, or an `event: progress` tick. */
export function isLifecycleFrame(parsed: JsonRecord): boolean {
  if (parsed.type === "ping") return true;
  const keys = Object.keys(parsed);
  return keys.length > 0 && keys.every((key) => key === "tokens_generated" || key === "elapsed_ms");
}
