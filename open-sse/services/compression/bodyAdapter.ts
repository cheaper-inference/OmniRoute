type MessageLike = {
  role?: unknown;
  content?: unknown;
  [COMPRESSION_INPUT_INDEX]?: number;
  [ROLLOVER_REPLACEMENT]?: { start: number; count: number };
  [DEVELOPER_ROLE_NORMALIZED]?: boolean;
  [KIRO_TOOL_RESULT_PATH]?: KiroToolResultPath;
  [GEMINI_TOOL_RESULT_INDEX]?: number;
  [RESPONSES_TOOL_TURN]?: boolean;
  [key: string]: unknown;
};

const GEMINI_TOOL_RESULT_INDEX = Symbol("geminiToolResultIndex");
const GEMINI_TOOL_RESULT_FIELDS = ["result", "output", "content", "text"] as const;
const GEMINI_TOOL_RESULT_MAX_DEPTH = 8;
const GEMINI_TOOL_RESULT_MAX_CHARS = 10 * 1024 * 1024;
const GEMINI_JSON_PARSE_MAX_CHARS = 64 * 1024;
const GEMINI_JSON_CLOSERS: Partial<Record<string, string>> = { "{": "}", "[": "]", '"': '"' };

export const CODEX_RESPONSE_ITEM_META = Symbol("codexResponseItemMeta");

export type CodexResponseItemMeta = {
  type: string;
  eligible: boolean;
};

type CodexMessageLike = MessageLike & {
  [CODEX_RESPONSE_ITEM_META]?: CodexResponseItemMeta;
};

/** True for a synthesized `role:"tool"` message created from a Responses output item. */
export function isResponsesToolOutputMessage(message: unknown): boolean {
  if (!isRecord(message)) return false;
  const m = message as CodexMessageLike;
  return m.role === "tool" && m[CODEX_RESPONSE_ITEM_META] !== undefined;
}

// Set on an assistant message whose Responses turn went on to use a tool. The call itself has no
// text and is not mapped, so without this the sentence before it reads as a final reply (#24779).
const RESPONSES_TOOL_TURN = Symbol("responsesToolTurn");
const RESPONSES_TOOL_CALL_TYPES = new Set([
  "function_call",
  "custom_tool_call",
  "local_shell_call",
  "apply_patch_call",
  "tool_search_call",
  "tool_search", // tool_search_output
  "tool_search_result",
]);

/** True for an assistant message from a Responses `input[]` that is followed by a tool call. */
export function isResponsesToolTurnMessage(message: unknown): boolean {
  return isRecord(message) && (message as MessageLike)[RESPONSES_TOOL_TURN] === true;
}

/**
 * Mark the assistant messages just before a tool call, or before the output of an earlier one,
 * back to `turnStart`. A user message with only an image link is not mapped, so it is not in
 * `messages` to stop at.
 */
function markResponsesToolTurn(
  messages: MessageLike[],
  item: ResponsesItem,
  turnStart: number
): void {
  if (typeof item.type !== "string") return;
  if (!RESPONSES_TOOL_CALL_TYPES.has(item.type.replace(/_output$/, ""))) return;
  for (let i = messages.length - 1; i >= turnStart && messages[i].role === "assistant"; i--) {
    if (messages[i][RESPONSES_TOOL_TURN]) return; // the ones before it are marked too
    messages[i][RESPONSES_TOOL_TURN] = true;
  }
}

type ResponsesItem = {
  type?: unknown;
  role?: unknown;
  content?: unknown;
  output?: unknown;
  [key: string]: unknown;
};

const RESPONSES_MESSAGE_TYPES = new Set([
  "message",
  "function_call_output",
  "custom_tool_call_output",
  "local_shell_call_output",
  "apply_patch_call_output",
]);
const COMPRESSION_INPUT_INDEX = Symbol("compressionInputIndex");
// Internal metadata only. A rollover can replace one or more adjacent source
// items with multiple sections. Other engines keep their normal restore policy.
export const ROLLOVER_REPLACEMENT = Symbol("rolloverReplacement");
export function responseInputIndex(message: MessageLike) {
  return message[COMPRESSION_INPUT_INDEX];
}
// Set on a chat-shape message whose `developer` role was relabeled to `system` for the
// engines, so `restore` can hand the original role back to the provider payload.
const DEVELOPER_ROLE_NORMALIZED = Symbol("compressionDeveloperRoleNormalized");

// Kiro envelope path back to the original tool-result text inside
// `conversationState.{history|currentMessage}[].userInputMessage.userInputMessageContext.toolResults[N].content[M].text`.
// Stored on the synthesized role:"tool" message so we can restore the rewritten text
// to the exact source slot after any compression engine runs.
//
// This lifts Kiro support from RTK-only (upstream decolua/9router#1194) to the shared
// adapter layer, so every compression engine (RTK, lite, aggressive…) automatically
// covers Kiro/CodeWhisperer payloads, not just RTK.
const KIRO_TOOL_RESULT_PATH = Symbol("kiroToolResultPath");

type KiroToolResultPath = {
  scope: "currentMessage" | "history";
  historyIndex: number; // ignored when scope === "currentMessage"
  toolResultIndex: number;
  contentIndex: number;
};

export interface CompressionMessageSymbolMeta {
  codexItem?: CodexResponseItemMeta;
  inputIndex?: number;
  developerRoleNormalized?: boolean;
  kiroToolResultPath?: KiroToolResultPath;
  responsesToolTurn?: boolean;
}

function readMessageSymbolMeta(message: unknown): CompressionMessageSymbolMeta | null {
  if (!isRecord(message)) return null;
  const m = message as MessageLike;
  const inputIndex =
    typeof m[COMPRESSION_INPUT_INDEX] === "number" ? m[COMPRESSION_INPUT_INDEX] : undefined;
  const developerRoleNormalized = m[DEVELOPER_ROLE_NORMALIZED] === true ? true : undefined;
  const kiroToolResultPath = m[KIRO_TOOL_RESULT_PATH];
  if (inputIndex === undefined && !developerRoleNormalized && !kiroToolResultPath) return null;
  const codexItem = (m as CodexMessageLike)[CODEX_RESPONSE_ITEM_META];
  return {
    ...(codexItem ? { codexItem } : {}),
    ...(inputIndex !== undefined ? { inputIndex } : {}),
    ...(developerRoleNormalized ? { developerRoleNormalized } : {}),
    ...(kiroToolResultPath ? { kiroToolResultPath } : {}),
    ...(isResponsesToolTurnMessage(message) ? { responsesToolTurn: true } : {}),
  };
}

export function extractCompressionMessageSymbols(
  messages: unknown[]
): Array<CompressionMessageSymbolMeta | null> | null {
  let hasAny = false;
  const meta = messages.map((msg) => {
    const entry = readMessageSymbolMeta(msg);
    if (entry) hasAny = true;
    return entry;
  });
  return hasAny ? meta : null;
}

export function applyCompressionMessageSymbols(
  messages: unknown[],
  meta: Array<CompressionMessageSymbolMeta | null> | null | undefined
): void {
  if (!Array.isArray(meta)) return;
  const count = Math.min(messages.length, meta.length);
  for (let i = 0; i < count; i++) {
    const entry = meta[i];
    const msg = messages[i];
    if (!entry || !isRecord(msg)) continue;
    const target = msg as CodexMessageLike;
    if (entry.codexItem) target[CODEX_RESPONSE_ITEM_META] = entry.codexItem;
    if (entry.inputIndex !== undefined) target[COMPRESSION_INPUT_INDEX] = entry.inputIndex;
    if (entry.developerRoleNormalized) target[DEVELOPER_ROLE_NORMALIZED] = true;
    if (entry.kiroToolResultPath) target[KIRO_TOOL_RESULT_PATH] = entry.kiroToolResultPath;
    if (entry.responsesToolTurn) target[RESPONSES_TOOL_TURN] = true;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function normalizeRole(role: unknown, fallback: string): string {
  if (typeof role !== "string" || role.length === 0) return fallback;
  // OpenAI's `developer` role is the modern spelling of `system` (Responses API, and newer
  // chat completions). Every engine role gate keys off `system` — and the rest of the
  // pipeline already folds the two together (translator/helpers/openaiHelper.ts) — so fold
  // them here, at the single boundary both wire shapes cross, instead of at every gate.
  return role === "developer" ? "system" : role;
}

function toChatContent(content: unknown, fallbackOutput?: unknown): unknown {
  return content === undefined ? fallbackOutput : content;
}

function fromChatContent(nextContent: unknown, originalContent: unknown): unknown {
  if (Array.isArray(originalContent) && typeof nextContent === "string") {
    let replaced = false;
    const mapped = originalContent.map((part) => {
      if (!isRecord(part) || typeof part.text !== "string") return part;
      if (replaced) return { ...part, text: "" };
      replaced = true;
      return { ...part, text: nextContent };
    });
    return replaced ? mapped : originalContent;
  }
  return nextContent;
}

function customToolOutputToChatContent(rawOutput: unknown): unknown {
  if (typeof rawOutput !== "string") {
    if (isRecord(rawOutput) && typeof rawOutput.output === "string") return rawOutput.output;
    return rawOutput;
  }

  try {
    const parsed = JSON.parse(rawOutput) as unknown;
    if (isRecord(parsed) && typeof parsed.output === "string") return parsed.output;
  } catch {
    // Plain-text custom tool output is already in the form compression engines expect.
  }
  return rawOutput;
}

function restoreCustomToolOutput(nextContent: unknown, originalOutput: unknown): unknown {
  if (typeof originalOutput === "string") {
    try {
      const parsed = JSON.parse(originalOutput) as unknown;
      if (isRecord(parsed) && typeof parsed.output === "string") {
        return JSON.stringify({ ...parsed, output: nextContent });
      }
    } catch {
      // Preserve the original plain-text representation below.
    }
  }
  if (isRecord(originalOutput) && typeof originalOutput.output === "string") {
    return { ...originalOutput, output: nextContent };
  }
  return fromChatContent(nextContent, originalOutput);
}

function responsesToolOutputField(item: ResponsesItem): "output" | "content" {
  return item.output !== null && item.output !== undefined ? "output" : "content";
}

function responsesItemToMessage(item: ResponsesItem): CodexMessageLike | null {
  const type = typeof item.type === "string" ? item.type : "message";
  if (!RESPONSES_MESSAGE_TYPES.has(type)) return null;

  if (
    type === "function_call_output" ||
    type === "custom_tool_call_output" ||
    type === "local_shell_call_output" ||
    type === "apply_patch_call_output"
  ) {
    const rawOutput = item.output ?? item.content;
    // OpenAI Responses shape (Codex): body.input holds Responses items. When
    // output is a JSON object (not a string or content array), serialise it so
    // compression engines can process the text. On restore the serialised string
    // is kept as output — the Responses API accepts string output. (#1998)
    const isObjectOutput =
      rawOutput !== null &&
      rawOutput !== undefined &&
      typeof rawOutput === "object" &&
      !Array.isArray(rawOutput);
    return {
      role: "tool",
      content:
        type === "custom_tool_call_output"
          ? customToolOutputToChatContent(rawOutput)
          : isObjectOutput
            ? JSON.stringify(rawOutput)
            : toChatContent(rawOutput),
      [CODEX_RESPONSE_ITEM_META]: { type, eligible: false },
    };
  }

  return {
    role: normalizeRole(item.role, "user"),
    content: toChatContent(item.content, item.output),
  };
}

const DEFAULT_CODEX_PROTECTED_TOOL_NAMES = new Set([
  "read",
  "glob",
  "grep",
  "write",
  "edit",
  "websearch",
  "webfetch",
  "web_search",
  "web_fetch",
]);
function markCodexResponseEligibility(
  messages: CodexMessageLike[],
  inputItems: unknown[],
  preserveToolNames: string[] = []
): void {
  const protectedNames = new Set([
    ...DEFAULT_CODEX_PROTECTED_TOOL_NAMES,
    ...preserveToolNames.map((name) => name.trim().toLowerCase()),
  ]);
  const functionCalls = new Map<string, string>();
  const skippedCallIds = new Set<string>();
  for (const raw of inputItems) {
    if (!isRecord(raw) || raw.type !== "function_call") continue;
    if (typeof raw.call_id !== "string" || raw.call_id.length === 0) continue;
    const name = typeof raw.name === "string" ? raw.name : "";
    functionCalls.set(raw.call_id, name);
    if (
      protectedNames.has(name.trim().toLowerCase()) ||
      name === "headless_retrieval" ||
      name.endsWith("__headless_retrieval")
    ) {
      skippedCallIds.add(raw.call_id);
    }
  }

  for (const message of messages) {
    const meta = message[CODEX_RESPONSE_ITEM_META];
    if (!meta) continue;
    if (meta.type === "local_shell_call_output" || meta.type === "apply_patch_call_output") {
      meta.eligible = true;
      continue;
    }
    if (meta.type !== "function_call_output") continue;
    const rawIndex = message[COMPRESSION_INPUT_INDEX];
    const rawItem = typeof rawIndex === "number" ? inputItems[rawIndex] : null;
    const callId = isRecord(rawItem) && typeof rawItem.call_id === "string" ? rawItem.call_id : "";
    meta.eligible = callId.length > 0 && functionCalls.has(callId) && !skippedCallIds.has(callId);
  }
}

function messageToResponsesItem(message: MessageLike, originalItem: ResponsesItem): ResponsesItem {
  const type = typeof originalItem.type === "string" ? originalItem.type : "message";
  if (
    type === "function_call_output" ||
    type === "custom_tool_call_output" ||
    type === "local_shell_call_output" ||
    type === "apply_patch_call_output"
  ) {
    const outputField = responsesToolOutputField(originalItem);
    const originalOutput = originalItem[outputField];
    return {
      ...originalItem,
      [outputField]:
        type === "custom_tool_call_output"
          ? restoreCustomToolOutput(message.content, originalOutput)
          : fromChatContent(message.content, originalOutput),
    };
  }

  return {
    ...originalItem,
    content: fromChatContent(message.content, originalItem.content),
  };
}
/**
 * Engines can inject messages that have no source `input[]` item (CCR prepends its
 * protocol instruction). Restore them as new input items instead of dropping them.
 */
function injectedMessageToResponsesItem(message: MessageLike): ResponsesItem {
  const role = typeof message.role === "string" && message.role.length > 0 ? message.role : "user";
  return { type: "message", role, content: message.content };
}

function hasTextContent(message: MessageLike): boolean {
  if (typeof message.content === "string") return message.content.length > 0;
  if (!Array.isArray(message.content)) return false;
  return message.content.some(
    (part) => isRecord(part) && typeof part.text === "string" && part.text.length > 0
  );
}

function isInlineBase64ImageUrl(value: unknown): boolean {
  return typeof value === "string" && /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(value);
}

/** Image-only Responses turns must enter the adapter so #8560 image pruning can see them. */
function hasInlineImageContent(message: MessageLike): boolean {
  if (!Array.isArray(message.content)) return false;
  return message.content.some((part) => {
    if (!isRecord(part)) return false;
    if (part.type === "input_image" && isInlineBase64ImageUrl(part.image_url)) return true;
    if (part.type === "image_url") {
      const imageUrl = part.image_url;
      if (isInlineBase64ImageUrl(imageUrl)) return true;
      return isRecord(imageUrl) && isInlineBase64ImageUrl(imageUrl.url);
    }
    if (part.type === "image") {
      if (isInlineBase64ImageUrl(part.image)) return true;
      const source = part.source;
      return isRecord(source) && source.type === "base64" && typeof source.data === "string";
    }
    const inlineData = part.inlineData ?? part.inline_data;
    return isRecord(inlineData) && typeof inlineData.data === "string";
  });
}

function hasCompressibleContent(message: MessageLike): boolean {
  return hasTextContent(message) || hasInlineImageContent(message);
}

export type CompressionBodyRestoreOptions = {
  /**
   * When true, mapped `input[]` items whose synthetic messages were removed
   * (e.g. compressContext Layer-3 purifyHistory) are omitted from the restored
   * Responses payload. Default false preserves prior engine behavior: lite
   * dedup may drop a synthetic duplicate without mutating the original input
   * item positions (#8560 compaction opts in explicitly).
   */
  dropMissingMappedItems?: boolean;
};

export type CompressionBodyAdapter = {
  body: Record<string, unknown>;
  adapted: boolean;
  restore(
    compressedBody: Record<string, unknown>,
    options?: CompressionBodyRestoreOptions
  ): Record<string, unknown>;
};

/**
 * Chat-shape bodies reach the engines as-is, so a `developer` role never matched an engine
 * role gate — the same gap the Responses `input[]` mapping has. Relabel only when such a
 * message exists (every other request keeps the zero-copy pass-through), and hand the
 * original role back on restore, so the payload that leaves for the provider is unchanged.
 */
function adaptChatBodyForCompression(body: Record<string, unknown>): CompressionBodyAdapter {
  const messages = body.messages as MessageLike[];
  if (!messages.some((message) => isRecord(message) && message.role === "developer")) {
    return { body, adapted: false, restore: (compressedBody) => compressedBody };
  }
  const normalized = messages.map((message) =>
    isRecord(message) && message.role === "developer"
      ? { ...message, role: "system", [DEVELOPER_ROLE_NORMALIZED]: true }
      : message
  );
  return {
    body: { ...body, messages: normalized },
    adapted: true,
    restore: (compressedBody) => {
      const compressedMessages = compressedBody.messages;
      if (!Array.isArray(compressedMessages)) return compressedBody;
      return {
        ...compressedBody,
        messages: compressedMessages.map((message) =>
          isRecord(message) && (message as MessageLike)[DEVELOPER_ROLE_NORMALIZED]
            ? { ...message, role: "developer" }
            : message
        ),
      };
    },
  };
}

/**
 * Re-attach the restored `input` to a Responses body. A string `input` collapses back to a
 * string unless an engine injected messages, in which case it becomes an array of items with
 * the injected items first.
 */
function finalizeResponsesInput(
  rest: Record<string, unknown>,
  originalInput: unknown,
  items: unknown[],
  injectedItems: unknown[]
): Record<string, unknown> {
  if (typeof originalInput === "string") {
    const first = items[0];
    const content = isRecord(first) ? (first.content ?? originalInput) : originalInput;
    return {
      ...rest,
      input:
        injectedItems.length === 0
          ? content
          : [...injectedItems, { type: "message", role: "user", content }],
    };
  }
  return { ...rest, input: [...injectedItems, ...items] };
}

export function adaptBodyForCompression(
  body: Record<string, unknown>,
  preserveToolNames: string[] = []
): CompressionBodyAdapter {
  if (Array.isArray(body.messages)) {
    return adaptChatBodyForCompression(body);
  }

  // Kiro / AWS CodeWhisperer envelope: tool results live deep inside
  // conversationState.{currentMessage|history[]}.userInputMessage.userInputMessageContext.toolResults.
  // Flatten the tool-result text into synthesized role:"tool" messages so every engine
  // can compress them, then restore the rewritten text back into the exact source slot.
  if (isRecord(body.conversationState)) {
    return adaptKiroBodyForCompression(body);
  }

  if (!Array.isArray(body.input) && typeof body.input !== "string") {
    return {
      body,
      adapted: false,
      restore: (compressedBody) => compressedBody,
    };
  }

  const inputItems = Array.isArray(body.input)
    ? body.input
    : [{ type: "message", role: "user", content: body.input }];
  const mappings: Array<{ index: number; item: ResponsesItem }> = [];
  const messages: MessageLike[] = [];
  let turnStart = 0;

  inputItems.forEach((item, index) => {
    if (!isRecord(item)) return;
    markResponsesToolTurn(messages, item, turnStart);
    const message = responsesItemToMessage(item);
    if (message?.role === "user") turnStart = messages.length;
    if (!message || !hasCompressibleContent(message)) return;
    mappings.push({ index, item: item as ResponsesItem });
    messages.push({ ...message, [COMPRESSION_INPUT_INDEX]: index });
  });

  markCodexResponseEligibility(messages, inputItems, preserveToolNames);

  if (messages.length === 0) {
    return {
      body,
      adapted: false,
      restore: (compressedBody) => compressedBody,
    };
  }

  const bodyWithoutInput = { ...body };
  delete bodyWithoutInput.input;
  const mappedIndexSet = new Set(mappings.map((mapping) => mapping.index));

  return {
    body: { ...bodyWithoutInput, messages },
    adapted: true,
    restore(compressedBody, options = {}) {
      const dropMissingMappedItems = options.dropMissingMappedItems === true;
      const { replacements, compressedMessagesByIndex, injectedItems } =
        indexCompressed(compressedBody);
      if (replacements.size) {
        const { messages: _messages, ...rest } = compressedBody;
        const items = inputItems.flatMap((item, index) => replacements.get(index) ?? [item]);
        return finalizeResponsesInput(rest, body.input, items, injectedItems);
      }

      if (!dropMissingMappedItems) {
        // Legacy restore: patch survivors in place; leave missing mapped items untouched
        // so lite/caveman dedup of synthetic messages cannot desync Responses positions.
        const nextInput = [...inputItems];
        mappings.forEach((mapping) => {
          const compressedMessage = compressedMessagesByIndex.get(mapping.index);
          if (!compressedMessage) return;
          nextInput[mapping.index] = messageToResponsesItem(compressedMessage, mapping.item);
        });
        const rest = { ...compressedBody };
        delete rest.messages;
        return finalizeResponsesInput(rest, body.input, nextInput, injectedItems);
      }

      // Compaction restore (#8560): rebuild input so Layer-3 history drops actually shrink
      // Responses payloads. Also drop orphan regular/custom call items whose outputs vanished.
      const nextInput: unknown[] = [];
      const survivingOutputKeys = new Set<string>();
      inputItems.forEach((item, index) => {
        if (mappedIndexSet.has(index)) {
          const compressedMessage = compressedMessagesByIndex.get(index);
          if (!compressedMessage) return;
          const mapping = mappings.find((entry) => entry.index === index);
          if (!mapping) return;
          const restored = messageToResponsesItem(compressedMessage, mapping.item);
          nextInput.push(restored);
          if (
            isRecord(restored) &&
            (restored.type === "function_call_output" ||
              restored.type === "custom_tool_call_output" ||
              restored.type === "local_shell_call_output" ||
              restored.type === "apply_patch_call_output") &&
            typeof restored.call_id === "string"
          ) {
            survivingOutputKeys.add(`${restored.type}:${restored.call_id}`);
          }
          return;
        }
        nextInput.push(item);
      });

      const cleanedInput = nextInput.filter((item) => {
        if (!isRecord(item)) return true;
        const t = item.type;
        if (
          t !== "function_call" &&
          t !== "custom_tool_call" &&
          t !== "local_shell_call" &&
          t !== "apply_patch_call"
        ) {
          return true;
        }
        if (typeof item.call_id !== "string" || item.call_id.length === 0) return true;
        const hadMappedOutput = mappings.some((mapping) => {
          const original = mapping.item;
          return (
            (original.type === "function_call_output" ||
              original.type === "custom_tool_call_output" ||
              original.type === "local_shell_call_output" ||
              original.type === "apply_patch_call_output") &&
            original.call_id === item.call_id
          );
        });
        if (!hadMappedOutput) return true;
        const outputType =
          item.type === "custom_tool_call" ? "custom_tool_call_output" : "function_call_output";
        return survivingOutputKeys.has(`${outputType}:${item.call_id}`);
      });

      const rest = { ...compressedBody };
      delete rest.messages;
      return finalizeResponsesInput(rest, body.input, cleanedInput, injectedItems);
    },
  };
}

/**
 * Flatten a Kiro / AWS CodeWhisperer body so compression engines can rewrite the
 * tool-result text, then restore the rewritten text back into the original envelope
 * shape. Mirrors the OpenAI tool-role contract:
 *
 * - Each surviving tool-result content block becomes one role:"tool" message whose
 *   `content` is its inner text (engines see a familiar shape).
 * - Error tool results (`status === "error"`) are intentionally left out of the
 *   synthesized messages so engines cannot rewrite them — preserves diagnostics
 *   byte-for-byte (matches upstream decolua/9router#1194 behavior).
 * - Non-string text parts are skipped.
 * - On restore, only string `content` (or an array whose first text part is a string)
 *   is written back to `toolResults[N].content[M].text`.
 */
function adaptKiroBodyForCompression(body: Record<string, unknown>): CompressionBodyAdapter {
  const state = body.conversationState as Record<string, unknown>;
  const history = Array.isArray(state.history) ? (state.history as Array<unknown>) : [];
  const currentMessage = isRecord(state.currentMessage) ? state.currentMessage : null;

  const messages: MessageLike[] = [];

  const collectFrom = (
    container: Record<string, unknown>,
    scope: "currentMessage" | "history",
    historyIndex: number
  ): void => {
    const uim = container.userInputMessage;
    if (!isRecord(uim)) return;
    const ctx = uim.userInputMessageContext;
    if (!isRecord(ctx)) return;
    const toolResults = ctx.toolResults;
    if (!Array.isArray(toolResults)) return;
    toolResults.forEach((tr, trIdx) => {
      if (!isRecord(tr)) return;
      if (tr.status === "error") return; // preserve error traces — never compress
      const content = tr.content;
      if (!Array.isArray(content)) return;
      content.forEach((part, partIdx) => {
        if (!isRecord(part)) return;
        if (typeof part.text !== "string" || part.text.length === 0) return;
        messages.push({
          role: "tool",
          content: part.text,
          [KIRO_TOOL_RESULT_PATH]: {
            scope,
            historyIndex,
            toolResultIndex: trIdx,
            contentIndex: partIdx,
          },
        });
      });
    });
  };

  history.forEach((entry, idx) => {
    if (!isRecord(entry)) return;
    collectFrom(entry, "history", idx);
  });
  if (currentMessage) collectFrom(currentMessage, "currentMessage", -1);

  if (messages.length === 0) {
    return {
      body,
      adapted: false,
      restore: (compressedBody) => compressedBody,
    };
  }

  return {
    body: { ...body, messages },
    adapted: true,
    restore(compressedBody) {
      // Build a path → rewritten text map from the synthesized tool messages.
      const rewrites = new Map<string, string>();
      if (Array.isArray(compressedBody.messages)) {
        for (const message of compressedBody.messages as MessageLike[]) {
          const path = message[KIRO_TOOL_RESULT_PATH];
          if (!path) continue;
          let nextText: string | null = null;
          if (typeof message.content === "string") {
            nextText = message.content;
          } else if (Array.isArray(message.content)) {
            const firstText = message.content.find(
              (part): part is { text: string } =>
                isRecord(part) && typeof (part as { text?: unknown }).text === "string"
            );
            if (firstText) nextText = firstText.text;
          }
          if (nextText === null) continue;
          rewrites.set(kiroPathKey(path), nextText);
        }
      }

      const nextState: Record<string, unknown> = { ...state };
      // Rebuild history with any rewritten tool-result text.
      if (history.length > 0) {
        nextState.history = history.map((entry, idx) => {
          if (!isRecord(entry)) return entry;
          return rewriteKiroEntry(entry, "history", idx, rewrites);
        });
      }
      if (currentMessage) {
        nextState.currentMessage = rewriteKiroEntry(currentMessage, "currentMessage", -1, rewrites);
      }

      const rest = { ...compressedBody };
      delete rest.messages;
      return { ...rest, conversationState: nextState };
    },
  };
}

function kiroPathKey(path: KiroToolResultPath): string {
  return `${path.scope}|${path.historyIndex}|${path.toolResultIndex}|${path.contentIndex}`;
}

function rewriteKiroEntry(
  entry: Record<string, unknown>,
  scope: "currentMessage" | "history",
  historyIndex: number,
  rewrites: Map<string, string>
): Record<string, unknown> {
  const uim = entry.userInputMessage;
  if (!isRecord(uim)) return entry;
  const ctx = uim.userInputMessageContext;
  if (!isRecord(ctx)) return entry;
  const toolResults = ctx.toolResults;
  if (!Array.isArray(toolResults)) return entry;

  let entryChanged = false;
  const nextToolResults = toolResults.map((tr, trIdx) => {
    if (!isRecord(tr)) return tr;
    const content = tr.content;
    if (!Array.isArray(content)) return tr;
    let trChanged = false;
    const nextContent = content.map((part, partIdx) => {
      if (!isRecord(part) || typeof part.text !== "string") return part;
      const key = kiroPathKey({
        scope,
        historyIndex,
        toolResultIndex: trIdx,
        contentIndex: partIdx,
      });
      const rewritten = rewrites.get(key);
      if (rewritten === undefined || rewritten === part.text) return part;
      trChanged = true;
      return { ...part, text: rewritten };
    });
    if (!trChanged) return tr;
    entryChanged = true;
    return { ...tr, content: nextContent };
  });

  if (!entryChanged) return entry;
  return {
    ...entry,
    userInputMessage: {
      ...uim,
      userInputMessageContext: { ...ctx, toolResults: nextToolResults },
    },
  };
}

function isGeminiToolError(value: Record<string, unknown>): boolean {
  return Object.hasOwn(value, "error") || value.status === "error" || value.is_error === true;
}

function isGeminiTextContainer(value: Record<string, unknown>): boolean {
  return (
    !isGeminiToolError(value) &&
    (value.type === undefined || value.type === "text" || value.type === "input_text")
  );
}

function isGeminiPlainToolText(text: string): boolean {
  if (!text.length || text.length > GEMINI_TOOL_RESULT_MAX_CHARS) return false;
  const trimmed = text.trim();
  const ending = GEMINI_JSON_CLOSERS[trimmed[0]];
  if (!ending || !trimmed.endsWith(ending)) return true;
  // Preserve large JSON-shaped values without allocating a parsed copy.
  if (trimmed.length > GEMINI_JSON_PARSE_MAX_CHARS) return false;
  try {
    JSON.parse(trimmed);
    return false;
  } catch {
    return true;
  }
}

function mapGeminiArray(items: unknown[], visit: (item: unknown) => unknown): unknown[] {
  let nextItems: unknown[] | undefined;
  items.forEach((item, index) => {
    const next = visit(item);
    if (next !== item) {
      nextItems ??= items.slice();
      nextItems[index] = next;
    }
  });
  return nextItems ?? items;
}

function mapGeminiToolResponse(
  value: unknown,
  visitText: (text: string) => string,
  depth = 0
): unknown {
  if (depth > GEMINI_TOOL_RESULT_MAX_DEPTH) return value;
  if (typeof value === "string") return visitText(value);
  const visit = (child: unknown) => mapGeminiToolResponse(child, visitText, depth + 1);
  if (Array.isArray(value)) return mapGeminiArray(value, visit);
  if (!isRecord(value) || !isGeminiTextContainer(value)) return value;

  let nextValue: Record<string, unknown> | undefined;
  for (const key of GEMINI_TOOL_RESULT_FIELDS) {
    if (!Object.hasOwn(value, key)) continue;
    const next = visit(value[key]);
    if (next !== value[key]) {
      nextValue ??= { ...value };
      nextValue[key] = next;
    }
  }
  return nextValue ?? value;
}

function mapGeminiResponsePart(part: unknown, visitText: (text: string) => string): unknown {
  if (!isRecord(part) || !Object.hasOwn(part, "functionResponse")) return part;
  const response = part.functionResponse;
  if (!isRecord(response) || !Object.hasOwn(response, "response") || isGeminiToolError(response)) {
    return part;
  }
  const next = mapGeminiToolResponse(response.response, visitText);
  return next === response.response
    ? part
    : { ...part, functionResponse: { ...response, response: next } };
}

function mapGeminiContents(contents: unknown[], visitText: (text: string) => string): unknown[] {
  return mapGeminiArray(contents, (content) => {
    if (!isRecord(content) || !Array.isArray(content.parts)) return content;
    const parts = mapGeminiArray(content.parts, (part) => mapGeminiResponsePart(part, visitText));
    return parts === content.parts ? content : { ...content, parts };
  });
}

/** RTK's view of native Gemini and Cloud Code tool results, with positions for lossless restore. */
export function adaptGeminiToolResultsForCompression(
  body: Record<string, unknown>
): CompressionBodyAdapter | null {
  const request =
    isRecord(body.request) && Array.isArray(body.request.contents) ? body.request : null;
  const contents = (request ?? body).contents;
  if (!Array.isArray(contents)) return null;

  const messages: MessageLike[] = [];
  let position = 0;
  mapGeminiContents(contents, (text) => {
    const index = position++;
    if (isGeminiPlainToolText(text)) {
      messages.push({ role: "tool", content: text, [GEMINI_TOOL_RESULT_INDEX]: index });
    }
    return text;
  });
  if (messages.length === 0) return null;

  return {
    body: { ...body, messages },
    adapted: true,
    restore(compressedBody) {
      const rewrites = new Map<number, string>();
      if (Array.isArray(compressedBody.messages)) {
        for (const message of compressedBody.messages as MessageLike[]) {
          const index = message[GEMINI_TOOL_RESULT_INDEX];
          if (index !== undefined && typeof message.content === "string") {
            rewrites.set(index, message.content);
          }
        }
      }
      let nextPosition = 0;
      const nextContents = mapGeminiContents(
        contents,
        (text) => rewrites.get(nextPosition++) ?? text
      );
      return request
        ? { ...body, request: { ...request, contents: nextContents } }
        : { ...body, contents: nextContents };
    },
  };
}
function indexCompressed(compressedBody: Record<string, unknown>) {
  const replacements = new Map<number, ResponsesItem[]>();
  const compressedMessagesByIndex = new Map<number, MessageLike>();
  const injectedMessages: MessageLike[] = [];
  const messages = Array.isArray(compressedBody.messages) ? compressedBody.messages : [];
  for (const message of messages as MessageLike[]) {
    const span = message[ROLLOVER_REPLACEMENT];
    if (span) {
      for (let i = span.start; i < span.start + span.count; i++)
        if (!replacements.has(i)) replacements.set(i, []);
      replacements.get(span.start)!.push(injectedMessageToResponsesItem(message));
    } else if (typeof message[COMPRESSION_INPUT_INDEX] === "number") {
      compressedMessagesByIndex.set(message[COMPRESSION_INPUT_INDEX], message);
    } else if (isRecord(message)) {
      injectedMessages.push(message);
    }
  }
  // Messages an engine injected have no source item (CCR prepends its protocol instruction).
  const injectedItems = injectedMessages.map(injectedMessageToResponsesItem);
  return { replacements, compressedMessagesByIndex, injectedItems };
}
