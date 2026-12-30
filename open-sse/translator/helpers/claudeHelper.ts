// Claude helper functions for translator
import { DEFAULT_THINKING_CLAUDE_SIGNATURE } from "../../config/defaultThinkingSignature.ts";
import {
  buildToolCallCacheKey,
  isPreserveOnlyReasoningReplayModel,
  lookupReasoning,
  recordReplay,
} from "../../services/reasoningCache.ts";
import { getModelTargetFormat } from "../../config/providerModels.ts";
import {
  NON_ANTHROPIC_THINKING_PLACEHOLDER,
  requiresReasoningContentPresence,
} from "../../utils/reasoningPlaceholder.ts";
import { sanitizeToolId } from "./schemaCoercion.ts";
import {
  dropTrailingHistoricalThinking,
  isRestoredClaudeThinkingBlock,
} from "../../services/claudeThinkingStore.ts";
import { getThinkingReplayOverride, type ThinkingReplayMode } from "./thinkingReplayMode.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { CLAUDE_CACHE_HONOR_CLIENT_TTL_FLAG } from "../../services/claudeCodeConstraints.ts";
import { unpairedClaudeToolResultText } from "./claudeToolResultText.ts";
import { volatileSystemSegmentStart } from "./volatileSystemSegment.ts";

/**
 * The DEFAULT blob is a real encrypted thought from an unrelated
 * session; Claude decrypts it as its own reasoning. Drop every thinking-ish block Anthropic
 * never issued (no signature/data, or the blob itself) instead of replaying the blob.
 * Docs (build-with-claude/thinking, "Thinking with tool use"): adaptive mode needs no
 * thinking block on any assistant turn; manual mode needs one on the final assistant
 * turn, so when that turn has none, thinking is disabled for this request.
 */
function isReplayableValue(value: unknown): boolean {
  return (
    typeof value === "string" && value.length > 0 && value !== DEFAULT_THINKING_CLAUDE_SIGNATURE
  );
}

function isThinkingLike(block: ClaudeContentBlock | null | undefined): boolean {
  return block?.type === "thinking" || block?.type === "redacted_thinking";
}

/**
 * A thinking-ish block Anthropic cannot have issued: no signature/data, or the blob itself.
 * On historical turns a `thinking` block with empty text and a signature ("signed-empty",
 * the #15534 shape relayed by non-Anthropic legs) is foreign as well, unless OmniRoute
 * restored it from claudeThinkingStore.
 */
function isUnsignedAnthropicThinking(block: ClaudeContentBlock, historical = false): boolean {
  if (!block || typeof block !== "object") return false;
  if (block.type === "redacted_thinking") return !isReplayableValue(block.data);
  if (block.type !== "thinking") return false;
  if (!isReplayableValue(block.signature)) return true;
  const signedEmpty = historical && !block.thinking && !isRestoredClaudeThinkingBlock(block);
  return signedEmpty;
}

function lastAssistantIndex(messages: ClaudeMessage[]): number {
  for (let k = messages.length - 1; k >= 0; k--) {
    if (messages[k]?.role === "assistant") return k;
  }
  return -1;
}

export function dropClearThinkingEdits(body: ClaudeRequestBody): void {
  const cm = body.context_management as { edits?: Array<{ type?: unknown }> } | undefined;
  if (!cm || !Array.isArray(cm.edits)) return;
  const edits = cm.edits.filter((e) => !String(e?.type || "").startsWith("clear_thinking"));
  if (edits.length) body.context_management = { ...cm, edits };
  else delete body.context_management;
}

export function disableManualThinkingWithoutFinalBlock(body: ClaudeRequestBody): void {
  const messages = body.messages;
  if (!Array.isArray(messages) || body.thinking?.type !== "enabled") return;
  if (messages[messages.length - 1]?.role !== "user") return;
  const content = messages[lastAssistantIndex(messages)]?.content;
  const blocks = Array.isArray(content) ? content : [];
  const hasToolUse = blocks.some((b) => b?.type === "tool_use");
  if (!hasToolUse || blocks.some(isThinkingLike)) return;
  delete body.thinking;
  dropClearThinkingEdits(body);
}

function dropAssistantThinking(
  body: ClaudeRequestBody,
  shouldDrop: (block: ClaudeContentBlock, historical: boolean) => boolean
): boolean {
  const messages = body.messages;
  if (!Array.isArray(messages)) return false;
  const latest = lastAssistantIndex(messages);
  let changed = false;
  for (let k = messages.length - 1; k >= 0; k--) {
    const msg = messages[k];
    if (!msg || msg.role !== "assistant" || !Array.isArray(msg.content)) continue;
    const drop = (block: ClaudeContentBlock) => shouldDrop(block, k !== latest);
    if (!msg.content.some(drop)) continue;
    changed = true;
    const kept = msg.content.filter((block) => !drop(block));
    if (kept.length) msg.content = kept;
    else messages.splice(k, 1);
  }
  return changed;
}

function dropUnsignedAnthropicThinking(body: ClaudeRequestBody): void {
  dropAssistantThinking(body, isUnsignedAnthropicThinking);
  disableManualThinkingWithoutFinalBlock(body);
}

function hasOpaqueThinking(block: ClaudeContentBlock): boolean {
  return (
    block?.type === "redacted_thinking" ||
    (block?.type === "thinking" &&
      typeof block.signature === "string" &&
      block.signature.length > 0)
  );
}

/** A compatible node can expose another model family using the Messages API. */
export function dropIncompatibleClaudeThinking(
  body: ClaudeRequestBody,
  provider: string | null,
  model: string | null,
  replayOverride?: ThinkingReplayMode | null
): void {
  if (!provider?.startsWith("anthropic-compatible-") || !model) return;
  const modelId = model.slice(model.lastIndexOf("/") + 1).trim();
  if (/(?:^|\.)claude-/i.test(modelId)) return;

  const override =
    replayOverride === undefined ? getThinkingReplayOverride(provider, model) : replayOverride;
  if (override !== null) return;

  if (dropAssistantThinking(body, hasOpaqueThinking)) disableManualThinkingWithoutFinalBlock(body);
}

export { NON_ANTHROPIC_THINKING_PLACEHOLDER } from "../../utils/reasoningPlaceholder.ts";

// MiniMax exposes a Claude-compatible endpoint but rejects Anthropic's extended
// `output_config` parameter (used to steer reasoning effort and structured output)
// with a generic 400 "invalid params" response. Strip the entire field before
// dispatching Claude-shape requests to these providers. Anthropic Claude and
// other Claude-compatible upstreams that do accept it are unaffected.
// Ported from upstream decolua/9router#820 by @hiepau1231.
const CLAUDE_FORMAT_PROVIDERS_WITHOUT_OUTPUT_CONFIG = new Set<string>(["minimax", "minimax-cn"]);

// Placeholder thinking text used as last-resort fallback when:
//   - Target upstream is a non-Anthropic Claude-shape provider
//     (kimi-coding, glmt, zai, …) that rejects redacted_thinking blobs
//   - Client (e.g. Capy) sent only redacted_thinking on replay
//   - reasoningCache has no entry for the corresponding tool_use.id
// Must be non-empty: kimi-coding treats empty `thinking.thinking` as
// `reasoning_content missing` and 400s.
type ClaudeContentBlock = {
  type?: string;
  text?: string;
  name?: string;
  tool_use_id?: string;
  cache_control?: unknown;
  signature?: string;
  thinking?: string;
  [key: string]: unknown;
};

type ClaudeMessage = {
  role?: string;
  content?: string | ClaudeContentBlock[];
  [key: string]: unknown;
};

type ClaudeTool = {
  name?: string;
  defer_loading?: boolean;
  cache_control?: unknown;
  [key: string]: unknown;
};

export type ClaudeRequestBody = {
  system?: Array<Record<string, unknown> & { cache_control?: unknown }>;
  messages?: ClaudeMessage[];
  tools?: ClaudeTool[];
  thinking?: Record<string, unknown> | null;
  [key: string]: unknown;
};

type KimiThinkingInput = {
  reasoning_effort?: unknown;
  thinking?: { effort?: unknown; type?: unknown } | null;
};

export function applyKimiCodingThinking(
  result: Record<string, unknown>,
  body: KimiThinkingInput
): void {
  if (!body.thinking && !body.reasoning_effort) return;
  const requestedEffort = String(
    body.reasoning_effort ?? body.thinking?.effort ?? "on"
  ).toLowerCase();
  const disabled = body.thinking?.type === "disabled" || ["off", "none"].includes(requestedEffort);
  result.thinking = { type: disabled ? "disabled" : "enabled" };
  if (!disabled && !["on", "auto"].includes(requestedEffort)) {
    const outputConfig =
      result.output_config && typeof result.output_config === "object"
        ? (result.output_config as Record<string, unknown>)
        : {};
    result.output_config = { ...outputConfig, effort: requestedEffort };
  }
}

// Only text/thinking/redacted_thinking blocks can be blank; every other typed
// block is real content. #7777: media-only turns (image/document) must count.
// container_upload and newer block types must count too — an allowlist here
// silently deleted those turns (possibly leaving `messages: []`).
function isNonEmptyClaudeBlock(block: ClaudeContentBlock): boolean {
  switch (block?.type) {
    case "text":
      return !!block.text?.trim();
    case "thinking":
      return !!block.thinking?.trim();
    case "redacted_thinking":
      return typeof block.data === "string" && !!block.data.trim();
    default:
      return typeof block?.type === "string" && block.type.length > 0;
  }
}

// Check if message has valid non-empty content
export function hasValidContent(msg: ClaudeMessage): boolean {
  if (typeof msg.content === "string" && msg.content.trim()) return true;
  if (Array.isArray(msg.content)) {
    return msg.content.some(isNonEmptyClaudeBlock);
  }
  return false;
}

// Move tool_result blocks out of assistant messages into the preceding user
// turn. Anthropic 400s on tool_result inside assistant. Drop tool_results
// whose tool_use_id has not been emitted by an earlier assistant turn —
// keeping them just shifts the 400 to "unexpected tool_use_id". See #2815.
export function splitMisplacedToolResults(messages: ClaudeMessage[]): ClaudeMessage[] {
  if (!Array.isArray(messages) || messages.length === 0) return messages;

  const out: ClaudeMessage[] = [];
  const seenToolUseIds = new Set<string>();

  const recordToolUseIds = (blocks: ClaudeContentBlock[]) => {
    for (const b of blocks) {
      if (b?.type === "tool_use" && typeof b.id === "string") {
        seenToolUseIds.add(b.id);
      }
    }
  };

  for (const msg of messages) {
    if (msg.role !== "assistant" || !Array.isArray(msg.content)) {
      out.push(msg);
      continue;
    }

    const toolResults = msg.content.filter((b) => b?.type === "tool_result");
    if (toolResults.length === 0) {
      out.push(msg);
      recordToolUseIds(msg.content);
      continue;
    }

    const validToolResults = toolResults.filter(
      (b) => typeof b?.tool_use_id === "string" && seenToolUseIds.has(b.tool_use_id)
    );
    const remaining = msg.content.filter((b) => b?.type !== "tool_result");

    if (validToolResults.length > 0) {
      const prev = out[out.length - 1];
      if (prev && prev.role === "user" && Array.isArray(prev.content)) {
        out[out.length - 1] = { ...prev, content: [...prev.content, ...validToolResults] };
      } else {
        out.push({ role: "user", content: validToolResults });
      }
    }

    // Drop the assistant message entirely if only tool_result blocks remained.
    if (remaining.length > 0) {
      out.push({ ...msg, content: remaining });
      recordToolUseIds(remaining);
    }
  }

  return out;
}

// Fix tool_use/tool_result ordering for Claude API
// 1. Assistant message with tool_use: remove text AFTER tool_use (Claude doesn't allow)
// 2. Merge consecutive same-role messages
// 3. Reconcile tool_result blocks against the immediately previous tool_use message
export function fixToolUseOrdering(messages: ClaudeMessage[]): ClaudeMessage[] {
  if (messages.length === 0) return messages;
  if (
    messages.length === 1 &&
    !(
      Array.isArray(messages[0]?.content) &&
      messages[0].content.some((block) => block.type === "tool_result")
    )
  ) {
    return messages;
  }

  // Pass 1: Fix assistant messages with tool_use - remove text after tool_use
  for (const msg of messages) {
    if (msg.role === "assistant" && Array.isArray(msg.content)) {
      const hasToolUse = msg.content.some((b) => b.type === "tool_use");
      if (hasToolUse) {
        // Keep only: thinking blocks + tool_use blocks (remove text blocks after tool_use)
        const newContent: ClaudeContentBlock[] = [];
        let foundToolUse = false;

        for (const block of msg.content) {
          if (block.type === "tool_use") {
            foundToolUse = true;
            newContent.push(block);
          } else if (block.type === "thinking" || block.type === "redacted_thinking") {
            newContent.push(block);
          } else if (!foundToolUse) {
            // Keep text blocks BEFORE tool_use
            newContent.push(block);
          }
          // Skip text blocks AFTER tool_use
        }

        msg.content = newContent;
      }
    }
  }

  // Pass 2: Merge consecutive same-role messages
  const merged: ClaudeMessage[] = [];

  for (const msg of messages) {
    const last = merged[merged.length - 1];

    if (last && last.role === msg.role) {
      // Merge content arrays
      const lastContent = Array.isArray(last.content)
        ? last.content
        : [{ type: "text", text: last.content }];
      const msgContent = Array.isArray(msg.content)
        ? msg.content
        : [{ type: "text", text: msg.content }];

      // Put tool_result first, then other content
      const toolResults = [
        ...lastContent.filter((b) => b.type === "tool_result"),
        ...msgContent.filter((b) => b.type === "tool_result"),
      ];
      const otherContent = [
        ...lastContent.filter((b) => b.type !== "tool_result"),
        ...msgContent.filter((b) => b.type !== "tool_result"),
      ];

      last.content = [...toolResults, ...otherContent];
    } else {
      // Ensure content is array
      const content = Array.isArray(msg.content)
        ? msg.content
        : [{ type: "text", text: msg.content }];
      merged.push({ role: msg.role, content: [...content] });
    }
  }

  // Claude accepts tool_result only for a tool_use in the immediately previous
  // assistant message. Compacted cross-model history can retain an output after
  // dropping its call; keep that output as user text instead of sending an
  // invalid structured reference or discarding useful context.
  for (let i = 0; i < merged.length; i++) {
    const msg = merged[i];
    if (msg.role !== "user" || !Array.isArray(msg.content)) continue;

    const previous = merged[i - 1];
    const validIds = new Set<string>(
      previous?.role === "assistant" && Array.isArray(previous.content)
        ? previous.content.flatMap((block) =>
            block.type === "tool_use" && typeof block.id === "string" && block.id ? [block.id] : []
          )
        : []
    );
    const pairedById = new Map<string, ClaudeContentBlock>();
    const otherContent: ClaudeContentBlock[] = [];

    for (const block of msg.content) {
      if (block.type !== "tool_result") {
        otherContent.push(block);
        continue;
      }

      const toolUseId = typeof block.tool_use_id === "string" ? block.tool_use_id : "";
      if (validIds.has(toolUseId) && !pairedById.has(toolUseId)) {
        pairedById.set(toolUseId, block);
        continue;
      }

      otherContent.push(unpairedClaudeToolResultText(toolUseId, block.content));
    }

    const pairedResults = [...validIds].map(
      (id) => pairedById.get(id) ?? { type: "tool_result", tool_use_id: id, content: "" }
    );
    msg.content = [...pairedResults, ...otherContent];
  }

  return merged;
}

function ensureMessageContentArray(msg: ClaudeMessage): ClaudeContentBlock[] {
  if (Array.isArray(msg?.content)) return msg.content;
  if (typeof msg?.content === "string" && msg.content.trim()) {
    msg.content = [{ type: "text", text: msg.content }];
    return msg.content;
  }
  return [];
}

const MAX_CACHE_CONTROL_BLOCKS = 4;

/**
 * Anthropic rejects `cache_control` nested INSIDE `tool_result.content[]` blocks
 * ("cache_control may not be specified within 'tool_result.content'. Instead,
 * place it directly on 'tool_result'"). The nesting only ever appears when a
 * client (or a prior non-Anthropic leg of a combo) sent markers inside the tool
 * result payload — never valid for any Anthropic model — so hoist the first
 * inner marker onto the `tool_result` block itself and strip the rest.
 */
export function hoistToolResultCacheControl(body: ClaudeRequestBody): number {
  let hoisted = 0;
  if (!Array.isArray(body?.messages)) return hoisted;
  for (const msg of body.messages) {
    if (!msg || !Array.isArray(msg.content)) continue;
    for (const block of msg.content) {
      if (!block || block.type !== "tool_result" || !Array.isArray(block.content)) continue;
      let hoistedValue: { type: string; ttl?: string } | undefined;
      for (const inner of block.content) {
        if (inner && typeof inner === "object" && inner.cache_control !== undefined) {
          hoistedValue ??= normalizeCacheControl(inner.cache_control);
          delete inner.cache_control;
        }
      }
      if (hoistedValue !== undefined && block.cache_control === undefined) {
        block.cache_control = hoistedValue;
        hoisted++;
      }
    }
  }
  return hoisted;
}

function normalizeCacheControl(value: unknown): { type: string; ttl?: string } {
  if (value && typeof value === "object") {
    const v = value as { type?: unknown; ttl?: unknown };
    return {
      type: typeof v.type === "string" && v.type ? v.type : "ephemeral",
      ...(typeof v.ttl === "string" && v.ttl ? { ttl: v.ttl } : {}),
    };
  }
  return { type: "ephemeral" };
}

/**
 * Anthropic allows at most 4 `cache_control` blocks per request ("A maximum of
 * 4 blocks with cache_control may be provided"). Count markers across system
 * blocks, tools, and message content in request order and remove the EARLIEST
 * ones beyond the limit — later breakpoints sit deeper in the prefix and cache
 * more tokens, so the last 4 are the most valuable. Returns the number culled.
 */
export function enforceCacheControlBlockLimit(
  body: ClaudeRequestBody,
  limit = MAX_CACHE_CONTROL_BLOCKS
): number {
  const marked = markedCacheControlBlocks(body);
  if (marked.length <= limit) return 0;
  const toRemove = marked.length - limit;
  for (let i = 0; i < toRemove; i++) delete marked[i].cache_control;
  return toRemove;
}

/** Blocks that carry a cache_control marker, in request order (system, tools, messages). */
function markedCacheControlBlocks(body: ClaudeRequestBody): Array<Record<string, unknown>> {
  const marked: Array<Record<string, unknown>> = [];
  const push = (block: unknown) => {
    if (block && typeof block === "object" && (block as Record<string, unknown>).cache_control) {
      marked.push(block as Record<string, unknown>);
    }
  };
  if (Array.isArray(body?.system)) body.system.forEach(push);
  if (Array.isArray(body?.tools)) body.tools.forEach(push);
  if (Array.isArray(body?.messages)) {
    for (const msg of body.messages) {
      if (Array.isArray(msg?.content)) msg.content.forEach(push);
    }
  }
  return marked;
}

/**
 * A tool loop ends with the results of the last assistant turn's tool calls, after that
 * turn's breakpoint, so they are billed as fresh input. When the 4-marker budget has room,
 * mark the final user turn so the next request reads them from cache.
 */
function markFinalToolResults(body: ClaudeRequestBody, ttl?: string): void {
  const last = body.messages?.[body.messages.length - 1];
  if (last?.role !== "user" || !Array.isArray(last.content)) return;
  if (!last.content.some((block) => block.type === "tool_result")) return;
  if (last.content.some((block) => block.cache_control)) return;
  if (markedCacheControlBlocks(body).length >= MAX_CACHE_CONTROL_BLOCKS) return;
  markMessageCacheControl(last, ttl);
}

function markMessageCacheControl(msg: ClaudeMessage, ttl?: string): boolean {
  // Anthropic rejects a breakpoint on a thinking block, so mark the last block it accepts.
  return markLastCacheableBlock(
    ensureMessageContentArray(msg),
    ttl !== undefined ? { type: "ephemeral", ttl } : { type: "ephemeral" }
  );
}

/**
 * Build the cache marker OmniRoute adds when the client did not provide one.
 * Vertex defaults to five minutes when ttl is omitted; unlike 1h, that mode is
 * supported by every cache-capable Claude model on Vertex and has cheaper writes.
 */
export function createDefaultClaudeCacheControl(
  provider?: string | null,
  honorClientTtl = false
): {
  type: string;
  ttl?: string;
} {
  return provider === "vertex" ||
    provider === "vertex-partner" ||
    honorClientTtl ||
    glmCacheMarkersEnabled(provider) ||
    kimiCacheMarkersEnabled(provider)
    ? { type: "ephemeral" }
    : { type: "ephemeral", ttl: "1h" };
}

export const ZCODE_PROMPT_CACHE_MARKERS_FLAG = "ZCODE_PROMPT_CACHE_MARKERS";

/** Opt-in: the `glm` Anthropic transport takes OmniRoute-managed markers, 5m like ZCode's own. */
function glmCacheMarkersEnabled(provider?: string | null): boolean {
  return provider === "glm" && isRegisteredFeatureFlagEnabled(ZCODE_PROMPT_CACHE_MARKERS_FLAG);
}

/** The first cache marker the client wrote, in Anthropic's order: tools, system, then messages. */
function firstClientCacheControl(body: unknown): { type?: unknown; ttl?: unknown } | undefined {
  const b = (body ?? {}) as Record<string, unknown>;
  const blocks: unknown[] = [];
  const add = (value: unknown) => Array.isArray(value) && blocks.push(...value);
  add(b.tools);
  add(b.system);
  for (const message of Array.isArray(b.messages) ? b.messages : []) {
    blocks.push(message);
    add((message as { content?: unknown })?.content);
  }
  for (const block of blocks) {
    const marker = (block as { cache_control?: unknown } | null)?.cache_control;
    if (marker && typeof marker === "object") return marker;
  }
  return undefined;
}

/**
 * Opt-in CLAUDE_CACHE_HONOR_CLIENT_TTL: true when the client's own first cache marker asks for the
 * default 5m tier (no ttl, or "5m"). The markers OmniRoute makes for that request then carry no ttl
 * instead of 1h, so the write price (1.25x, not 2x) is what the client chose. A client 1h marker,
 * or no client marker at all, keeps today's 1h. False with the flag off.
 */
export function clientAsksDefaultCacheTtl(body: unknown): boolean {
  if (!isRegisteredFeatureFlagEnabled(CLAUDE_CACHE_HONOR_CLIENT_TTL_FLAG)) return false;
  const marker = firstClientCacheControl(body);
  return marker?.type === "ephemeral" && (marker.ttl === undefined || marker.ttl === "5m");
}

export const KIMI_CODING_PROMPT_CACHE_MARKERS_FLAG = "KIMI_CODING_PROMPT_CACHE_MARKERS";

/**
 * Opt-in: the kimi-coding Claude Messages transport takes OmniRoute-managed markers, `5m` with no
 * ttl field like Kimi Code's own Anthropic client sends (system, last tool, last message block).
 */
function kimiCacheMarkersEnabled(provider?: string | null): boolean {
  return (
    (provider === "kimi-coding" || provider === "kimi-coding-apikey") &&
    isRegisteredFeatureFlagEnabled(KIMI_CODING_PROMPT_CACHE_MARKERS_FLAG)
  );
}

export const CLAUDE_CACHE_TAIL_TTL_1H_FLAG = "CLAUDE_CACHE_TAIL_TTL_1H";

/**
 * Cache marker for the conversation tail (second-to-last user turn and last
 * assistant turn). Defaults to the 5m TTL (no ttl field), so cost and wire shape
 * stay as before. With the opt-in CLAUDE_CACHE_TAIL_TTL_1H flag the tail takes the
 * same TTL as system/tools: 1h, or 5m on Vertex. A 1h write costs 2x input vs
 * 1.25x for 5m, but survives pauses longer than five minutes.
 */
export function createClaudeTailCacheControl(
  provider?: string | null,
  honorClientTtl = false
): {
  type: string;
  ttl?: string;
} {
  return !honorClientTtl && isRegisteredFeatureFlagEnabled(CLAUDE_CACHE_TAIL_TTL_1H_FLAG)
    ? createDefaultClaudeCacheControl(provider)
    : { type: "ephemeral" };
}

/** True when the body carries at least one cache_control marker anywhere
 * (system blocks, message content blocks, or tools). Used to decide whether
 * preserve-mode has anything to preserve. */
function bodyHasAnyCacheControl(body: ClaudeRequestBody): boolean {
  if (Array.isArray(body.system)) {
    for (const block of body.system) {
      if (block && typeof block === "object" && block.cache_control) return true;
    }
  }
  if (Array.isArray(body.messages)) {
    for (const msg of body.messages) {
      if (!Array.isArray(msg?.content)) continue;
      for (const block of msg.content) {
        if (block && typeof block === "object" && block.cache_control) return true;
      }
    }
  }
  if (Array.isArray(body.tools)) {
    for (const tool of body.tools) {
      if (tool && typeof tool === "object" && (tool as { cache_control?: unknown }).cache_control)
        return true;
    }
  }
  return false;
}

/** Marks the last block Anthropic accepts a breakpoint on, walking back from the
 * tail: it rejects `cache_control` on thinking, redacted_thinking and blank text
 * blocks, which would turn a working request into a 400. */
function markLastCacheableBlock(
  blocks: ClaudeContentBlock[],
  cacheControl: { type: string; ttl?: string }
): boolean {
  for (let i = blocks.length - 1; i >= 0; i--) {
    const block = blocks[i];
    if (isThinkingLike(block) || !isNonEmptyClaudeBlock(block)) continue;
    block.cache_control = { ...cacheControl };
    return true;
  }
  return false;
}

/** Prompt-cache rescue for the pure claude→claude passthrough branch
 * (chatCore passthrough-trust): marker-less Anthropic-format clients (e.g.
 * Cursor) ship zero cache breakpoints through passthrough, re-billing the full
 * prefix every turn. Injects breakpoints ONLY when the body carries none
 * anywhere — a client that manages its own markers (Claude Code) is returned
 * byte-untouched. Placement mirrors the standard heuristic:
 *   - system tail: provider default TTL (system prompt changes rarely)
 *   - second-to-last user turn + last assistant turn: conversation-tail TTL on
 *     the stable rolling prefix (the last user turn stays unmarked — it is the
 *     working set and would invalidate on every turn).
 * Mutates in place and returns the same body reference. */
export function ensurePassthroughCacheBreakpoints(
  body: ClaudeRequestBody,
  provider?: string | null
): ClaudeRequestBody {
  // Client already manages its cache markers — must stay byte-untouched.
  if (bodyHasAnyCacheControl(body)) return body;

  // Normalize string content to block arrays up front so markers attach to
  // blocks and the passthrough body keeps one consistent shape.
  const messages = Array.isArray(body.messages) ? body.messages : [];
  for (const msg of messages) {
    ensureMessageContentArray(msg);
  }

  if (Array.isArray(body.system)) {
    markLastCacheableBlock(body.system, createDefaultClaudeCacheControl(provider));
  }

  const tailCacheControl = createClaudeTailCacheControl(provider);
  const userTurnIndices: number[] = [];
  for (let i = 0; i < messages.length; i++) {
    if (messages[i]?.role === "user") userTurnIndices.push(i);
  }

  if (userTurnIndices.length >= 2) {
    const secondToLastUser = messages[userTurnIndices[userTurnIndices.length - 2]];
    markLastCacheableBlock(ensureMessageContentArray(secondToLastUser), tailCacheControl);
  }
  // A thinking-only turn has nothing to mark, so take the closest earlier assistant turn.
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i]?.role !== "assistant") continue;
    if (markLastCacheableBlock(ensureMessageContentArray(messages[i]), tailCacheControl)) break;
  }

  return body;
}

/** Providers whose Claude Messages upstream takes OmniRoute-managed cache breakpoints. */
function acceptsClaudeCacheBreakpoints(provider: string | null): boolean {
  return (
    provider === "claude" ||
    provider === "anthropic" ||
    provider === "vertex" ||
    provider === "vertex-partner" ||
    // KEA-6323: DigitalOcean's native /v1/messages documents cache_control (5m / 1h).
    provider === "digitalocean" ||
    !!provider?.startsWith?.("anthropic-compatible-")
  );
}

// Prepare request for Claude format endpoints
// - Cleanup cache_control (unless preserveCacheControl=true for passthrough)
// - Filter empty messages
// - Add thinking block for Anthropic endpoint (provider === "claude")
// - Fix tool_use/tool_result ordering
export function prepareClaudeRequest(
  body: ClaudeRequestBody,
  provider: string | null = null,
  preserveCacheControl = false,
  model: string | null = null,
  opts: {
    fallbackToHeuristicWhenNoMarkers?: boolean;
    reasoningCacheScope?: string | null;
    /** clientAsksDefaultCacheTtl of the client's body: OmniRoute's markers carry no ttl. */
    honorClientTtl?: boolean;
    preserveThinkingSignatures?: boolean;
  } = {}
): ClaudeRequestBody {
  // 0. Strip Anthropic `output_config` for providers that reject it on their
  // Claude-compatible endpoints (MiniMax). Must run before any downstream
  // processing so the field never reaches translateRequest/the executor.
  if (provider && CLAUDE_FORMAT_PROVIDERS_WITHOUT_OUTPUT_CONFIG.has(provider)) {
    delete body.output_config;
  }

  // preserveCacheControl means "the client manages its own cache markers".
  // A body with NO cache_control anywhere has nothing to preserve — shipping
  // it untouched would mean zero prompt-cache breakpoints (every token billed
  // uncached on every turn). The translator path opts into falling back to the
  // standard heuristic in that case; the claude-code-compatible relay path
  // keeps its long-standing "never supplement missing markers" contract
  // (cc-compatible-provider.test.ts) and does not pass the flag.
  if (
    preserveCacheControl &&
    opts.fallbackToHeuristicWhenNoMarkers === true &&
    !bodyHasAnyCacheControl(body)
  ) {
    preserveCacheControl = false;
  }

  // 1. System: remove all cache_control, add only to the last block with the provider TTL
  // In passthrough mode, preserve existing cache_control markers
  const supportsPromptCaching = acceptsClaudeCacheBreakpoints(provider);
  // Marker placement only. glm stays out of supportsPromptCaching: that also picks the
  // redacted_thinking replay, which Z.ai cannot validate.
  const addsCacheMarkers = supportsPromptCaching || glmCacheMarkersEnabled(provider);
  // kimi-coding takes the system, tool and last-message markers only (not the conversation tail),
  // and stays out of supportsPromptCaching for the same replay reason.
  const addsEdgeCacheMarkers = addsCacheMarkers || kimiCacheMarkersEnabled(provider);
  const isKimiCoding = provider === "kimi-coding" || provider === "kimi-coding-apikey";

  // Non-Anthropic Claude-shape providers (kimi-coding, glmt, zai, …) cannot
  // validate the synthetic redacted_thinking.data blob — they're not Anthropic
  // and don't speak its signature scheme. They expect plain `thinking { text }`
  // blocks with the original reasoning text, or fail with:
  //   "thinking is enabled but reasoning_content is missing in assistant
  //    tool call message at index N"
  // We use the same allowlist as prompt-caching: only Anthropic-native
  // upstreams get redacted_thinking. Everything else gets plain thinking blocks
  // backed by reasoningCache (real text) or a placeholder (cache miss).
  // Mixed-format providers (e.g. opencode-go) may have some models targeting
  // Anthropic's Messages API (targetFormat=claude) and others targeting OpenAI.
  // When the specific model targets Claude format, it's hitting a real Anthropic
  // endpoint that validates signatures — so it needs redacted_thinking too.
  const modelTargetsClaude =
    !!provider && !!model && getModelTargetFormat(provider, model) === "claude";
  const supportsRedactedThinking =
    !isKimiCoding &&
    (supportsPromptCaching || modelTargetsClaude || opts.preserveThinkingSignatures === true);

  // Per-node thinking-replay declaration (modelCompatOverrides entry field
  // `thinkingReplay`) overrides the provider-prefix assumption:
  //   "none" → synthesize nothing & leave replayed thinking blocks untouched
  //   "text" → force the plain-text branch (upstream needs non-empty thinking text)
  const thinkingReplayOverride = getThinkingReplayOverride(provider, model);
  const redactedAllowed =
    supportsRedactedThinking &&
    thinkingReplayOverride !== "text" &&
    thinkingReplayOverride !== "none";

  const systemBlocks = body.system;
  if (systemBlocks && Array.isArray(systemBlocks) && !preserveCacheControl) {
    // The marker goes on the last block, or on the last stable one when a volatile segment trails.
    const volatileStart = volatileSystemSegmentStart(systemBlocks);
    const anchorIndex = volatileStart > 0 ? volatileStart - 1 : systemBlocks.length - 1;
    body.system = systemBlocks.map((block, i) => {
      const { cache_control, ...rest } = block;
      if (i === anchorIndex && addsEdgeCacheMarkers) {
        return {
          ...rest,
          cache_control: createDefaultClaudeCacheControl(provider, opts.honorClientTtl),
        };
      }
      return rest;
    });
  }

  // 2. Messages: process in optimized passes
  if (body.messages && Array.isArray(body.messages)) {
    const len = body.messages.length;
    let filtered: ClaudeMessage[] = [];

    // Pass 1: remove cache_control + filter empty messages
    // In passthrough mode, preserve existing cache_control markers
    for (let i = 0; i < len; i++) {
      const msg = body.messages[i];

      // Remove cache_control from content blocks (skip in passthrough mode)
      if (Array.isArray(msg.content) && !preserveCacheControl) {
        for (const block of msg.content) {
          delete block.cache_control;
        }
      }

      // Keep final assistant even if empty, otherwise check valid content
      const isFinalAssistant = i === len - 1 && msg.role === "assistant";
      if (isFinalAssistant || hasValidContent(msg)) {
        filtered.push(msg);
      }
    }

    // Pass 1.4: Filter out tool_use blocks with empty names (causes Claude 400 error)
    // Apply to ALL roles (assistant tool_use + any user messages that may carry tool_use)
    // Also filter tool_result blocks with missing tool_use_id
    for (const msg of filtered) {
      if (Array.isArray(msg.content)) {
        msg.content = msg.content.filter(
          (block) => block.type !== "tool_use" || (block.name && block.name?.trim())
        );
        msg.content = msg.content.filter(
          (block) => block.type !== "tool_result" || block.tool_use_id
        );
        // Anthropic-shape upstreams enforce `^[a-zA-Z0-9_-]+$` on tool ids. Client
        // histories can carry ids with `.`/`:`/`#` (e.g. replayed from another
        // provider), which 400s as TOOL_SCHEMA_INVALID. Rewrite both sides with the
        // same function so tool_use/tool_result pairing survives — the later
        // ordering passes match on these ids. The rewritten block is a copy: the caller's
        // blocks are shared with later combo targets.
        msg.content = msg.content.map((block) => {
          if (block.type === "tool_use" && typeof block.id === "string" && block.id) {
            return { ...block, id: sanitizeToolId(block.id) };
          }
          if (
            block.type === "tool_result" &&
            typeof block.tool_use_id === "string" &&
            block.tool_use_id
          ) {
            return { ...block, tool_use_id: sanitizeToolId(block.tool_use_id) };
          }
          return block;
        });
      }
    }

    // Tools: for non-Anthropic providers (MiniMax and other Anthropic-compatible
    // Claude-shape endpoints) strip Anthropic-only built-in tools (e.g.
    // web_search_20250305) and normalize OpenAI-wire-shape tools to the
    // Anthropic-native shape — fold `function.{name,description,parameters}`
    // into top-level `{name, description, input_schema}` and drop the stray
    // `type` field. Without this MiniMax rejects with code 2013 ("invalid
    // tool type"). Port of upstream decolua/9router@45240c19.
    if (body.tools && Array.isArray(body.tools) && provider !== "claude") {
      body.tools = body.tools
        .filter((tool) => !tool.type || tool.type === "function")
        .map((tool) => {
          const t = tool as ClaudeTool & {
            function?: { name?: string; description?: string; parameters?: unknown };
            type?: string;
          };
          if (t.function) {
            return {
              name: t.function.name,
              description: t.function.description,
              input_schema: t.function.parameters,
            } as ClaudeTool;
          }
          const { type: _type, ...rest } = t;
          return rest as ClaudeTool;
        });
    }

    // Also filter top-level tool declarations with empty names
    if (body.tools && Array.isArray(body.tools)) {
      body.tools = body.tools.filter((tool) => tool.name && tool.name?.trim());
    }

    // Pass 1.45: Move stray tool_result blocks out of assistant messages
    // before any ordering fix runs (#2815).
    filtered = splitMisplacedToolResults(filtered);

    // Pass 1.5: Fix tool_use/tool_result ordering
    // Each tool_use must have tool_result in the NEXT message (not same message with other content)
    filtered = fixToolUseOrdering(filtered);

    // Anthropic 400s on a past assistant turn that ends in thinking; an emptied turn goes here.
    // A "none" node declared that it does not validate thinking: drop nothing.
    if (thinkingReplayOverride !== "none") {
      filtered = dropTrailingHistoricalThinking(filtered);
    }
    filtered = filtered.filter(
      (msg) => !(msg.role === "assistant" && Array.isArray(msg.content) && msg.content.length === 0)
    );

    body.messages = filtered;
    dropIncompatibleClaudeThinking(body, provider, model, thinkingReplayOverride);

    // Check if thinking is enabled AND last message is from user
    const lastMessage = filtered[filtered.length - 1];
    const lastMessageIsUser = lastMessage?.role === "user";
    const thinkingEnabled = body.thinking?.type === "enabled" && lastMessageIsUser;

    // Claude Code-style prompt caching:
    // - cache the second-to-last user turn for conversation reuse
    // - cache the last assistant turn so the next user turn can reuse it
    // Skip in passthrough mode to preserve client's cache_control markers
    const tailCacheTtl = createClaudeTailCacheControl(provider, opts.honorClientTtl).ttl;
    if (!preserveCacheControl && addsCacheMarkers) {
      const userMessageIndexes = filtered.reduce<number[]>((indexes, msg, index) => {
        if (msg?.role === "user") indexes.push(index);
        return indexes;
      }, []);
      const secondToLastUserIndex =
        userMessageIndexes.length >= 2 ? userMessageIndexes[userMessageIndexes.length - 2] : -1;
      if (secondToLastUserIndex >= 0) {
        markMessageCacheControl(filtered[secondToLastUserIndex], tailCacheTtl);
      }
    }

    // Pass 2 (reverse): add cache_control to last assistant + handle thinking for Anthropic

    // Index of the LAST assistant message in the filtered array. Anthropic
    // enforces the latest assistant message's thinking blocks cannot be
    // modified — preserve them verbatim. Bound store-restored blocks in the
    // trailing tool cycle are protected below too; completed history is unchanged.
    let latestAssistantIndex = -1;
    for (let k = filtered.length - 1; k >= 0; k--) {
      if (filtered[k]?.role === "assistant") {
        latestAssistantIndex = k;
        break;
      }
    }

    // A tool loop remains one active assistant cycle until an ordinary user
    // turn. Signed blocks from every assistant/tool-result pair are immutable.
    const activeAssistantIndexes = new Set<number>();
    let cursor = filtered.length - 1;
    if (filtered[cursor]?.role === "assistant") {
      activeAssistantIndexes.add(cursor--);
    }
    while (cursor >= 0 && filtered[cursor]?.role === "user") {
      const userContent = ensureMessageContentArray(filtered[cursor]);
      if (!userContent.length || userContent.some((block) => block.type !== "tool_result")) break;
      cursor -= 1;
      if (cursor < 0 || filtered[cursor]?.role !== "assistant") break;
      activeAssistantIndexes.add(cursor--);
    }

    let lastAssistantProcessed = false;
    for (let i = filtered.length - 1; i >= 0; i--) {
      const msg = filtered[i];
      const content = ensureMessageContentArray(msg);

      if (msg.role === "assistant" && content.length > 0) {
        // Add cache_control to last block of first (from end) assistant with content
        // Skip in passthrough mode to preserve client's cache_control markers
        if (
          !preserveCacheControl &&
          addsCacheMarkers &&
          !lastAssistantProcessed &&
          markMessageCacheControl(msg, tailCacheTtl)
        ) {
          lastAssistantProcessed = true;
        }

        // Handle thinking blocks for Anthropic-shape endpoints.
        // prepareClaudeRequest is only invoked when targetFormat === claude
        // (translator/index.ts:165-168), so any provider that lands here has
        // a Claude-format upstream: claude native, anthropic-compatible-*,
        // kimi-coding (api.kimi.com/coding/v1/messages), glmt, zai, etc.
        // All of these enforce the same body-shape contract for thinking mode:
        // when body.thinking.type === "enabled" and an assistant turn contains
        // a tool_use, the same content[] must include a thinking (or
        // redacted_thinking) block emitted before the tool_use. Without it,
        // the upstream rejects with errors like:
        //   "thinking is enabled but reasoning_content is missing in
        //    assistant tool call message at index N"  (kimi-coding)
        //   "Invalid signature in thinking block"     (claude native, on
        //                                              cross-provider replay)
        // Guard: never modify EXISTING thinking blocks in the latest assistant
        // message when sending to an Anthropic-native upstream. Anthropic returns
        // 400 "blocks in the latest assistant message cannot be modified" if any
        // field changes. Injecting a NEW thinking block (when none exists) is fine.
        // Older assistant messages can still be rewritten unless their thinking
        // came from the bound store and belongs to the active tool cycle.
        // For non-Anthropic providers: only the text replacement is skipped
        // for the latest assistant (if it already has non-empty thinking text);
        // field cleanup (signature strip, type normalization) still runs.
        const isLatestAssistant = i === latestAssistantIndex;
        const hasRestoredActiveThinking =
          activeAssistantIndexes.has(i) &&
          content
            .filter((block) => block.type === "thinking" || block.type === "redacted_thinking")
            .every(isRestoredClaudeThinkingBlock);
        const latestThinkingBlocks: ClaudeContentBlock[] =
          isLatestAssistant || hasRestoredActiveThinking
            ? content.filter(
                (b: ClaudeContentBlock) => b.type === "thinking" || b.type === "redacted_thinking"
              )
            : [];
        const latestHasExistingThinking = latestThinkingBlocks.length > 0;
        // #6953: a synthetic thinking block with an EMPTY signature/data (fabricated by a
        // non-Anthropic provider leg, e.g. codex reasoning_content) is NOT a genuine Claude
        // replay signature. Forwarding it verbatim to a real Anthropic-native upstream always
        // 400s ("Invalid signature in thinking block"), permanently poisoning the combo onto
        // the non-Anthropic leg. Only skip the verbatim-preserve path when every thinking-ish
        // block on the latest assistant message carries a non-empty signature/data — older
        // turns are already sanitized below (redacted_thinking + DEFAULT_THINKING_CLAUDE_SIGNATURE);
        // the latest turn must go through the same sanitization when its signature is empty.
        const latestHasGenuineThinkingSignature = latestThinkingBlocks.every(
          (b: ClaudeContentBlock) =>
            b.type === "redacted_thinking"
              ? typeof b.data === "string" && (b.data as string).length > 0
              : typeof b.signature === "string" && b.signature.length > 0
        );
        if (
          latestHasExistingThinking &&
          (redactedAllowed || thinkingReplayOverride === "none") &&
          (thinkingReplayOverride === "none" || latestHasGenuineThinkingSignature)
        ) {
          // Anthropic: skip all thinking-block rewrites entirely — the
          // blocks must remain verbatim (type, thinking, signature, data).
          continue;
        }

        let hasToolUse = false;
        let hasThinking = false;

        // Pre-collect tool_use ids in this content[] for reasoningCache
        // lookups when the upstream is a non-Anthropic Claude-shape provider.
        // The cache is keyed by tool_call_id which equals tool_use.id for
        // Anthropic-shape (the same value is reused across formats — see
        // claude-to-openai.ts:63 where openai tool_call.id = claude tool_use.id).
        const toolUseIds: string[] = [];
        if (!redactedAllowed && thinkingReplayOverride !== "none") {
          for (const block of content) {
            if (block.type === "tool_use" && typeof block.id === "string") {
              toolUseIds.push(block.id);
            }
          }
        }

        // Convert thinking blocks per provider type:
        //
        // Anthropic-native (claude, anthropic-compatible-*):
        //   Emit redacted_thinking { data } with synthetic blob. Anthropic
        //   accepts this as a valid placeholder for replay context without
        //   re-validating the original signature. Previous behavior — keep.
        //
        //   When requests cross provider boundaries (e.g., combo fallback) or
        //   when client-stored signatures (Capy) replay back to Anthropic, the
        //   original `thinking.signature` no longer validates: "Invalid
        //   signature in thinking block" 400. redacted_thinking accepts without
        //   signature validation — but Anthropic REQUIRES a `data` field.
        //   Field rules: redacted_thinking={type,data} ; thinking={type,thinking,signature}.
        //
        // Non-Anthropic Claude-shape (kimi-coding, glmt, zai, …):
        //   Emit plain thinking { thinking: <text> } using the real reasoning
        //   text from reasoningCache (captured on the prior assistant
        //   response). Falls back to NON_ANTHROPIC_THINKING_PLACEHOLDER if the
        //   cache misses (rare but possible after a process restart or TTL
        //   eviction). Empty text is treated as "missing" by kimi-coding so
        //   never emit an empty thinking field.
        let thinkingBlockIdx = 0;
        for (const block of content) {
          if (block.type === "thinking" || block.type === "redacted_thinking") {
            if (isKimiCoding) {
              if (block.type === "redacted_thinking") {
                block.type = "thinking";
                block.thinking = typeof block.thinking === "string" ? block.thinking : "";
              }
              delete block.data;
              delete block.signature;
            } else if (thinkingReplayOverride === "none") {
              // declared no-precursor — leave the replayed block exactly as
              // the client sent it
            } else if (redactedAllowed) {
              // Keep verbatim: genuine signed blocks (e.g. restored by claudeThinkingStore)
              // must reach Anthropic unchanged; unsigned ones are dropped after this pass.
            } else {
              const existing =
                typeof block.thinking === "string" && block.thinking.length > 0
                  ? block.thinking
                  : "";
              let text = existing;
              // For the latest assistant message on non-Anthropic upstreams,
              // preserve the thinking text verbatim when it is already present.
              // Cache lookups and the placeholder fallback only apply to older
              // messages (or to the latest if the client sent empty text).
              if (!text || !latestHasExistingThinking) {
                if (!text) {
                  const pairedToolUseId = toolUseIds[thinkingBlockIdx];
                  if (pairedToolUseId) {
                    const toolCacheKey = buildToolCallCacheKey(
                      opts.reasoningCacheScope,
                      pairedToolUseId,
                      provider,
                      model
                    );
                    const legacyToolCacheKey = buildToolCallCacheKey(
                      opts.reasoningCacheScope,
                      pairedToolUseId
                    );
                    const cached =
                      lookupReasoning(toolCacheKey, provider, model) ??
                      (legacyToolCacheKey !== toolCacheKey
                        ? lookupReasoning(legacyToolCacheKey, provider, model)
                        : null);
                    if (cached) {
                      text = cached;
                      recordReplay();
                    }
                  }
                }
                block.type = "thinking";
                const placeholderAllowed =
                  !isPreserveOnlyReasoningReplayModel(model) ||
                  requiresReasoningContentPresence(provider, model);
                block.thinking =
                  text || (placeholderAllowed ? NON_ANTHROPIC_THINKING_PLACEHOLDER : "");
              } else {
                // latestHasExistingThinking + non-empty text: preserve text, still clean up fields
                block.type = "thinking";
              }
              delete block.data;
              delete block.signature;
            }
            hasThinking = true;
            thinkingBlockIdx++;
          }
          if (block.type === "tool_use") hasToolUse = true;
        }

        // Add precursor thinking block if thinking enabled + has tool_use but
        // no existing thinking-ish block. Required for Anthropic-shape
        // thinking-mode upstreams (claude, kimi-coding, glm, …) when the
        // assistant turn's content[] needs a thinking block in front of any
        // tool_use. Use the same provider-aware shape selection as above.
        if (thinkingEnabled && !hasThinking && hasToolUse) {
          if (thinkingReplayOverride === "none") {
            // declared no-precursor — synthesize nothing
          } else if (redactedAllowed) {
            // Inject nothing (see dropUnsignedAnthropicThinking below).
          } else if (isKimiCoding) {
            content.unshift({
              type: "thinking",
              thinking: "",
            });
          } else {
            let text = "";
            const firstToolUseId = toolUseIds[0];
            if (firstToolUseId) {
              const toolCacheKey = buildToolCallCacheKey(
                opts.reasoningCacheScope,
                firstToolUseId,
                provider,
                model
              );
              const legacyToolCacheKey = buildToolCallCacheKey(
                opts.reasoningCacheScope,
                firstToolUseId
              );
              const cached =
                lookupReasoning(toolCacheKey, provider, model) ??
                (legacyToolCacheKey !== toolCacheKey
                  ? lookupReasoning(legacyToolCacheKey, provider, model)
                  : null);
              if (cached) {
                text = cached;
                recordReplay();
              }
            }
            const injectPlaceholder =
              !isPreserveOnlyReasoningReplayModel(model) ||
              requiresReasoningContentPresence(provider, model);
            if (text || injectPlaceholder) {
              content.unshift({
                type: "thinking",
                thinking: text || NON_ANTHROPIC_THINKING_PLACEHOLDER,
              });
            }
          }
        }
      }
    }
  }

  if (redactedAllowed) dropUnsignedAnthropicThinking(body);

  // 3. Tools: remove all cache_control, add only to the last non-deferred tool
  // Tools with defer_loading=true cannot have cache_control (API rejects it)
  // In passthrough mode, preserve existing cache_control markers
  if (body.tools && Array.isArray(body.tools) && !preserveCacheControl) {
    body.tools = body.tools.map((tool) => {
      const { cache_control, ...rest } = tool;
      return rest;
    });
    if (addsEdgeCacheMarkers) {
      for (let i = body.tools.length - 1; i >= 0; i--) {
        if (!body.tools[i].defer_loading) {
          body.tools[i].cache_control = createDefaultClaudeCacheControl(
            provider,
            opts.honorClientTtl
          );
          break;
        }
      }
    }
  }

  // Anthropic-API hard rules, applied in every mode (including client-marker
  // passthrough): cache_control may never live inside tool_result.content[] and
  // at most 4 blocks may carry cache_control. These are shape requirements of
  // the upstream API, not caching policy, so preserveCacheControl does not
  // exempt them (they were the 400 sources on claude 5.x since 2026-09-29).
  hoistToolResultCacheControl(body);
  if (!preserveCacheControl && addsCacheMarkers) {
    markFinalToolResults(body, createClaudeTailCacheControl(provider, opts.honorClientTtl).ttl);
  }
  // Kimi Code's client places its third marker on the last message block (not the 4-marker tail).
  if (!preserveCacheControl && kimiCacheMarkersEnabled(provider) && Array.isArray(body.messages)) {
    const last = body.messages.at(-1);
    if (last)
      markLastCacheableBlock(
        ensureMessageContentArray(last),
        createDefaultClaudeCacheControl(provider)
      );
  }
  if (addsEdgeCacheMarkers) {
    enforceCacheControlBlockLimit(body);
  }

  return body;
}
