import { sharedSymbol } from "@/shared/utils/processSingleton";

// Request-local execution metadata, not a provider credential or a wire field.
// Symbol keys survive credential object spreads but cannot be supplied through JSON.
const FORCED_EFFORT = sharedSymbol("forcedReasoningEffort");
const EFFORTS = new Set(["none", "low", "medium", "high", "xhigh", "max", "ultra"]);

function readForcedEffort(directive: unknown): string | undefined {
  if (!directive || typeof directive !== "object") return undefined;
  if (!("id" in directive) || !directive.id) return undefined;
  if (!("effortMode" in directive) || directive.effortMode !== "force") return undefined;
  if (!("targetEffort" in directive)) return undefined;
  const effort = directive.targetEffort;
  return typeof effort === "string" && EFFORTS.has(effort) ? effort : undefined;
}

export function withReasoningRuleContext<T>(credentials: T, directive: unknown): T {
  if (!credentials || typeof credentials !== "object") return credentials;
  const effort = readForcedEffort(directive);
  return effort === undefined ? credentials : { ...credentials, [FORCED_EFFORT]: effort };
}

export function getForcedReasoningEffort(credentials: unknown): string | undefined {
  if (!credentials || typeof credentials !== "object") return undefined;
  return (credentials as { [FORCED_EFFORT]?: string })[FORCED_EFFORT];
}
