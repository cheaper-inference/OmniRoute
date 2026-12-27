import { toRecord, toString } from "./helpers.ts";
import { collectFlatToolNames, flattenNamespaceToolName } from "./namespaceFlatten.ts";

type ToolIdentity = { namespace: string; name: string };

/** The wire names each ledger got from history alone. */
const historicalNames = new WeakMap<object, ReadonlySet<string>>();
const NO_NAMES: ReadonlySet<string> = new Set();

/**
 * The wire names of a ledger that only the request's history mentions. They recover the name of a
 * call, but the request does not offer these tools.
 *
 * @param ledger - The request's tool identity ledger.
 * @returns The names; empty for a ledger without history.
 */
export function historicalToolNames(ledger: unknown): ReadonlySet<string> {
  return (ledger instanceof Map && historicalNames.get(ledger)) || NO_NAMES;
}

function collectHistoricalIdentities(
  input: unknown[],
  flatNames: ReadonlySet<string>
): Map<string, ToolIdentity> {
  const identities = new Map<string, ToolIdentity>();
  for (const value of input) {
    const item = toRecord(value);
    if (item.type !== "function_call" || !toString(item.call_id).trim()) continue;
    const namespace = toString(item.namespace);
    const name = toString(item.name).trim();
    if (!namespace.trim() || !name) continue;

    const wireName = flattenNamespaceToolName(namespace, name, flatNames);
    const previous = identities.get(wireName);
    // The already-qualified-leaf exception can make two explicit identities
    // share a wire name. Preserve that ambiguity instead of picking by order.
    const ambiguous = previous && (previous.namespace !== namespace || previous.name !== name);
    identities.set(wireName, ambiguous ? { namespace: "", name: wireName } : { namespace, name });
  }
  return identities;
}

/**
 * Recover identity evidence carried by this request's own function-call history.
 * Current namespace declarations win. Empty namespace entries explicitly retain
 * a flat/ambiguous wire name and suppress response-side guessing; this ledger is
 * transient metadata, never a tool declaration or cross-request cache.
 *
 * @param offered - The translated tools. They also have the names that the translation makes, such
 *   as `tool_search` and `shell`, so a name in them is not from history alone.
 */
export function mergeHistoricalToolIdentities(
  current: Map<string, ToolIdentity>,
  input: unknown[],
  tools: unknown[],
  offered: unknown
): void {
  const historical = collectHistoricalIdentities(input, collectFlatToolNames(tools));
  if (historical.size === 0) return;

  const currentNamespaceNames = new Set(current.keys());
  const offeredNames = collectFlatToolNames(Array.isArray(offered) ? offered : []);
  const added = new Set<string>();
  for (const [wireName, identity] of historical) {
    if (current.has(wireName)) continue;
    current.set(wireName, identity);
    if (!offeredNames.has(wireName)) added.add(wireName);
  }
  historicalNames.set(current, added);
  for (const value of tools) {
    const tool = toRecord(value);
    if (!tool.function && tool.type !== "function" && tool.type !== "custom") continue;
    const name = toString(toRecord(tool.function).name) || toString(tool.name);
    if (name && !currentNamespaceNames.has(name)) current.set(name, { namespace: "", name });
  }
}
