import { parseResetTime } from "./usage/quota.ts";

const ANTIGRAVITY_PROVIDER_ID = "antigravity";

export type AntigravityQuotaFamily = "gemini" | "claude" | "argon" | "other";

function normalizeModelId(model: string | null | undefined): string {
  return String(model || "")
    .trim()
    .toLowerCase();
}

/**
 * Classify Antigravity models by the quota bucket Google Cloud Code/Antigravity
 * appears to enforce. This is intentionally conservative:
 * - gemini-* / google/gemini-* variants share the Gemini family quota.
 * - claude-* and legacy cloud-* aliases are treated as the Claude/Cloud family.
 * - unknown models remain exact-model scoped for compatibility.
 */
export function getAntigravityQuotaFamily(
  model: string | null | undefined
): AntigravityQuotaFamily {
  const normalized = normalizeModelId(model).replace(/^(antigravity|agy|agy-acp)\//, "");
  const slashIndex = normalized.indexOf("/");
  const bare = slashIndex >= 0 ? normalized.slice(slashIndex + 1) : normalized;

  // Argon and Carbon draw from the Gemini 4 Argon pool; other gemini-4-* ids (Neon, Hydrogen)
  // use the regular Gemini family (#20832).
  if (isArgonQuotaName(bare)) {
    return "argon";
  }
  if (bare.startsWith("gemini-") || bare.includes("/gemini-") || bare.includes("gemini")) {
    return "gemini";
  }
  return isClaudeFamilyModel(bare) ? "claude" : "other";
}

export function isArgonQuotaName(name: string): boolean {
  return /(?:^|[\s_/-])(?:argon|carbon)(?:$|[\s_/-])/i.test(name);
}

const CLAUDE_FAMILY_PREFIXES = ["claude-", "cloud-", "gpt-oss-"];
const CLAUDE_FAMILY_FRAGMENTS = ["/claude-", "/cloud-", "anthropic"];
const CLAUDE_FAMILY_WINDOWS = new Set(["claude_gpt_session", "claude_gpt_weekly"]);

/** Claude/Cloud family: Claude and legacy cloud aliases plus the GPT-OSS models that share its pool. */
function isClaudeFamilyModel(bare: string): boolean {
  return (
    CLAUDE_FAMILY_WINDOWS.has(bare) ||
    CLAUDE_FAMILY_PREFIXES.some((prefix) => bare.startsWith(prefix)) ||
    CLAUDE_FAMILY_FRAGMENTS.some((fragment) => bare.includes(fragment))
  );
}

export function getQuotaScopedModelForProvider(
  provider: string | null | undefined,
  model: string | null | undefined
): string | null {
  if (!model) return null;
  if (!isAntigravityQuotaProvider(provider)) return model;
  const family = getAntigravityQuotaFamily(model);
  return family === "other" ? model : `family:${family}`;
}

export function getQuotaScopeLabelForProvider(
  provider: string | null | undefined,
  model: string | null | undefined
): string {
  if (!isAntigravityQuotaProvider(provider)) return "model";
  return getAntigravityQuotaFamily(model) === "other" ? "model" : "family";
}

export function getQuotaFetchScope(
  provider: string | null | undefined,
  model: string | null | undefined
): string {
  if (!isAntigravityQuotaProvider(provider)) return "*";
  return getQuotaScopedModelForProvider(provider, model) ?? "*";
}

export function isAntigravityQuotaProvider(provider: string | null | undefined): boolean {
  return provider === ANTIGRAVITY_PROVIDER_ID || provider === "agy" || provider === "agy-acp";
}

export function quotaWindowNamesForScope(
  names: string[],
  scope?: { provider?: string | null; requestedModel?: string | null }
): string[] {
  if (!scope?.requestedModel || !isAntigravityQuotaProvider(scope.provider)) return names;
  return selectAntigravityQuotaWindowNames(names, scope.requestedModel);
}

/**
 * Finite `percentUsed` from a raw quota field, or `null` when it is absent, blank or
 * non-numeric. `Number(null)`, `Number("")`, `Number(" ")` and `Number(false)` are all 0,
 * which would read an unreported window as "0% used" (#15347).
 */
export function finitePercentUsed(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
  if (typeof raw === "string" && raw.trim() !== "") {
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function hasMeasuredWindows(provider: string | null | undefined): boolean {
  return isAntigravityQuotaProvider(provider) || provider === "google-ai-ultra-hermes";
}

function remainingFromBalance(quota: Record<string, unknown>): number | null {
  if (quota.remainingPercentage != null) {
    const percent = finitePercentUsed(quota.remainingPercentage);
    return percent !== null && percent >= 0 && percent <= 100 ? percent : null;
  }
  if (quota.remainingFraction != null) {
    const fraction = finitePercentUsed(quota.remainingFraction);
    return fraction !== null && fraction >= 0 && fraction <= 1 ? fraction * 100 : null;
  }
  if (quota.unlimited === true) return null;
  const used = finitePercentUsed(quota.used);
  const total = finitePercentUsed(quota.total);
  if (total === null || total <= 0 || used === null || used < 0 || used > total) return null;
  return ((total - used) / total) * 100;
}

/** Legacy no-reset snapshots marked even measured balances as unlimited. */
export function antigravityRemainingPercentage(
  quota: Record<string, unknown>,
  now = Date.now()
): number | null {
  if (quota.quotaSource === "localUsageHistory" || quota.fractionReported === false) return null;
  if (typeof quota.retainedUntil === "number" && !(quota.retainedUntil > now)) return null;
  if (quota.unlimited === true && quota.resetAt) return null;
  const reset = parseResetTime(quota.resetAt);
  if (reset && Date.parse(reset) <= now) return null;
  return remainingFromBalance(quota);
}

function isCurrentAntigravityWindow(percentUsed: number, resetAt: unknown, now: number): boolean {
  if (percentUsed < 0 || percentUsed > 1) return false;
  if (typeof resetAt === "string" && Date.parse(resetAt) <= now) return false;
  return true;
}

/** No usable reading is unknown, not a full account. */
export function remainingPercentFromQuotaWindows(
  rawWindows: Record<string, unknown>,
  scope?: { provider?: string | null; requestedModel?: string | null }
): number | null {
  const usable = new Map<string, number>();
  const now = Date.now();
  for (const [name, windowInfo] of Object.entries(rawWindows)) {
    if (!windowInfo || typeof windowInfo !== "object") continue;
    const { percentUsed: raw, resetAt } = windowInfo as Record<string, unknown>;
    const percentUsed = finitePercentUsed(raw);
    if (percentUsed === null) continue;
    if (isAntigravityQuotaProvider(scope?.provider)) {
      if (!isCurrentAntigravityWindow(percentUsed, resetAt, now)) continue;
    }
    usable.set(name, percentUsed);
  }
  let minRemaining: number | null = null;
  for (const name of quotaWindowNamesForScope([...usable.keys()], scope)) {
    const remaining = Math.max(0, Math.min(100, (1 - usable.get(name)!) * 100));
    minRemaining = minRemaining === null ? remaining : Math.min(minRemaining, remaining);
  }
  return minRemaining;
}

const FAMILY_AGGREGATE_WINDOWS: Record<AntigravityQuotaFamily, string[]> = {
  gemini: ["gemini_session", "gemini_weekly"],
  claude: ["claude_gpt_session", "claude_gpt_weekly"],
  argon: ["gemini_4_argon_session", "gemini_4_argon_weekly", "argon_weekly"],
  other: [],
};

/**
 * Argon with no dedicated Argon window (e.g. Ultra plans) draws from the Gemini pool:
 * prefer the Gemini aggregates, then any Gemini-family window.
 */
function argonFallbackWindowNames(quotaNames: string[]): string[] {
  const geminiAggregates = FAMILY_AGGREGATE_WINDOWS.gemini.filter((key) =>
    quotaNames.includes(key)
  );
  if (geminiAggregates.length > 0) return geminiAggregates;
  return quotaNames.filter((windowName) => getAntigravityQuotaFamily(windowName) === "gemini");
}

/**
 * Windows that belong to the requested Antigravity model and its family.
 * `modelOnly` limits the result to model-specific windows, including the Flash tiered alias.
 */
export function selectAntigravityQuotaWindowNames(
  quotaNames: string[],
  requestedModel: string | null | undefined,
  options?: { modelOnly?: boolean }
): string[] {
  if (!requestedModel) return quotaNames;
  const requestedFamily = getAntigravityQuotaFamily(requestedModel);
  const cleanRequestedModel = requestedModel.replace(/^(antigravity|agy|agy-acp)\//, "");
  const bareModel = cleanRequestedModel.includes("/")
    ? cleanRequestedModel.slice(cleanRequestedModel.lastIndexOf("/") + 1)
    : cleanRequestedModel;

  if (requestedFamily === "other") {
    return quotaNames.filter((windowName) => {
      const bare = windowName.replace(/^(antigravity|agy|agy-acp)\//, "");
      return bare === bareModel || bare === cleanRequestedModel;
    });
  }

  let exactWindows = quotaNames.filter((windowName) => {
    const bare = windowName.replace(/^(antigravity|agy|agy-acp)\//, "");
    return bare === bareModel;
  });

  // Live Antigravity discovery can expose a stable public Flash id while quota
  // telemetry is keyed by the technical `-tiered` upstream id. Only fall back
  // to that technical bucket when the exact public bucket is absent, so an
  // unrelated Gemini sibling can never dilute exact-model exhaustion. This is
  // intentionally version-agnostic for newly discovered Gemini Flash releases.
  if (exactWindows.length === 0) {
    const flashMatch = bareModel.match(/^(gemini-\d+(?:\.\d+)*-flash)(?:-(?:high|medium|low))?$/);
    if (flashMatch) {
      const technicalTieredModel = `${flashMatch[1]}-tiered`;
      exactWindows = quotaNames.filter((windowName) => {
        const bare = windowName.replace(/^(antigravity|agy|agy-acp)\//, "");
        return bare === technicalTieredModel;
      });
    }
  }

  if (options?.modelOnly) return exactWindows;

  const aggregateWindows = FAMILY_AGGREGATE_WINDOWS[requestedFamily].filter((key) =>
    quotaNames.includes(key)
  );
  const scoped = [...exactWindows, ...aggregateWindows];
  if (scoped.length > 0) return scoped;
  return antigravityFamilyWindowNames(quotaNames, requestedFamily);
}

/** Family-wide fetches are cached and reused by sibling models. Narrow to exact ids at dispatch. */
export function antigravityFamilyWindowNames(
  quotaNames: string[],
  family: AntigravityQuotaFamily
): string[] {
  const matching = quotaNames.filter((name) => getAntigravityQuotaFamily(name) === family);
  return matching.length === 0 && family === "argon"
    ? argonFallbackWindowNames(quotaNames)
    : matching;
}
