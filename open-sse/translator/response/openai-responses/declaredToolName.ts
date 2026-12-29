// Pure, stateless helpers: map a provider-injected, dotted tool-call name back to
// a tool name the request actually declared.
//
// Some Chat Completions upstreams echo tool calls with a harmony-style prefix the
// client never declared (`functions.exec` while the request declared a flat
// `exec`). A Responses client (Codex CLI) dispatches on the exact declared name
// and rejects the turn with `unsupported call: functions.exec`. The fix is to
// match the emitted name's dotted suffixes against the DECLARED names only —
// never against a guessed alias table, never fuzzily.

import {
  collectFlatToolNames,
  flattenNamespaceToolName,
} from "../../request/openai-responses/namespaceFlatten.ts";

type JsonRecord = Record<string, unknown>;

const TOOL_NAME_PREFIX_SEPARATOR = ".";

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function asRecord(value: unknown): JsonRecord | null {
  return isRecord(value) ? value : null;
}

function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function isMap(value: unknown): value is ReadonlyMap<unknown, unknown> {
  return value instanceof Map;
}

function addName(names: Set<string>, value: unknown) {
  if (typeof value !== "string") return;
  const name = value.trim();
  if (name) names.add(name);
}

/**
 * Collect every tool name declared by a request body's `tools[]`, accepting the
 * Chat Completions shape (`{type:"function",function:{name}}`), the Responses /
 * Claude flat shape (`{name}`) and Responses `type:"namespace"` children.
 * Returns null when the body declares no tools.
 */
export function collectDeclaredToolNames(body: unknown): Set<string> | null {
  if (!isRecord(body)) return null;
  const { tools } = body;
  if (!isList(tools)) return null;

  const names = new Set<string>();
  for (const item of tools) {
    if (!isRecord(item)) continue;
    addName(names, asRecord(item.function)?.name);
    addName(names, item.name);
    if (item.type === "namespace" && isList(item.tools)) {
      for (const child of item.tools) addName(names, asRecord(child)?.name);
    }
  }
  return names.size > 0 ? names : null;
}

const FORCED_TOOL_CHOICE_TYPES = new Set(["function", "custom", "tool"]);

/** The name of a tool entry or forced choice: Chat `{function:{name}}` or flat `{name}`. */
function toolEntryName(record: JsonRecord): unknown {
  return asRecord(record.function)?.name ?? record.name;
}

/** The tools that a choice can name. */
type OfferedTools = {
  /** The names in the translated `tools[]`. */
  names: ReadonlySet<string>;
  /** The request's identity ledger: wire name → `{namespace, name}`. */
  ledger: unknown;
};

/**
 * The wire name of a namespaced tool. The ledger has the one that the request translator gave it.
 * It cannot be computed again from the translated names: they no longer tell a flat `exec` from
 * the `exec` of the default namespace.
 */
function namespacedWireName(namespace: string, leaf: string, offered: OfferedTools): string {
  for (const [wireName, value] of offered.ledger instanceof Map ? offered.ledger : []) {
    const identity = asRecord(value);
    if (identity?.namespace === namespace && identity.name === leaf) return wireName;
  }
  return flattenNamespaceToolName(namespace, leaf, offered.names);
}

/**
 * Add the tool a choice names. A Responses `{name, namespace}` becomes the wire name that the
 * request translator forces (see resolveNamespacedToolChoiceName): that of the namespaced tool, or
 * the bare name when the request offers only a flat tool of that name. It becomes `namespace.name`
 * only when the request offers neither, because a flat tool can have that name too.
 */
function addChosenName(names: Set<string>, record: JsonRecord, offered: OfferedTools): void {
  const { namespace } = record;
  const name = toolEntryName(record);
  if (typeof name !== "string" || typeof namespace !== "string" || !namespace) {
    addName(names, name);
    return;
  }
  const leaf = name.trim();
  const wireName = namespacedWireName(namespace, leaf, offered);
  const forced = [wireName, leaf].find((candidate) => offered.names.has(candidate));
  addName(names, forced ?? `${namespace}.${leaf}`);
}

/** A forced choice's single name; null when the choice carries no usable name. */
function forcedToolChoiceNames(record: JsonRecord, offered: OfferedTools): Set<string> | null {
  const names = new Set<string>();
  addChosenName(names, record, offered);
  return names.size > 0 ? names : null;
}

/** The names listed by an `allowed_tools` choice (Chat nests them, Responses does not). */
function allowedToolChoiceNames(record: JsonRecord, offered: OfferedTools): Set<string> {
  const spec = asRecord(record.allowed_tools) ?? record;
  const names = new Set<string>();
  for (const entry of Array.isArray(spec.tools) ? spec.tools : []) {
    const item = asRecord(entry);
    if (item) addChosenName(names, item, offered);
  }
  return names;
}

/**
 * The tool names a request body's `tool_choice` permits, for deciding which tool calls a
 * model wrote as text may become function calls (#23658):
 * - `"none"` → an empty set (no tool may be called);
 * - a forced function (`{type:"function",function:{name}}`, `{type:"function",name}`, or
 *   Claude's `{type:"tool",name}`) → that one name, with its namespace (see addChosenName);
 * - `allowed_tools` (Chat `{type:"allowed_tools",allowed_tools:{tools}}` or Responses
 *   `{type:"allowed_tools",tools}`) → the listed names;
 * - Responses `{type:"local_shell"}` → `shell`, the function the request translator forces;
 * - anything else (absent, `"auto"`, `"required"`, an unknown shape) → null, no restriction
 *   beyond the declared tools.
 */
export function collectToolChoiceToolNames(body: unknown, ledger?: unknown): Set<string> | null {
  const request = asRecord(body);
  const choice = request?.tool_choice;
  if (choice === "none") return new Set();
  const record = asRecord(choice);
  if (!record) return null;
  if (record.type === "none") return new Set();
  const tools = Array.isArray(request?.tools) ? request.tools : [];
  const offered = { names: collectFlatToolNames(tools), ledger };
  if (FORCED_TOOL_CHOICE_TYPES.has(record.type as string)) {
    return forcedToolChoiceNames(record, offered);
  }
  if (record.type === "local_shell") return new Set(["shell"]);
  return record.type === "allowed_tools" ? allowedToolChoiceNames(record, offered) : null;
}

/**
 * {@link collectToolChoiceToolNames} for the client's `tool_choice` when the caller knows it
 * (null: the client sent none), else for `body.tool_choice`. A provider-shaped body may carry
 * a translated, rewritten or dropped choice, so the client's own choice wins (#23658).
 */
function collectClientToolChoiceToolNames(
  clientToolChoice: unknown,
  body: unknown,
  ledger: unknown
): Set<string> | null {
  if (clientToolChoice === undefined) return collectToolChoiceToolNames(body, ledger);
  const request = { tool_choice: clientToolChoice, tools: asRecord(body)?.tools };
  return collectToolChoiceToolNames(request, ledger);
}

/**
 * The tool names of a request that decide which tool calls written as text may run: the declared
 * names, those that are tools of their own rather than namespaces or their children, and the names
 * the client's `tool_choice` permits. The ledger is the request's tool identity ledger.
 */
export function collectRequestToolNames(clientToolChoice: unknown, body: unknown, ledger: unknown) {
  const tools = asRecord(body)?.tools;
  return {
    declaredToolNames: collectDeclaredToolNames(body),
    flatToolNames: collectFlatToolNames(Array.isArray(tools) ? tools : []),
    toolChoiceToolNames: collectClientToolChoiceToolNames(clientToolChoice, body, ledger),
  };
}

/**
 * Names carried by a tool-name side channel: the keys of a request identity
 * ledger / alias map, plus the string values of an alias map (the original names
 * a sanitizing translator restores before this seam sees them).
 */
export function toolNameSideChannelNames(map: unknown): string[] {
  const entries = isMap(map) ? [...map.entries()] : isRecord(map) ? Object.entries(map) : [];
  const names: string[] = [];
  for (const [key, value] of entries) {
    if (typeof key === "string") names.push(key);
    if (typeof value === "string") names.push(value);
  }
  return names;
}

/** Union every non-empty string from the given sources; null when empty. */
export function mergeDeclaredToolNames(
  ...sources: Array<Iterable<unknown, unknown, unknown> | null | undefined>
): Set<string> | null {
  const names = new Set<string>();
  for (const source of sources) {
    if (!source) continue;
    for (const value of source) addName(names, value);
  }
  return names.size > 0 ? names : null;
}

export type CanonicalToolName = {
  /** The name to emit: a declared name, or the input unchanged. */
  name: string;
  /** True when the input was a dotted name that matched no declared name. */
  unresolved: boolean;
};

/**
 * Canonicalize an emitted tool-call name against the request's declared names.
 *
 * 1. No declared names, or no `.` in the name → unchanged (no guessing).
 * 2. Exact declared match → unchanged (a declared dotted name like `a.b` wins).
 * 3. Each dotted suffix, longest first (`x.functions.exec` → `functions.exec`
 *    → `exec`); the first one that is EXACTLY a declared name is returned.
 * 4. Otherwise → unchanged, flagged `unresolved` (forwarded, never dropped).
 */
export function canonicalizeDeclaredToolName(
  name: string,
  declaredNames: ReadonlySet<string> | null | undefined
): CanonicalToolName {
  if (!name || !declaredNames || declaredNames.size === 0) return { name, unresolved: false };
  if (!name.includes(TOOL_NAME_PREFIX_SEPARATOR) || declaredNames.has(name)) {
    return { name, unresolved: false };
  }

  const parts = name.split(TOOL_NAME_PREFIX_SEPARATOR);
  for (let i = 1; i < parts.length; i++) {
    const candidate = parts.slice(i).join(TOOL_NAME_PREFIX_SEPARATOR);
    if (candidate && declaredNames.has(candidate)) return { name: candidate, unresolved: false };
  }
  return { name, unresolved: true };
}
