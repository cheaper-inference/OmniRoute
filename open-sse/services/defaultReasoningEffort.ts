// Per-model default reasoning effort (#6879, "Ask 1"). Many models think by
// default with no client-visible way to turn it off (measured:
// gemini-flash-lite-latest burns ~277 reasoning tokens on a plain request with
// no reasoning params). ModelSpec.defaultReasoningEffort lets an operator
// configure a strip-by-default (or steer-by-default) value fleet-wide without
// patching every client.
//
// Applied only in the absence of an effort choice. A standalone boolean
// reasoning.exclude controls response visibility only. An explicit client
// value, including one forwarded verbatim through a combo leg, always wins
// and this is a no-op. Models without a configured default are untouched
// (regression-safe). Wired at the OpenAI-format dispatch chokepoint in
// chatCore.ts, after model resolution, so the *upstream* model's default is
// used even when a combo/route substituted it.
import { getModelSpec } from "@/shared/constants/modelSpecs.ts";
import { hasExplicitReasoningField, withInferredReasoningEffort } from "./adaptiveEffort.ts";

/**
 * Inject a resolved effort alongside exclude when present, otherwise as reasoning_effort.
 * Returns `body` unchanged (same reference) when there is nothing to inject.
 *
 * `suffixEffort` (#7694) is the tier a `<prefix>/<model>-{effort}` synced-model alias
 * resolved to (`src/sse/services/model.ts`'s `resolveSyncedModelIdAndEffort`) — an
 * explicit, request-time model selection, so it takes priority over both defaults
 * below when present.
 *
 * `syncedDefaultEffort` is the vendor-declared default captured at sync time
 * (`reasoning.default_effort`, e.g. OpenRouter `stealth/ox-alpha` declares `max`) —
 * see `detectDefaultThinkingEffort`. A model that only produces usable output with
 * an explicit effort gets the vendor default instead of an empty upstream response.
 * It is the LOWEST-priority default: an explicit client value wins, the suffix alias
 * wins, and a static `ModelSpec.defaultReasoningEffort` (operator-configured
 * strip-by-default, #6879) also wins over the vendor default.
 */
export function applyDefaultReasoningEffort<T extends Record<string, unknown>>(
  body: T,
  modelId: string,
  suffixEffort?: string | null,
  syncedDefaultEffort?: string | null
): T {
  if (!body || typeof body !== "object") return body;
  if (hasExplicitReasoningField(body)) return body;

  const defaultEffort =
    suffixEffort || getModelSpec(modelId)?.defaultReasoningEffort || syncedDefaultEffort;
  if (!defaultEffort) return body;

  return withInferredReasoningEffort(body, defaultEffort);
}
