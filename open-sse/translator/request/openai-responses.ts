/**
 * Translator: OpenAI Responses API -> OpenAI Chat Completions
 *
 * Responses API uses: { input: [...], instructions: "..." }
 * Chat API uses: { messages: [...] }
 */
import { isOpenAIResponsesStoreEnabled } from "@/lib/providers/requestDefaults";
import { FORMATS } from "../formats.ts";
import { register } from "../registry.ts";
import { normalizeResponsesInputForChat } from "../../utils/responsesInputNormalization.ts";
import { extractReplayableResponsesReasoningText } from "../../services/reasoningInputPolicy.ts";
import {
  getRegisteredProviders,
  requiresPlainStringContent,
} from "../../config/providerRegistry.ts";
import { collectResponsesTools } from "./openai-responses/additionalTools.ts";
import {
  RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT,
  responsesInputItemType,
} from "./openai-responses/chatDroppedItems.ts";
import {
  collectFlatToolNames,
  flattenNamespaceToolName,
  resolveNamespacedToolChoiceName,
} from "./openai-responses/namespaceFlatten.ts";
import { mergeHistoricalToolIdentities } from "./openai-responses/historyToolIdentity.ts";
import { openaiToOpenAIResponsesRequest } from "./openai-responses/toResponses.ts";
import { coerceToolCallArguments } from "../helpers/toolArguments.ts";
import { chatStrictFrom } from "../helpers/toolStrict.ts";
import { foldMaxOutputTokensIntoMaxTokens } from "../helpers/outputLimitFields.ts";
import { stripInvalidSchemaConstructs } from "../helpers/schemaCoercion.ts";
import {
  JsonRecord,
  RESPONSES_STORE_MARKER,
  COPILOT_REASONING_SUMMARY_MARKER,
  WEB_SEARCH_TOOL_TYPES,
  X_SEARCH_TOOL_TYPES,
  TOOL_SEARCH_TOOL_TYPES,
  IMAGE_GENERATION_TOOL_TYPES,
  toRecord,
  toString,
  normalizeVerbosity,
  normalizeResponsesReasoningEffort,
  shouldRequestClaudeSummarizedThinking,
  unsupportedFeature,
} from "./openai-responses/helpers.ts";

// chat -> Responses direction extracted to a pure leaf; re-exported for external
// importers (tests). Host imports it back for registration below.
export { openaiToOpenAIResponsesRequest } from "./openai-responses/toResponses.ts";

// Codex sends the initial task to a new thread as an output without a matching call.
// A regular create_thread result (e.g. a thread ID) must still use normal tool pairing.
function isThreadHandoff(item: JsonRecord, name: string, output: string): boolean {
  if (toString(item.call_id).trim() || !output?.trim()) return false;
  if (name === "send_message_to_thread") return true;
  return (
    name === "create_thread" &&
    (item.namespace === "codex_app" || item.namespace === "codex_tui") &&
    output.trimStart().startsWith("<codex_delegation>") &&
    output.trimEnd().endsWith("</codex_delegation>")
  );
}

/**
 * #8459: Convert a tool output content-part array to a safe string for Chat Completions
 * tool content. Responses API tool outputs can contain `input_image` parts which have no
 * equivalent in Chat Completions `tool` messages — JSON.stringify would embed the raw
 * base64 as inert text. Instead, extract text parts and replace images with a placeholder.
 *
 * @param output - The tool output value (string, array of content parts, or other JSON)
 * @returns A plain string safe for Chat Completions `tool` message content.
 */
function toolOutputContentToString(output: unknown): string {
  if (typeof output === "string") return output;
  if (!Array.isArray(output)) return JSON.stringify(output);

  const parts: string[] = [];
  for (const item of output) {
    if (typeof item !== "object" || item === null) {
      parts.push(String(item));
      continue;
    }
    const rec = item as Record<string, unknown>;
    const type = typeof rec.type === "string" ? rec.type : "";
    if (type === "input_text" || type === "output_text") {
      const text = typeof rec.text === "string" ? rec.text : "";
      if (text) parts.push(text);
    } else if (type === "input_image") {
      parts.push("[Image omitted: not supported on Chat Completions tool results]");
    } else if (type === "input_file") {
      // A file part carries base64 or a URL; inlining it as JSON bloats the context.
      parts.push(`[File omitted: ${typeof rec.filename === "string" ? rec.filename : "file"}]`);
    } else {
      // Unknown part type — stringify as fallback
      try {
        parts.push(JSON.stringify(item));
      } catch {
        parts.push(String(item));
      }
    }
  }
  return parts.join("\n");
}

/**
 * #14111: lift `input_image` parts out of a Responses tool output as Chat
 * Completions `image_url` content parts, so a following multimodal user message
 * can carry them to the downstream model — the `tool` message itself is
 * text-only on Chat Completions, which is why the placeholder exists (#8459).
 */
// "original" is a Responses detail level, not a Chat Completions detail level.
function toChatImageDetail(detail: unknown): unknown {
  return detail === "original" ? "high" : detail;
}

function toolOutputImagesToChatParts(
  output: unknown,
  droppedImages: Set<unknown>,
  toolCallId: string
): JsonRecord[] {
  if (!Array.isArray(output)) return [];
  const images: JsonRecord[] = [];
  for (const item of output) {
    if (typeof item !== "object" || item === null) continue;
    const rec = item as Record<string, unknown>;
    if (rec.type !== "input_image") continue;
    const url = toString(rec.image_url);
    if (!url) continue;
    if (droppedImages.has(item)) {
      images.push({
        type: "text",
        text: `[Earlier tool output image omitted to bound request size (tool_call_id: ${toolCallId})]`,
      });
      continue;
    }
    const part: JsonRecord = { type: "image_url", image_url: { url } };
    if (rec.detail !== undefined) {
      (part.image_url as JsonRecord).detail = toChatImageDetail(rec.detail);
    }
    images.push(part);
  }
  return images;
}

/** Chat Completions cannot reference an uploaded file by id, so an input_image needs an image_url. */
function requireInputImageUrl(contentItem: JsonRecord): string {
  const url = toString(contentItem.image_url);
  if (url) return url;
  throw unsupportedFeature(
    "Unsupported Responses API feature: input_image without image_url (file_id is not supported on Chat Completions)"
  );
}

function positiveIntEnv(raw: string | undefined, fallback: number): number {
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

/** The `output` payload a Responses input item carries for a tool result, if it is one. */
function toolResultOutputOf(item: JsonRecord): unknown {
  const itemType = toString(item.type);
  if (itemType === "function_call_output" || itemType === "custom_tool_call_output") {
    return item.output;
  }
  const isToolRoleMessage = toString(item.role) === "tool" && (itemType === "message" || !itemType);
  return isToolRoleMessage ? item.content : undefined;
}

/** Every `input_image` part (with its URL byte length) across all tool outputs, oldest first. */
function collectToolOutputImages(inputItems: unknown[]): { part: unknown; bytes: number }[] {
  const images: { part: unknown; bytes: number }[] = [];
  for (const itemValue of inputItems) {
    const output = toolResultOutputOf(toRecord(itemValue));
    if (!Array.isArray(output)) continue;
    for (const part of output) {
      const rec = toRecord(part);
      if (rec.type !== "input_image") continue;
      const url = toString(rec.image_url);
      if (url) images.push({ part, bytes: url.length });
    }
  }
  return images;
}

/**
 * #18684: every turn re-sends all historical tool-output images, so a long session
 * grows the Chat request without bound until the upstream rejects the body. Keep the
 * newest images that fit the count and byte budget and return the older ones to omit.
 */
function selectDroppedToolOutputImages(inputItems: unknown[]): Set<unknown> {
  const maxCount = positiveIntEnv(process.env.OMNIROUTE_TOOL_OUTPUT_IMAGE_MAX_COUNT, 16);
  const maxBytes = positiveIntEnv(
    process.env.OMNIROUTE_TOOL_OUTPUT_IMAGE_MAX_BYTES,
    20 * 1024 * 1024
  );
  const images = collectToolOutputImages(inputItems);

  const dropped = new Set<unknown>();
  let kept = 0;
  let keptBytes = 0;
  let totalBytes = 0;
  for (let i = images.length - 1; i >= 0; i--) {
    const { part, bytes } = images[i];
    totalBytes += bytes;
    if (dropped.size === 0 && kept < maxCount && keptBytes + bytes <= maxBytes) {
      kept++;
      keptBytes += bytes;
    } else {
      dropped.add(part);
    }
  }
  if (dropped.size > 0) {
    console.warn(
      `TOOL_OUTPUT_IMAGE_CAP kept=${kept} dropped=${dropped.size} bytesBefore=${totalBytes} bytesAfter=${keptBytes}`
    );
  }
  return dropped;
}

/** A short log token: letters, digits and `_.:-` only, at most 64 characters. */
function toLogToken(value: unknown, fallback: string): string {
  const token = toString(value)
    .trim()
    .replace(/[^A-Za-z0-9_.:-]/g, "_")
    .slice(0, 64);
  return token || fallback;
}

/**
 * #23329: a tool output with no call_id can never be paired, and the orphan filter (#2893)
 * drops it. Report the drops once per request, with the count, so a silently missing
 * handoff or scheduled input is observable instead of a plain 200. Only the short
 * `source/name/namespace` tokens of the first few items are logged, never the output.
 */
function warnDroppedEmptyIdToolOutputs(dropped: string[]): void {
  if (dropped.length === 0) return;
  console.warn(
    `TOOL_OUTPUT_DROPPED reason=empty_call_id count=${dropped.length} items=${dropped.slice(0, 5).join(",")}`
  );
}

function appendReasoningContent(current: unknown, next: string): string {
  const existing = typeof current === "string" ? current : "";
  return existing ? `${existing}\n\n${next}` : next;
}

function normalizeRoleBasedToolCalls(toolCalls: unknown): JsonRecord[] {
  if (!Array.isArray(toolCalls)) return [];

  return (
    toolCalls
      .map((toolCallValue) => {
        const toolCall = toRecord(toolCallValue);
        const fn = toRecord(toolCall.function);
        const name = toString(fn.name).trim();
        const id = toString(toolCall.id).trim();
        if (!name || !id) return null;
        return {
          id,
          type: "function",
          function: {
            name,
            arguments: coerceToolCallArguments(fn.arguments),
          },
        };
      })
      // The mapped element is the tool-call object or null, which is NOT a
      // Record<string, unknown> as far as the predicate rule is concerned (TS2677:
      // the predicate type must be assignable to the parameter type). Narrow by the
      // element's own type; the literal satisfies JsonRecord at the return.
      .filter((toolCall): toolCall is NonNullable<typeof toolCall> => toolCall !== null)
  );
}

/**
 * #18679: client tool schemas reach the Chat upstream as-is, including the invalid
 * constructs that deep-truncating harnesses emit (`"enum": "[MaxDepth]"`, index-keyed
 * objects where an array is required). Strict OpenAI-compatible validators reject them
 * before inference (Ollama Cloud: `cannot unmarshal string into ... ToolProperty.enum`).
 * Run every emitted `function.parameters` through the same sanitizer the Claude path uses.
 */
function sanitizeChatToolParameters(tools: unknown[]): unknown[] {
  return tools.map((toolValue) => {
    const tool = toRecord(toolValue);
    const fn = toRecord(tool.function);
    if (fn.parameters === undefined) return toolValue;
    return {
      ...tool,
      function: { ...fn, parameters: stripInvalidSchemaConstructs(fn.parameters) },
    };
  });
}

/**
 * Convert OpenAI Responses API request to OpenAI Chat Completions format
 */
export function openaiResponsesToOpenAIRequest(
  model: unknown,
  body: unknown,
  stream: unknown,
  credentials: unknown
): unknown {
  void stream;
  const collapseToPlainString = requiresPlainStringContent(extractProviderHint(model));

  const root = toRecord(body);
  if (root.input === undefined) return body;
  const credentialRecord = toRecord(credentials);
  const storeEnabled = isOpenAIResponsesStoreEnabled(credentialRecord.providerSpecificData);
  const preserveReasoningContent = credentialRecord._preserveReasoningContent === true;
  const rawInputItems = normalizeResponsesInputForChat(root.input);

  // Tools may be declared at the Responses top level or in one or more
  // `additional_tools` input items. Normalize both forms before validation/conversion so
  // every downgraded provider receives the same available tool set.
  const tools = collectResponsesTools(root.tools, rawInputItems);
  const flatToolNames = collectFlatToolNames(tools);
  if (tools.length > 0) {
    for (const toolValue of tools) {
      const tool = toRecord(toolValue);
      const toolType = toString(tool.type);
      // Allow: function tools, tools already in Chat format (have .function property), CLI subagent tools,
      // namespace tools (MCP tool groups used by Codex/OpenAI Responses API), and web_search server tools
      // (Anthropic versioned: web_search_20250305, web_search_20250101, etc. — or plain web_search).
      // tool_search is a Responses API built-in sent by newer Codex clients; silently skip it here
      // (it will be filtered out during tools conversion below). x_search (#8964) same pattern.
      if (
        toolType &&
        toolType !== "function" &&
        toolType !== "custom" &&
        toolType !== "command" &&
        toolType !== "namespace" &&
        toolType !== "local_shell" &&
        !WEB_SEARCH_TOOL_TYPES.test(toolType) &&
        !X_SEARCH_TOOL_TYPES.test(toolType) &&
        !TOOL_SEARCH_TOOL_TYPES.test(toolType) &&
        !IMAGE_GENERATION_TOOL_TYPES.test(toolType) &&
        !tool.function
      ) {
        throw unsupportedFeature(
          `Unsupported Responses API feature: ${toolType} tool type is not supported by omniroute`
        );
      }
    }
  }

  // A stored prompt template (an object with an `id`) carries instructions, so dropping it would
  // change the answer with no error. Chat Completions has no equivalent: refuse it. Any other
  // `prompt` is not a stored prompt reference (clients send a string or a list): it is deleted below.
  if (root.prompt != null && typeof root.prompt === "object" && !Array.isArray(root.prompt)) {
    if ((root.prompt as JsonRecord).id != null)
      throw unsupportedFeature(
        "Unsupported Responses API feature: prompt (a stored prompt template cannot be represented in Chat Completions)"
      );
  }

  const result: JsonRecord = { ...root };

  // Chat Completions has no max_output_tokens. The main path converts it in
  // sanitizeChatRequestBody, but the direct translateRequest callers (translator route, GLM
  // executor, tool-loop follow-up) do not, and the next hop (for example Claude) read max_tokens.
  foldMaxOutputTokensIntoMaxTokens(result);

  // Request-scoped response-side identity for Responses namespace child tools.
  // The Chat wire `tool.function.name` is the namespace-qualified name (#8295:
  // folding the namespace in makes cross-namespace leaf collisions structurally
  // impossible), and the original `{namespace, name}` pair is retained in this
  // side-band map so the response translator can emit codex-compatible
  // `namespace` + `name` fields without reparsing the wire name.
  const namespaceToolIdentityMap = new Map<string, { namespace: string; name: string }>();

  // #7533: `verbosity` and `prompt_cache_key` are GPT-5/OpenAI-only Chat Completions
  // parameters. A strict-protocol non-OpenAI upstream (NVIDIA confirmed by the reporter;
  // likely also GLM/Kimi/Deepseek direct endpoints) 400s on unrecognized top-level
  // parameters, so they must only survive the downgrade when the destination really is
  // an OpenAI-operated endpoint.
  //
  // Allowlist, NOT a denylist: over-stripping costs a cache hit, over-preserving costs a
  // hard 400. `codex` is in the list because it IS an OpenAI upstream
  // (chatgpt.com/backend-api/codex) and is precisely the destination #517 needed
  // `prompt_cache_key` preserved for — /v1/responses runs every request through this
  // downgrade (handleResponsesCore -> convertResponsesApiFormat) regardless of provider,
  // so gating on "openai" alone silently re-broke Codex prompt caching. Other
  // OpenAI-compatible passthroughs (e.g. Azure OpenAI) are deliberately NOT assumed in —
  // add them only with evidence that the endpoint accepts these fields.
  const OPENAI_PARAM_DESTINATIONS = new Set(["openai", "codex"]);
  const isOpenAIDestination = OPENAI_PARAM_DESTINATIONS.has(toString(credentialRecord.provider));

  // GPT-5 verbosity: Responses `text.verbosity` → Chat Completions top-level `verbosity`.
  // Chat has no `text` wrapper, so carry the level across and drop the Responses-only
  // `text` object (a strict Chat endpoint 400s on unknown fields).
  const responsesVerbosity = normalizeVerbosity(toRecord(result.text).verbosity);
  if (responsesVerbosity && isOpenAIDestination) result.verbosity = responsesVerbosity;
  const responsesTextFormat = toRecord(toRecord(result.text).format);
  if (responsesTextFormat.type === "json_schema" && responsesTextFormat.schema !== undefined) {
    const jsonSchema: JsonRecord = {
      name: toString(responsesTextFormat.name, "response"),
      schema: responsesTextFormat.schema,
    };
    if (responsesTextFormat.description !== undefined) {
      jsonSchema.description = responsesTextFormat.description;
    }
    if (responsesTextFormat.strict !== undefined) jsonSchema.strict = responsesTextFormat.strict;
    result.response_format = { type: "json_schema", json_schema: jsonSchema };
  } else if (responsesTextFormat.type === "json_object") {
    result.response_format = { type: "json_object" };
  }
  delete result.text;

  // background: true requests a deferred Responses API run (the upstream
  // returns 202 with response_id and the client polls GET /responses/<id>).
  // OmniRoute is a forward proxy that streams responses synchronously —
  // implementing the queue/poll contract would require persistence and a
  // separate retrieval surface. Degrade: log a marker when true was
  // actually requested (operators can observe clients that should be
  // reconfigured) and strip the flag. Clients that set background=true
  // opportunistically (Capy Captain Pro, Codex agents) work unchanged.
  // Clients that strictly require the async contract still observe a
  // completed response on the first poll and can adapt.
  if (result.background === true) {
    const providerStr = toString(credentialRecord.provider);
    const modelStr = toString(model);
    console.warn(
      `BACKGROUND_DEGRADE provider=${providerStr || "unknown"} model=${modelStr || "unknown"}`
    );
  }
  if (result.background !== undefined) {
    delete result.background;
  }
  const messages: JsonRecord[] = [];
  result.messages = messages;

  // #23329: empty-call_id tool outputs that the orphan filter (#2893) will drop, kept as
  // `source/name/namespace` log tokens and reported once, after that filter.
  const droppedEmptyIdToolOutputs: string[] = [];
  const noteDroppedEmptyIdToolOutput = (source: string, item: JsonRecord): void => {
    droppedEmptyIdToolOutputs.push(
      `${source}/${toLogToken(item.name, "unknown")}/${toLogToken(item.namespace, "none")}`
    );
  };

  // Convert instructions to system message
  if (typeof root.instructions === "string" && root.instructions.length > 0) {
    messages.push({ role: "system", content: root.instructions });
  }

  // Group items by conversation turn
  let currentAssistantMsg: JsonRecord | null = null;
  let pendingToolResults: JsonRecord[] = [];
  let pendingReasoningContent = "";
  let configurationUpdateEffort = "";
  // Call ids still waiting for their output, oldest first. Some clients send a
  // `*_output` item without `call_id`; pair it with the oldest pending call so the real
  // tool output reaches the model instead of an empty synthetic result.
  const pendingCallIds: string[] = [];
  const claimToolCallId = (rawCallId: unknown): string => {
    const callId = toString(rawCallId);
    if (!callId.trim()) return pendingCallIds.shift() ?? callId;
    const index = pendingCallIds.indexOf(callId);
    if (index !== -1) pendingCallIds.splice(index, 1);
    return callId;
  };

  // Upstream providers reject messages:[] with "400: at least one message is required".
  // When the client sends input:[] (empty), inject a placeholder user message — mirrors
  // upstream 9router#419 (and the existing empty-string handling elsewhere in this file).
  const inputItems: unknown[] =
    rawInputItems.length === 0
      ? [{ type: "message", role: "user", content: [{ type: "input_text", text: "..." }] }]
      : rawInputItems;
  const droppedToolImages = selectDroppedToolOutputImages(inputItems);
  for (const itemValue of inputItems) {
    const item = toRecord(itemValue);

    // Determine item type - Droid CLI sends role-based items without 'type' field
    // Fallback: if no type but has role property, treat as message
    const itemType = responsesInputItemType(item);

    if (itemType === "message") {
      const role = toString(item.role) === "agent_message" ? "assistant" : toString(item.role);

      if (role !== "assistant") {
        if (currentAssistantMsg) {
          messages.push(currentAssistantMsg);
          currentAssistantMsg = null;
        }
        if (pendingReasoningContent) {
          messages.push({
            role: "assistant",
            content: null,
            reasoning_content: pendingReasoningContent,
          });
          pendingReasoningContent = "";
        }
      }

      // Flush pending tool results before the next explicit message boundary.
      if (pendingToolResults.length > 0) {
        for (const toolResult of pendingToolResults) {
          messages.push(toolResult);
        }
        pendingToolResults = [];
      }

      if (toString(item.role) === "tool") {
        const toolCallId = claimToolCallId(item.tool_call_id);
        if (!toolCallId.trim()) noteDroppedEmptyIdToolOutput("tool_message", item);
        messages.push({
          role: "tool",
          tool_call_id: toolCallId,
          content: toolOutputContentToString(item.content),
        });
        const roleToolImages = toolOutputImagesToChatParts(
          item.content,
          droppedToolImages,
          toolCallId
        );
        if (roleToolImages.length > 0) {
          messages.push({ role: "user", content: roleToolImages });
        }
        continue;
      }

      // Convert content: input_text -> text, output_text -> text
      const content = Array.isArray(item.content)
        ? item.content.map((contentValue) => {
            const contentItem = toRecord(contentValue);
            if (contentItem.type === "input_text") {
              return { type: "text", text: toString(contentItem.text) };
            }
            if (contentItem.type === "output_text") {
              return { type: "text", text: toString(contentItem.text) };
            }
            if (contentItem.type === "refusal") {
              return { type: "text", text: toString(contentItem.refusal) };
            }
            if (contentItem.type === "input_image") {
              const imgResult: JsonRecord = {
                type: "image_url",
                image_url: { url: requireInputImageUrl(contentItem) },
              };
              if (contentItem.detail !== undefined) {
                (imgResult.image_url as JsonRecord).detail = toChatImageDetail(contentItem.detail);
              }
              return imgResult;
            }
            if (contentItem.type === "input_file") {
              const fileObj: JsonRecord = {};
              if (contentItem.file_data !== undefined) fileObj.file_data = contentItem.file_data;
              if (contentItem.file_id !== undefined) fileObj.file_id = contentItem.file_id;
              if (contentItem.file_url !== undefined) fileObj.file_url = contentItem.file_url;
              if (contentItem.filename !== undefined) fileObj.filename = contentItem.filename;
              return { type: "file", file: fileObj };
            }
            return contentValue;
          })
        : item.content;

      if (role === "assistant") {
        const roleBasedToolCalls = normalizeRoleBasedToolCalls(item.tool_calls);
        if (roleBasedToolCalls.length > 0) {
          if (currentAssistantMsg) {
            messages.push(currentAssistantMsg);
          }
          for (const toolCall of roleBasedToolCalls) pendingCallIds.push(toString(toolCall.id));
          currentAssistantMsg = {
            role,
            content,
            tool_calls: roleBasedToolCalls,
          };
        } else if (!currentAssistantMsg) {
          currentAssistantMsg = { role, content };
        } else if (currentAssistantMsg.content == null && content != null) {
          currentAssistantMsg.content = content;
        } else if (content != null) {
          const existingContent = currentAssistantMsg.content;
          currentAssistantMsg.content = [
            ...(Array.isArray(existingContent) ? existingContent : [existingContent]),
            ...(Array.isArray(content) ? content : [content]),
          ];
        }
        if (pendingReasoningContent) {
          currentAssistantMsg.reasoning_content = appendReasoningContent(
            currentAssistantMsg.reasoning_content,
            pendingReasoningContent
          );
          pendingReasoningContent = "";
        }
        continue;
      }

      messages.push({ role, content });
      continue;
    }

    if (itemType === "function_call") {
      // Skip tool calls with empty names to avoid infinite placeholder_tool loops
      const leafName = toString(item.name).trim();
      const fnName = leafName
        ? flattenNamespaceToolName(toString(item.namespace), leafName, flatToolNames)
        : "";
      if (!fnName) {
        continue;
      }
      // #2893: Skip tool calls with an empty call_id — they can never be matched
      // to their function_call_output, so the upstream rejects the orphaned tool
      // result with "Messages with role 'tool' must be a response to a preceding
      // message with 'tool_calls'". Dropping the unmatched pair avoids the 400.
      if (!toString(item.call_id).trim()) {
        continue;
      }

      // Start or append assistant message with tool_calls
      if (!currentAssistantMsg) {
        currentAssistantMsg = {
          role: "assistant",
          content: null,
          tool_calls: [],
        };
        if (pendingReasoningContent) {
          currentAssistantMsg.reasoning_content = pendingReasoningContent;
          pendingReasoningContent = "";
        }
      }

      const toolCalls = Array.isArray(currentAssistantMsg.tool_calls)
        ? currentAssistantMsg.tool_calls
        : [];
      toolCalls.push({
        id: toString(item.call_id),
        type: "function",
        function: {
          name: fnName,
          // Codex replays raw streamed args verbatim; partial fragments / freeform
          // text must become valid JSON or strict Chat upstreams 400 the request.
          arguments: coerceToolCallArguments(item.arguments),
        },
      });
      currentAssistantMsg.tool_calls = toolCalls;
      pendingCallIds.push(toString(item.call_id));
      continue;
    }

    if (itemType === "function_call_output") {
      // Flush assistant message first if present
      if (currentAssistantMsg) {
        messages.push(currentAssistantMsg);
        currentAssistantMsg = null;
      }

      // Flush pending tool results first
      if (pendingToolResults.length > 0) {
        for (const toolResult of pendingToolResults) {
          messages.push(toolResult);
        }
        pendingToolResults = [];
      }

      // Add tool result immediately
      const outputText = toolOutputContentToString(item.output);
      const itemName = toString(item.name).trim();
      // #23329: handle standalone handoffs before claimToolCallId can assign them
      // to an unrelated pending call or the empty-id guard can discard them.
      if (isThreadHandoff(item, itemName, outputText)) {
        messages.push({
          role: "user",
          content: `[Cross-thread handoff (${itemName})]\n${outputText}`,
        });
        const handoffImages = toolOutputImagesToChatParts(item.output, droppedToolImages, itemName);
        if (handoffImages.length > 0) {
          messages.push({ role: "user", content: handoffImages });
        }
        continue;
      }
      const itemNamespace = toString(item.namespace).trim();
      const isScheduledInput =
        !toString(item.call_id).trim() &&
        itemNamespace === "agent" &&
        itemName === "automation_run";
      // #23329: a null output is no input at all, but it serializes to the text "null". Drop
      // it here, before claimToolCallId, so it never becomes the output of a pending call.
      if (isScheduledInput && item.output === null) {
        noteDroppedEmptyIdToolOutput("function_call_output", item);
        continue;
      }
      if (isScheduledInput && (outputText ?? "").trim()) {
        // #23329: Codex scheduled-task runs record their input as a standalone
        // `function_call_output` in the `agent` namespace named `automation_run`, also
        // with no `call_id` and no matching `function_call`. Preserve it as labelled
        // user context like the Dot handoff above, instead of dropping it as an
        // unpaired empty-id output.
        messages.push({
          role: "user",
          content: `[Scheduled input (${itemName})]\n${outputText}`,
        });
        const scheduledImages = toolOutputImagesToChatParts(
          item.output,
          droppedToolImages,
          itemName
        );
        if (scheduledImages.length > 0) {
          messages.push({ role: "user", content: scheduledImages });
        }
        continue;
      }
      const toolCallId = claimToolCallId(item.call_id);
      if (!toolCallId.trim()) noteDroppedEmptyIdToolOutput("function_call_output", item);
      messages.push({
        role: "tool",
        tool_call_id: toolCallId,
        content: outputText,
      });
      // #14111: Chat Completions `tool` content is text-only, so a following
      // multimodal user message carries the output's images to vision models.
      const toolImages = toolOutputImagesToChatParts(item.output, droppedToolImages, toolCallId);
      if (toolImages.length > 0) {
        messages.push({ role: "user", content: toolImages });
      }
      continue;
    }

    if (itemType === "custom_tool_call") {
      // Codex custom tool call (e.g. apply_patch): `input` is a raw string, not JSON
      // arguments. Map it onto the assistant tool_calls list as a function call whose
      // arguments wrap the raw string as { input }, matching the { input: string }
      // schema the request-side tools normalization advertises for custom tools.
      const leafName = toString(item.name).trim();
      const fnName = leafName
        ? flattenNamespaceToolName(toString(item.namespace), leafName, flatToolNames)
        : "";
      if (!fnName) {
        continue;
      }
      // Same as function_call (#2893): a call with a blank call_id can never be paired with its
      // output, so skip it instead of re-pairing it later with a made-up id and an empty result.
      if (!toString(item.call_id).trim()) {
        continue;
      }
      if (!currentAssistantMsg) {
        currentAssistantMsg = {
          role: "assistant",
          content: null,
          tool_calls: [],
        };
        if (pendingReasoningContent) {
          currentAssistantMsg.reasoning_content = pendingReasoningContent;
          pendingReasoningContent = "";
        }
      }
      const toolCalls = Array.isArray(currentAssistantMsg.tool_calls)
        ? currentAssistantMsg.tool_calls
        : [];
      toolCalls.push({
        id: toString(item.call_id),
        type: "function",
        function: {
          name: fnName,
          arguments: JSON.stringify({ input: item.input }),
        },
      });
      currentAssistantMsg.tool_calls = toolCalls;
      pendingCallIds.push(toString(item.call_id));
      continue;
    }

    if (itemType === "custom_tool_call_output") {
      // Result of a custom tool call — translate the same way as function_call_output.
      if (currentAssistantMsg) {
        messages.push(currentAssistantMsg);
        currentAssistantMsg = null;
      }
      if (pendingToolResults.length > 0) {
        for (const toolResult of pendingToolResults) {
          messages.push(toolResult);
        }
        pendingToolResults = [];
      }
      // Unwrap JSON-wrapped output {"output":"...","metadata":{...}} → plain string.
      // #8459: handle content-part arrays that may contain input_image without
      // stringifying raw base64 as text.
      const rawOut = toolOutputContentToString(item.output);
      let toolContent = rawOut;
      try {
        const parsed = JSON.parse(rawOut);
        if (parsed && typeof parsed.output === "string") toolContent = parsed.output;
      } catch {
        // Not JSON — keep the raw output as the tool content.
      }
      const toolCallId = claimToolCallId(item.call_id);
      if (!toolCallId.trim()) noteDroppedEmptyIdToolOutput("custom_tool_call_output", item);
      messages.push({
        role: "tool",
        tool_call_id: toolCallId,
        content: toolContent,
      });
      const customToolImages = toolOutputImagesToChatParts(
        item.output,
        droppedToolImages,
        toolCallId
      );
      if (customToolImages.length > 0) {
        messages.push({ role: "user", content: customToolImages });
      }
      continue;
    }

    if (itemType === "reasoning") {
      // Only genuine plaintext reasoning can cross into Chat reasoning_content.
      // Opaque encrypted state and its display summary have no Chat replay form,
      // so opaque-only items are dropped while mixed items replay their plaintext.
      if (preserveReasoningContent) {
        const reasoning = extractReplayableResponsesReasoningText(item);
        if (reasoning) {
          if (currentAssistantMsg) {
            currentAssistantMsg.reasoning_content = appendReasoningContent(
              currentAssistantMsg.reasoning_content,
              reasoning
            );
          } else {
            pendingReasoningContent = appendReasoningContent(pendingReasoningContent, reasoning);
          }
        }
      }
      continue;
    }

    // GPT-6 clients change the reasoning effort mid-conversation with a `configuration_update`
    // item so the request-level effort (and the prompt cache) stays fixed. Chat Completions
    // has no per-message effort: no message is emitted, the latest effort wins (applied below).
    if (itemType === "configuration_update") {
      const updateEffort = toString(toRecord(item.reasoning).effort);
      if (updateEffort) configurationUpdateEffort = updateEffort;
      continue;
    }

    // Codex's client-executed tool-discovery items (#24121). The request side downgrades a
    // declared `tool_search` tool onto a Chat function, so a replayed call must become a
    // real assistant tool call and its result a real tool message. Dropping them (the old
    // behavior) erased the discovery from history so the model re-issued tool_search every
    // turn; an unhandled `tool_search_output` (the vendored bridge's result type) threw
    // unsupportedFeature and failed the whole follow-up turn.
    if (itemType === "tool_search_call") {
      // Same pairing rule as function_call (#2893): a call with a blank call_id can never
      // be matched to its result, so skip it instead of feeding the upstream an orphan.
      const searchCallId = toString(item.call_id ?? item.id).trim();
      if (!searchCallId) continue;
      if (!currentAssistantMsg) {
        currentAssistantMsg = {
          role: "assistant",
          content: null,
          tool_calls: [],
        };
        if (pendingReasoningContent) {
          currentAssistantMsg.reasoning_content = pendingReasoningContent;
          pendingReasoningContent = "";
        }
      }
      const searchToolCalls = Array.isArray(currentAssistantMsg.tool_calls)
        ? currentAssistantMsg.tool_calls
        : [];
      // Codex replays the arguments as a JSON object ({query, limit}); Chat needs strings.
      searchToolCalls.push({
        id: searchCallId,
        type: "function",
        function: {
          name: "tool_search",
          arguments: coerceToolCallArguments(item.arguments),
        },
      });
      currentAssistantMsg.tool_calls = searchToolCalls;
      pendingCallIds.push(searchCallId);
      continue;
    }

    if (itemType === "tool_search_result" || itemType === "tool_search_output") {
      const searchResultId = claimToolCallId(item.call_id);
      // An orphan result (no call_id, no pending call) is metadata-only: keep dropping it
      // like the old skip did instead of feeding the upstream a tool message with an
      // empty call id (#2893).
      if (!searchResultId.trim()) continue;
      if (currentAssistantMsg) {
        messages.push(currentAssistantMsg);
        currentAssistantMsg = null;
      }
      if (pendingToolResults.length > 0) {
        for (const toolResult of pendingToolResults) {
          messages.push(toolResult);
        }
        pendingToolResults = [];
      }
      messages.push({
        role: "tool",
        tool_call_id: searchResultId,
        content: toolSearchResultContent(item, flatToolNames),
      });
      continue;
    }

    // Items with no Chat message form (RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT, which the final
    // input token gate reads too). web_search_call is emitted by OmniRoute's web-search fallback
    // alongside function_call_output, which already carries the result for Chat Completions.
    // image_generation_call is the image the model made on an earlier turn (a base64 result the
    // client replays). Replayed metadata has no lossless Chat representation and must not fail a
    // follow-up turn. additional_tools was already consumed by collectResponsesTools() and
    // configuration_update above. Other unrepresentable types (item_reference, mcp_call,
    // computer_call_output) still throw: dropping them loses input.
    if (RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT.has(itemType)) {
      continue;
    }

    // Defense in depth for Responses/subagent fallback: agent_message is
    // Responses-only. Normalization should already have rewritten or dropped it;
    // never throw a 5xx-looking unsupported-feature error if a shape slips through.
    if (itemType === "agent_message" || toString(item.role) === "agent_message") {
      continue;
    }

    throw unsupportedFeature(
      `Unsupported Responses API feature: input item type '${itemType || "missing"}' cannot be represented in Chat Completions`
    );
  }

  // Flush remainder
  if (currentAssistantMsg) {
    messages.push(currentAssistantMsg);
  }
  if (pendingReasoningContent) {
    messages.push({
      role: "assistant",
      content: null,
      reasoning_content: pendingReasoningContent,
    });
  }
  if (pendingToolResults.length > 0) {
    for (const toolResult of pendingToolResults) {
      messages.push(toolResult);
    }
  }

  // Convert tools format
  if (tools.length > 0) {
    result.tools = tools
      .filter((toolValue) => {
        const tool = toRecord(toolValue);
        const toolType = toString(tool.type);
        // image_generation (#2950) is a Responses API server-side hosted tool with no
        // Chat Completions equivalent; drop it silently. tool_search (#2766) used to be
        // dropped here too, but it is a CLIENT-executed tool (Codex sends it with
        // `execution: "client"`) — see the flatMap branch below (#7532) for why it is
        // now mapped onto a Chat function tool instead of discarded.
        return !IMAGE_GENERATION_TOOL_TYPES.test(toolType);
      })
      .flatMap((toolValue) => {
        const tool = toRecord(toolValue);
        if (tool.function) return toolValue;
        const toolType = toString(tool.type);
        // MCP tool groups: Codex/OpenAI Responses clients declare each MCP server as a
        // `namespace` tool — { type:"namespace", name, tools:[{name, description, parameters}] }.
        // Non-Codex backends (Kiro/Claude) have no `namespace` type, so flatten each sub-tool
        // into a standalone Chat function (#1534). Without this the whole group collapsed into
        // one empty-schema function named `mcp__<server>__` and every MCP call failed with
        // `unsupported call: mcp__<server>__`.
        if (toolType === "namespace") {
          const nsName = toString(tool.name);
          const subTools = Array.isArray(tool.tools) ? tool.tools : [];
          return subTools
            .map((subValue) => toRecord(subValue))
            .filter((sub) => toString(sub.name))
            .map((sub) => {
              const leaf = toString(sub.name);
              // #8295: fold the namespace into the wire name so two namespaces
              // sharing a leaf (e.g. two MCP servers both exposing `_search`)
              // never collide into duplicate Chat tool names. Stamp the
              // identity for the response-side seam keyed on that qualified
              // wire name — qualified names cannot collide across namespaces,
              // so there is no ambiguity to detect/drop here anymore.
              const wireName = flattenNamespaceToolName(nsName, leaf, flatToolNames);
              if (nsName && leaf) {
                namespaceToolIdentityMap.set(wireName, { namespace: nsName, name: leaf });
              }
              return {
                type: "function",
                function: {
                  name: wireName,
                  description: toString(sub.description),
                  parameters:
                    toString(sub.type) === "custom"
                      ? {
                          type: "object",
                          properties: { input: { type: "string" } },
                          required: ["input"],
                          additionalProperties: false,
                        }
                      : (sub.parameters ??
                        sub.input_schema ?? {
                          type: "object",
                          properties: {},
                        }),
                  ...chatStrictFrom(sub),
                },
              };
            });
        }
        // tool_search (#2766) is a Responses API built-in Codex sends with
        // `execution: "client"` — the CLIENT (Codex CLI) resolves the call locally,
        // regardless of whether the wire format is Responses `{type:"tool_search"}` or
        // Chat `{type:"function"}`. Dropping it silently (as before) hid the tool from
        // the model entirely and broke Codex's lazy/deferred tool-loading protocol for
        // any provider downgraded to Chat Completions (#7532). Map it onto a normal
        // Chat function tool instead, mirroring the local_shell -> shell pattern below.
        if (TOOL_SEARCH_TOOL_TYPES.test(toolType)) {
          return {
            type: "function",
            function: {
              name: toString(tool.name) || "tool_search",
              description:
                toString(tool.description) || "Search for additional deferred tools by query.",
              parameters: tool.parameters ?? {
                type: "object",
                properties: {
                  query: {
                    type: "string",
                    description: "Natural-language or keyword query over available tools.",
                  },
                },
                required: ["query"],
              },
            },
          };
        }
        // Pass web_search server tools through with their original type (versioned or plain).
        // These have no Chat Completions equivalent; preserve as-is so upstreams that understand
        // Anthropic-style web_search_YYYYMMDD naming receive the exact name they expect.
        if (WEB_SEARCH_TOOL_TYPES.test(toolType)) {
          return toolValue;
        }
        if (X_SEARCH_TOOL_TYPES.test(toolType)) {
          return [];
        }
        // local_shell is a Responses API built-in (Codex CLI injects it for shell
        // execution). Non-OpenAI upstreams (Kiro/Claude) have no local_shell type,
        // so map it to a regular "shell" function tool. The response translator
        // already emits these as function_call, which Codex maps back to a shell call.
        if (toolType === "local_shell") {
          return {
            type: "function",
            function: {
              name: "shell",
              description: "Run a shell command and return its output.",
              parameters: {
                type: "object",
                properties: {
                  command: {
                    type: "array",
                    items: { type: "string" },
                    description: "Command and arguments to execute.",
                  },
                  workdir: { type: "string", description: "Working directory." },
                  timeout_ms: { type: "number", description: "Timeout in milliseconds." },
                },
                required: ["command"],
              },
            },
          };
        }
        // Responses API "hosted" tools (e.g. Codex's request_user_input,
        // { type: "request_user_input" }) carry no explicit `name` and cannot be
        // represented as a Chat Completions function declaration. Emitting them with
        // an empty name produces an anonymous functionDeclaration that downstream
        // providers such as Gemini reject with a 400 ("Invalid function name").
        // Skip any tool without a non-empty string name; named tools are unaffected.
        const name = tool.name;
        if (typeof name !== "string" || name.trim() === "") return [];

        // Custom/freeform tools (e.g. Codex apply_patch with type:"custom" and a grammar
        // format) carry no `parameters` field. Converting them to an empty function schema
        // makes downstream models invoke them with {}, but the Codex runtime expects
        // { input: string }. Normalize all custom tools to a well-defined { input: string }
        // schema so the model produces valid arguments. (#1007)
        if (toolType === "custom") {
          return {
            type: "function",
            function: {
              name: toString(tool.name),
              description: toString(tool.description),
              parameters: {
                type: "object",
                properties: {
                  input: { type: "string" },
                },
                required: ["input"],
                additionalProperties: false,
              },
              ...chatStrictFrom(tool),
            },
          };
        }
        return {
          type: "function",
          function: {
            name,
            description: toString(tool.description),
            parameters: tool.parameters,
            ...chatStrictFrom(tool),
          },
        };
      });
    result.tools = sanitizeChatToolParameters(result.tools as unknown[]);
  }

  // Filter orphaned tool results (no matching tool_call in assistant messages)
  const allToolCallIds = new Set<string>();
  for (const m of messages) {
    const rec = toRecord(m);
    if (Array.isArray(rec.tool_calls)) {
      for (const tc of rec.tool_calls as { id?: string }[]) {
        if (tc.id) allToolCallIds.add(String(tc.id));
      }
    }
  }
  result.messages = messages.flatMap((m) => {
    const rec = toRecord(m);
    if (rec.role !== "tool") return [m];
    const toolCallId = String(rec.tool_call_id ?? "");
    if (allToolCallIds.has(toolCallId)) return [m];
    // #2893: a tool result without a matching tool_call is never sent as `role:"tool"`
    // (strict upstreams 400). An empty/missing id can never be attributed — drop it.
    if (!toolCallId.trim()) return [];
    // Stateless continuations (`previous_response_id` + only `*_output` items) carry
    // the output of a call that lives in the previous server-side response. Keep it as
    // labelled user context (same label the Claude reconciliation uses) instead of
    // dropping it silently, which made the model re-run the tool.
    return [
      { role: "user", content: `[Unpaired tool result ${toolCallId}]\n${toString(rec.content)}` },
    ];
  });
  warnDroppedEmptyIdToolOutputs(droppedEmptyIdToolOutputs);

  // Upstream providers reject messages:[] (see the empty-input placeholder above). Skipped
  // replay items or dropped tool results can still leave nothing: keep the same placeholder.
  if (Array.isArray(result.messages) && result.messages.length === 0) {
    result.messages = [{ role: "user", content: "..." }];
  }

  // Translate tool_choice object format: Responses {type,name} → Chat {type,function:{name}}
  if (
    result.tool_choice &&
    typeof result.tool_choice === "object" &&
    !Array.isArray(result.tool_choice)
  ) {
    const tc = toRecord(result.tool_choice);
    const tcType = toString(tc.type);
    // A forced `{ name, namespace }` targets a child of a flattened namespace tool;
    // resolve it to the declared wire name (`ns__leaf`) instead of the bare leaf.
    const chatToolNames = new Set(
      (Array.isArray(result.tools) ? result.tools : [])
        .map((toolValue) => toString(toRecord(toRecord(toolValue).function).name))
        .filter(Boolean)
    );
    const forcedName = (name: unknown) =>
      typeof name === "string"
        ? resolveNamespacedToolChoiceName(tc.namespace, name, chatToolNames, flatToolNames)
        : name;
    // Custom/freeform tools are normalized to Chat function tools with an { input: string }
    // schema above. Force the normalized function here while response-side custom-tool metadata
    // restores custom_tool_call and raw input for the Responses client.
    if ((tcType === "function" || tcType === "custom") && tc.name !== undefined && !tc.function) {
      result.tool_choice = { type: "function", function: { name: forcedName(tc.name) } };
    } else if (tcType === "local_shell") {
      result.tool_choice = { type: "function", function: { name: "shell" } };
    } else if (tcType === "custom" && tc.name !== undefined) {
      // #13122: forced custom/freeform tool_choice (Codex CLI's wire_api="responses"
      // sends this to force functions__exec-style tools). Custom tools are already
      // normalized into a Chat { input: string } function schema above, so forcing that
      // same declared name via Chat's tool_choice selects it correctly.
      result.tool_choice = { type: "function", function: { name: forcedName(tc.name) } };
    } else if (tcType === "allowed_tools") {
      const mode = toString(tc.mode);
      if (mode !== "auto" && mode !== "required") {
        throw unsupportedFeature(
          `Unsupported Responses API feature: allowed_tools mode '${mode || "missing"}' is not supported by omniroute`
        );
      }
      if (!Array.isArray(tc.tools) || tc.tools.length === 0) {
        throw unsupportedFeature(
          "Unsupported Responses API feature: allowed_tools requires at least one function tool"
        );
      }

      const allowedNames = new Set<string>();
      for (const allowedValue of tc.tools) {
        const allowed = toRecord(allowedValue);
        const allowedType = toString(allowed.type);
        const allowedName = toString(allowed.name).trim();
        // Custom tools are declared as Chat functions above, so they can be allowed by name.
        if ((allowedType !== "function" && allowedType !== "custom") || !allowedName) {
          throw unsupportedFeature(
            `Unsupported Responses API feature: allowed_tools descriptor type '${allowedType || "missing"}' cannot be represented in Chat Completions`
          );
        }
        allowedNames.add(
          resolveNamespacedToolChoiceName(
            allowed.namespace,
            allowedName,
            chatToolNames,
            flatToolNames
          )
        );
      }

      const chatTools = Array.isArray(result.tools) ? result.tools : [];
      const missingNames = [...allowedNames].filter((name) => !chatToolNames.has(name));
      if (missingNames.length > 0) {
        throw unsupportedFeature(
          `Unsupported Responses API feature: allowed_tools references unavailable function tool(s): ${missingNames.join(", ")}`
        );
      }

      // Keep the filtered array in a local: `result` is a Record<string, unknown>, so
      // reading `result.tools` back gives `unknown` and `.length` does not type-check.
      const allowedTools = chatTools.filter((toolValue) =>
        allowedNames.has(toString(toRecord(toRecord(toolValue).function).name))
      );
      result.tools = allowedTools;
      if (allowedTools.length === 0) {
        throw unsupportedFeature(
          "Unsupported Responses API feature: allowed_tools resolved to zero Chat Completions function tools"
        );
      }
      result.tool_choice = mode;
    } else if (tcType && tcType !== "function") {
      // Built-in tool types (web_search_preview, file_search, etc.) have no Chat equivalent
      throw unsupportedFeature(
        `Unsupported Responses API feature: tool_choice type '${tcType}' is not supported by omniroute`
      );
    }
  }

  // #12141: Strip dangling "auto" for strict Chat endpoints without tools.
  // Explicit "none" forbids more tool calls, including after a tool loop;
  // preserve it even when there are no definitions. Contradictory "required"
  // or forced-function choices retain their existing upstream-error behavior.
  const finalChatTools = Array.isArray(result.tools) ? result.tools : [];
  if (finalChatTools.length === 0 && result.tool_choice === "auto") {
    delete result.tool_choice;
  }

  // Cleanup Responses API specific fields
  // Note: prompt_cache_key is intentionally preserved for OpenAI destinations — it is
  // used by Codex as a cache-affinity signal and stripping it unconditionally broke
  // prompt caching (#517). But #517's fix never added a provider gate, so it leaked to
  // every destination, OpenAI or not — a strict non-OpenAI upstream (NVIDIA) 400s on the
  // unrecognized field (#7533). Strip it for any non-OpenAI destination.
  // `conversation_id` is the same kind of session field (Codex reads it), so it follows the same gate.
  // `prompt_cache_options` and `safety_identifier` are OpenAI-only Chat Completions parameters
  // too, so they follow the same gate.
  if (!isOpenAIDestination) {
    delete result.prompt_cache_key;
    delete result.conversation_id;
    delete result.prompt_cache_options;
    delete result.safety_identifier;
  }
  delete result.input;
  delete result.instructions;
  delete result.include;
  // Codex-only Responses fields (access programs, request country) have no Chat equivalent.
  delete result.access_programs;
  delete result.request_country;
  if (storeEnabled && root.store !== undefined) {
    result[RESPONSES_STORE_MARKER] = root.store;
  }
  delete result.store;

  // Promote Responses `reasoning.effort` to the Chat-Completions-native
  // `reasoning_effort` field so OpenAI-family upstreams (and the downstream
  // openai-to-claude translator's extended-thinking path) keep the hint when a
  // Responses client is routed across formats. A requested `summary` becomes the
  // Claude summarized-thinking marker for every client: without it Claude streams
  // empty thinking deltas and the client sees no progress. Chat Completions has no
  // such field, so the marker is stripped before dispatch to other upstreams.
  // Ported from upstream PR decolua/9router#1817 (ryanngit).
  if (root.reasoning && typeof root.reasoning === "object" && !Array.isArray(root.reasoning)) {
    const reasoningRec = toRecord(root.reasoning);
    const effort = toString(reasoningRec.effort);
    if (effort && result.reasoning_effort === undefined) {
      result.reasoning_effort = normalizeResponsesReasoningEffort(
        effort,
        model ?? root.model,
        credentialRecord._targetFormat
      );
    }
    if (shouldRequestClaudeSummarizedThinking(reasoningRec.summary)) {
      result[COPILOT_REASONING_SUMMARY_MARKER] = "summarized";
    }
  }
  if (configurationUpdateEffort) {
    result.reasoning_effort = normalizeResponsesReasoningEffort(
      configurationUpdateEffort,
      model ?? root.model,
      credentialRecord._targetFormat
    );
  }
  delete result.reasoning;
  // Strip Responses-API-only fields that Chat Completions rejects with 400.
  // safety_identifier is sent by LobeHub (#2770); it is dropped above for non-OpenAI destinations.
  // client_metadata is sent by Codex CLI and has no Chat Completions equivalent.
  // Strict upstreams (e.g. Mistral) reject it with HTTP 422 extra_forbidden.
  delete result.client_metadata;
  // truncation ("auto"/"disabled") is a Responses-API-only field with no Chat
  // Completions equivalent. Strict non-OpenAI upstreams (e.g. NVIDIA NIM) reject
  // it with HTTP 400 "Unsupported parameter(s): truncation" (#2311).
  delete result.truncation;
  // These fields configure Responses-owned state, caching, and tool execution limits.
  // Chat Completions has no equivalent and strict compatible endpoints reject them.
  delete result.max_tool_calls;
  delete result.conversation;
  delete result.prompt_cache_retention;
  // Codex compaction config: Responses-only, with no Chat equivalent and no effect on the answer.
  // A stored prompt (an object with an `id`) was refused above; any other value is not one.
  delete result.context_management;
  delete result.prompt;

  mergeHistoricalToolIdentities(namespaceToolIdentityMap, rawInputItems, tools);
  if (namespaceToolIdentityMap.size > 0) {
    // chatCore extracts and deletes these transient side channels before dispatch.
    // Non-enumerability keeps internal request metadata off the upstream wire.
    //
    // Two properties on purpose (#9780): `_toolNameMap` is also the alias
    // channel for openai-to-claude/gemini, which overwrite it on a pivot, so
    // the identity map needs a name of its own. `_toolNameMap` stays populated
    // for the existing consumers (executors/base.ts, cliproxyapi, antigravity).
    Object.defineProperty(result, "_namespaceToolIdentityMap", {
      value: namespaceToolIdentityMap,
      enumerable: false,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(result, "_toolNameMap", {
      value: namespaceToolIdentityMap,
      enumerable: false,
      configurable: true,
      writable: true,
    });
  }

  // Every Responses-API input — even a plain string — gets wrapped upstream as a
  // single-element content array (`[{ type: "input_text", text }]` via
  // normalizeResponsesInputForChat), which this function maps straight through to
  // `content: [{ type: "text", text }]`. That's spec-valid (OpenAI's own API
  // accepts both shapes) but several strict/naive OpenAI-compatible backends only
  // implement the plain-string form and reject the array form with a 500 — hit
  // live via AI Horde's Aphrodite facade rejecting every /v1/responses request,
  // including the simplest single-string input. A single-text-part array and a
  // plain string are semantically identical, so collapsing is safe there; real
  // multi-part messages (text+image, text+file) are left untouched. Scoped to
  // providers that declare `requiresPlainStringContent` — most OpenAI-compatible
  // backends (and several existing tests) expect the standard array shape to
  // survive translation unchanged.
  if (collapseToPlainString) {
    for (const message of messages) {
      const content = (message as JsonRecord).content;
      if (Array.isArray(content) && content.length === 1) {
        const part = content[0];
        if (
          part &&
          typeof part === "object" &&
          !Array.isArray(part) &&
          (part as JsonRecord).type === "text" &&
          typeof (part as JsonRecord).text === "string"
        ) {
          (message as JsonRecord).content = (part as JsonRecord).text;
        }
      }
    }
  }

  return result;
}

/**
 * The content a replayed tool_search result carries: the EXACT Chat wire names of the tools
 * it loaded (namespaces flattened the same way the tools conversion flattens them), so the
 * model calls them by name instead of re-issuing tool_search forever. Mirrors the vendored
 * codex-chatgpt-web replay (responses/parser.ts), which is the proven wording for Codex.
 */
// Collects the Chat wire names a tools[] spec list refers to, flattening namespace specs the
// same way the tools conversion flattens them. Plain specs keep their own name.
function collectSpecWireNames(specs: unknown[], flatToolNames: ReadonlySet<string>, wireNames: string[]): void {
  for (const specValue of specs) {
    const spec = toRecord(specValue);
    const name = toString(spec.name);
    if (spec.type === "namespace" && Array.isArray(spec.tools)) {
      for (const innerValue of spec.tools) {
        const inner = toRecord(innerValue);
        const leaf = toString(inner.name);
        if (leaf) wireNames.push(flattenNamespaceToolName(name, leaf, flatToolNames));
      }
    } else if (name) {
      wireNames.push(name);
    }
  }
}

function toolSearchResultContent(item: JsonRecord, flatToolNames: ReadonlySet<string>): string {
  const status = toString(item.status);
  const failed = !!status && status !== "completed" && status !== "success";
  const specs = Array.isArray(item.tools) ? item.tools : [];
  const wireNames: string[] = [];
  collectSpecWireNames(specs, flatToolNames, wireNames);
  if (failed && wireNames.length === 0) return `Tool search failed (status: ${status}).`;
  if (wireNames.length > 0) {
    return `Tool search loaded these tools — they are now in your available tools. Call one by its EXACT name: ${wireNames.join(", ")}.`;
  }
  // Some clients replay the raw result payload instead of a tools[] spec list.
  if (item.output !== undefined) {
    return toolOutputContentToString(item.output) || "Tool search returned no tools.";
  }
  return "Tool search returned no tools.";
}

/**
 * `model` is sometimes a bare provider id (e.g. "aihorde"), sometimes a
 * provider-prefixed model string (e.g. "aihorde/aphrodite/..."), and often
 * null/a bare model id with no provider info at all (the generic translator
 * dispatcher passes model id alone; provider is tracked separately there).
 * Only the first two carry a usable provider hint.
 */
function extractProviderHint(model: unknown): string {
  if (typeof model !== "string" || model.length === 0) return "";
  if (getRegisteredProviders().includes(model)) return model;
  const prefix = model.split("/")[0];
  return getRegisteredProviders().includes(prefix) ? prefix : "";
}

// Register both directions
register(FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, openaiResponsesToOpenAIRequest, null);
register(FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, openaiToOpenAIResponsesRequest, null);
