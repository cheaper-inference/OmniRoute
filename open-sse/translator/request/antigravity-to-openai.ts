import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
import { adjustMaxTokens } from "../helpers/maxTokensHelper.ts";
import {
  createGeminiToolCallIdPairing,
  createStableGeminiCallIdFactory,
} from "../helpers/geminiToolCallIds.ts";
import { geminiFunctionParameters } from "../helpers/geminiFunctionParameters.ts";
import { geminiTurnRole } from "./gemini-to-openai.ts";
import { SCHEMA_SIZE_LIMIT_FIELDS } from "../helpers/schemaCoercion.ts";
import { coerceContainsCount as coerceNonNegativeIntegerString } from "../helpers/schemaValueShapes.ts";
import { applyGeminiToolChoice } from "../helpers/geminiRequestParams.ts";
import { geminiMediaToOpenAI } from "../helpers/mediaContentParts.ts";
import { fixToolPairs } from "../../services/contextManager.ts";
import { supportsReasoning } from "../../services/modelCapabilities.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { normalizeEffort } from "@/shared/reasoning/effortStandardization";
import { effortFromGeminiThinkingConfig } from "../helpers/geminiThinkingEffort.ts";

type JsonRecord = Record<string, unknown>;

/**
 * The level in the envelope is out of reach of applyThinkingBudget(), which clears a client's
 * level for a model that does not reason and in the operator's AUTO mode. Apply both rules here.
 */
function readableThinkingConfig(model: string, config: JsonRecord | undefined) {
  if (supportsReasoning(model) && getThinkingBudgetConfig().mode !== ThinkingMode.AUTO)
    return config;
  return { ...config, thinkingLevel: undefined, thinking_level: undefined };
}

// Convert Antigravity request to OpenAI format
// Antigravity body: { project, model, userAgent, requestType, requestId, request: { contents, systemInstruction, tools, toolConfig, generationConfig, sessionId } }
export function antigravityToOpenAIRequest(model, body, stream) {
  const req = body.request || body;
  const result: {
    model: string;
    messages: JsonRecord[];
    stream: unknown;
    tools?: JsonRecord[];
    [key: string]: unknown;
  } = {
    model: model,
    messages: [],
    stream: stream,
  };

  // Explicit per-alias reasoning-effort override (Antigravity MITM layer only —
  // `src/mitm/aliasConfig.ts` / `src/mitm/_internal/aliasConfig.cjs`). Set at the same
  // envelope level as `model` (top-level `body`, sibling of `.request`), so it survives
  // regardless of which cloudcode envelope shape the caller used. When present it takes
  // priority over the thinkingConfig-derived value below: an explicit "none" suppresses
  // reasoning_effort entirely even if Antigravity's own thinkingConfig requested thinking;
  // any other explicit tier is emitted verbatim instead of the coarse budget-based guess.
  // Ported from upstream decolua/9router#2584 ("add Antigravity reasoning effort overrides").
  const effortOverride = normalizeEffort((body as JsonRecord).reasoningEffortOverride);

  // Generation config
  if (req.generationConfig) {
    const config = req.generationConfig;
    if (config.maxOutputTokens) {
      const tempBody = { max_tokens: config.maxOutputTokens, tools: req.tools };
      result.max_tokens = adjustMaxTokens(tempBody, { honorExplicitCap: true });
    }
    if (config.temperature !== undefined) {
      result.temperature = config.temperature;
    }
    if (config.topP !== undefined) {
      result.top_p = config.topP;
    }
    if (config.topK !== undefined) {
      result.top_k = config.topK;
    }
    // stopSequences is Gemini's `stop`; drop empty and non-string entries.
    if (Array.isArray(config.stopSequences)) {
      const stop = config.stopSequences.filter(
        (value) => typeof value === "string" && value !== ""
      );
      if (stop.length > 0) result.stop = stop;
    }

    // Thinking config → reasoning_effort (skipped when an explicit override is present).
    if (effortOverride === undefined) {
      const effort = effortFromGeminiThinkingConfig(
        readableThinkingConfig(model, config.thinkingConfig)
      );
      if (effort) result.reasoning_effort = effort;
    }
  }

  if (effortOverride !== undefined && effortOverride !== "none") {
    result.reasoning_effort = effortOverride;
  } else if (effortOverride === "none") {
    delete result.reasoning_effort;
  }

  // System instruction
  if (req.systemInstruction) {
    const systemText = extractText(req.systemInstruction);
    if (systemText) {
      result.messages.push({ role: "system", content: systemText });
    }
  }

  // Convert contents to messages
  if (req.contents && Array.isArray(req.contents)) {
    const toolCallIds = createGeminiToolCallIdPairing(
      createStableGeminiCallIdFactory(req.contents)
    );
    for (const content of req.contents) {
      toolCallIds.beginContent(content);
      const converted = convertContent(content, toolCallIds);
      if (converted) {
        if (Array.isArray(converted)) {
          result.messages.push(...converted);
        } else {
          result.messages.push(converted);
        }
      }
    }
  }

  // Tools
  if (req.tools && Array.isArray(req.tools)) {
    result.tools = [];
    for (const tool of req.tools) {
      if (tool.functionDeclarations) {
        for (const func of tool.functionDeclarations) {
          result.tools.push({
            type: "function",
            function: {
              name: func.name,
              description: func.description || "",
              parameters: cleanSchemaPreservingRequired(geminiFunctionParameters(func)) || {
                type: "object",
                properties: {},
              },
            },
          });
        }
      }
    }
  }

  applyGeminiToolChoice(result, req.toolConfig);

  // Guard against orphan tool_result/tool_use pairs (#6026). Antigravity IDE can ship a
  // truncated history whose first turn is a `functionResponse` with no preceding
  // `functionCall`. Left untouched, that becomes an orphan `role:"tool"` message here and,
  // after the openai→claude step, an orphan `tool_result` block — which Anthropic (Vertex
  // `claude-opus-4.6`) rejects with `unexpected tool_use_id found in tool_result blocks`.
  // `fixToolPairs` strips only genuine orphans and is idempotent on well-formed histories,
  // so paired functionCall/functionResponse turns pass through unchanged. This mirrors the
  // executor-side guard in `executors/base.ts` / `services/claudeCodeCompatible.ts`; the
  // Antigravity MITM path did not run it (no `fixToolPairs` under `src/mitm/`). We do NOT
  // run `fixToolAdjacency` here because this stage still emits OpenAI-format messages and
  // Claude's adjacency rule is enforced downstream per provider.
  result.messages = fixToolPairs(result.messages) as JsonRecord[];

  return result;
}

const NESTED_SCHEMA_KEYS = [
  "items",
  "additionalItems",
  "prefixItems",
  "contains",
  "allOf",
  "anyOf",
  "oneOf",
  "not",
  "if",
  "then",
  "else",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema",
] as const;

// ProtoJSON represents int64 constraints as strings. Preserve values that cannot
// be represented exactly as non-negative JavaScript integers.
function normalizeProtoJsonLimits(schema: JsonRecord): void {
  for (const key of SCHEMA_SIZE_LIMIT_FIELDS) {
    if (key in schema) schema[key] = coerceNonNegativeIntegerString(schema[key]);
  }
}

function normalizeSchema(schema: unknown): void {
  if (!schema || typeof schema !== "object") return;
  if (Array.isArray(schema)) {
    for (const child of schema) normalizeSchema(child);
    return;
  }

  const record = schema as JsonRecord;
  if (typeof record.type === "string") record.type = record.type.toLowerCase();
  delete record.enumDescriptions;
  normalizeProtoJsonLimits(record);

  // Only visit subschemas. Defaults, examples, and enum values may contain
  // objects whose keys happen to match schema keywords.
  for (const key of NESTED_SCHEMA_KEYS) normalizeSchema(record[key]);
  for (const key of ["properties", "dependentSchemas", "dependencies"]) {
    const map = record[key];
    if (map && typeof map === "object") {
      for (const child of Object.values(map)) normalizeSchema(child);
    }
  }
}

// Clean a JSON Schema for Antigravity while PRESERVING the `required` array at every level.
// Unlike the type-lowering pass alone, this strips JSON Schema Draft 2020-12 meta keywords
// ($schema, $defs, $ref, additionalProperties, patternProperties, title, x-*, ...) that the
// Antigravity upstream does not accept, yet keeps `required` so the model still treats
// mandatory tool arguments as mandatory. Clients such as OpenCode send full Draft 2020-12
// tool schemas; dropping `required` lets the model call tools without their required args.
function cleanSchemaPreservingRequired(schema: unknown): unknown {
  if (!schema || typeof schema !== "object") return schema;

  const normalized = structuredClone(schema);
  normalizeSchema(normalized);
  stripDraftMeta(normalized);
  preserveRequired(normalized);
  return normalized;
}

// Draft 2020-12 / JSON Schema meta keywords the Antigravity upstream does not accept.
// Stripped from schema nodes only, never from the keys of a `properties` map.
const DRAFT_META_KEYS = new Set([
  "$schema",
  "$defs",
  "definitions",
  "$ref",
  "$comment",
  "const",
  "additionalProperties",
  "propertyNames",
  "patternProperties",
  "title",
]);

/**
 * Remove `DRAFT_META_KEYS` and `x-*` keywords from every schema node, in place.
 * The keys of a `properties` map are parameter names, so they are kept and only
 * each child schema is cleaned.
 * @param obj - JSON Schema node (or array of nodes) to clean; non-objects are ignored.
 */
function stripDraftMeta(obj: unknown): void {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    for (const item of obj) stripDraftMeta(item);
    return;
  }
  const record = obj as JsonRecord;
  removeDraftMetaKeys(record);
  for (const [key, value] of Object.entries(record)) {
    if (key === "properties") stripPropertiesMap(value);
    else stripDraftMeta(value);
  }
}

/** Delete `DRAFT_META_KEYS` and `x-*` keywords from one schema node, in place. */
function removeDraftMetaKeys(record: JsonRecord): void {
  for (const key of Object.keys(record)) {
    if (DRAFT_META_KEYS.has(key) || key.startsWith("x-")) delete record[key];
  }
}

/**
 * Clean the child schemas of a `properties` map without touching its keys.
 * The keys are parameter names, not keywords (#18972): a tool parameter named
 * `title`, `const` or `x-...` must survive. A non-map value is cleaned as a node.
 * @param value - the value of a schema node's `properties` keyword.
 */
function stripPropertiesMap(value: unknown): void {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    stripDraftMeta(value);
    return;
  }
  for (const child of Object.values(value as JsonRecord)) stripDraftMeta(child);
}

// Preserve `required` even when referenced fields were stripped from constraint blocks.
// At each node where both `required` and `properties` are present, keep only the entries
// that still exist in `properties`; drop `required` entirely if none survive. This avoids
// emitting a `required` array that references fields removed by stripDraftMeta.
function preserveRequired(obj: unknown): void {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    for (const item of obj) preserveRequired(item);
    return;
  }
  const record = obj as JsonRecord;
  if (
    Array.isArray(record.required) &&
    record.properties &&
    typeof record.properties === "object"
  ) {
    const properties = record.properties as JsonRecord;
    const valid = (record.required as unknown[]).filter(
      (field) =>
        typeof field === "string" && Object.prototype.hasOwnProperty.call(properties, field)
    );
    if (valid.length === 0) {
      delete record.required;
    } else {
      record.required = valid;
    }
  }
  for (const value of Object.values(record)) {
    if (value && typeof value === "object") preserveRequired(value);
  }
}

// Only an http(s) image, video or audio URL has a carrier that takes a URL. Any other type would
// reach `file.file_data`, which the downstream readers take as base64 or a data: URL.
function isHttpMediaFileUri(fileData: JsonRecord): boolean {
  const uri = fileData.fileUri ?? fileData.file_uri;
  const mime = String(fileData.mimeType ?? fileData.mime_type ?? "").toLowerCase();
  return (
    typeof uri === "string" && /^https?:\/\//i.test(uri) && /^(image|video|audio)\//.test(mime)
  );
}

// Convert Antigravity content to OpenAI message
// Handles: text, thought, thoughtSignature, functionCall, functionResponse, inlineData
function convertContent(content, toolCallIds) {
  const role = geminiTurnRole(content);

  if (!content.parts || !Array.isArray(content.parts)) {
    return null;
  }

  const textParts = [];
  const toolCalls = [];
  const toolResults = [];
  let reasoningContent = "";

  for (const part of content.parts) {
    // Thinking content (thought: true)
    if (part.thought === true && part.text) {
      reasoningContent += part.text;
      continue;
    }

    // Text with thoughtSignature = regular text after thinking.
    // Skip empty text — Anthropic rejects empty content blocks with a 400.
    if (part.thoughtSignature && part.text !== undefined) {
      if (part.text) {
        textParts.push({ type: "text", text: part.text });
      }
      continue;
    }

    // Regular text — skip empty strings (Anthropic rejects empty content blocks).
    if (part.text !== undefined && part.text !== "") {
      textParts.push({ type: "text", text: part.text });
    }

    // Inline data (images)
    if (part.inlineData) {
      textParts.push({
        type: "image_url",
        image_url: {
          url: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
        },
      });
    }

    // File reference (fileData): the image, video and audio carriers of gemini-to-openai. Only an
    // http(s) URI of those types maps; a document (PDF, text), a gs:// or a Files API reference
    // would reach `file.file_data`, which the downstream readers take as base64 or a data: URL,
    // so it stays dropped, as on the release branch.
    if (part.fileData && isHttpMediaFileUri(part.fileData)) {
      const media = geminiMediaToOpenAI(part);
      if (media) textParts.push(media);
    }

    // Function call
    if (part.functionCall) {
      toolCalls.push({
        id: toolCallIds.callId(part.functionCall),
        type: "function",
        function: {
          name: part.functionCall.name,
          arguments: JSON.stringify(part.functionCall.args || {}),
        },
      });
    }

    // Function response → collect all, each becomes a separate tool message
    if (part.functionResponse) {
      const resp = part.functionResponse.response;
      const resultPayload =
        resp && typeof resp === "object" && "result" in resp ? resp.result : (resp ?? {});
      toolResults.push({
        role: "tool",
        tool_call_id: toolCallIds.responseId(part.functionResponse),
        content: JSON.stringify(resultPayload),
      });
    }
  }

  // Function responses may be co-located with function calls / text / reasoning in
  // the same content. Emit the tool messages AND the accompanying assistant message so
  // nothing is dropped (previously only the tool messages survived).
  if (toolResults.length > 0) {
    if (toolCalls.length > 0 || textParts.length > 0 || reasoningContent) {
      // A user turn can carry a tool result plus a follow-up: keep that follow-up a user message.
      const assistantMsg: JsonRecord = { role: role === "user" ? "user" : "assistant" };
      if (textParts.length > 0) {
        assistantMsg.content =
          textParts.length === 1 && textParts[0].type === "text" ? textParts[0].text : textParts;
      }
      if (reasoningContent) {
        assistantMsg.reasoning_content = reasoningContent;
      }
      if (toolCalls.length > 0 && assistantMsg.role === "assistant") {
        assistantMsg.tool_calls = toolCalls;
      }
      return [...toolResults, assistantMsg];
    }
    return toolResults;
  }

  // Assistant with tool calls
  if (toolCalls.length > 0) {
    const msg: JsonRecord = { role: "assistant" };
    if (textParts.length > 0) {
      msg.content =
        textParts.length === 1 && textParts[0].type === "text" ? textParts[0].text : textParts;
    }
    if (reasoningContent) {
      msg.reasoning_content = reasoningContent;
    }
    msg.tool_calls = toolCalls;
    return msg;
  }

  // Regular message
  if (textParts.length > 0 || reasoningContent) {
    const msg: JsonRecord = { role };
    if (textParts.length > 0) {
      msg.content =
        textParts.length === 1 && textParts[0].type === "text" ? textParts[0].text : textParts;
    }
    if (reasoningContent) {
      msg.reasoning_content = reasoningContent;
    }
    return msg;
  }

  return null;
}

// Extract text from systemInstruction
function extractText(instruction) {
  if (typeof instruction === "string") return instruction;
  if (instruction.parts && Array.isArray(instruction.parts)) {
    return instruction.parts.map((p) => p.text || "").join("");
  }
  return "";
}

// Register
register(FORMATS.ANTIGRAVITY, FORMATS.OPENAI, antigravityToOpenAIRequest, null);
