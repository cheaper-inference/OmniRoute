import { flattenNamespaceToolName } from "./namespaceFlatten.ts";

type JsonRecord = Record<string, unknown>;

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function joinLoadedToolNames(wireNames: string[]): string {
  return `Tool search loaded these tools — they are now in your available tools. Call one by its EXACT name: ${wireNames.join(", ")}.`;
}

/** Extract flattened wire tool names from a `tool_search_output` / `tool_search_result` `tools[]` array. */
export function extractToolSearchWireNames(
  tools: unknown[],
  flatToolNames?: ReadonlySet<string>
): string[] {
  const wireNames: string[] = [];
  for (const specValue of tools) {
    const spec = toRecord(specValue);
    if (toString(spec.type) === "namespace" && Array.isArray(spec.tools)) {
      const ns = toString(spec.name).trim();
      for (const innerValue of spec.tools) {
        const leaf = toString(toRecord(innerValue).name).trim();
        if (leaf) wireNames.push(flattenNamespaceToolName(ns, leaf, flatToolNames));
      }
      continue;
    }
    const name = toString(spec.name).trim() || toString(toRecord(spec.function).name).trim();
    if (name) wireNames.push(name);
  }
  return wireNames;
}

function formatToolsSpecResult(
  tools: unknown[],
  failed: boolean,
  status: string,
  flatToolNames?: ReadonlySet<string>
): string {
  const wireNames = extractToolSearchWireNames(tools, flatToolNames);
  if (wireNames.length > 0) return joinLoadedToolNames(wireNames);
  return failed ? `Tool search failed (status: ${status}).` : "Tool search returned no tools.";
}

function formatMatchedToolsResult(matched: unknown[]): string | null {
  const names = matched
    .map((entry) => (typeof entry === "string" ? entry : toString(toRecord(entry).name)))
    .filter(Boolean);
  return names.length > 0 ? `Tool search matched: ${names.join(", ")}.` : null;
}

/** Format a replayed `tool_search_output` / `tool_search_result` item into Chat tool message text. */
export function formatToolSearchOutputContent(
  item: JsonRecord,
  flatToolNames?: ReadonlySet<string>,
  toolOutputToString?: (value: unknown) => string
): string {
  const status = toString(item.status).trim();
  const failed = Boolean(status && status !== "completed" && status !== "success");
  if (Array.isArray(item.tools)) {
    return formatToolsSpecResult(item.tools, failed, status, flatToolNames);
  }
  if (item.output !== undefined && item.output !== null) {
    if (toolOutputToString) return toolOutputToString(item.output);
    return typeof item.output === "string" ? item.output : JSON.stringify(item.output);
  }
  if (Array.isArray(item.matched)) {
    const formatted = formatMatchedToolsResult(item.matched);
    if (formatted) return formatted;
  }
  return failed ? `Tool search failed (status: ${status}).` : "Tool search returned no tools.";
}
