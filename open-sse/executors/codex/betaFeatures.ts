export const CODEX_REMOTE_COMPACTION_V2 = "remote_compaction_v2";
const BETA_FEATURES_HEADER = "x-codex-beta-features";
const FEATURE_KEY_RE = /^[A-Za-z0-9_.-]+$/;

function readBetaFeaturesHeader(
  clientHeaders: Record<string, string> | null | undefined
): string | null {
  if (!clientHeaders) return null;
  for (const [name, value] of Object.entries(clientHeaders)) {
    if (name.toLowerCase() === BETA_FEATURES_HEADER && typeof value === "string") {
      return value;
    }
  }
  return null;
}

/**
 * Build the outbound `x-codex-beta-features` value.
 *
 * `remote_compaction_v2` is the in-band Responses compaction protocol (a final
 * `{type:"compaction_trigger"}` input item answered with a `compaction` output item).
 * Native Codex clients advertise it on every request; a gateway that drops the header
 * leaves the upstream unable to recognize the enabled beta feature. Preserve any other
 * feature keys the caller advertised, dropping malformed or duplicate entries.
 */
export function buildCodexBetaFeaturesHeader(
  clientHeaders: Record<string, string> | null | undefined
): string {
  const features: string[] = [];
  for (const raw of (readBetaFeaturesHeader(clientHeaders) ?? "").split(",")) {
    const feature = raw.trim();
    if (!feature || !FEATURE_KEY_RE.test(feature) || features.includes(feature)) continue;
    features.push(feature);
  }
  if (!features.includes(CODEX_REMOTE_COMPACTION_V2)) {
    features.push(CODEX_REMOTE_COMPACTION_V2);
  }
  return features.join(",");
}
