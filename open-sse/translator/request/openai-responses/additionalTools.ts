import { collectFlatToolNames, flattenNamespaceToolName } from "./namespaceFlatten.ts";

type JsonRecord = Record<string, unknown>;

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toolName(value: unknown): string {
  const tool = toRecord(value);
  const nestedFunction = toRecord(tool.function);
  return typeof tool.name === "string" && tool.name.trim()
    ? tool.name.trim()
    : typeof nestedFunction.name === "string" && nestedFunction.name.trim()
      ? nestedFunction.name.trim()
      : "";
}

function toolIdentity(value: unknown): string | null {
  const tool = toRecord(value);
  const name = toolName(value);
  if (!name) return null;

  // Namespace names are only containers. The Chat conversion flattens their nested
  // tools, so they do not collide with a top-level function of the same name.
  return tool.type === "namespace" ? `namespace:${name}` : `name:${name}`;
}

function mergeNamespaceTools(first: unknown, second: unknown): unknown[] {
  const merged: unknown[] = [];
  const seenNames = new Set<string>();

  for (const source of [first, second]) {
    if (!Array.isArray(source)) continue;
    for (const tool of source) {
      const name = toolName(tool);
      if (name && seenNames.has(name)) continue;
      if (name) seenNames.add(name);
      merged.push(tool);
    }
  }

  return merged;
}

/**
 * Collect all Responses tool declarations before downgrading to Chat Completions.
 *
 * Most clients use the top-level `tools` array. Newer agent clients may instead add one or
 * more `{ type: "additional_tools", tools: [...] }` input items so tool availability can be
 * changed alongside the conversation transcript. Both forms describe tools available for
 * the current response and therefore share the same downstream conversion path.
 *
 * Explicit top-level declarations take precedence on named collisions. Same-named namespaces are
 * merged before deduplication because the Chat conversion flattens their members. Unnamed hosted
 * tools are kept verbatim because their type can be repeated with distinct provider-specific
 * configuration. This keeps the established request contract stable and prevents duplicate
 * function names from reaching strict upstreams.
 */
function collectInputToolSources(rootTools: unknown, inputItems: unknown[]): unknown[][] {
  const sources: unknown[][] = [Array.isArray(rootTools) ? rootTools : []];
  for (const itemValue of inputItems) {
    const item = toRecord(itemValue);
    const hasSearchCallId = typeof item.call_id === "string" && item.call_id.trim().length > 0;
    const isSearchResult =
      (item.type === "tool_search_output" || item.type === "tool_search_result") && hasSearchCallId;
    if ((item.type === "additional_tools" || isSearchResult) && Array.isArray(item.tools)) {
      sources.push(item.tools);
    }
  }
  return sources;
}

function collectExplicitToolNames(sources: unknown[][]): Set<string> {
  const explicitNames = new Set<string>();
  for (const source of sources) {
    for (const tool of source) {
      const record = toRecord(tool);
      const name = record.type === "namespace" ? "" : toolName(tool);
      if (name) explicitNames.add(name);
    }
  }
  return explicitNames;
}

function filterNamespaceTools(
  namespaceName: string,
  tools: unknown,
  explicitNames: Set<string>
): unknown {
  if (!Array.isArray(tools)) return tools;
  return tools.filter((member) => {
    const leaf = toolName(member);
    return !(leaf && explicitNames.has(flattenNamespaceToolName(namespaceName, leaf)));
  });
}

function addNamespaceToolEntry(
  merged: unknown[],
  namespaceIndexes: Map<string, number>,
  toolRecord: Record<string, unknown>,
  namespaceName: string,
  explicitNames: Set<string>
): void {
  const namespaceTools = filterNamespaceTools(namespaceName, toolRecord.tools, explicitNames);
  const existingIndex = namespaceName ? namespaceIndexes.get(namespaceName) : undefined;
  if (existingIndex !== undefined) {
    const existing = toRecord(merged[existingIndex]);
    merged[existingIndex] = {
      ...toolRecord,
      ...existing,
      tools: mergeNamespaceTools(existing.tools, namespaceTools),
    };
    return;
  }
  if (namespaceName) namespaceIndexes.set(namespaceName, merged.length);
  merged.push({ ...toolRecord, tools: namespaceTools });
}

export function collectResponsesTools(rootTools: unknown, inputItems: unknown[]): unknown[] {
  const sources = collectInputToolSources(rootTools, inputItems);
  const explicitNames = collectExplicitToolNames(sources);

  const merged: unknown[] = [];
  const seen = new Set<string>();
  const namespaceIndexes = new Map<string, number>();
  for (const source of sources) {
    for (const tool of source) {
      const toolRecord = toRecord(tool);
      if (toolRecord.type === "namespace") {
        // A member yields to an explicit tool only when both get the same Chat wire name: the
        // Chat conversion qualifies a member as `<namespace>__<leaf>` (the default `functions`
        // namespace keeps the bare leaf), so a flat `search` does not shadow `mcp__x.search`.
        addNamespaceToolEntry(merged, namespaceIndexes, toolRecord, toolName(tool), explicitNames);
        continue;
      }

      const identity = toolIdentity(tool);
      if (identity && seen.has(identity)) continue;
      if (identity) seen.add(identity);
      merged.push(tool);
    }
  }

  return merged;
}

/** Return the custom/freeform tool names after applying the same precedence rules as conversion. */
export function collectResponsesCustomToolNames(
  rootTools: unknown,
  inputItems: unknown[]
): Set<string> {
  const names = new Set<string>();
  const allTools = collectResponsesTools(rootTools, inputItems);
  const flatNames = collectFlatToolNames(allTools);
  const visit = (tools: unknown[], namespaceName = "") => {
    for (const toolValue of tools) {
      const tool = toRecord(toolValue);
      const name = toolName(toolValue);
      if (tool.type === "custom" && name) {
        names.add(flattenNamespaceToolName(namespaceName, name, flatNames));
      }
      if (tool.type === "namespace" && Array.isArray(tool.tools)) {
        visit(tool.tools, name);
      }
    }
  };
  visit(allTools);
  return names;
}

export function collectCustomToolNamesForSourceFormat(
  sourceFormat: string,
  responsesFormat: string,
  rootTools: unknown,
  inputItems: unknown[]
): Set<string> {
  return sourceFormat === responsesFormat
    ? collectResponsesCustomToolNames(rootTools, inputItems)
    : new Set<string>();
}

/** Return client-executed `tool_search` wire names after applying the same precedence rules as conversion. */
export function collectResponsesToolSearchToolNames(
  rootTools: unknown,
  inputItems: unknown[]
): Set<string> {
  const names = new Set<string>();
  const allTools = collectResponsesTools(rootTools, inputItems);
  for (const toolValue of allTools) {
    const tool = toRecord(toolValue);
    if (tool.function) continue;
    const toolType = typeof tool.type === "string" ? tool.type : "";
    if (/^tool_search/.test(toolType) && tool.execution !== "server") {
      names.add(toolName(toolValue) || "tool_search");
    }
  }
  return names;
}

export function collectToolSearchToolNamesForSourceFormat(
  sourceFormat: string,
  responsesFormat: string,
  rootTools: unknown,
  inputItems: unknown[]
): Set<string> {
  return sourceFormat === responsesFormat
    ? collectResponsesToolSearchToolNames(rootTools, inputItems)
    : new Set<string>();
}

/** Resolve stream-level client `tool_search` declarations without pulling helper logic into stream.ts. */
export function resolveStreamToolSearchToolNames(
  body: unknown,
  explicit?: ReadonlySet<string>
): ReadonlySet<string> | undefined {
  if (explicit !== undefined) return explicit;
  const rawBody = body as { tools?: unknown; input?: unknown } | null | undefined;
  if (!Array.isArray(rawBody?.tools)) return undefined;
  const hasNativeToolSearch = rawBody.tools.some((entry) => {
    const tool = toRecord(entry);
    return !tool.function && typeof tool.type === "string" && /^tool_search/.test(tool.type);
  });
  if (!hasNativeToolSearch) return undefined;
  return collectResponsesToolSearchToolNames(
    rawBody.tools,
    Array.isArray(rawBody.input) ? rawBody.input : []
  );
}

/** Collect discovered tool specs carried inside `tool_search_output` / `tool_search_result` items. */
export function collectToolSearchLoadedTools(inputItems: unknown[]): unknown[] {
  const loaded: unknown[] = [];
  for (const itemValue of inputItems) {
    const item = toRecord(itemValue);
    if (
      (item.type === "tool_search_output" || item.type === "tool_search_result") &&
      typeof item.call_id === "string" &&
      item.call_id.trim() &&
      Array.isArray(item.tools)
    ) {
      loaded.push(...item.tools);
    }
  }
  return loaded;
}
