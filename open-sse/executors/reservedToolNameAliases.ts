type JsonRecord = Record<string, unknown>;

/**
 * Function names that a Responses endpoint keeps for its own native tools. A client function
 * declared under one of them is refused (HTTP 400 "custom function name 'X' is reserved") or hangs
 * the turn, so it goes out under a wire alias and the response ledger maps it back.
 *   - xAI: `web_search` collides with Grok's native search (incomplete hang), `tool_search` with
 *     the native Tool Search namespace.
 *   - OpenCode Zen/Go: `web_search` and `search_files` are reserved server-side.
 *   - OpenAI: `tool_search` is a reserved namespace.
 * Native tools of the same name (`{ type: "web_search" }`, `{ type: "tool_search" }`) are not
 * functions and stay as they are.
 */
const XAI_RESERVED = ["web_search", "tool_search"] as const;
const OPENCODE_RESERVED = ["web_search", "search_files"] as const;
const RESERVED_FUNCTION_NAMES: Readonly<Record<string, readonly string[]>> = {
  xai: XAI_RESERVED,
  "xai-oauth": XAI_RESERVED,
  xao: XAI_RESERVED,
  "opencode-zen": OPENCODE_RESERVED,
  "opencode-go": OPENCODE_RESERVED,
  openai: ["tool_search"],
};

// Not `omniroute_`: that prefix holds OmniRoute's own `omniroute_web_search` fallback tool.
const ALIAS_PREFIX = "client_";

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function mapRecords(value: unknown, visit: (record: JsonRecord) => JsonRecord): unknown {
  if (!Array.isArray(value)) return value;
  let changed = false;
  const next = value.map((item: unknown) => {
    const rewritten = isRecord(item) ? visit(item) : item;
    changed ||= rewritten !== item;
    return rewritten;
  });
  return changed ? next : value;
}

/** A flat function declaration, call or choice: `type` function and no `namespace`. */
function isFlatFunction(record: JsonRecord, type: string): boolean {
  return record.type === type && typeof record.name === "string" && !record.namespace;
}

function declaredNames(body: JsonRecord): Set<string> {
  const names = new Set<string>();
  const add = (record: JsonRecord) => {
    if (typeof record.name === "string") names.add(record.name);
  };
  mapRecords(body.tools, (tool) => {
    add(tool);
    mapRecords(tool.tools, (child) => (add(child), child));
    return tool;
  });
  mapRecords(body.input, (item) => (add(item), item));
  return names;
}

function takeMap(body: JsonRecord, key: string): Map<string, unknown> | null {
  const value = body[key];
  return value instanceof Map ? (value as Map<string, unknown>) : null;
}

function publish(body: JsonRecord, key: string, value: Map<string, unknown>): void {
  Object.defineProperty(body, key, {
    value,
    enumerable: false,
    configurable: true,
    writable: true,
  });
}

function allocateAliases(reserved: readonly string[], body: JsonRecord): Map<string, string> {
  const declared = declaredNames(body);
  const aliasByName = new Map<string, string>();
  for (const tool of body.tools as unknown[]) {
    if (!isRecord(tool) || !isFlatFunction(tool, "function")) continue;
    const name = tool.name as string;
    if (!reserved.includes(name) || aliasByName.has(name)) continue;
    let alias = `${ALIAS_PREFIX}${name}`;
    for (let n = 2; declared.has(alias); n += 1) alias = `${ALIAS_PREFIX}${name}_${n}`;
    declared.add(alias);
    aliasByName.set(name, alias);
  }
  return aliasByName;
}

function rewriteBody(body: JsonRecord, aliasByName: ReadonlyMap<string, string>): JsonRecord {
  const rename = (record: JsonRecord, type: string): JsonRecord => {
    const alias = isFlatFunction(record, type) ? aliasByName.get(record.name as string) : undefined;
    return alias ? { ...record, name: alias } : record;
  };
  const next: JsonRecord = {
    ...body,
    tools: mapRecords(body.tools, (tool) => rename(tool, "function")),
  };
  if (Array.isArray(body.input)) {
    next.input = mapRecords(body.input, (item) => rename(item, "function_call"));
  }
  const choice = body.tool_choice;
  if (isRecord(choice)) {
    next.tool_choice =
      choice.type === "allowed_tools"
        ? { ...choice, tools: mapRecords(choice.tools, (tool) => rename(tool, "function")) }
        : rename(choice, "function");
  }
  return next;
}

/**
 * Keep a namespace identity ledger a translator put on `_toolNameMap`, and add the aliases as a
 * string-valued ledger beside it (the two are read independently).
 */
function publishLedgers(
  body: JsonRecord,
  next: JsonRecord,
  aliasByName: ReadonlyMap<string, string>
): void {
  const prior = takeMap(body, "_toolNameMap");
  const identities =
    takeMap(body, "_namespaceToolIdentityMap") ??
    (prior && [...prior.values()].some((value) => typeof value !== "string") ? prior : null);
  const aliases = new Map<string, unknown>();
  for (const [wire, original] of prior ?? []) {
    if (typeof original === "string") aliases.set(wire, original);
  }
  for (const [name, alias] of aliasByName) aliases.set(alias, name);
  publish(next, "_toolNameMap", aliases);
  if (identities) publish(next, "_namespaceToolIdentityMap", identities);
}

/**
 * Rename the client's flat function declarations that collide with a reserved name on the
 * resolved provider, together with the history calls and tool choices that name them. Returns
 * the same body when nothing collides. The result is a fresh top-level object (the caller's body
 * is never edited) with the wire alias -> client name ledger on `_toolNameMap`, the channel the
 * response path already reads for Muse and Claude aliases.
 */
export function aliasReservedToolNames(provider: string, body: unknown): unknown {
  const reserved = RESERVED_FUNCTION_NAMES[provider];
  if (!reserved || !isRecord(body) || !Array.isArray(body.tools)) return body;
  const aliasByName = allocateAliases(reserved, body);
  if (aliasByName.size === 0) return body;
  const next = rewriteBody(body, aliasByName);
  publishLedgers(body, next, aliasByName);
  return next;
}
