const BETA_FEATURES_HEADER = "x-codex-beta-features";
const REMOTE_COMPACTION_V2 = "remote_compaction_v2";
const FEATURE_KEY_RE = /^[A-Za-z0-9_.-]+$/;

function requestsCompaction(body: unknown): boolean {
  const input = (body as { input?: unknown } | null | undefined)?.input;
  return Array.isArray(input) && input.some((item) => item?.type === "compaction_trigger");
}

/**
 * Relay the client's `x-codex-beta-features` upstream, dropping malformed and duplicate keys.
 *
 * `remote_compaction_v2` is the in-band Responses compaction protocol: a final
 * `{type:"compaction_trigger"}` input item answered with a `compaction` output item. Codex
 * advertises it itself. Some clients send only the trigger, so it is added for that request.
 * Any other request without the header stays without it.
 */
export function applyCodexBetaFeaturesHeader(
  headers: Record<string, string>,
  clientHeaders: Record<string, string> | null | undefined,
  body: unknown
): void {
  const features = new Set<string>();
  for (const [name, value] of Object.entries(clientHeaders ?? {})) {
    if (name.toLowerCase() !== BETA_FEATURES_HEADER || typeof value !== "string") continue;
    if (value.includes("\r") || value.includes("\n")) continue;
    for (const token of value.split(",")) {
      const feature = token.trim();
      if (FEATURE_KEY_RE.test(feature)) features.add(feature);
    }
  }
  if (requestsCompaction(body)) features.add(REMOTE_COMPACTION_V2);
  if (features.size > 0) headers[BETA_FEATURES_HEADER] = [...features].join(",");
}
