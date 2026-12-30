import {
  BedrockRuntimeClient,
  ConverseCommand,
  ConverseStreamCommand,
  type ConverseStreamCommandInput,
  type ConverseStreamOutput,
  type InferenceConfiguration,
  type Message,
  type SystemContentBlock,
  type ToolConfiguration,
} from "@aws-sdk/client-bedrock-runtime";
import { randomUUID } from "node:crypto";

import { BaseExecutor } from "./base.ts";
import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";
import { PROVIDERS } from "../config/constants.ts";
import {
  buildBedrockNativeConverseUrl,
  getBedrockIamKeys,
  resolveBedrockGuardrailConfig,
  resolveBedrockRegion,
} from "../config/bedrock.ts";
import * as prl from "../utils/providerRequestLogging.ts";
import { appendToolCallArgumentDelta } from "../utils/toolCallArguments.ts";
import { normalizeClaudeAdaptiveThinking } from "../services/claudeAdaptiveThinking.ts";
import {
  BEDROCK_CLAUDE_MODEL,
  bedrockClaudeSpecId as claudeSpecId,
  claudeModelSupportsThinking,
  claudeThinkingFromOpenAIRequest,
} from "../translator/request/openai-to-claude/thinkingConfig.ts";
import { fitThinkingToMaxTokens } from "../translator/request/openai-to-claude/thinkingBudget.ts";
import { claudeModelRejectsAssistantPrefill } from "../services/assistantPrefillError.ts";

const encoder = new TextEncoder();

function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function getCustomUserAgent(providerSpecificData) {
  const value = asRecord(providerSpecificData).customUserAgent;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function toText(value) {
  if (typeof value === "string") return value;
  if (value === null || value === undefined) return "";
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function stripDataUrlPrefix(value) {
  if (typeof value !== "string") return null;
  const match = value.match(/^data:image\/(png|jpeg|jpg|gif|webp);base64,(.+)$/i);
  if (!match) return null;
  const format = match[1].toLowerCase() === "jpg" ? "jpeg" : match[1].toLowerCase();
  return { format, data: match[2] };
}

function decodeBase64(value) {
  return Uint8Array.from(Buffer.from(value, "base64"));
}

// Converse prompt caching works only at explicit `cachePoint` blocks, and only on
// model families that support it; other models reject the block.
const BEDROCK_CACHE_POINT_MODEL = /anthropic\.claude|amazon\.nova/i;
// Converse accepts at most 4 cache points per request.
const BEDROCK_MAX_CACHE_POINTS = 4;

function cachePointFor(cacheControl) {
  if (!cacheControl || typeof cacheControl !== "object") return null;
  const ttl = cacheControl.ttl;
  return { cachePoint: { type: "default", ...(ttl === "5m" || ttl === "1h" ? { ttl } : {}) } };
}

function isCachePointBlock(block) {
  return Boolean(block?.cachePoint);
}

function firstPartCacheControl(content) {
  if (!Array.isArray(content)) return undefined;
  return content.map((part) => asRecord(part).cache_control).find(Boolean);
}

// Converse rejects a blank text block ("The text field in the ContentBlock object ... is blank"),
// and a lone space is blank. Turn fillers are this one object, so a merge can tell them from a
// client's own "(empty)" text.
const EMPTY_TURN_FILLER = { text: "(empty)" };

function visibleText(text) {
  return text.trim() ? text : EMPTY_TURN_FILLER.text;
}

function normalizeRole(role) {
  if (role === "assistant") return "assistant";
  return "user";
}

// #17143: Keep tool-use/result IDs compatible with Bedrock Claude. The digest
// preserves the usual mapping; a request-scoped allocator also reserves valid
// IDs so an invalid original cannot collide with an existing valid ID.
const BEDROCK_TOOL_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

function fnv1a32Hex(value) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function normalizeToolUseId(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (BEDROCK_TOOL_ID_PATTERN.test(trimmed)) return trimmed;
  const sanitized = trimmed.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48);
  return `${sanitized}_${fnv1a32Hex(trimmed)}`;
}

function createToolUseIdNormalizer(messages) {
  const rawIds = [];
  for (const message of messages) {
    if (message?.role === "tool") rawIds.push(message.tool_call_id);
    for (const call of Array.isArray(message?.tool_calls) ? message.tool_calls : []) {
      rawIds.push(call?.id);
    }
    for (const block of Array.isArray(message?.content) ? message.content : []) {
      if (block?.type === "tool_use") rawIds.push(block.id);
      if (block?.type === "tool_result") rawIds.push(block.tool_use_id);
    }
  }
  const usedIds = new Set(
    rawIds
      .filter((id) => typeof id === "string")
      .map((id) => id.trim())
      .filter((id) => BEDROCK_TOOL_ID_PATTERN.test(id))
  );
  const mappedIds = new Map();
  return (value) => {
    if (typeof value !== "string" || !value.trim()) return null;
    const original = value.trim();
    if (BEDROCK_TOOL_ID_PATTERN.test(original)) return original;
    if (mappedIds.has(original)) return mappedIds.get(original);
    const base = normalizeToolUseId(original);
    let candidate = base;
    let counter = 0;
    while (usedIds.has(candidate)) {
      const suffix = `_${++counter}`;
      candidate = `${base.slice(0, 64 - suffix.length)}${suffix}`;
    }
    usedIds.add(candidate);
    mappedIds.set(original, candidate);
    return candidate;
  };
}

function textBlocksFromContent(
  content: unknown,
  options: {
    normalizeId?: (id: string) => string;
    skipToolUseIds?: ReadonlySet<unknown>;
    answeredToolUseIds?: ReadonlySet<unknown>;
    cachePoints?: boolean;
  } = {}
) {
  if (typeof content === "string") return content.trim() ? [{ text: content }] : [];
  if (!Array.isArray(content)) return [];

  const normalizeId = options.normalizeId || normalizeToolUseId;
  const blocks = [];
  const pushPart = (part) => {
    if (typeof part === "string") {
      if (part.trim()) blocks.push({ text: part });
      return;
    }
    const p = asRecord(part);
    const type = typeof p.type === "string" ? p.type : "";
    if ((type === "text" || type === "input_text") && typeof p.text === "string") {
      if (p.text.trim()) blocks.push({ text: p.text });
      return;
    }
    if (type === "image_url" || type === "input_image") {
      const url = typeof p.image_url === "string" ? p.image_url : p.image_url?.url || p.image_url;
      const image = stripDataUrlPrefix(url);
      if (image) {
        blocks.push({
          image: { format: image.format, source: { bytes: decodeBase64(image.data) } },
        });
      }
      return;
    }
    if (type === "tool_use" && typeof p.id === "string" && typeof p.name === "string") {
      const rawId = normalizeId(p.id);
      if (!rawId) return;
      if (options.skipToolUseIds?.has(rawId)) return;
      if (!options.answeredToolUseIds?.has(rawId)) return;
      blocks.push({
        toolUse: {
          toolUseId: rawId,
          name: p.name,
          input: asRecord(p.input),
        },
      });
      return;
    }
    if (type === "tool_result" && typeof p.tool_use_id === "string") {
      const toolUseId = normalizeId(p.tool_use_id);
      if (!toolUseId) return;
      blocks.push({
        toolResult: {
          toolUseId,
          content: [{ text: visibleText(toText(p.content)) }],
          status: p.is_error ? "error" : "success",
        },
      });
    }
  };

  for (const part of content) {
    const before = blocks.length;
    pushPart(part);
    // A cache_control marker becomes a Converse cache point right after the block
    // it marks; a part that produced no block has nothing to mark.
    const cachePoint = options.cachePoints ? cachePointFor(asRecord(part).cache_control) : null;
    if (cachePoint && blocks.length > before) blocks.push(cachePoint);
  }
  return blocks;
}

function systemBlocksFromOpenAI(messages, cachePoints = false) {
  const blocks = [];
  for (const message of messages) {
    const role = message?.role;
    if (role !== "system" && role !== "developer") continue;
    const text = textBlocksFromContent(message.content)
      .map((block) => (typeof block.text === "string" ? block.text : ""))
      .filter(Boolean)
      .join("\n");
    if (!text.trim()) continue;
    blocks.push({ text });
    // The parts of one system message are joined into a single block, so a marker
    // on any of them caches through the end of that message.
    const cachePoint = cachePoints
      ? cachePointFor(message.cache_control || firstPartCacheControl(message.content))
      : null;
    if (cachePoint) blocks.push(cachePoint);
  }
  return blocks;
}

function toolResultContentFromMessage(message) {
  const content = message.content;
  if (typeof content === "string") return [{ text: visibleText(content) }];
  if (Array.isArray(content)) {
    const result = [];
    for (const part of content) {
      if (typeof part === "string") {
        result.push({ text: visibleText(part) });
        continue;
      }
      const p = asRecord(part);
      if (typeof p.text === "string") result.push({ text: visibleText(p.text) });
      else if (p.type === "json" && p.json !== undefined) result.push({ json: p.json });
      else if (p.content !== undefined) result.push({ text: visibleText(toText(p.content)) });
    }
    return result.length > 0 ? result : [EMPTY_TURN_FILLER];
  }
  return [{ text: visibleText(toText(content)) }];
}

function collectAnsweredToolUseIds(messages, normalizeId) {
  const answered = new Set();
  for (const message of messages) {
    if (!message || typeof message !== "object") continue;
    if (message.role === "tool") {
      const id = normalizeId(message.tool_call_id);
      if (id) answered.add(id);
    }
    if (!Array.isArray(message.content)) continue;
    for (const part of message.content) {
      const p = asRecord(part);
      if (p.type !== "tool_result") continue;
      const id = normalizeId(p.tool_use_id);
      if (id) answered.add(id);
    }
  }
  return answered;
}

function getToolUseIdFromBlock(block) {
  return normalizeToolUseId(block?.toolUse?.toolUseId);
}

function getToolResultIdFromBlock(block) {
  return normalizeToolUseId(block?.toolResult?.toolUseId);
}

function isEmptyTurnFiller(block) {
  return block === EMPTY_TURN_FILLER;
}

function messageHasToolResult(message) {
  return (
    Array.isArray(message?.content) &&
    message.content.some((block) => Boolean(getToolResultIdFromBlock(block)))
  );
}

// Same-role turns collapse, except a plain user turn must not absorb a later
// tool-result turn — that would make a non-adjacent result look immediate.
// The other direction (tool result, then plain user text) still merges.
function mergeConsecutiveMessagesByRole(messages) {
  const merged = [];
  for (const message of messages) {
    const previous = merged[merged.length - 1];
    const sameRole =
      previous?.role === message?.role &&
      Array.isArray(previous.content) &&
      Array.isArray(message.content);
    const plainUserBeforeToolResult =
      sameRole &&
      previous.role === "user" &&
      messageHasToolResult(message) &&
      !messageHasToolResult(previous);
    if (sameRole && !plainUserBeforeToolResult) {
      const content = [...previous.content, ...message.content];
      const hasContent = content.some((block) => !isEmptyTurnFiller(block));
      previous.content = hasContent
        ? content.filter((block) => !isEmptyTurnFiller(block))
        : content.slice(0, 1);
      continue;
    }
    merged.push(message);
  }
  return merged;
}

function ensureNonEmptyContent(message) {
  if (!Array.isArray(message.content) || message.content.length === 0) {
    message.content = [EMPTY_TURN_FILLER];
  }
}

function sanitizeBedrockToolPairs(messages) {
  const normalized = mergeConsecutiveMessagesByRole(messages);
  const validResultCounts = new Map();

  for (let i = 0; i < normalized.length; i++) {
    const message = normalized[i];
    if (message?.role !== "assistant" || !Array.isArray(message.content)) continue;

    const nextMessage = normalized[i + 1];
    const nextResultIds = new Set(
      nextMessage?.role === "user" && Array.isArray(nextMessage.content)
        ? nextMessage.content.map(getToolResultIdFromBlock).filter(Boolean)
        : []
    );

    const toolUseIds = message.content.map(getToolUseIdFromBlock).filter(Boolean);
    if (toolUseIds.length === 0) continue;

    const allowedIds = new Set(toolUseIds.filter((id) => nextResultIds.has(id)));
    message.content = message.content.filter((block) => {
      const toolUseId = getToolUseIdFromBlock(block);
      return !toolUseId || allowedIds.has(toolUseId);
    });
    ensureNonEmptyContent(message);
    for (const id of allowedIds) {
      validResultCounts.set(id, (validResultCounts.get(id) || 0) + 1);
    }
  }

  for (const message of normalized) {
    if (message?.role !== "user" || !Array.isArray(message.content)) continue;
    message.content = message.content.filter((block) => {
      const resultId = getToolResultIdFromBlock(block);
      if (!resultId) return true;
      const remaining = validResultCounts.get(resultId) || 0;
      if (remaining <= 0) return false;
      validResultCounts.set(resultId, remaining - 1);
      return true;
    });
    ensureNonEmptyContent(message);
  }

  return normalized;
}

// A cache point must follow the block it marks. Dropping a tool block (pairing
// sanitizer) can leave one leading a turn or doubled up; remove those.
function dropStrayCachePoints(messages) {
  for (const message of messages) {
    if (!Array.isArray(message?.content)) continue;
    message.content = message.content.filter(
      (block, i, all) => !isCachePointBlock(block) || (i > 0 && !isCachePointBlock(all[i - 1]))
    );
    ensureNonEmptyContent(message);
  }
  return messages;
}

// Keep the LAST cache points: later ones cover a longer prefix (the same rule as
// enforceCacheControlBlockLimit for the Claude path).
function enforceCachePointLimit(system, messages) {
  const lists = [system, ...messages.map((message) => message.content)];
  let total = lists.reduce((sum, list) => sum + list.filter(isCachePointBlock).length, 0);
  for (const list of lists) {
    for (let i = 0; i < list.length && total > BEDROCK_MAX_CACHE_POINTS;) {
      if (isCachePointBlock(list[i])) {
        list.splice(i, 1);
        total--;
      } else {
        i++;
      }
    }
  }
}

function messagesFromOpenAI(messages, cachePoints = false) {
  const converted = [];
  const pendingToolUseIds = new Set();
  const normalizeId = createToolUseIdNormalizer(messages);
  const answeredToolUseIds = collectAnsweredToolUseIds(messages, normalizeId);

  for (const message of messages) {
    if (!message || typeof message !== "object") continue;
    if (message.role === "system" || message.role === "developer") continue;

    if (message.role === "tool") {
      const toolUseId = normalizeId(message.tool_call_id) || `toolu_${randomUUID()}`;
      pendingToolUseIds.delete(toolUseId);
      answeredToolUseIds.add(toolUseId);
      const content: Record<string, unknown>[] = [
        {
          toolResult: {
            toolUseId,
            content: toolResultContentFromMessage(message),
            status: "success",
          },
        },
      ];
      // Converse has no cache point inside a tool result; it goes right after it.
      const cachePoint = cachePoints
        ? cachePointFor(message.cache_control || firstPartCacheControl(message.content))
        : null;
      if (cachePoint) content.push(cachePoint);
      converted.push({ role: "user", content });
      continue;
    }

    const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls : [];
    const toolCallIds: Set<string> = new Set(
      toolCalls.map((call) => normalizeId(call?.id)).filter((id): id is string => Boolean(id))
    );
    const content = textBlocksFromContent(message.content, {
      skipToolUseIds: toolCallIds,
      answeredToolUseIds,
      normalizeId,
      cachePoints,
    });
    for (const call of toolCalls) {
      const fn = asRecord(call.function);
      const rawArgs = typeof fn.arguments === "string" ? fn.arguments : "{}";
      let input = {};
      try {
        input = rawArgs.trim() ? JSON.parse(rawArgs) : {};
      } catch {
        input = { arguments: rawArgs };
      }
      const toolUseId = normalizeId(call.id) || `toolu_${randomUUID()}`;
      if (pendingToolUseIds.has(toolUseId)) continue;
      if (!answeredToolUseIds.has(toolUseId)) continue;
      pendingToolUseIds.add(toolUseId);
      content.push({
        toolUse: {
          toolUseId,
          name: typeof fn.name === "string" && fn.name ? fn.name : "unknown_tool",
          input,
        },
      });
    }

    if (content.length === 0) {
      content.push(EMPTY_TURN_FILLER);
    }

    converted.push({ role: normalizeRole(message.role), content });
  }

  if (converted.length === 0) {
    converted.push({ role: "user", content: [EMPTY_TURN_FILLER] });
  }

  return dropStrayCachePoints(sanitizeBedrockToolPairs(converted));
}

function toolConfigFromOpenAI(tools, toolChoice): ToolConfiguration | undefined {
  if (!Array.isArray(tools) || tools.length === 0) return undefined;
  const bedrockTools = [];
  for (const tool of tools) {
    const t = asRecord(tool);
    const fn = t.type === "function" ? asRecord(t.function) : t;
    const name = typeof fn.name === "string" ? fn.name.trim() : "";
    if (!name) continue;
    bedrockTools.push({
      toolSpec: {
        name,
        description: typeof fn.description === "string" ? fn.description : undefined,
        inputSchema: { json: asRecord(fn.parameters) },
      },
    });
  }
  if (bedrockTools.length === 0) return undefined;

  const config: {
    tools: typeof bedrockTools;
    toolChoice?: ToolConfiguration["toolChoice"];
  } = { tools: bedrockTools };
  if (toolChoice === "required") config.toolChoice = { any: {} };
  else if (toolChoice === "auto") config.toolChoice = { auto: {} };
  else if (toolChoice && typeof toolChoice === "object") {
    const fn = asRecord(toolChoice.function);
    const name = typeof fn.name === "string" ? fn.name : "";
    if (name) config.toolChoice = { tool: { name } };
  }
  return config;
}

// Converse rejects toolUse/toolResult blocks without a toolConfig. History can hold them while the
// request declares no tools (a summary turn). One placeholder satisfies it, as in the AWS Strands
// SDK. The model can still call it, so execute() takes such a call out of the answer. It is
// recognised by identity: a client may declare a `noop` tool of its own.
const PLACEHOLDER_TOOL = {
  toolSpec: {
    name: "noop",
    description: "Never call this tool.",
    inputSchema: { json: { type: "object", properties: {} } },
  },
};

function placeholderToolConfig(messages: Message[]): ToolConfiguration | undefined {
  const hasToolBlock = messages.some((message) =>
    message.content?.some((block) => block.toolUse || block.toolResult)
  );
  return hasToolBlock ? { tools: [PLACEHOLDER_TOOL] } : undefined;
}

const withoutToolStop = (reason?: string) => (reason === "tool_use" ? "end_turn" : reason);

/** The answer without its tool calls; the client declared no tool, so it cannot run one. */
function withoutToolCalls(output: BedrockClientOutput): BedrockClientOutput {
  const content = output?.output?.message?.content?.filter(
    (block) => !(block as { toolUse?: unknown })?.toolUse
  );
  return {
    ...output,
    output: { message: { content } },
    stopReason: withoutToolStop(output?.stopReason),
  };
}

/** The same for a stream of Converse events. */
async function* withoutToolCallEvents(stream: AsyncIterable<unknown> | undefined) {
  for await (const event of (stream || []) as AsyncIterable<ConverseStreamOutput>) {
    if (event.contentBlockStart?.start?.toolUse || event.contentBlockDelta?.delta?.toolUse)
      continue;
    if (event.messageStop) {
      yield { messageStop: { stopReason: withoutToolStop(event.messageStop.stopReason) } };
    } else yield event;
  }
}

// A Bedrock id wraps the Claude id in a region, a provider and a version
// (us.anthropic.claude-sonnet-4-5-20250929-v1:0); the model specs know the inner one.
// Moved to thinkingConfig.ts (bedrockClaudeSpecId) so chatCore's final-output-budget
// gate mirrors the executor's fitting; claudeSpecId is the local alias.

function lastAssistantUsesTool(messages) {
  const assistant = messages.filter((message) => message.role === "assistant").at(-1);
  return Boolean(assistant?.content.some(getToolUseIdFromBlock));
}

// Adaptive thinking omits the thinking text by default, so a client that asked for
// reasoning would get an empty reasoning_content; ask for the summarized display.
function withThinkingDisplay(thinking) {
  return thinking.type === "adaptive" && !thinking.display
    ? { ...thinking, display: "summarized" }
    : thinking;
}

// Claude on Bedrock takes extended thinking in additionalModelRequestFields, in the
// same shape as the Anthropic Messages API, so reuse the OpenAI to Claude mapping.
// Anything left out here is a request Claude would reject, and it goes out without
// thinking: a model the specs do not list as thinking-capable (a caller can still set
// additionalModelRequestFields), and a tool_choice that forces tool use.
function claudeThinkingFields(model, request, inferenceConfig, payload) {
  if (!BEDROCK_CLAUDE_MODEL.test(String(model))) return null;
  const specId = claudeSpecId(model);
  if (!claudeModelSupportsThinking(specId)) return null;
  const toolChoice = payload.toolConfig?.toolChoice;
  if (toolChoice && !toolChoice.auto) return null;

  const mapped = claudeThinkingFromOpenAIRequest(request, specId);
  if (!mapped.thinking || mapped.thinking.type === "disabled") return null;
  const { thinking } = normalizeClaudeAdaptiveThinking({ thinking: mapped.thinking }, specId);
  // Manual thinking needs the signed block that preceded the tool_use of the turn in
  // progress, and a Converse request has none to send back (#5945).
  if (thinking.type === "enabled" && lastAssistantUsesTool(payload.messages)) return null;

  const fitted = fitThinkingToMaxTokens(
    specId,
    Number(inferenceConfig.maxTokens) || 0,
    thinking,
    "bedrock"
  );
  if (!fitted.thinking) return null;
  if (fitted.thinking.budget_tokens) inferenceConfig.maxTokens = fitted.maxTokens;
  // Claude rejects a non-default temperature or a low top_p while thinking is on.
  delete inferenceConfig.temperature;
  delete inferenceConfig.topP;
  return {
    thinking: withThinkingDisplay(fitted.thinking),
    ...(mapped.effort ? { output_config: { effort: mapped.effort } } : {}),
  };
}

// Claude 4.6+ answers 400 to a Converse request whose last turn is the assistant's. Same-role
// turns are already merged, so one pop leaves a user turn; a lone turn is kept.
function dropRejectedAssistantPrefill(model, messages) {
  if (!claudeModelRejectsAssistantPrefill(model) || messages.length < 2) return;
  if (messages.at(-1)?.role === "assistant") messages.pop();
}

// Converse model ids that reject a `system` block ("This model doesn't support system
// messages"). Data, not logic: add an entry when Bedrock rejects another family. The name may
// follow a region prefix (`us.`) or an ARN path (`...:foundation-model/`).
const BEDROCK_NO_SYSTEM_MODEL_PATTERNS: readonly RegExp[] = [
  /(^|[./])amazon\.titan-text/i,
  /(^|[./])cohere\.command(-light)?-text/i,
  /(^|[./])mistral\.mistral-7b-instruct/i,
  /(^|[./])mistral\.mixtral-8x7b-instruct/i,
];

// Fold the system text into the first user turn instead of sending a block the model rejects.
function foldSystemIntoFirstUserTurn(messages: Message[], system: SystemContentBlock[]) {
  const block = { text: system.map((b) => ("text" in b ? b.text : "")).join("\n") };
  const first = messages[0];
  if (first?.role === "user") first.content = [block, ...(first.content ?? [])];
  else messages.unshift({ role: "user", content: [block] });
}

// A model that rejects a system block gets the text in its first user turn; the others keep it.
function placeSystemBlocks(
  payload: { messages: Message[]; system?: SystemContentBlock[] },
  model: string,
  system: SystemContentBlock[]
) {
  if (system.length === 0) return;
  if (BEDROCK_NO_SYSTEM_MODEL_PATTERNS.some((pattern) => pattern.test(model))) {
    foldSystemIntoFirstUserTurn(payload.messages, system);
  } else {
    payload.system = system;
  }
}

export function openAIToBedrockConverse(model, body) {
  const request = asRecord(body);
  const messages = Array.isArray(request.messages) ? request.messages : [];
  const inferenceConfig: Record<string, unknown> = {};

  const maxTokens = request.max_tokens ?? request.max_completion_tokens;
  if (typeof maxTokens === "number") inferenceConfig.maxTokens = Math.max(1, Math.floor(maxTokens));
  if (typeof request.temperature === "number") inferenceConfig.temperature = request.temperature;
  if (typeof request.top_p === "number") inferenceConfig.topP = request.top_p;
  if (Array.isArray(request.stop)) inferenceConfig.stopSequences = request.stop.filter(Boolean);
  else if (typeof request.stop === "string" && request.stop)
    inferenceConfig.stopSequences = [request.stop];

  const cachePoints = BEDROCK_CACHE_POINT_MODEL.test(String(model));

  // A concrete shape, not a Record: the result is handed to ConverseCommand, whose
  // input type requires modelId.
  const payload: {
    modelId: string;
    messages: Message[];
    system?: SystemContentBlock[];
    inferenceConfig?: InferenceConfiguration;
    toolConfig?: ToolConfiguration;
    additionalModelRequestFields?: ConverseStreamCommandInput["additionalModelRequestFields"];
    guardrailConfig?: ConverseStreamCommandInput["guardrailConfig"];
  } = {
    modelId: model,
    messages: messagesFromOpenAI(messages, cachePoints),
  };

  dropRejectedAssistantPrefill(model, payload.messages);

  const system = systemBlocksFromOpenAI(messages, cachePoints);
  if (cachePoints) enforceCachePointLimit(system, payload.messages);
  placeSystemBlocks(payload, model, system);

  const toolConfig =
    toolConfigFromOpenAI(request.tools, request.tool_choice) ??
    placeholderToolConfig(payload.messages);
  if (toolConfig) payload.toolConfig = toolConfig;

  if (request.additionalModelRequestFields !== undefined) {
    payload.additionalModelRequestFields = request.additionalModelRequestFields;
  } else {
    const thinkingFields = claudeThinkingFields(model, request, inferenceConfig, payload);
    if (thinkingFields) {
      payload.additionalModelRequestFields =
        thinkingFields as ConverseStreamCommandInput["additionalModelRequestFields"];
    }
  }

  if (Object.keys(inferenceConfig).length > 0) payload.inferenceConfig = inferenceConfig;

  return payload;
}

function convertStopReason(reason) {
  switch (reason) {
    case "tool_use":
      return "tool_calls";
    case "max_tokens":
    case "model_context_window_exceeded":
      return "length";
    case "content_filtered":
    case "guardrail_intervened":
      return "content_filter";
    case "stop_sequence":
    case "end_turn":
    default:
      return "stop";
  }
}

function usageFromBedrock(usage) {
  const input = Number(usage?.inputTokens || 0);
  const output = Number(usage?.outputTokens || 0);
  // Converse reports cache usage as `cacheReadInputTokens` / `cacheWriteInputTokens`, and
  // `inputTokens` then counts only the NON-cached input. OpenAI-style `prompt_tokens` is the
  // whole prompt (cached tokens included), which is also what the cost calculator expects.
  const cacheRead = Number(usage?.cacheReadInputTokens || 0);
  const cacheWrite = Number(usage?.cacheWriteInputTokens || 0);
  const promptTokens = input + cacheRead + cacheWrite;
  return {
    prompt_tokens: promptTokens,
    completion_tokens: output,
    total_tokens: Number(usage?.totalTokens || promptTokens + output),
    cache_read_input_tokens: cacheRead,
    cache_creation_input_tokens: cacheWrite,
  };
}

function contentBlocksToOpenAIMessage(blocks) {
  const text = [];
  const reasoning = [];
  const toolCalls = [];
  for (const block of Array.isArray(blocks) ? blocks : []) {
    if (typeof block?.text === "string") text.push(block.text);
    if (typeof block?.reasoningContent?.reasoningText?.text === "string") {
      reasoning.push(block.reasoningContent.reasoningText.text);
    }
    if (block?.toolUse) {
      toolCalls.push({
        id: block.toolUse.toolUseId,
        type: "function",
        function: {
          name: block.toolUse.name,
          arguments: JSON.stringify(block.toolUse.input || {}),
        },
      });
    }
  }

  const message: Record<string, unknown> = { role: "assistant", content: text.join("") };
  if (reasoning.length > 0) message.reasoning_content = reasoning.join("");
  if (toolCalls.length > 0) {
    message.content = message.content || null;
    message.tool_calls = toolCalls;
  }
  return message;
}

function openAICompletionFromConverse(output, model) {
  const message = contentBlocksToOpenAIMessage(output?.output?.message?.content || []);
  return {
    id: `chatcmpl-bedrock-${randomUUID()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [
      {
        index: 0,
        message,
        finish_reason: convertStopReason(output?.stopReason),
      },
    ],
    usage: usageFromBedrock(output?.usage),
  };
}

function sse(data) {
  return encoder.encode(`data: ${JSON.stringify(data)}\n\n`);
}

function done() {
  return encoder.encode("data: [DONE]\n\n");
}

function openAIChunk(meta, delta, finishReason = null, usage = undefined) {
  const chunk: Record<string, unknown> = {
    id: meta.id,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model: meta.model,
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  };
  if (usage) chunk.usage = usage;
  return chunk;
}

function statusFromError(error) {
  const status = Number(error?.$metadata?.httpStatusCode || error?.statusCode || error?.status);
  return Number.isInteger(status) && status >= 400 && status <= 599 ? status : 502;
}

function errorBody(error, fallback = "Bedrock request failed") {
  const status = statusFromError(error);
  const code = typeof error?.name === "string" ? error.name : `HTTP_${status}`;
  const message = typeof error?.message === "string" && error.message ? error.message : fallback;
  return {
    error: {
      message,
      type:
        status === 429
          ? "rate_limit_error"
          : status === 401 || status === 403
            ? "auth_error"
            : "upstream_error",
      code,
      status,
    },
  };
}

function streamExceptionPayload(event) {
  const candidates = [
    event?.throttlingException,
    event?.validationException,
    event?.modelStreamErrorException,
    event?.serviceUnavailableException,
    event?.internalServerException,
  ].filter(Boolean);
  return candidates[0] || null;
}

function statusFromStreamException(exception) {
  const name = String(exception?.name || exception?.code || "");
  if (name.includes("Throttling")) return 429;
  if (name.includes("Validation")) return 400;
  if (name.includes("ServiceUnavailable")) return 503;
  if (name.includes("InternalServer")) return 500;
  return 502;
}

function createBedrockToolStreamState() {
  return { byBlock: new Map(), nextToolIndex: 0 };
}

function bedrockToolForBlock(state, blockIndex) {
  const key = blockIndex ?? 0;
  let tool = state.byBlock.get(key);
  if (!tool) {
    tool = {
      index: state.nextToolIndex++,
      id: undefined,
      name: undefined,
      args: "",
      emitted: false,
    };
    state.byBlock.set(key, tool);
  }
  return tool;
}

function bedrockToolArgumentFragment(current, incoming) {
  const existing = typeof current === "string" ? current : "";
  const next = appendToolCallArgumentDelta(existing, incoming);
  const fragment = next.startsWith(existing) ? next.slice(existing.length) : next;
  return { next, fragment };
}

function emitBedrockToolHeader(meta, tool, enqueue) {
  if (tool.emitted) return;
  tool.emitted = true;
  enqueue(
    openAIChunk(meta, {
      tool_calls: [
        {
          index: tool.index,
          id: tool.id,
          type: "function",
          function: { name: tool.name, arguments: "" },
        },
      ],
    })
  );
}

function enqueueBedrockToolArgument(meta, tool, incoming, enqueue) {
  if (incoming == null) return;
  const { next, fragment } = bedrockToolArgumentFragment(tool.args, incoming);
  tool.args = next;
  if (!fragment) return;

  // A delta can arrive without contentBlockStart. Still surface the call.
  emitBedrockToolHeader(meta, tool, enqueue);

  enqueue(
    openAIChunk(meta, {
      tool_calls: [{ index: tool.index, function: { arguments: fragment } }],
    })
  );
}

function createOpenAIStreamFromBedrock(stream, model) {
  // One id per response, shared by all of its chunks, as the non-streaming path does.
  const meta = { id: `chatcmpl-bedrock-${randomUUID()}`, model };
  const toolState = createBedrockToolStreamState();
  let finishReason = "stop";
  let finalUsage = null;

  return new ReadableStream({
    async start(controller) {
      const enqueue = (chunk) => controller.enqueue(sse(chunk));
      try {
        enqueue(openAIChunk(meta, { role: "assistant" }));
        for await (const event of stream || []) {
          const exception = streamExceptionPayload(event);
          if (exception) {
            const status = statusFromStreamException(exception);
            enqueue({
              error: {
                message: exception.message || "Bedrock stream failed",
                type: status === 429 ? "rate_limit_error" : "upstream_error",
                code: exception.name || "bedrock_stream_error",
                status,
              },
            });
            break;
          }

          const blockStart = event.contentBlockStart;
          if (blockStart?.start?.toolUse) {
            const tool = bedrockToolForBlock(toolState, blockStart.contentBlockIndex);
            tool.id = blockStart.start.toolUse.toolUseId;
            tool.name = blockStart.start.toolUse.name;
            // Zero-parameter tools send "" or no input delta. Emit the header
            // on contentBlockStart, as the release tip does, so a blank call
            // is kept instead of dropped or failed as an empty-arguments 502.
            emitBedrockToolHeader(meta, tool, enqueue);
            if (blockStart.start.toolUse.input != null) {
              enqueueBedrockToolArgument(meta, tool, blockStart.start.toolUse.input, enqueue);
            }
            continue;
          }

          if (event.contentBlockDelta?.delta) {
            const delta = event.contentBlockDelta.delta;
            if (typeof delta.text === "string" && delta.text.length > 0) {
              enqueue(openAIChunk(meta, { content: delta.text }));
            }
            if (typeof delta.reasoningContent?.text === "string" && delta.reasoningContent.text) {
              enqueue(openAIChunk(meta, { reasoning_content: delta.reasoningContent.text }));
            }
            if (delta.toolUse && "input" in delta.toolUse) {
              const tool = bedrockToolForBlock(
                toolState,
                event.contentBlockDelta.contentBlockIndex
              );
              enqueueBedrockToolArgument(meta, tool, delta.toolUse.input, enqueue);
            }
            continue;
          }

          if (event.messageStop?.stopReason) {
            finishReason = convertStopReason(event.messageStop.stopReason);
            continue;
          }

          if (event.metadata?.usage) {
            finalUsage = usageFromBedrock(event.metadata.usage);
          }
        }

        enqueue(openAIChunk(meta, {}, finishReason, finalUsage || undefined));
        controller.enqueue(done());
        controller.close();
      } catch (error) {
        const body = errorBody(error);
        controller.enqueue(sse(body));
        controller.enqueue(done());
        controller.close();
      }
    },
  });
}

// The executor consumes only these fields; injected clients need not supply SDK
// metadata or a message role that the OpenAI response converter does not read.
interface BedrockClientOutput {
  output?: { message?: { content?: unknown[] } };
  stopReason?: string;
  usage?: unknown;
  stream?: AsyncIterable<unknown>;
}

const MAX_BEDROCK_CLIENTS = 32;

interface BedrockClientLike {
  send: (
    command: ConverseCommand | ConverseStreamCommand,
    options?: { abortSignal?: AbortSignal }
  ) => Promise<BedrockClientOutput>;
  destroy?: () => void;
}

export class BedrockExecutor extends BaseExecutor {
  // Tests inject a stub, so this names only the method the executor calls rather
  // than the SDK client class.
  private readonly clientFactory: ((credentials: unknown) => BedrockClientLike) | null;
  private readonly clients = new Map<string, BedrockClientLike>();

  constructor(clientFactory: ((credentials: unknown) => BedrockClientLike) | null = null) {
    super("bedrock", PROVIDERS.bedrock || { format: "openai" });
    this.clientFactory = clientFactory;
  }

  buildUrl(model, stream, _urlIndex = 0, credentials = null) {
    return buildBedrockNativeConverseUrl(
      resolveBedrockRegion(credentials?.providerSpecificData),
      model,
      stream
    );
  }

  buildHeaders(credentials) {
    return {
      "Content-Type": "application/json",
      Authorization: credentials?.apiKey
        ? getBedrockIamKeys(credentials)
          ? "AWS4-HMAC-SHA256 ***"
          : "Bearer ***"
        : "",
    };
  }

  createClient(credentials): BedrockClientLike {
    const region = resolveBedrockRegion(credentials?.providerSpecificData);
    const customUserAgent = getCustomUserAgent(credentials?.providerSpecificData);
    // IAM static keys (opt-in by data): the SDK signs with SigV4 instead of sending a bearer key.
    const iam = getBedrockIamKeys(credentials);
    // The IAM key id and session token are not in the API key, so they must change the cache key.
    const keyFingerprint = opaqueTokenFingerprint(
      iam
        ? `${credentials.apiKey}\0${iam.accessKeyId}\0${iam.sessionToken ?? ""}`
        : credentials.apiKey
    );
    const cacheKey = JSON.stringify([region, customUserAgent, keyFingerprint]);
    const cached = this.clients.get(cacheKey);
    if (cached) return cached;

    const client = this.clientFactory
      ? this.clientFactory(credentials)
      : new BedrockRuntimeClient({
          region,
          ...(iam
            ? { credentials: iam }
            : { token: { token: credentials.apiKey }, authSchemePreference: ["httpBearerAuth"] }),
          maxAttempts: 1,
          ...(customUserAgent ? { customUserAgent } : {}),
        });
    if (this.clients.size >= MAX_BEDROCK_CLIENTS) {
      const oldestKey = this.clients.keys().next().value;
      if (oldestKey !== undefined) {
        this.clients.get(oldestKey)?.destroy?.();
        this.clients.delete(oldestKey);
      }
    }
    this.clients.set(cacheKey, client);
    return client;
  }

  async execute({ model, body, stream, credentials, signal, log }) {
    const url = this.buildUrl(model, stream, 0, credentials);
    const headers = this.buildHeaders(credentials);

    if (!credentials?.apiKey) {
      return {
        response: new Response(
          JSON.stringify(
            errorBody({
              name: "MissingCredentials",
              message: "Missing Bedrock API key",
              $metadata: { httpStatusCode: 401 },
            })
          ),
          {
            status: 401,
            headers: { "Content-Type": "application/json" },
          }
        ),
        url,
        headers,
        transformedBody: null,
      };
    }

    const cleanedBody = this.transformRequest(model, body, stream, credentials);
    const transformedBody = openAIToBedrockConverse(model, cleanedBody);
    const guardrailConfig = resolveBedrockGuardrailConfig(credentials?.providerSpecificData);
    if (guardrailConfig) transformedBody.guardrailConfig = guardrailConfig;
    const hidesToolCalls = transformedBody.toolConfig?.tools?.[0] === PLACEHOLDER_TOOL;

    try {
      const client = this.createClient(credentials);
      await prl.captureCurrentProviderRequest(
        url,
        headers,
        transformedBody,
        JSON.stringify(transformedBody),
        log
      );
      if (stream) {
        const output = await client.send(new ConverseStreamCommand(transformedBody), {
          abortSignal: signal || undefined,
        });
        return {
          response: new Response(
            createOpenAIStreamFromBedrock(
              hidesToolCalls ? withoutToolCallEvents(output.stream) : output.stream,
              model
            ),
            { status: 200, headers: { "Content-Type": "text/event-stream" } }
          ),
          url,
          headers,
          transformedBody,
        };
      }

      const answer = await client.send(new ConverseCommand(transformedBody), {
        abortSignal: signal || undefined,
      });
      const output = hidesToolCalls ? withoutToolCalls(answer) : answer;
      return {
        response: new Response(JSON.stringify(openAICompletionFromConverse(output, model)), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
        url,
        headers,
        transformedBody,
      };
    } catch (error) {
      const status = statusFromError(error);
      return {
        response: new Response(JSON.stringify(errorBody(error)), {
          status,
          headers: { "Content-Type": "application/json" },
        }),
        url,
        headers,
        transformedBody,
      };
    }
  }
}

export default BedrockExecutor;
