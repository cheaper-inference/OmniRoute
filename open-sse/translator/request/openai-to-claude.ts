import { createHash } from "node:crypto";
import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
// CLAUDE_SYSTEM_PROMPT import removed — no longer injected unconditionally (#1966/#2130)
import { adjustMaxTokens } from "../helpers/maxTokensHelper.ts";
import { acceptsThinkingDisabled } from "../../config/thinkingDisabledProviders.ts";
import { normalizeClaudeToolInputSchema, sanitizeToolId } from "../helpers/schemaCoercion.ts";
import { safeParseJSON } from "../helpers/jsonUtil.ts";
import { createToolHistoryError } from "../helpers/toolArguments.ts";
import {
  applyKimiCodingThinking,
  clientAsksDefaultCacheTtl,
  createClaudeTailCacheControl,
  createDefaultClaudeCacheControl,
} from "../helpers/claudeHelper.ts";
import { buildClaudeJsonInstruction } from "../helpers/claudeOutputFormat.ts";
import { getThinkingReplayOverride } from "../helpers/thinkingReplayMode.ts";
import {
  dropTrailingHistoricalThinking,
  restoreClaudeThinkingBlocks,
} from "../../services/claudeThinkingStore.ts";
import { fitThinkingToMaxTokens } from "./openai-to-claude/thinkingBudget.ts";
import { claudeThinkingFromOpenAIRequest } from "./openai-to-claude/thinkingConfig.ts";
import { enforceToolResultAdjacency } from "./openai-to-claude/toolResultAdjacency.ts";
import {
  declaresNamedOpenAITool,
  unwrapOpenAIToolDefinition,
} from "./openai-to-claude/unwrapToolDefinition.ts";
import { forwardClientExtraBody } from "./openai-to-claude/extraBody.ts";
import { volatileSystemSegmentStart } from "../helpers/volatileSystemSegment.ts";
import { resolveToolResultId } from "./openai-to-claude/sanitizeToolResultId.ts";
import {
  openAiImagePartToClaudeBlock,
  normalizeToolResultImages,
} from "./openai-to-claude/imageBlocks.ts";
import { textFileBlock } from "./openai-to-claude/textFileBlock.ts";
import { parseBase64DataUrl, stripBase64Whitespace } from "../../utils/dataUrl.ts";

// Prefix for Claude OAuth tool names to avoid conflicts
// Can be disabled per-request via body._disableToolPrefix = true
export const CLAUDE_OAUTH_TOOL_PREFIX = "proxy_";
// Claude accepts tool names matching ^[a-zA-Z0-9_-]{1,64}$ (prefix included).
const CLAUDE_TOOL_NAME_MAX = 64;

/**
 * The name sent to Claude for a client tool: `proxy_<name>` when that is already a legal
 * Claude name, else a deterministic `proxy_<safe prefix>_<sha256>` one (the same name always
 * gives the same wire name, so tool turns in the history keep matching their declaration).
 * The response side restores the original through the `_toolNameMap` entry made for it.
 */
function claudeToolName(name: string, disablePrefix: boolean): string {
  if (disablePrefix) return name;
  const prefixed = CLAUDE_OAUTH_TOOL_PREFIX + name;
  if (prefixed.length <= CLAUDE_TOOL_NAME_MAX && /^[a-zA-Z0-9_-]+$/.test(prefixed)) return prefixed;
  const hash = createHash("sha256").update(name).digest("hex").slice(0, 12);
  const room = CLAUDE_TOOL_NAME_MAX - CLAUDE_OAUTH_TOOL_PREFIX.length - hash.length - 1;
  return `${CLAUDE_OAUTH_TOOL_PREFIX}${name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, room)}_${hash}`;
}
const CLAUDE_TOOL_CHOICE_REQUIRED = "an" + "y";
const COPILOT_REASONING_SUMMARY_MARKER = "_omnirouteCopilotReasoningSummary";

function wantsCopilotSummarizedThinking(body: Record<string, unknown> | null | undefined): boolean {
  return body?.[COPILOT_REASONING_SUMMARY_MARKER] === "summarized";
}

function applyCopilotSummarizedThinkingDisplay(
  thinking: Record<string, unknown> | undefined,
  body: Record<string, unknown> | null | undefined
): Record<string, unknown> | undefined {
  if (!thinking || !wantsCopilotSummarizedThinking(body) || thinking.type === "disabled") {
    return thinking;
  }
  return {
    ...thinking,
    display: "summarized",
  };
}

// Thinking-budget fitting extracted to a pure leaf; re-exported for external
// importers (tests). Host also uses fitThinkingToMaxTokens internally.
export { fitThinkingToMaxTokens } from "./openai-to-claude/thinkingBudget.ts";

type ClaudeContentBlock = Record<string, unknown>;
type ClaudeMessage = {
  role: string;
  content: ClaudeContentBlock[];
};
type ClaudeSystemBlock = {
  type: string;
  text: string;
  cache_control?: { type: string; ttl?: string };
};
type ClaudeTool = {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
  cache_control?: { type: string; ttl?: string };
  defer_loading?: boolean;
  strict?: boolean;
};

/**
 * T02: Recursively strips empty text blocks from content arrays.
 * Anthropic returns 400 "text content blocks must be non-empty" when a
 * text block has text: "". Must also recurse into nested tool_result.content.
 * Ref: sub2api PR #1212
 */
/**
 * Anthropic rejects `cache_control` anywhere inside `tool_result.content`:
 *
 *   messages.N.content.0.tool_result.content.0.cache_control: cache_control may
 *   not be specified within `tool_result.content`. Instead, place it directly
 *   on `tool_result`
 *
 * Strip every nested marker off a tool_result's content blocks and return the
 * first one so the caller can place it on the `tool_result` block itself. The
 * marker is only meaningful once per block, so the first wins.
 */
export function hoistNestedToolResultCacheControl(content: unknown): {
  content: unknown;
  cacheControl: unknown;
} {
  if (!Array.isArray(content)) return { content, cacheControl: undefined };
  let cacheControl: unknown;
  let found = false;
  const cleaned = content.map((block) => {
    if (!block || typeof block !== "object") return block;
    const rec = block as Record<string, unknown>;
    if (rec.cache_control === undefined) return block;
    found = true;
    const { cache_control, ...rest } = rec;
    if (cacheControl === undefined) cacheControl = cache_control;
    return rest;
  });
  return { content: found ? cleaned : content, cacheControl };
}

export function stripEmptyTextBlocks(content: unknown[] | undefined): unknown[] {
  if (!Array.isArray(content)) return content ?? [];
  return content
    .filter((block: unknown) => {
      if (
        block &&
        typeof block === "object" &&
        (block as Record<string, unknown>).type === "text"
      ) {
        const text = (block as Record<string, unknown>).text;
        if (text === "" || text == null) return false;
      }
      return true;
    })
    .map((block: unknown) => {
      if (
        block &&
        typeof block === "object" &&
        (block as Record<string, unknown>).type === "tool_result" &&
        Array.isArray((block as Record<string, unknown>).content)
      ) {
        // Recurse into nested tool_result.content
        return {
          ...(block as Record<string, unknown>),
          content: stripEmptyTextBlocks((block as Record<string, unknown>).content as unknown[]),
        };
      }
      return block;
    });
}

/** A message `content` that is one bare block object becomes a one-item block array. */
function wrapBareContentBlock(content: unknown): unknown {
  return content && typeof content === "object" && !Array.isArray(content) ? [content] : content;
}

/**
 * T15: Normalize content to string form.
 * Handles both string and array-of-blocks forms (Cursor, Codex 2.x, etc.).
 * Ref: sub2api PR #1197
 */
export function normalizeContentToString(content: string | unknown[] | null | undefined): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  const blocks = wrapBareContentBlock(content);
  if (Array.isArray(blocks)) {
    return (blocks as Array<Record<string, unknown>>)
      .filter((b) => b.type === "text")
      .map((b) => String(b.text ?? ""))
      .join("\n");
  }
  return "";
}

// Convert OpenAI request to Claude format
// An explicit opt-out (`thinking: disabled`) is not extended thinking and stays with a forced
// tool for the providers that accept it: dropping it would leave a thinks-by-default model on its
// provider default. Every other provider loses it, as before (#19862). A request with no routed
// provider keeps it, as the provider gate in handlers/chatCore/upstreamBody.ts does.
function keepsOptOutWithForcedTool(
  thinking: Record<string, unknown> | undefined,
  provider: unknown
): boolean {
  if (thinking?.type !== "disabled") return false;
  return !provider || acceptsThinkingDisabled(provider);
}

// The disabled that an effort opt-out (none or off) maps to, not one from a thinking object in
// the body, goes only to the providers that accept it; any other routed provider gets no thinking
// field, as before (#19862). With no routed provider it stays, as in the provider gate.
function withoutUnverifiedEffortOptOut(
  thinking: Record<string, unknown> | undefined,
  body: Record<string, unknown> | null | undefined,
  provider: unknown
): Record<string, unknown> | undefined {
  if (thinking?.type !== "disabled" || !provider || acceptsThinkingDisabled(provider)) {
    return thinking;
  }
  return body?.thinking && typeof body.thinking === "object" ? thinking : undefined;
}

// Forced tools and extended thinking cannot be combined on Claude-compatible APIs. A request
// that declares no tool sends no `tool_choice` (it is dropped below), so it forces nothing.
export function forcesClaudeToolChoice(body): boolean {
  const requestedToolChoice = extractAllowedTools(body.tool_choice);
  const thinkingToolChoice = requestedToolChoice
    ? convertAllowedToolsChoice(requestedToolChoice)
    : convertOpenAIToolChoice(body.tool_choice);
  const forcedType = declaresNamedOpenAITool(body.tools) ? thinkingToolChoice?.type : undefined;
  return !!forcedType && !["auto", "none"].includes(forcedType);
}

export function openaiToClaudeRequest(
  model,
  body,
  stream,
  credentials: { _provider?: string; [key: string]: unknown } | null = null
) {
  // Check if tool prefix should be disabled (configured per-provider or global)
  const disableToolPrefix = body?._disableToolPrefix === true;
  const routedProvider = credentials?._provider;
  const honorClientTtl = clientAsksDefaultCacheTtl(body);
  const isKimiCoding = routedProvider === "kimi-coding" || routedProvider === "kimi-coding-apikey";
  // The caller preserves client cache markers (alwaysPreserveClientCache=always, a caching-aware
  // client): a request that carries markers keeps them where the client put them.
  const clientManagedCache =
    credentials?._preserveCacheControl === true && carriesClientCacheMarker(body);

  // Tool name mapping for Claude OAuth (capitalizedName → originalName)
  const toolNameMap = new Map();
  const result: {
    [key: string]: unknown;
    model: string;
    max_tokens: number;
    stream: boolean;
    messages: ClaudeMessage[];
    system?: ClaudeSystemBlock[];
    tools?: ClaudeTool[];
    tool_choice?: Record<string, unknown> | string;
    thinking?: Record<string, unknown>;
    output_config?: Record<string, unknown>;
    _toolNameMap?: Map<string, string>;
  } = {
    model: model,
    // An explicit OpenAI cap is a hard limit (e.g. 1-token prompt-cache warm requests).
    max_tokens: adjustMaxTokens(body, { honorExplicitCap: true }),
    stream: stream,
    messages: [],
  };

  // Temperature
  //
  // Claude's Messages API rejects `temperature` when extended thinking is active.
  // Two cases where thinking is on:
  //   (a) Caller passes `body.thinking` or `body.reasoning_effort` (handled later —
  //       `result.thinking` becomes truthy, and we strip temperature at the end).
  //   (b) The request targets Claude OAuth (claude-code), which always sends
  //       `Anthropic-Beta: ...,interleaved-thinking-2025-05-14,...` in headers.
  //       The model is forced into thinking server-side, but neither `body.thinking`
  //       nor `result.thinking` will be set, so we detect this by model name. This
  //       affects claude-opus-4.x and claude-sonnet-4.x (the families that support
  //       extended thinking).
  //
  // For models that don't force thinking (haiku, older sonnets), preserve temperature.
  // Note: Opus 4.7+/Fable 5 already drop sampling params upstream of the translator via
  // the registry `unsupportedParams` strip; this covers the remaining 4.x families.
  // Only the OAuth provider forces thinking; API-key and compatible providers keep temperature.
  const modelForcesThinking =
    (routedProvider === undefined || routedProvider === "claude") &&
    /claude-(?:opus|sonnet)-4/i.test(String(model));
  if (body.temperature !== undefined && !modelForcesThinking) {
    result.temperature = body.temperature;
  }
  if (body.temperature === undefined && body.top_p !== undefined) {
    result.top_p = body.top_p;
  }
  // `stop: null` is how many OpenAI-compatible clients serialize "no stop"; wrapping it
  // would send `stop_sequences: [null]`, which Anthropic rejects with a 400.
  const stopSequences = (Array.isArray(body.stop) ? body.stop : [body.stop]).filter(
    (value) => typeof value === "string" && value !== ""
  );
  if (stopSequences.length > 0) {
    result.stop_sequences = stopSequences;
  }

  // Thinking configuration
  // NOTE: computed BEFORE message-block conversion (below) so that
  // `getContentBlocksFromMessage` knows whether the outbound request actually has
  // extended thinking enabled — required to correctly gate the `redacted_thinking`
  // replay-placeholder injection (#5945). This block has no dependency on
  // `result.messages`/`toolNameMap`, so moving it earlier is safe.
  if (isKimiCoding) {
    applyKimiCodingThinking(result, body);
  } else {
    const mapped = claudeThinkingFromOpenAIRequest(body, model);
    const thinking = withoutUnverifiedEffortOptOut(mapped.thinking, body, routedProvider);
    if (thinking) result.thinking = thinking;
    if (mapped.effort) {
      result.output_config = { ...(result.output_config || {}), effort: mapped.effort };
    }
  }

  if (
    !isKimiCoding &&
    forcesClaudeToolChoice(body) &&
    !keepsOptOutWithForcedTool(result.thinking, routedProvider)
  ) {
    delete result.thinking;
  }

  // Fit thinking budget within the model's output cap and ensure
  // max_tokens > budget_tokens for all thinking configurations (#627).
  // Replaces the previous unconditional `budget + 8192` inflation, which
  // could exceed model caps (e.g. Opus 4.7's 128000 ceiling) and trigger
  // HTTP 400 from Anthropic.
  if (!isKimiCoding) {
    const fitted = fitThinkingToMaxTokens(
      model,
      Number(result.max_tokens) || 0,
      result.thinking,
      routedProvider
    );
    result.max_tokens = fitted.maxTokens;
    if (fitted.thinking === undefined) {
      delete result.thinking;
    } else {
      result.thinking = applyCopilotSummarizedThinkingDisplay(fitted.thinking, body);
    }
  }

  delete result[COPILOT_REASONING_SUMMARY_MARKER];

  // Final guard: Claude rejects `temperature` whenever extended thinking is
  // enabled. If `result.thinking` was set above from `body.thinking` or
  // `body.reasoning_effort` (manual budget or adaptive effort), drop temperature
  // defensively. The model-name strip earlier already covers Claude OAuth's
  // forced-thinking case (claude-opus-4.x / claude-sonnet-4.x).
  if (
    result.thinking &&
    (result.thinking as Record<string, unknown>).type !== "disabled" &&
    result.temperature !== undefined
  ) {
    delete result.temperature;
  }

  // Whether the OUTBOUND request actually has extended thinking enabled. Anthropic's
  // schema only requires a precursor thinking/redacted_thinking block before a tool_use
  // block when thinking mode is active for THIS request — never unconditionally (#5945).
  const thinkingEnabledForRequest = !!result.thinking && result.thinking.type !== "disabled";

  // Messages
  const systemParts: Array<{ text: string; cache_control?: unknown }> = [];

  if (body.messages && Array.isArray(body.messages)) {
    // Extract system messages (T15: handle both string and array content)
    // Also treat "developer" role as system — OpenAI Responses API uses developer role
    // for system-level instructions, and it must reach the Claude system field, not become an assistant turn.
    for (const msg of body.messages) {
      if (msg.role === "system" || msg.role === "developer") {
        const markedParts = wrapBareContentBlock(msg.content);
        if (clientManagedCache && Array.isArray(markedParts) && markedParts.some(hasCacheMarker)) {
          for (const part of markedParts) {
            if (part?.type !== "text" || !part.text) continue;
            systemParts.push({ text: part.text, ...markerOf(part) });
          }
          continue;
        }
        const text =
          typeof msg.content === "string" ? msg.content : normalizeContentToString(msg.content);
        // Anthropic rejects an empty text block (400), so an empty system turn adds nothing.
        if (text) systemParts.push({ text });
      }
    }

    // Filter out system/developer messages for separate processing
    const nonSystemMessages = body.messages.filter(
      (m) => m.role !== "system" && m.role !== "developer"
    );

    // Process messages with merging logic
    // CRITICAL: tool_result must be in separate message immediately after tool_use
    let currentRole: string | undefined = undefined;
    let currentParts: ClaudeContentBlock[] = [];

    const flushCurrentMessage = () => {
      if (currentRole && currentParts.length > 0) {
        result.messages.push({ role: currentRole, content: currentParts });
        currentParts = [];
      }
    };

    // tool_use ids of the latest assistant turn still waiting for a result; an id-less
    // tool result is paired with the oldest of them instead of being dropped.
    let pendingToolUseIds: string[] = [];

    // Tool_call ids that appear on more than one assistant turn in the client history
    // (a retried turn re-sends the same id for a different generation of the answer).
    // The signed-thinking store is keyed by tool_use id and holds only the newest
    // generation, so restoring into an older turn replays a block Anthropic never saw
    // in that position and it answers 400 "…blocks in the latest assistant message
    // cannot be modified". Skip the restore entirely for such turns: a request without
    // thinking blocks is valid and is what older clients sent.
    const toolUseIdCounts = new Map<string, number>();
    for (const m of nonSystemMessages) {
      for (const tc of Array.isArray(m?.tool_calls) ? m.tool_calls : []) {
        const id = typeof tc?.id === "string" ? tc.id : "";
        if (id) toolUseIdCounts.set(id, (toolUseIdCounts.get(id) ?? 0) + 1);
      }
    }
    const ambiguousToolUseIds = new Set(
      [...toolUseIdCounts.entries()].filter(([, n]) => n > 1).map(([id]) => id)
    );

    for (const msg of nonSystemMessages) {
      const newRole = msg.role === "user" || msg.role === "tool" ? "user" : "assistant";
      const blocks = getContentBlocksFromMessage(
        msg,
        toolNameMap,
        disableToolPrefix,
        thinkingEnabledForRequest,
        isKimiCoding,
        {
          provider: routedProvider,
          model,
          clientManagedCache,
          disabled: credentials?._videoTranscriptSensitive === true,
          ambiguousToolUseIds,
          connectionId:
            typeof credentials?._connectionId === "string" ? credentials._connectionId : undefined,
        },
        pendingToolUseIds,
        result.thinking && typeof result.thinking.type === "string"
          ? result.thinking.type
          : undefined
      );
      if (newRole === "assistant") {
        pendingToolUseIds = blocks.filter((b) => b.type === "tool_use").map((b) => String(b.id));
      }
      const hasToolUse = blocks.some((b) => b.type === "tool_use");
      const hasToolResult = blocks.some((b) => b.type === "tool_result");

      // Separate tool_result from other content
      if (hasToolResult) {
        const toolResultBlocks = blocks.filter((b) => b.type === "tool_result");
        const otherBlocks = blocks.filter((b) => b.type !== "tool_result");

        flushCurrentMessage();

        if (toolResultBlocks.length > 0) {
          result.messages.push({ role: "user", content: toolResultBlocks });
        }

        if (otherBlocks.length > 0) {
          currentRole = newRole;
          currentParts.push(...otherBlocks);
        }
        continue;
      }

      if (currentRole !== newRole) {
        flushCurrentMessage();
        currentRole = newRole;
      }

      currentParts.push(...blocks);

      if (hasToolUse) {
        flushCurrentMessage();
      }
    }

    flushCurrentMessage();

    // Anthropic 400s on a past assistant turn that ends in thinking; an emptied turn goes below.
    // A "none" node declared that it does not validate thinking: drop nothing (same as
    // prepareClaudeRequest on the Claude-to-Claude path).
    if (getThinkingReplayOverride(routedProvider, model) !== "none") {
      result.messages = dropTrailingHistoricalThinking(result.messages);
    }

    // Remove assistant messages with empty content (can happen when all tool_use blocks were skipped)
    result.messages = result.messages.filter((msg) => {
      if (msg.role === "assistant" && Array.isArray(msg.content) && msg.content.length === 0) {
        return false;
      }
      return true;
    });

    result.messages = enforceToolResultAdjacency(result.messages);

    // Add cache_control to last assistant message (a client that manages its own markers does so itself)
    for (let i = result.messages.length - 1; i >= 0 && !clientManagedCache; i--) {
      const message = result.messages[i];
      if (
        message.role === "assistant" &&
        Array.isArray(message.content) &&
        message.content.length > 0
      ) {
        const lastBlock = message.content[message.content.length - 1];
        if (lastBlock) {
          lastBlock.cache_control = createClaudeTailCacheControl(routedProvider, honorClientTtl);
          break;
        }
      }
    }
  }

  const allowedTools = extractAllowedTools(body.tool_choice);

  // Tools - convert from OpenAI format to Claude format with prefix for OAuth
  if (body.tools && Array.isArray(body.tools)) {
    const translatedTools: ClaudeTool[] = body.tools
      .map((tool) => {
        // `tools` is not validated entry by entry: a null (or non-object) entry is dropped, as
        // an entry without a name already is, instead of failing the whole request.
        if (!tool || typeof tool !== "object") return null;
        // Unwrap spec, bare `{ function }` and Chat Completions `{ type: "custom", custom }`
        // tools; reading the name off the wrapper itself silently dropped the tool.
        const toolData = unwrapOpenAIToolDefinition(tool);
        const originalName = typeof toolData.name === "string" ? toolData.name.trim() : "";

        if (!originalName) {
          return null;
        }

        // Claude OAuth requires prefixed tool names to avoid conflicts
        // When prefix is disabled (non-Claude backends), use original name
        const toolName = claudeToolName(originalName, disableToolPrefix);

        // Store mapping for response translation (prefixed → original). Two different names that
        // translate to one wire name would share a declaration and a response label: refuse them.
        if (!disableToolPrefix) {
          const bound = toolNameMap.get(toolName);
          if (bound !== undefined && bound !== originalName) {
            throw createToolHistoryError(
              `Tools "${bound}" and "${originalName}" translate to the same name for this provider; rename one of them`,
              "invalid_request_error"
            );
          }
          toolNameMap.set(toolName, originalName);
        }

        // Normalize input_schema: Anthropic requires `properties` when type is "object" (#595).
        // MCP tools (e.g. pencil, computer_use) may omit properties on object-type schemas.
        const rawSchema = (toolData.parameters ||
          toolData.input_schema || { type: "object", properties: {}, required: [] }) as Record<
          string,
          unknown
        >;
        const withProperties =
          rawSchema.type === "object" && !rawSchema.properties
            ? { ...rawSchema, properties: {} }
            : rawSchema;
        // Flatten a root-level anyOf/oneOf/allOf: Anthropic refuses it outright with
        // "input_schema does not support oneOf, allOf, or anyOf at the top level" (#13552).
        const normalizedSchema = normalizeClaudeToolInputSchema(withProperties);

        return {
          name: toolName,
          description: toolData.description || "",
          input_schema: normalizedSchema,
          // Anthropic tools accept `strict` (structured tool inputs); dropping it silently
          // relaxed schema enforcement the client asked for (9router#4172).
          ...(toolData.strict === true ? { strict: true } : {}),
          ...(clientManagedCache ? markerOf(tool) : {}),
        };
      })
      .filter((tool): tool is ClaudeTool => Boolean(tool));

    // Filter out tools with empty names (would cause Claude 400 error). Anthropic also answers
    // 400 to two tools with one name, so only the first of each name is sent.
    const seenToolNames = new Set<string>();
    result.tools = translatedTools.filter((tool) => {
      if (!tool.name || !tool.name.trim() || seenToolNames.has(tool.name)) return false;
      seenToolNames.add(tool.name);
      return true;
    });

    // OpenAI `allowed_tools` restricts the callable subset; Claude has no equivalent
    // tool_choice, so narrow the declared tools instead (9router#4171).
    if (allowedTools) {
      const originalNameOf = (tool: ClaudeTool) =>
        disableToolPrefix ? tool.name : (toolNameMap.get(tool.name) ?? tool.name);
      const allowed = result.tools.filter((tool) => allowedTools.names.has(originalNameOf(tool)));
      if (allowed.length > 0) {
        result.tools = allowed;
        allowedTools.kept = allowed.map(originalNameOf);
      }
    }

    // Cache breakpoint on the last non-defer-loading tool — Anthropic
    // rejects cache_control on defer_loading tools.
    for (let i = result.tools.length - 1; i >= 0 && !clientManagedCache; i--) {
      if (!result.tools[i].defer_loading) {
        result.tools[i].cache_control = createDefaultClaudeCacheControl(
          routedProvider,
          honorClientTtl
        );
        break;
      }
    }
  }

  // Tool choice
  if (allowedTools) {
    result.tool_choice = convertAllowedToolsChoice(allowedTools);
  } else if (body.tool_choice) {
    result.tool_choice = convertOpenAIToolChoice(body.tool_choice);
  }
  // A forced tool must use the prefixed name `tools` declares, or Claude rejects the request.
  const forced = result.tool_choice;
  const prefixedForced = typeof forced === "object" && claudeToolName(String(forced.name), false);
  if (prefixedForced && forced.type === "tool" && toolNameMap.has(prefixedForced)) {
    result.tool_choice = { ...forced, name: prefixedForced };
  }

  // OpenAI `parallel_tool_calls: false` ↔ Claude `tool_choice.disable_parallel_tool_use`.
  // Claude carries the flag on tool_choice, so synthesize `auto` when none was sent; it is
  // only valid alongside tools and not on `none` (9router#4171).
  if (body.parallel_tool_calls === false && result.tools?.length) {
    const choice =
      result.tool_choice && typeof result.tool_choice === "object"
        ? result.tool_choice
        : { type: "auto" };
    if (choice.type !== "none") {
      result.tool_choice = { ...choice, disable_parallel_tool_use: true };
    }
  }

  // Anthropic answers 400 "must define tools" when the history holds tool_use blocks but the
  // request declares no tools (an agent that loaded its tools late). Declare each called tool
  // as a stub and forbid calling it. Names Anthropic would reject are skipped.
  if (!result.tools?.length) {
    const stubNames = new Set<string>();
    for (const message of result.messages) {
      for (const block of Array.isArray(message.content) ? message.content : []) {
        if (block.type === "tool_use" && /^[a-zA-Z0-9_-]{1,128}$/.test(String(block.name))) {
          stubNames.add(String(block.name));
        }
      }
    }
    if (stubNames.size > 0) {
      // Sorted, not first-appearance: the tools block is the first cached block, and a client that
      // compacts old turns or sends a side call with a shorter history reorders first appearances.
      result.tools = [...stubNames].sort().map((name) => ({
        name,
        description: "Called earlier in this conversation; not available now.",
        input_schema: { type: "object", properties: {} },
      }));
      result.tool_choice = { type: "none" };
    }
  }
  // Anthropic answers 400 to a `tool_choice` on a request that declares no tool.
  if (!result.tools?.length) delete result.tool_choice;

  // response_format: inject JSON structured output instruction into system prompt.
  // Claude doesn't natively support response_format, so we insert a system-level instruction.
  // NOTE: systemParts are consumed later (after this block) — they're accumulated here.
  const jsonInstruction = buildClaudeJsonInstruction(
    body.response_format?.type,
    body.response_format?.json_schema?.schema
  );
  if (jsonInstruction) systemParts.push({ text: jsonInstruction });

  // System messages and cache_control
  // Fix #2130: Preserve body.system when present (Claude Code sends system as native
  // Anthropic array through the /chat/completions endpoint). Without this, the system
  // prompt is silently dropped when no role="system" messages exist in body.messages.
  if (systemParts.length > 0) {
    // Client-marked system parts stay separate blocks with their markers; otherwise one joined
    // block. A trailing volatile segment (<memories>, <project-context>) of the unmarked parts
    // stays its own unmarked block, so a changed recall does not rewrite the stable block's cache
    // entry.
    const volatileStart = volatileSystemSegmentStart(systemParts);
    const stableParts = volatileStart > 0 ? systemParts.slice(0, volatileStart) : systemParts;
    const systemBlocks: ClaudeSystemBlock[] = systemParts.some((part) => part.cache_control)
      ? systemParts.map(({ text, cache_control }) => ({
          type: "text",
          text,
          ...(cache_control
            ? { cache_control: cache_control as ClaudeSystemBlock["cache_control"] }
            : {}),
        }))
      : [
          {
            type: "text",
            text: stableParts.map((part) => part.text).join("\n"),
            ...(clientManagedCache
              ? {}
              : { cache_control: createDefaultClaudeCacheControl(routedProvider, honorClientTtl) }),
          },
          ...(volatileStart > 0
            ? [
                {
                  type: "text",
                  text: systemParts
                    .slice(volatileStart)
                    .map((part) => part.text)
                    .join("\n"),
                },
              ]
            : []),
        ];
    // Merge with existing body.system if present
    if (Array.isArray(body.system)) {
      result.system = [...body.system, ...systemBlocks];
    } else if (typeof body.system === "string" && body.system.length > 0) {
      result.system = [{ type: "text", text: body.system }, ...systemBlocks];
    } else {
      result.system = systemBlocks;
    }
  } else if (body.system) {
    // No role="system" messages, but body.system exists — pass through as-is
    result.system = Array.isArray(body.system)
      ? body.system
      : [{ type: "text", text: String(body.system) }];
  }

  // Attach toolNameMap to result for response translation
  if (toolNameMap.size > 0) {
    result._toolNameMap = toolNameMap;
  }

  // Empty-messages guard. Claude's Messages API rejects an empty `messages`
  // array with `400 messages: at least one message is required`. This happens
  // when the incoming OpenAI request carried only `system`/`developer` turns
  // (e.g. an all-system compaction or title-generation request from a client
  // like OpenCode): those are hoisted into `result.system` above, leaving
  // `messages` empty. Synthesize a minimal user turn so the request stays
  // valid — the system instructions still drive the response. (#5245)
  if (result.messages.length === 0) {
    result.messages.push({ role: "user", content: [{ type: "text", text: "." }] });
  }

  forwardClientExtraBody(body, result);

  return result;
}

const hasCacheMarker = (part: unknown): boolean =>
  !!part && typeof part === "object" && (part as { cache_control?: unknown }).cache_control != null;

const markerOf = (part: { cache_control?: unknown }): { cache_control?: unknown } =>
  hasCacheMarker(part) ? { cache_control: part.cache_control } : {};

/** True when the client put a cache_control marker on `system`, a message part or a tool. */
function carriesClientCacheMarker(body: Record<string, unknown> | null | undefined): boolean {
  if (Array.isArray(body?.system) && body.system.some(hasCacheMarker)) return true;
  const tools = Array.isArray(body?.tools) ? (body.tools as Array<Record<string, unknown>>) : [];
  const messages = Array.isArray(body?.messages)
    ? (body.messages as Array<{ content?: unknown }>)
    : [];
  return (
    tools.some(hasCacheMarker) ||
    messages.some((msg) => {
      const parts = wrapBareContentBlock(msg?.content);
      return Array.isArray(parts) && parts.some(hasCacheMarker);
    })
  );
}

/**
 * KEA-6323: DigitalOcean's native Messages endpoint documents `cache_control` on content blocks,
 * so a breakpoint the client put on a user text part travels with it. When the caller preserves
 * client markers, a marked part keeps its marker on every Claude target. Otherwise OmniRoute
 * re-derives the markers in prepareClaudeRequest.
 */
function userTextCacheMarker(
  part: { cache_control?: unknown },
  binding: { provider?: unknown; clientManagedCache?: boolean }
): { cache_control?: unknown } {
  return binding.provider === "digitalocean" || binding.clientManagedCache === true
    ? markerOf(part)
    : {};
}

// Get content blocks from single message
function getContentBlocksFromMessage(
  msg,
  toolNameMap = new Map(),
  disableToolPrefix = false,
  thinkingEnabledForRequest = false,
  isKimiCoding = false,
  thinkingBinding: {
    provider?: unknown;
    model?: unknown;
    clientManagedCache?: boolean;
    disabled?: boolean;
    connectionId?: unknown;
    ambiguousToolUseIds?: Set<string>;
  } = {},
  pendingToolUseIds: string[] = [],
  thinkingTypeForRequest: string | undefined = undefined
) {
  const blocks: ClaudeContentBlock[] = [];

  if (msg.role === "tool") {
    const sanitizedToolUseId = resolveToolResultId(msg.tool_call_id, pendingToolUseIds); // #7705
    if (!sanitizedToolUseId) return blocks;
    // T02: Strip empty text blocks from nested tool_result content to avoid Anthropic 400
    // #9692: rewrite OpenAI image_url parts to Claude image blocks (same as user turns)
    const toolContent = normalizeToolResultImages(
      Array.isArray(msg.content) ? stripEmptyTextBlocks(msg.content) : msg.content
    );
    // A nested `cache_control` is invalid inside `tool_result.content`; hoist it
    // onto the tool_result block. Also accept a marker already hoisted onto the
    // tool MESSAGE by filterToOpenAIFormat (openai-compat passthrough path).
    const { content: hoistedContent, cacheControl } =
      hoistNestedToolResultCacheControl(toolContent);
    const toolResultCacheControl =
      msg.cache_control !== undefined ? msg.cache_control : cacheControl;
    blocks.push({
      type: "tool_result",
      tool_use_id: sanitizedToolUseId,
      content: hoistedContent,
      // Zed's cloud proxy (cloud.zed.dev/completions) strictly requires
      // `is_error` on every Anthropic tool_result block. OpenAI tool messages
      // carry no such flag, so default to false unless the caller set it explicitly.
      is_error: msg.is_error ?? false,
      // The hoisted `cache_control` marker belongs on the tool_result block
      // itself — Anthropic rejects it inside `tool_result.content`.
      ...(toolResultCacheControl !== undefined && { cache_control: toolResultCacheControl }),
    });
  } else if (msg.role === "user") {
    const userContent = wrapBareContentBlock(msg.content);
    if (typeof userContent === "string") {
      if (userContent) {
        blocks.push({ type: "text", text: userContent });
      }
    } else if (Array.isArray(userContent)) {
      for (const part of userContent) {
        if (part.type === "text" && part.text) {
          blocks.push({
            type: "text",
            text: part.text,
            ...userTextCacheMarker(part, thinkingBinding),
          });
        } else if (part.type === "tool_result") {
          // Pair an id-less tool_result with the oldest pending tool_use; skip it only
          // when nothing is pending (it would be useless and may cause errors).
          const toolUseId = resolveToolResultId(part.tool_use_id, pendingToolUseIds);
          if (!toolUseId) continue;
          // T02: strip empty text blocks from nested content before passing to Anthropic
          // #9692: convert OpenAI image_url nested in tool_result the same way
          const resultContent = normalizeToolResultImages(
            Array.isArray(part.content) ? stripEmptyTextBlocks(part.content) : part.content
          );
          // Same tool_result.content restriction as the role:"tool" branch above.
          const hoisted = hoistNestedToolResultCacheControl(resultContent);
          const partCacheControl =
            part.cache_control !== undefined ? part.cache_control : hoisted.cacheControl;
          blocks.push({
            type: "tool_result",
            tool_use_id: toolUseId, // #7705
            content: hoisted.content,
            // Always emit a boolean: Zed's strict Anthropic parser rejects
            // tool_result blocks with a missing `is_error` field.
            is_error: part.is_error ?? false,
            ...(partCacheControl !== undefined && { cache_control: partCacheControl }),
          });
        } else if (part.type === "image_url" || part.type === "image") {
          const imageBlock = openAiImagePartToClaudeBlock(part);
          if (imageBlock) blocks.push(imageBlock);
        } else if (part.type === "file" && (part.file?.file_data || part.file?.data)) {
          // OpenAI Chat Completions file block:
          // {type:"file", file:{filename, file_data:"data:<mime>;base64,..."}}.
          // Map PDFs to a Claude document block, text files to a document or text block and image
          // mimes to an image block so the attachment reaches the model, not silently dropped.
          // Claude has no native video input, so other mimes are skipped here.
          const fileData = part.file.file_data || part.file.data;
          const parsedFile = typeof fileData === "string" ? parseBase64DataUrl(fileData) : null;
          if (parsedFile) {
            const mediaType = parsedFile.mediaType;
            if (mediaType === "application/pdf") {
              blocks.push({
                type: "document",
                source: {
                  type: "base64",
                  media_type: mediaType,
                  data: stripBase64Whitespace(parsedFile.data),
                },
                ...(part.file.filename ? { title: part.file.filename } : {}),
              });
            } else if (mediaType.startsWith("image/")) {
              blocks.push({
                type: "image",
                source: {
                  type: "base64",
                  media_type: mediaType,
                  data: stripBase64Whitespace(parsedFile.data),
                },
              });
            } else if (mediaType.startsWith("text/")) {
              const data = Buffer.from(parsedFile.data, "base64").toString("utf8");
              if (data.trim()) {
                blocks.push(textFileBlock(data, part.file.filename, thinkingBinding.provider));
              }
            }
          } else if (typeof fileData === "string" && /^https?:\/\//i.test(fileData)) {
            blocks.push({
              type: "document",
              source: { type: "url", url: fileData },
              ...(part.file.filename ? { title: part.file.filename } : {}),
            });
          }
        } else if (part.type === "file" && /^https?:\/\//i.test(part.file?.file_url)) {
          // Responses input_file.file_url (and Chat file.file_url) without inline data.
          blocks.push({
            type: "document",
            source: { type: "url", url: part.file.file_url },
            ...(part.file.filename ? { title: part.file.filename } : {}),
          });
        }
      }
    }
  } else if (msg.role === "assistant") {
    if (Array.isArray(msg.content)) {
      for (const part of msg.content) {
        if (part.type === "text" && part.text) {
          blocks.push({
            type: "text",
            text: part.text,
            ...(thinkingBinding.clientManagedCache ? markerOf(part) : {}),
          });
        } else if (part.type === "thinking" || part.type === "redacted_thinking") {
          // #6953 — thinking blocks with signature:"" (empty string) come from non-Anthropic
          // providers (codex/gpt-5.x).  Anthropic rejects replayed `thinking` blocks that
          // carry a foreign or fabricated signature with HTTP 400.  Fabricating a default
          // signature (the old behaviour) made the poisoning permanent: once a codex-served
          // turn introduced a `signature:""` thinking block, every subsequent Anthropic leg
          // attempt 400'd and the router silently fell back to codex forever.
          //
          // Fix: strip thinking blocks that carry no signature at all. `signature: ""` is the
          // shape codex/gpt-5.x emit; a MISSING field is what the response translator produces
          // from cross-provider `reasoning_content` (#12105). Neither can be replayed to
          // Anthropic, and fabricating DEFAULT_THINKING_CLAUDE_SIGNATURE is worse than dropping:
          // prepareClaudeRequest treats any non-empty signature on the latest assistant turn as
          // genuine and forwards the block verbatim, so the fake signature 400s upstream. This
          // mirrors the stricter "non-empty string" check already used in claudeHelper.ts.
          // Kimi ignores signatures (prepareClaudeRequest strips the field), so its
          // unsigned block keeps the reasoning text it must see on replay.
          if (part.type === "thinking" && !part.signature && !isKimiCoding) {
            continue; // drop — no replayable signature (empty or absent)
          }
          if (part.type === "redacted_thinking" && part.data === "") {
            continue; // drop — same: empty data from non-Anthropic provider
          }
          // Never fabricate a signature: the DEFAULT blob is a real encrypted thought from an
          // unrelated session and Claude decrypts it as its own reasoning.
          blocks.push({ ...part });
        } else if (part.type === "tool_use") {
          // Tool name already has prefix from tool declarations, keep as-is
          // CRITICAL: Skip tool_use blocks with empty name (causes Claude 400 error)
          if (part.name && part.name.trim()) {
            blocks.push({
              type: "tool_use",
              id: sanitizeToolId(part.id),
              name: part.name,
              input: part.input,
            });
          }
        }
      }
    } else if (msg.content) {
      const text = typeof msg.content === "string" ? msg.content : extractTextContent(msg.content);
      if (text) {
        blocks.push({ type: "text", text });
      }
    }

    if (msg.tool_calls && Array.isArray(msg.tool_calls)) {
      for (const tc of msg.tool_calls) {
        if (tc.type === "function") {
          // CRITICAL: Skip tool_calls with empty function name (causes Claude 400 error)
          const fnName = tc.function?.name;
          if (!fnName || !fnName.trim()) continue;

          // Apply prefix to tool name (skip if disabled)
          const toolName = claudeToolName(fnName, disableToolPrefix);
          blocks.push({
            type: "tool_use",
            id: sanitizeToolId(tc.id),
            name: toolName,
            input: parseToolInput(tc.function.arguments),
          });
        }
      }
    }

    // Add reasoning_content as a replay placeholder (OpenAI extended thinking format) —
    // ONLY when Anthropic's schema actually requires a precursor thinking block: the
    // outbound request has extended thinking enabled AND this assistant turn contains a
    // tool_use block (Anthropic rejects a tool_use turn without a preceding
    // thinking/redacted_thinking block when thinking is active). #5312 RC-D:
    // reasoning_content carries NO real Claude signature. Emitting a `thinking` block
    // with the fabricated DEFAULT signature makes Anthropic reject the replay with 400
    // "Invalid signature in thinking block" — and claudeHelper's latest-assistant guard
    // (prepareClaudeRequest) preserves it verbatim, so the fake signature leaks
    // upstream. Emit a signature-less redacted_thinking block instead (the same shape
    // prepareClaudeRequest produces for Anthropic-native replay, gated the same way at
    // claudeHelper.ts `thinkingEnabled && !hasThinking && hasToolUse`); Anthropic
    // accepts it without signature validation and non-Anthropic Claude-shape upstreams
    // re-hydrate the real text downstream from reasoningCache.
    // #5945: injecting this unconditionally — for ANY assistant turn carrying
    // reasoning_content, regardless of tool_use or thinking state — fabricates a content
    // block the client never sent. Some upstream clients (reported: Claude Sonnet 5 via
    // the "Pi" harness) detect the extra block and refuse the turn as prompt injection.
    // Drop reasoning_content silently when it is not required by the schema, mirroring
    // how other echo-only fields are dropped (see OPENAI_INCOMPATIBLE_ECHO_FIELDS).
    let hasThinkingBlock = blocks.some(
      (b) => b.type === "thinking" || b.type === "redacted_thinking"
    );
    const hasToolUseBlock = blocks.some((b) => b.type === "tool_use");
    // Signed-thinking continuity: the client (OpenAI Chat / Responses) never held the
    // signed blocks Claude produced for this tool turn, but claude-to-openai stored them
    // keyed by the tool_use ids. Put each run back where Claude emitted it: after the
    // turn's previous tool_use (or at the front), before the tool_use it preceded —
    // only for MANUAL extended thinking (`type:"enabled"`), for the same provider +
    // model + connection, only when the client sent no thinking block of its own,
    // never for a video-derived request. A fragment that does not carry a run's
    // tool_use skips that run, so a turn the client split into several messages
    // replays every block once (#18607). A miss injects nothing.
    // #17324 recurrence (2026-10-27): adaptive-only models (Opus 4.7+/5.x, Fable 5)
    // accept a tool_use turn with NO thinking block at all, but replaying stored
    // signed blocks there breaks Anthropic's warm-cache block-equality whenever the
    // restore hits/misses differently than the turn that warmed the cache (TTL,
    // eviction, completed-turn rewrite) → 400 "latest assistant message cannot be
    // modified".
    const ownToolUseIds = blocks.filter((b) => b.type === "tool_use").map((b) => String(b.id));
    // A duplicated tool_call id makes the store's entry ambiguous (it may belong to a
    // different generation of this turn); restoring it replays a block the upstream
    // did not see here and it answers 400 "cannot be modified". Skip instead: an
    // assistant turn without thinking blocks is accepted.
    const hasAmbiguousToolUseId = ownToolUseIds.some((id) =>
      thinkingBinding.ambiguousToolUseIds?.has(id)
    );
    if (
      !isKimiCoding &&
      !thinkingBinding.disabled &&
      thinkingEnabledForRequest &&
      thinkingTypeForRequest === "enabled" &&
      hasToolUseBlock &&
      !hasThinkingBlock &&
      !hasAmbiguousToolUseId
    ) {
      const restored = restoreClaudeThinkingBlocks({
        toolUseIds: ownToolUseIds,
        provider: thinkingBinding.provider,
        model: thinkingBinding.model,
        connectionId: thinkingBinding.connectionId,
      });
      let cursor = 0;
      for (const { toolUseId, blocks: signed } of restored ?? []) {
        const owner = blocks.findIndex(
          (b, i) => i >= cursor && b.type === "tool_use" && b.id === toolUseId
        );
        if (owner < 0) continue;
        blocks.splice(cursor, 0, ...signed);
        cursor = owner + signed.length + 1;
        hasThinkingBlock = true;
      }
    }
    if (isKimiCoding && typeof msg.reasoning_content === "string") {
      if (!hasThinkingBlock) {
        blocks.unshift({ type: "thinking", thinking: msg.reasoning_content });
      } else if (msg.reasoning_content.trim()) {
        // Only empty thinking blocks: they must not hide the reasoning the client sent.
        const thinkingBlocks = blocks.filter((b) => b.type === "thinking");
        const hasText = thinkingBlocks.some((b) => String(b.thinking ?? "").trim());
        if (thinkingBlocks.length > 0 && !hasText)
          thinkingBlocks[0].thinking = msg.reasoning_content;
      }
    }
    // A store miss injects nothing: adaptive thinking has no precursor requirement, and
    // prepareClaudeRequest disables manual thinking when the final tool turn has no
    // genuine block.
  }

  return blocks;
}

// Convert OpenAI tool choice to Claude format
type AllowedTools = { required: boolean; names: Set<string>; kept: string[] };

// OpenAI `allowed_tools` arrives as Chat Completions
// `{type:"allowed_tools", allowed_tools:{mode, tools}}` or Responses-style
// `{type:"allowed_tools", mode, tools}`; tool entries carry `function.name` or `name`.
function extractAllowedTools(choice: unknown): AllowedTools | null {
  if (!choice || typeof choice !== "object") return null;
  const record = choice as Record<string, unknown>;
  if (record.type !== "allowed_tools") return null;
  const spec =
    record.allowed_tools && typeof record.allowed_tools === "object"
      ? (record.allowed_tools as Record<string, unknown>)
      : record;
  const names = new Set<string>();
  for (const entry of Array.isArray(spec.tools) ? spec.tools : []) {
    if (!entry || typeof entry !== "object") continue;
    const fn = (entry as Record<string, unknown>).function as Record<string, unknown> | undefined;
    const name = fn?.name ?? (entry as Record<string, unknown>).name;
    if (typeof name === "string" && name.trim()) names.add(name.trim());
  }
  return { required: spec.mode === "required", names, kept: [] };
}

function convertAllowedToolsChoice(allowed: AllowedTools) {
  if (!allowed.required) return { type: "auto" };
  if (allowed.kept.length === 1) return { type: "tool", name: allowed.kept[0] };
  return { type: CLAUDE_TOOL_CHOICE_REQUIRED };
}

function convertOpenAIToolChoice(choice) {
  if (!choice) return { type: "auto" };
  if (typeof choice === "object" && choice.type) {
    // OpenAI sends {type: "function", function: {name}} — convert to Claude {type: "tool", name}
    if (choice.type === "function" && choice.function?.name) {
      return { type: "tool", name: choice.function.name };
    }
    // Map OpenAI string types to Claude equivalents. Claude has its own "none"; mapping it
    // to "auto" let the model call tools the client had switched off.
    if (choice.type === "auto") return { type: "auto" };
    if (choice.type === "none") return { type: "none" };
    if (choice.type === "required" || choice.type === "any")
      return { type: CLAUDE_TOOL_CHOICE_REQUIRED };
    // If type is "tool" already (Claude-native), pass through
    if (choice.type === "tool" && choice.name) return choice;
    // Fallback: unknown object type — default to auto to avoid 400 errors
    return { type: "auto" };
  }
  if (choice === "auto") return { type: "auto" };
  if (choice === "none") return { type: "none" };
  if (choice === "required") return { type: CLAUDE_TOOL_CHOICE_REQUIRED };
  if (typeof choice === "object" && choice.function) {
    return { type: "tool", name: choice.function.name };
  }
  return { type: "auto" };
}

// Extract text from content
function extractTextContent(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .filter((c) => c.type === "text")
      .map((c) => c.text)
      .join("\n");
  }
  return "";
}

function parseToolInput(args: unknown): Record<string, unknown> {
  const parsed = safeParseJSON(args, null);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  return parsed as Record<string, unknown>;
}

function stripCacheControl(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => stripCacheControl(item));
  }
  if (!value || typeof value !== "object") {
    return value;
  }

  const cleaned: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (key === "cache_control") continue;
    cleaned[key] = stripCacheControl(child);
  }
  return cleaned;
}

// OpenAI -> Claude format for Antigravity (without system prompt modifications)
function openaiToClaudeRequestForAntigravity(model, body, stream) {
  const translated = openaiToClaudeRequest(model, body, stream);
  // stripCacheControl copies a Map as `{}`, so read the wire -> original names first.
  const wireNames = translated._toolNameMap;
  const result = stripCacheControl(translated) as ReturnType<typeof openaiToClaudeRequest>;
  const unprefixed = (name: string) =>
    wireNames?.get(name) ??
    (name.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
      ? name.slice(CLAUDE_OAUTH_TOOL_PREFIX.length)
      : name);

  // Strip prefix from tool names for Antigravity (doesn't use Claude OAuth)
  if (result.tools && Array.isArray(result.tools)) {
    result.tools = result.tools.map((tool) => {
      if (tool.name && tool.name.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)) {
        return { ...tool, name: unprefixed(tool.name) };
      }
      return tool;
    });
  }
  const forced = result.tool_choice;
  if (
    typeof forced === "object" &&
    forced.type === "tool" &&
    String(forced.name).startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
  ) {
    result.tool_choice = { ...forced, name: unprefixed(String(forced.name)) };
  }

  // Strip prefix from tool_use in messages
  if (result.messages && Array.isArray(result.messages)) {
    result.messages = result.messages.map((msg) => {
      if (!msg.content || !Array.isArray(msg.content)) {
        return msg;
      }

      const updatedContent = msg.content.map((block) => {
        const blockType = typeof block.type === "string" ? block.type : "";
        const blockName = typeof block.name === "string" ? block.name : "";
        if (
          blockType === "tool_use" &&
          blockName &&
          blockName.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
        ) {
          return { ...block, name: unprefixed(blockName) };
        }
        return block;
      });

      return { ...msg, content: updatedContent };
    });
  }

  return result;
}

// Export for use in other translators
export { openaiToClaudeRequestForAntigravity };

// Register
register(FORMATS.OPENAI, FORMATS.CLAUDE, openaiToClaudeRequest);
