// Metadata keys that still carry values worth masking: the usage provenance body and the cost
// figures can hold a credential-shaped string, and skipping them outright emitted it verbatim.
// They are redacted where they stand, never buffered.
//
// A leaf module on purpose: both sseTextTransform.ts and responsesSseText.ts read it, and
// sseTextTransform.ts already imports responsesSseText.ts, so defining it in either one would
// add an import cycle.
export const IN_PLACE_METADATA_KEYS: ReadonlySet<string> = new Set([
  "usage_evidence",
  "tokens_per_second",
  "cost_in_usd_ticks",
]);

// Root telemetry subtrees (#24564) stay out of the answer buffers via isMetadataSubtree(),
// while their string leaves are still masked in place by both credential and PII transforms.
const IN_PLACE_TELEMETRY_SUBTREES: ReadonlySet<string> = new Set(["routing", "latency_checkpoint"]);

/** Skip metering subtrees except when their strings should be masked in place. */
export function shouldSkipSseMetering(
  metering: boolean | undefined,
  hasMetadataWindow: boolean,
  metadata: boolean,
  key: string
): boolean {
  if (IN_PLACE_TELEMETRY_SUBTREES.has(key)) return false;
  return Boolean(metering) && !(hasMetadataWindow && (metadata || key === "usage"));
}

/** True when `path` addresses a leaf under a root telemetry subtree (chat, Claude, or Responses). */
export function isTelemetryMetadataPath(path: string): boolean {
  const stripped = path.replace(/^(?:block\/\d+|item\/[^/]+)\//, "");
  return stripped.startsWith("routing/") || stripped.startsWith("latency_checkpoint/");
}
