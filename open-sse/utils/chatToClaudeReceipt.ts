import { FORMATS } from "../translator/formats.ts";
import {
  hasConflictingHermesRead,
  readChatCacheReadCounter,
} from "../translator/helpers/chatCacheRead.ts";
import { isHermesTransport } from "../translator/helpers/responsesToolHistory.ts";
import { isTopLevelCacheWriteOnly, pickCacheCreationInPrompt } from "./pickCacheCreationTokens.ts";
import { mergeResponsesUsage } from "./streamUsageMerge.ts";
import {
  hasEstimatedUsageEvidence,
  readCacheReadCounter,
  withoutInvalidCacheCounters,
  type UsageEvidence,
  type UsageSource,
} from "./usageEvidence.ts";
import {
  normalizeUsage,
  sanitizeProviderUsageForRequest,
  type RequestUsageBasis,
  type UsageLike,
} from "./usageTracking.ts";

// An omitted or null field leaves the last observation intact. An invalid one clears it.
function snapshotRead(raw: UsageLike): number | null | undefined {
  if (raw.cache_evidence === "unreported") return undefined;
  const read = readChatCacheReadCounter(raw);
  if (read !== undefined) return read;
  if (typeof raw.prompt_cache_hit_tokens === "number")
    return readCacheReadCounter(raw, raw.prompt_cache_hit_tokens);
  const supplied =
    raw.prompt_tokens_details?.cached_tokens ??
    raw.cached_tokens ??
    raw.input_tokens_details?.cached_tokens ??
    raw.cache_read_input_tokens ??
    raw.prompt_cache_hit_tokens;
  return supplied == null ? undefined : null;
}

function omitUnknownOutput(snapshot: UsageLike, evidence: UsageEvidence, previous: UsageSource) {
  return (
    evidence.output.source === "unknown" &&
    (previous !== "unknown" || snapshot.completion_tokens !== snapshot.reasoning_tokens)
  );
}

// Normalize each fragment before merging so a later alias replaces the same counter.
// The provider observer owns total_tokens. Accounting adds the finalized components.
function chatSnapshot(usage: UsageLike, previousOutput: UsageSource = "unknown"): UsageLike | null {
  const snapshot = normalizeUsage({
    ...usage,
    prompt_tokens: usage.prompt_tokens ?? usage.input_tokens,
    completion_tokens: usage.completion_tokens ?? usage.output_tokens,
    reasoning_tokens:
      usage.completion_tokens_details?.reasoning_tokens ??
      usage.output_tokens_details?.reasoning_tokens ??
      usage.reasoning_tokens,
    input_tokens: undefined,
    output_tokens: undefined,
    total_tokens: undefined,
  });
  if (!snapshot?.usage_evidence) return null;
  delete snapshot.cache_read_input_tokens;
  delete snapshot.cached_tokens;
  delete snapshot.cache_evidence;
  const evidence = snapshot.usage_evidence;
  // An unknown placeholder must not inherit a previous count's reported provenance.
  if (evidence.input.source === "unknown") delete snapshot.prompt_tokens;
  // Thoughts alone are a partial output, not a correction to a known total.
  if (omitUnknownOutput(snapshot, evidence, previousOutput)) delete snapshot.completion_tokens;
  if (snapshot.prompt_tokens === undefined) evidence.input = { source: "unknown" };
  if (snapshot.completion_tokens === undefined) evidence.output = { source: "unknown" };
  return snapshot;
}

// Keep a pending hit private until a measured prompt arrives. Zero needs no denominator.
function applyRead(
  usage: UsageLike,
  evidence: UsageEvidence,
  read: number | null | undefined,
  hermes: boolean
): number | null | undefined {
  const prompt = usage.prompt_tokens;
  if (read != null && read > 0 && prompt !== undefined) {
    const invalid = evidence.input.source !== "reported" || (!hermes && read > prompt);
    if (invalid) read = null;
  }
  if (read == null || (read > 0 && prompt === undefined)) {
    delete usage.cached_tokens;
    if (read === null) usage.cache_evidence = "invalid";
    else delete usage.cache_evidence;
    evidence.cacheRead = { source: "unknown" };
    return read;
  }
  usage.cached_tokens = read;
  if (prompt !== undefined && read > prompt) delete usage.cache_evidence;
  else usage.cache_evidence = read === 0 ? "miss" : "hit";
  evidence.cacheRead = { source: "reported" };
  return read;
}

function isChatSnapshot(value: unknown): value is UsageLike {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function sanitizeChatSnapshot(raw: UsageLike, body: unknown, basis: RequestUsageBasis) {
  // Output-only snapshots must not trigger missing-input repair.
  if (raw.prompt_tokens == null && raw.input_tokens == null)
    return withoutInvalidCacheCounters(raw);
  return sanitizeProviderUsageForRequest(raw, body, FORMATS.OPENAI, basis);
}

function snapshotOutputSource(receipt: UsageLike | null) {
  return receipt?.usage_evidence?.output.source;
}

function discardRepairedWrites(merged: UsageLike, evidence: UsageEvidence, incoming: UsageLike) {
  // Only a new input repair invalidates earlier writes and their tier split.
  const input = incoming.usage_evidence?.input;
  if (input?.source === "estimated" && input.method === "request_body_heuristic") {
    delete merged.cache_creation;
    delete merged.cache_creation_tier_status;
    if (merged.cache_creation_input_tokens !== 0 || evidence.cacheCreation.source !== "reported") {
      delete merged.cache_creation_input_tokens;
      evidence.cacheCreation = { source: "unknown" };
    }
  }
}

// A Claude message_delta owns fresh input. Logs and partial-stream billing need the inclusive Chat receipt.
export function createChatToClaudeReceipt(
  target?: string,
  source?: string,
  provider?: string | null
) {
  if (target !== FORMATS.OPENAI || source !== FORMATS.CLAUDE) return null;
  const hermes = isHermesTransport(provider);
  let receipt: UsageLike | null = null;
  let lastRead: number | null | undefined;
  let writeInPrompt: boolean | undefined;
  let unmarkedWrite = false;
  return {
    getUsage: () => receipt,
    observe(value: unknown, body: unknown, basis: RequestUsageBasis) {
      if (!isChatSnapshot(value)) return;
      // The guard coerces legacy string zeros and repairs missing input as if it were zero.
      const read = snapshotRead(value);
      const usage = sanitizeChatSnapshot(value, body, basis);
      if (!usage) return;
      writeInPrompt = pickCacheCreationInPrompt(usage) ?? writeInPrompt;
      const incoming = chatSnapshot(usage, snapshotOutputSource(receipt));
      if (!incoming) return;
      if (incoming.cache_creation_input_tokens !== undefined)
        unmarkedWrite = isTopLevelCacheWriteOnly(usage);
      const merged = mergeResponsesUsage(receipt, incoming);
      if (!merged?.usage_evidence) return;
      if (writeInPrompt !== undefined)
        merged.prompt_tokens_details = { cache_creation_in_prompt: writeInPrompt };
      const evidence = merged.usage_evidence;
      discardRepairedWrites(merged, evidence, incoming);
      if (usage.cache_evidence === "invalid") lastRead = null;
      else if (read !== undefined)
        lastRead = incoming.usage_evidence?.cacheRead.source === "reported" ? read : null;
      lastRead = applyRead(merged, evidence, lastRead, hermes);
      if (hasEstimatedUsageEvidence(evidence)) merged.estimated = true;
      else delete merged.estimated;
      receipt = merged;
    },
    forClient(usage: UsageLike): UsageLike {
      const projected = { ...usage };
      if (hasConflictingHermesRead(provider, usage)) projected.cache_evidence = "invalid";
      if (unmarkedWrite) {
        projected.cache_write_tokens = projected.cache_creation_input_tokens;
        delete projected.cache_creation_input_tokens;
      }
      return projected;
    },
  };
}
