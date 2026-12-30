/**
 * chatCore executor client-header normalizer (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Pure helper extracted from chatCore: normalizes a Headers instance or a plain header object into a
 * lowercased-tolerant Record<string,string>, and backfills the client User-Agent (both casings) when
 * one is supplied and not already present. Returns null when nothing was collected. Side-effect-free;
 * OpenCode additionally retains explicit conversation identity before body translation.
 */
import {
  preserveGrokSessionIdentity,
  preserveOpencodeSessionIdentity,
} from "../../utils/opencodeSessionIdentity.ts";
import {
  CODEX_METADATA_CACHE_SESSION_HEADER,
  preserveCodexMetadataSessionIdentity,
} from "../../executors/codex/promptCacheKey.ts";
import {
  MISTRAL_BODY_SESSION_HEADER,
  preserveMistralSessionIdentity,
} from "../../executors/default/mistralAffinity.ts";

// Pre-compiled set for O(1) internal control-header checks (hot path). These are
// OmniRoute-only signals: forwarding them upstream would leak routing internals and,
// for `x-omniroute-no-log`, could be misread as a provider-side retention switch.
const INTERNAL_CONTROL_HEADERS = new Set([
  "x-omniroute-lease-owner",
  "x-omniroute-lease-generation",
  "x-omniroute-no-log",
  "x-deadline-token",
  CODEX_METADATA_CACHE_SESSION_HEADER,
  MISTRAL_BODY_SESSION_HEADER,
]);

function isInternalControlHeader(key: string): boolean {
  return INTERNAL_CONTROL_HEADERS.has(key.toLowerCase());
}

export function buildExecutorClientHeaders(
  headers: Headers | Record<string, unknown> | null | undefined,
  userAgent?: string | null,
  request?: { provider?: string; body?: unknown }
) {
  const normalized: Record<string, string> = {};

  if (headers instanceof Headers) {
    headers.forEach((value, key) => {
      if (isInternalControlHeader(key)) return;
      normalized[key] = value;
    });
  } else if (headers && typeof headers === "object") {
    for (const [key, value] of Object.entries(headers)) {
      if (isInternalControlHeader(key)) continue;
      if (typeof value === "string") {
        normalized[key] = value;
      }
    }
  }

  const normalizedUserAgent = typeof userAgent === "string" ? userAgent.trim() : "";
  if (normalizedUserAgent && !normalized["user-agent"] && !normalized["User-Agent"]) {
    normalized["user-agent"] = normalizedUserAgent;
    normalized["User-Agent"] = normalizedUserAgent;
  }

  preserveOpencodeSessionIdentity(normalized, request);
  preserveGrokSessionIdentity(normalized, request);
  preserveCodexMetadataSessionIdentity(normalized, request);
  preserveMistralSessionIdentity(normalized, request);
  return Object.keys(normalized).length > 0 ? normalized : null;
}
