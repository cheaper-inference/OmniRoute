/**
 * Opt-in (OMNIROUTE_DEDUP_WEB_TOOLS=true): drop a built-in web tool when the same Claude Code
 * request already carries an Exa or Tavily MCP tool for the same job (search for WebSearch, page
 * reading for WebFetch), so the model sees fewer duplicate tool schemas. Exact tool names only;
 * never touches other clients.
 */
import { isClaudeCodeClient } from "../../utils/cacheControlPolicy.ts";
import { getHeaderValueCaseInsensitive } from "./headers.ts";

type Body = Record<string, unknown>;

/** Each built-in web tool and the MCP tools that do the same job. */
const MCP_REPLACEMENTS = new Map([
  ["WebSearch", ["mcp__exa__web_search_exa", "mcp__tavily__tavily_search"]],
  ["WebFetch", ["mcp__exa__web_fetch_exa", "mcp__tavily__tavily_extract"]],
]);

function toolName(tool: unknown): string {
  const t = tool as { name?: unknown; function?: { name?: unknown } } | null;
  const name = t?.name ?? t?.function?.name;
  return typeof name === "string" ? name : "";
}

function forcedToolName(choice: unknown): string {
  return typeof choice === "object" && choice !== null ? toolName(choice) : "";
}

export function isWebToolDedupEnabled(): boolean {
  return process.env.OMNIROUTE_DEDUP_WEB_TOOLS === "true";
}

export function dedupeBuiltinWebTools(body: Body, clientHeaders: unknown): Body {
  if (!isWebToolDedupEnabled() || !Array.isArray(body.tools)) return body;
  const userAgent = getHeaderValueCaseInsensitive(
    clientHeaders as Record<string, unknown> | Headers | null | undefined,
    "user-agent"
  );
  if (!isClaudeCodeClient(typeof userAgent === "string" ? userAgent : null)) return body;
  const names = body.tools.map(toolName);
  // A forced built-in tool must stay, or the request would name a tool it no longer has.
  if (MCP_REPLACEMENTS.has(forcedToolName(body.tool_choice))) return body;
  const isReplaced = (name: string) =>
    MCP_REPLACEMENTS.get(name)?.some((replacement) => names.includes(replacement)) === true;
  const tools = body.tools.filter((_, i) => !isReplaced(names[i]));
  return tools.length === body.tools.length ? body : { ...body, tools };
}
