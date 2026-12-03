import {
  createModelCapabilityResolutionSnapshot,
  getResolvedModelCapabilities,
  type ModelCapabilityResolutionSnapshot,
} from "@/lib/modelCapabilities";
import { getTokenLimit } from "../contextManager";

/**
 * Aggregate the context window / max output to ADVERTISE for an auto combo.
 *
 * MAX across candidates (not min): the auto-combo context pre-filter
 * (combo.ts::filterTargetsByRequestCompatibility + the estimated-tokens
 * pre-filter) already routes oversized requests away from small-window
 * candidates, so advertising the largest window lets clients (e.g. opencode)
 * keep their smart auto-compaction calibrated to the best candidate instead
 * of compacting prematurely — or, worse, receiving 0 and disabling
 * compaction entirely (the "agent keeps forgetting things" bug).
 *
 * Unknown candidates resolve through getTokenLimit()'s fallback chain, so a
 * non-empty pool always yields a positive contextLength.
 *
 * maxOutputTokens has no such guaranteed fallback in getResolvedModelCapabilities()
 * — registry entries and models.dev sync data are both optional per model, so a
 * candidate pool whose members all lack that specific field (e.g. #6453's
 * provider-family combos, `auto/llama` and friends, over no-auth/free-tier
 * registry entries that were never annotated with maxOutputTokens) would
 * otherwise advertise `null`, which mirrors the `context: 0` bug this module's
 * docstring describes for contextLength (opencode disables smart auto-compaction
 * entirely when a limit is falsy). Fall back to a conservative generic default so
 * a non-empty pool always yields a positive maxOutputTokens too.
 */
const DEFAULT_ADVERTISED_MAX_OUTPUT_TOKENS = 8192;

/**
 * Per-response output ceiling advertised for an auto combo. Catalog rows that
 * set `max_output_tokens` equal to the full context window (or above this cap)
 * are not a usable per-request limit; advertising them makes clients request
 * `max_tokens` no eligible target can honor (#21930).
 */
const MAX_ADVERTISED_OUTPUT_TOKENS = 262_144;

type AdvertisedLimitCandidate = {
  provider: string;
  model: string;
  resolvedContextLength?: number | null;
  resolvedMaxOutputTokens?: number | null;
};

/** True for a value that is safe to advertise as a positive token limit. */
function isPositiveFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

/** Resolved context-length limit for one candidate, before the positivity check. */
function resolveCandidateContextLength(
  candidate: AdvertisedLimitCandidate,
  snapshot: ModelCapabilityResolutionSnapshot | null
): number | null | undefined {
  return candidate.resolvedContextLength !== undefined
    ? candidate.resolvedContextLength
    : getTokenLimit(candidate.provider, candidate.model, snapshot);
}

/** Resolved max-output-tokens limit for one candidate, before the positivity check. */
function resolveCandidateMaxOutputTokens(
  candidate: AdvertisedLimitCandidate,
  snapshot: ModelCapabilityResolutionSnapshot | null
): number | null | undefined {
  return candidate.resolvedMaxOutputTokens !== undefined
    ? candidate.resolvedMaxOutputTokens
    : getResolvedModelCapabilities(
        { provider: candidate.provider, model: candidate.model },
        undefined,
        snapshot
      ).maxOutputTokens;
}

/** Folds one candidate's resolved value into the running MAX-across-candidates. */
function foldIntoMax(runningMax: number | null, resolved: unknown): number | null {
  if (!isPositiveFiniteNumber(resolved)) {
    return runningMax;
  }
  return runningMax === null ? resolved : Math.max(runningMax, resolved);
}

/**
 * Clamp one candidate's output limit to a per-response value a client can
 * actually request. A catalog entry whose output equals its context window is
 * conflating the two fields (106 models on 3.8.52; #21930), so ignore it rather
 * than letting one bogus 1M/2M row raise the whole auto combo. Values above the
 * ceiling are clamped instead of dropped so a genuinely large output model
 * still advertises a usable limit.
 */
function clampAdvertisedOutput(output: unknown, context: unknown): number | null {
  if (!isPositiveFiniteNumber(output)) return null;
  if (
    isPositiveFiniteNumber(context) &&
    output === context &&
    output > MAX_ADVERTISED_OUTPUT_TOKENS
  ) {
    return null;
  }
  return Math.min(output, MAX_ADVERTISED_OUTPUT_TOKENS);
}

/** True when at least one candidate still needs a capability lookup. */
function needsCapabilityLookup(candidates: AdvertisedLimitCandidate[]): boolean {
  return candidates.some(
    (c) => c.resolvedContextLength === undefined || c.resolvedMaxOutputTokens === undefined
  );
}

/**
 * `snapshot` (#16814, same pattern as #15353): when omitted and any candidate lacks a
 * pre-resolved value, ONE snapshot is built for the whole pool instead of a DB lookup per
 * candidate. Advertised values are unchanged — the snapshot is the same data, bulk-read.
 */
export function computeAdvertisedLimits(
  candidates: AdvertisedLimitCandidate[],
  snapshot?: ModelCapabilityResolutionSnapshot | null
): {
  contextLength: number | null;
  maxOutputTokens: number | null;
} {
  if (!Array.isArray(candidates) || candidates.length === 0) {
    return { contextLength: null, maxOutputTokens: null };
  }

  const resolutionSnapshot =
    snapshot ??
    (needsCapabilityLookup(candidates) ? createModelCapabilityResolutionSnapshot() : null);
  let contextLength: number | null = null;
  let maxOutputTokens: number | null = null;
  for (const candidate of candidates) {
    const candidateContext = resolveCandidateContextLength(candidate, resolutionSnapshot);
    contextLength = foldIntoMax(contextLength, candidateContext);
    maxOutputTokens = foldIntoMax(
      maxOutputTokens,
      clampAdvertisedOutput(
        resolveCandidateMaxOutputTokens(candidate, resolutionSnapshot),
        candidateContext
      )
    );
  }
  return {
    contextLength,
    maxOutputTokens:
      maxOutputTokens === null ? DEFAULT_ADVERTISED_MAX_OUTPUT_TOKENS : maxOutputTokens,
  };
}
