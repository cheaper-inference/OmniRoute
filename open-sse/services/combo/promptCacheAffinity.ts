import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { analyzePrefix } from "../../../src/lib/promptCache/prefixAnalyzer.ts";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { parseModel } from "../model.ts";
import type { ComboRelayOptions, ResolvedComboTarget } from "./types.ts";
import { getStrategyTraits } from "./strategyRegistry.ts";
import { getOAuthSessionAvailability } from "../oauthSessionOccupancy.ts";

interface PromptCacheAffinityTarget {
  executionKey: string;
  connectionId?: string | null;
  authType?: string | null;
}

export type PromptCacheAffinitySource = "explicit" | "prefix";

export interface PromptCacheAffinityResolution {
  key: string;
  source: PromptCacheAffinitySource;
  fingerprint: string;
}

export interface PromptCacheAffinityResult {
  targets: ResolvedComboTarget[];
  applied: boolean;
  source: PromptCacheAffinitySource | null;
  fingerprint: string | null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

// Affinity is a routing hint. Ignore oversized prefixes rather than truncating
// two distinct instructions to one key or walking the entire conversation.
const MAX_PREFIX_CHARS = 256 * 1024;
const MAX_PREFIX_PARTS = 256;
type PrefixBudget = { chars: number; parts: number };
type PrefixMessage = { role: string; content: string | unknown[] };

// Empty top-level placeholders are absent (undefined). Malformed or oversized
// content makes the complete prefix unsuitable for affinity (null).
function takeText(value: unknown, budget: PrefixBudget): string | null | undefined {
  if (typeof value !== "string" || value.length > budget.chars || budget.parts === 0) return null;
  budget.parts--;
  budget.chars -= value.length;
  return value.trim() ? value : undefined;
}

function prefixContent(value: unknown, budget: PrefixBudget, gemini = false) {
  if (!gemini && typeof value === "string") return takeText(value, budget);
  if (!Array.isArray(value) || value.length > budget.parts) return null;
  if (!value.length) return undefined;
  const blocks: Array<{ type: unknown; text: string }> = [];
  for (const item of value) {
    const block = asRecord(item);
    const text = takeText(block?.text, budget);
    if (!text) return null;
    const type = block?.type;
    if (gemini ? type !== undefined : type !== "text" && type !== "input_text") return null;
    blocks.push({ type, text });
  }
  return blocks;
}

function nativeInstruction(body: Record<string, unknown>, budget: PrefixBudget) {
  if (body.system != null) return prefixContent(body.system, budget);
  if (body.instructions != null) return takeText(body.instructions, budget);
  const nested = asRecord(body.request);
  const gemini =
    body.systemInstruction ??
    body.system_instruction ??
    nested?.systemInstruction ??
    nested?.system_instruction;
  if (gemini == null) return undefined;
  return prefixContent(asRecord(gemini)?.parts, budget, true);
}

function affinityPrefix(body: Record<string, unknown>): PrefixMessage[] | null {
  const budget = { chars: MAX_PREFIX_CHARS, parts: MAX_PREFIX_PARTS };
  const messages: PrefixMessage[] = [];
  const instruction = nativeInstruction(body, budget);
  if (instruction === null) return null;
  if (instruction !== undefined) messages.push({ role: "system", content: instruction });

  const turns = Array.isArray(body.messages) && body.messages.length ? body.messages : body.input;
  if (!Array.isArray(turns)) return messages;
  for (const item of turns) {
    const turn = asRecord(item);
    const role = turn?.role === "developer" ? "system" : turn?.role;
    if (role !== "system" && role !== "assistant" && role !== "tool") break;
    const content = prefixContent(turn?.content, budget);
    if (!content) return null;
    messages.push({ role, content });
  }
  return messages;
}

function readExplicitPromptCacheKey(body: Record<string, unknown>): string | null {
  const metadata = asRecord(body.metadata);
  for (const value of [body.prompt_cache_key, metadata?.prompt_cache_key]) {
    if (typeof value !== "string") continue;
    const normalized = value.trim();
    if (normalized.length > 0 && normalized.length <= 4096) return normalized;
  }
  return null;
}

/**
 * Resolve a cache affinity key without exposing the key itself to callers that
 * only need diagnostics. Explicit provider keys win; otherwise the existing
 * prompt-prefix analyzer supplies a safe deterministic fallback.
 */
export function resolvePromptCacheAffinityKey(
  body: Record<string, unknown> | null | undefined
): PromptCacheAffinityResolution | null {
  if (!body) return null;

  const explicit = readExplicitPromptCacheKey(body);
  let key = explicit;
  if (!key) {
    const messages = affinityPrefix(body);
    const prefixAnalysis = messages ? analyzePrefix(messages) : null;
    // The analyzer intentionally returns a legacy empty-content hash for callers
    // that need that historical value. Affinity must not use it: a request with
    // only a first user turn has no reusable prompt prefix and would collapse
    // otherwise distinct conversations onto one account.
    key =
      prefixAnalysis && prefixAnalysis.prefixEndIdx >= 0
        ? `omni-${prefixAnalysis.prefixHash.slice(0, 32)}`
        : "";
  }
  if (!key) return null;

  const source: PromptCacheAffinitySource = explicit ? "explicit" : "prefix";
  const fingerprint = opaqueTokenFingerprint(key, { length: 12 });
  return { key, source, fingerprint };
}

export function promptCacheTargetIdentity(target: PromptCacheAffinityTarget): string {
  const connectionId = typeof target.connectionId === "string" ? target.connectionId.trim() : "";
  if (connectionId) return `connection:${connectionId}`;
  return `execution:${target.executionKey}`;
}

function rendezvousScore(key: string, identity: string): bigint {
  const digest = opaqueTokenFingerprint(`${key}\0${identity}`, { length: 32 });
  return BigInt(`0x${digest}`);
}

const MAX_RENDEZVOUS_HIGH_BITS = (1n << 64n) - 1n;

function normalizedRendezvousScore(key: string, identity: string): number {
  return Number(rendezvousScore(key, identity) >> 64n) / Number(MAX_RENDEZVOUS_HIGH_BITS);
}

/**
 * A first-input hash can match several conversations. Keep the conversation ID for
 * occupancy scoring in that case and for callers that supply no reservation key.
 */
export function resolveOccupancySessionKey(
  options?: Pick<ComboRelayOptions, "occupancySessionKey" | "sessionId"> | null
): string | null | undefined {
  const key = options?.occupancySessionKey;
  if (key?.startsWith("input:sha256:")) return options?.sessionId;
  return key ?? options?.sessionId;
}

function combinedAffinityScore(
  key: string,
  target: PromptCacheAffinityTarget,
  sessionKey?: string | null
): number {
  const cacheScore = normalizedRendezvousScore(key, promptCacheTargetIdentity(target));
  const availability =
    target.authType === "oauth" ? getOAuthSessionAvailability(target.connectionId, sessionKey) : 1;
  return cacheScore * 0.75 + availability * 0.25;
}

/**
 * Return a normalized cache-locality score for auto-combo scoring. The target
 * selected by rendezvous hashing receives 1; all other accounts receive 0.
 * Reusing the same prompt key therefore keeps selecting the same account.
 */
export function calculatePromptCacheAffinityScores(
  targets: PromptCacheAffinityTarget[],
  body: Record<string, unknown> | null | undefined,
  sessionKey?: string | null
): Map<string, number> {
  const resolution = resolvePromptCacheAffinityKey(body);
  if (!resolution || targets.length === 0) return new Map();
  let winnerIdentity = "";
  let winnerScore = -1;
  for (const target of targets) {
    const identity = promptCacheTargetIdentity(target);
    const score = combinedAffinityScore(resolution.key, target, sessionKey);
    if (score > winnerScore || (score === winnerScore && identity < winnerIdentity)) {
      winnerIdentity = identity;
      winnerScore = score;
    }
  }
  return new Map(
    targets.map((target) => {
      const identity = promptCacheTargetIdentity(target);
      return [identity, identity === winnerIdentity ? 1 : 0];
    })
  );
}

/**
 * Bind unscoped combo targets to concrete active provider accounts before
 * rendezvous hashing. This keeps the selected cache identity identical to the
 * account that credential resolution will execute, while preserving the
 * original target as a fail-open fallback when no eligible account is known.
 */
export async function expandPromptCacheAffinityTargets(
  targets: ResolvedComboTarget[],
  apiKeyAllowedConnectionIds: string[] | null = null
): Promise<ResolvedComboTarget[]> {
  const providers = Array.from(
    new Set(
      targets.map(
        (target) =>
          target.provider ||
          parseModel(target.modelStr).provider ||
          parseModel(target.modelStr).providerAlias ||
          "unknown"
      )
    )
  );
  const connectionsByProvider = new Map<string, Array<Record<string, unknown>>>();
  await Promise.all(
    providers.map(async (provider) => {
      try {
        const connections = (await getCachedProviderPoolConnections({
          provider,
          isActive: true,
        })) as Array<Record<string, unknown>>;
        connectionsByProvider.set(provider, Array.isArray(connections) ? connections : []);
      } catch {
        connectionsByProvider.set(provider, []);
      }
    })
  );
  return expandPromptCacheAffinityTargetsFromConnections(
    targets,
    connectionsByProvider,
    apiKeyAllowedConnectionIds
  );
}

function scopedAffinityConnectionIds(
  connections: Array<Record<string, unknown>>,
  target: ResolvedComboTarget,
  apiKeyScope: ReadonlySet<string> | null
): string[] {
  const connectionIds = connections
    .map((connection) =>
      connection && typeof connection.id === "string" ? connection.id.trim() : ""
    )
    .filter((connectionId) => connectionId.length > 0);
  const allowedConnectionIds = Array.isArray(target.allowedConnectionIds)
    ? new Set(
        target.allowedConnectionIds.filter(
          (connectionId): connectionId is string =>
            typeof connectionId === "string" && connectionId.trim().length > 0
        )
      )
    : null;
  return connectionIds.filter(
    (connectionId) =>
      (!allowedConnectionIds || allowedConnectionIds.has(connectionId)) &&
      (!apiKeyScope || apiKeyScope.has(connectionId))
  );
}

export function expandPromptCacheAffinityTargetsFromConnections(
  targets: ResolvedComboTarget[],
  connectionsByProvider: Map<string, Array<Record<string, unknown>>>,
  apiKeyAllowedConnectionIds: string[] | null = null
): ResolvedComboTarget[] {
  const expandedTargets: ResolvedComboTarget[] = [];
  // One id -> connection index per provider, built on first use. The first entry
  // wins for a duplicate id, like the linear find it replaces.
  const indexByProvider = new Map<string, Map<string, Record<string, unknown>>>();
  const findConnection = (provider: string, connectionId: string) => {
    let index = indexByProvider.get(provider);
    if (!index) {
      index = new Map();
      for (const candidate of connectionsByProvider.get(provider) || []) {
        if (typeof candidate?.id === "string" && !index.has(candidate.id)) {
          index.set(candidate.id, candidate);
        }
      }
      indexByProvider.set(provider, index);
    }
    return index.get(connectionId);
  };
  // Cache affinity must never introduce account candidates outside the caller's key scope.
  const apiKeyScope =
    apiKeyAllowedConnectionIds === null ? null : new Set(apiKeyAllowedConnectionIds);
  for (const target of targets) {
    if (target.connectionId) {
      const provider =
        target.provider ||
        parseModel(target.modelStr).provider ||
        parseModel(target.modelStr).providerAlias ||
        "unknown";
      const connection = findConnection(provider, target.connectionId);
      expandedTargets.push({
        ...target,
        authType: typeof connection?.authType === "string" ? connection.authType : target.authType,
      });
      continue;
    }
    const parsed = parseModel(target.modelStr);
    const provider = target.provider || parsed.provider || parsed.providerAlias || "unknown";
    const scopedConnectionIds = scopedAffinityConnectionIds(
      connectionsByProvider.get(provider) || [],
      target,
      apiKeyScope
    );
    if (scopedConnectionIds.length === 0) {
      expandedTargets.push(target);
      continue;
    }
    for (const connectionId of scopedConnectionIds) {
      const connection = findConnection(provider, connectionId);
      expandedTargets.push({
        ...target,
        connectionId,
        authType: typeof connection?.authType === "string" ? connection.authType : null,
        executionKey: `${target.executionKey}@${connectionId}`,
      });
    }
  }
  return expandedTargets;
}

/**
 * #8370: decide whether the strategy-selected first target must be re-pinned
 * ahead of a global, cross-model prompt-cache-affinity reorder.
 *
 * `priority`, `fill-first`, and `lkgp` are deterministic, operator-ordered
 * strategies: their first target is a meaningful choice (explicit priority
 * order, first-available slot, last-known-good pin) that a rendezvous-hash
 * reorder must not silently override, even though affinity is still free to
 * pick among the remaining/fallback targets. `quota-share` and `weighted`
 * were already protected before this fix; session stickiness and an explicit
 * auto-router pin remain independently protected via their own flags. The protected set
 * (auto / quota-share / quota-weighted / weighted / priority / fill-first / lkgp) is the
 * `protectsFirstTargetFromAffinity` trait in the strategy registry.
 */
export function shouldProtectOriginalFirst(
  stickyStuck: boolean,
  autoUsedExplicitRouter: boolean,
  strategy: string
): boolean {
  return (
    stickyStuck ||
    autoUsedExplicitRouter ||
    getStrategyTraits(strategy).protectsFirstTargetFromAffinity
  );
}

/**
 * Extract the base model identity from a target's executionKey or modelStr.
 * This strips any per-connection suffix (@connectionId) to identify the model itself.
 */
function getBaseModelIdentity(target: ResolvedComboTarget): string {
  // executionKey format: "stepId@connectionId" when expanded, or just "stepId"
  const executionKey = target.executionKey || "";
  const baseExecutionKey = executionKey.split("@")[0];

  // modelStr format: "provider/model" or "provider/model:version"
  const modelStr = target.modelStr || "";

  // Use executionKey as primary (preserves stepId grouping), fall back to modelStr
  return baseExecutionKey || modelStr;
}

/**
 * #20191: index of `target` in `targets`, or of the first entry of the same combo step.
 * The exact execution key wins, so already-per-connection targets (connection-aware expansion's
 * `step@c0`, `step@c1`, …) keep their account dimension and round-robin still rotates across
 * them. Only when the target itself is absent — prompt-cache affinity expanded its step into
 * `step@account` targets, or one of those maps back to its step — are steps matched by their
 * base identity. -1 when none matches.
 */
export function findSameStepIndex(
  targets: ResolvedComboTarget[],
  target: ResolvedComboTarget
): number {
  const exactIndex = target.executionKey
    ? targets.findIndex((entry) => entry.executionKey === target.executionKey)
    : -1;
  if (exactIndex >= 0) return exactIndex;
  const step = getBaseModelIdentity(target);
  return targets.findIndex((entry) => getBaseModelIdentity(entry) === step);
}

/**
 * Order eligible targets using rendezvous hashing.
 * @param scope - "model": sort only within same-model groups, preserving inter-model order;
 *               "global": sort across all targets (original behavior).
 *               Defaults to "global" for backward compatibility.
 */
export function applyPromptCacheAffinity(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown> | null | undefined,
  enabled: boolean = true,
  scope: "model" | "global" = "global",
  sessionKey?: string | null
): PromptCacheAffinityResult {
  const resolution = enabled ? resolvePromptCacheAffinityKey(body) : null;
  if (!resolution || targets.length <= 1) {
    return {
      targets,
      applied: false,
      source: resolution?.source ?? null,
      fingerprint: resolution?.fingerprint ?? null,
    };
  }

  const ranked = targets.map((target, index) => ({
    target,
    index,
    identity: promptCacheTargetIdentity(target),
    score: combinedAffinityScore(resolution.key, target, sessionKey),
    baseModel: scope === "model" ? getBaseModelIdentity(target) : null,
  }));

  if (scope === "model") {
    // Group by base model identity, preserving original group order
    const groups = new Map<string, typeof ranked>();
    const groupOrder: string[] = [];

    for (const entry of ranked) {
      // baseModel is guaranteed non-null when scope === "model" (see map above)
      const baseModel = entry.baseModel as string;
      if (!groups.has(baseModel)) {
        groups.set(baseModel, []);
        groupOrder.push(baseModel);
      }
      groups.get(baseModel)!.push(entry);
    }

    // Sort within each group by score, then identity, then original index
    const sortedGroups = groupOrder.map((baseModel) => {
      const group = groups.get(baseModel)!;
      return group.sort((a, b) => {
        if (a.score > b.score) return -1;
        if (a.score < b.score) return 1;
        const identityOrder = a.identity.localeCompare(b.identity);
        return identityOrder !== 0 ? identityOrder : a.index - b.index;
      });
    });

    // Flatten groups in original order
    const sortedTargets = sortedGroups.flatMap((group) => group.map((entry) => entry.target));

    // Check if the order actually changed (for applied flag)
    const orderChanged = !targets.every((target, i) => target === sortedTargets[i]);

    return {
      targets: sortedTargets,
      applied: orderChanged, // Only true if the order actually changed
      source: resolution.source,
      fingerprint: resolution.fingerprint,
    };
  } else {
    // Original global sorting behavior
    ranked.sort((a, b) => {
      if (a.score > b.score) return -1;
      if (a.score < b.score) return 1;
      const identityOrder = a.identity.localeCompare(b.identity);
      return identityOrder !== 0 ? identityOrder : a.index - b.index;
    });

    return {
      targets: ranked.map((entry) => entry.target),
      applied: true,
      source: resolution.source,
      fingerprint: resolution.fingerprint,
    };
  }
}
