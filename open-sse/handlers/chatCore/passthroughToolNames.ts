import { CLAUDE_OAUTH_TOOL_PREFIX } from "../../translator/request/openai-to-claude.ts";
import { restoreOpenAIToolNames } from "../../translator/helpers/toolCallHelper.ts";
import {
  isIncompleteFinishReason,
  normalizeOpenAICompatibleFinishReason,
} from "../../utils/finishReason.ts";

type JsonRecord = Record<string, unknown>;

function declaredToolNames(tools: unknown[]): string[] {
  const names: string[] = [];
  for (const tool of tools) {
    const toolRecord = tool as Record<string, unknown>;
    const toolData =
      toolRecord?.type === "function" &&
      toolRecord.function &&
      typeof toolRecord.function === "object"
        ? (toolRecord.function as Record<string, unknown>)
        : toolRecord;
    const originalName = typeof toolData?.name === "string" ? toolData.name.trim() : "";
    if (originalName) names.push(originalName);
  }
  return names;
}

export function buildClaudePassthroughToolNameMap(
  body: Record<string, unknown> | null | undefined
) {
  if (!body || !Array.isArray(body.tools)) return null;

  const names = declaredToolNames(body.tools);
  const lowerNames = new Set(names.map((name) => name.toLowerCase()));
  const toolNameMap = new Map<string, string>();
  for (const name of names) {
    toolNameMap.set(`${CLAUDE_OAUTH_TOOL_PREFIX}${name}`, name);
    // The native executor strips a leading `proxy_`, so a tool the client named
    // `proxy_x` comes back as `x`. Map it home unless the client also declared `x`
    // in any casing: the stream restorer matches names case-insensitively, so an
    // `x` alias would otherwise rename a declared `X` to `proxy_x`.
    const stripped = name.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
      ? name.slice(CLAUDE_OAUTH_TOOL_PREFIX.length)
      : "";
    if (stripped && !lowerNames.has(stripped.toLowerCase())) toolNameMap.set(stripped, name);
  }

  return toolNameMap.size > 0 ? toolNameMap : null;
}

export function restoreClaudePassthroughToolNames(
  responseBody: Record<string, unknown>,
  toolNameMap: Map<string, string> | null
) {
  if (!toolNameMap || !Array.isArray(responseBody?.content)) return responseBody;

  let changed = false;
  const content = responseBody.content.map((block: Record<string, unknown>) => {
    if (block?.type !== "tool_use" || typeof block?.name !== "string") return block;
    const restoredName = toolNameMap.get(block.name) ?? block.name;
    if (restoredName === block.name) return block;
    changed = true;
    return {
      ...block,
      name: restoredName,
    };
  });

  if (!changed) return responseBody;
  return {
    ...responseBody,
    content,
  };
}

export function mergeResponseToolNameMap(
  baseToolNameMap: Map<string, string> | null,
  transformedBody: unknown
) {
  const transformedRecord =
    transformedBody && typeof transformedBody === "object" && !Array.isArray(transformedBody)
      ? (transformedBody as JsonRecord)
      : null;
  const executorToolNameMap =
    transformedRecord?._toolNameMap instanceof Map
      ? (transformedRecord._toolNameMap as Map<string, string>)
      : null;

  if (!executorToolNameMap?.size) return baseToolNameMap;
  if (!baseToolNameMap?.size) return executorToolNameMap;

  const merged = new Map(baseToolNameMap);
  for (const [toolName, originalName] of executorToolNameMap.entries()) {
    merged.set(toolName, originalName);
  }
  return merged;
}

export function restoreNonStreamingToolNames(
  responseBody: JsonRecord,
  baseToolNameMap: Map<string, string> | null,
  transformedBody: unknown,
  restoreClaudeNames: boolean
): [JsonRecord, Map<string, string> | null] {
  const responseToolNameMap = mergeResponseToolNameMap(baseToolNameMap, transformedBody);
  const restoredBody = restoreClaudeNames
    ? restoreClaudePassthroughToolNames(responseBody, responseToolNameMap)
    : responseBody;
  restoreOpenAIToolNames(restoredBody, responseToolNameMap);
  return [restoredBody, responseToolNameMap];
}

export function normalizeOpenAIToolFinishReasons(responseBody: unknown): void {
  const response = responseBody as {
    choices?: Array<JsonRecord & { message?: { tool_calls?: unknown[] } }>;
  } | null;
  if (!response?.choices) return;

  for (const choice of response.choices) {
    // An explicit incomplete finish can accompany a half-written tool call. This runs on the raw
    // upstream body, so a synonym such as `max_tokens` is mapped to `length` before the check.
    if (
      choice.message?.tool_calls?.length > 0 &&
      choice.finish_reason !== "tool_calls" &&
      !isIncompleteFinishReason(normalizeOpenAICompatibleFinishReason(choice.finish_reason))
    ) {
      choice.finish_reason = "tool_calls";
    }
  }
}
