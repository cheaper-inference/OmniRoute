import { CANONICAL_EFFORT_VALUES } from "./syncedEffortVariants.ts";
import { hasUnsafeModelIdSyntax } from "./modelIdSafety.ts";

type ModelServiceTier = "default" | "priority";

export type ModelServiceTierSelection = { tier: ModelServiceTier; effort?: string };

const MODEL_TIERS = new Map<string, ModelServiceTier>([
  ["fast", "priority"],
  ["standard", "default"],
]);
const REASONING_LEVELS: ReadonlySet<string> = new Set([
  ...CANONICAL_EFFORT_VALUES,
  "minimal",
  "ultra",
  "auto",
]);
const BUDGET_LEVELS = [
  [768, "minimal"],
  [4096, "low"],
  [16384, "medium"],
  [28672, "high"],
  [80384, "xhigh"],
] as const;

function parseEffort(token: string): string | undefined {
  if (REASONING_LEVELS.has(token)) return token;
  if (token === "off") return "none";
  if (!/^\d+$/.test(token)) return undefined;
  const budget = Number(token);
  if (!Number.isSafeInteger(budget)) return undefined;
  if (budget === 0) return "none";
  return BUDGET_LEVELS.find(([max]) => budget <= max)?.[1] ?? "max";
}

function findModelTier(
  tokens: readonly string[]
): { index: number; tier: ModelServiceTier } | undefined {
  for (const [index, token] of tokens.entries()) {
    const tier = MODEL_TIERS.get(token);
    if (tier !== undefined) return { index, tier };
  }
  return undefined;
}

/** Parse only suffixes containing a tier token. Invalid combinations carry no override. */
export function parseModelServiceTier(
  modelId: string
): { model: string; selection?: ModelServiceTierSelection } | undefined {
  if (
    typeof modelId !== "string" ||
    !modelId.includes("(") ||
    /[\x00-\x1f]/.test(modelId) ||
    hasUnsafeModelIdSyntax(modelId)
  ) {
    return undefined;
  }
  const match = /^([^()]+)\(([^()/]*)\)(\s*\[\d+[km]?\])?\s*$/i.exec(modelId);
  if (!match || !match[1].trim()) return undefined;
  const tokens = match[2]
    .toLowerCase()
    .split(",")
    .map((token) => token.trim());
  const tierMatch = findModelTier(tokens);
  if (!tierMatch) return undefined;

  const model = match[1].trimEnd() + (match[3] ?? "");
  const { index, tier } = tierMatch;
  if (tokens.length === 1) return { model, selection: { tier } };
  if (tokens.length === 2) {
    const effort = parseEffort(tokens[1 - index]);
    if (effort !== undefined) return { model, selection: { tier, effort } };
  }
  return { model };
}
