/**
 * Convert a native Gemini `generateContent` request body into the internal
 * OpenAI Chat Completions shape consumed by `handleChat`.
 *
 * Extracted from the route handler so the (pure) conversion can be unit-tested
 * without importing the full chat-handler graph (which keeps timers alive and
 * hangs the node:test runner). See feature #6222.
 *
 * Tool/function calling is preserved in the request direction:
 *   - `tools[].functionDeclarations` → OpenAI `tools[{type:"function",...}]`
 *   - prior `functionCall` parts       → assistant `tool_calls`
 *   - `functionResponse` parts         → `tool`-role messages
 *
 * `inlineData` parts of non-model turns become `image_url` data URLs; an http(s) `fileData.fileUri` becomes
 * an `image_url` with that url (any other `fileUri`, such as `gs://`, is dropped). Gemini 3 nests a tool's
 * image in `functionResponse.parts`; it follows the tool message like a sibling part would.
 *
 * `cachedContent` (an explicit Gemini cache handle) is carried over unchanged.
 *
 * `generationConfig.thinkingConfig` becomes `reasoning_effort` and `toolConfig.functionCallingConfig`
 * becomes `tool_choice`; the Gemini request translator rebuilds both from those fields.
 *
 * `tools[].googleSearch` becomes the internal `web_search` tool, and `generationConfig`
 * JSON mode (`responseMimeType: "application/json"` + `responseJsonSchema` or
 * `responseSchema`) becomes `response_format`.
 *
 * Mirrors the shapes already used by the request translator
 * `open-sse/translator/request/gemini-to-openai.ts`.
 */

import type { z } from "zod";

import type {
  GeminiResponseSchema,
  v1betaGeminiGenerateSchema,
} from "@/shared/validation/schemas/gemini";
import {
  createGeminiToolCallIdPairing,
  createStableGeminiCallIdFactory,
  geminiCallIdFromReference,
} from "@omniroute/open-sse/translator/helpers/geminiToolCallIds.ts";
import {
  geminiFunctionParameters,
  geminiResponseSchema,
} from "@omniroute/open-sse/translator/helpers/geminiFunctionParameters.ts";
import {
  effortFromGeminiThinkingBudget,
  effortFromGeminiThinkingLevel,
} from "@omniroute/open-sse/translator/helpers/geminiThinkingEffort.ts";

interface GeminiFunctionCall {
  name?: string;
  args?: Record<string, unknown>;
  id?: string;
}

interface GeminiFunctionResponse {
  name?: string;
  id?: string;
  response?: { result?: unknown } & Record<string, unknown>;
  parts?: GeminiPart[];
}

interface GeminiPart {
  text?: string;
  functionCall?: GeminiFunctionCall;
  functionResponse?: GeminiFunctionResponse;
  [key: string]: unknown;
}

interface GeminiContent {
  role?: string;
  parts?: GeminiPart[];
}

interface GeminiTool {
  googleSearch?: unknown;
  functionDeclarations?: Array<{
    name?: string;
    description?: string;
    parameters?: unknown;
    parametersJsonSchema?: unknown;
  }>;
}

interface GeminiGenerateBody extends Pick<
  z.output<typeof v1betaGeminiGenerateSchema>,
  "generationConfig" | "toolConfig"
> {
  systemInstruction?: { parts?: GeminiPart[] };
  contents?: GeminiContent[];
  tools?: GeminiTool[];
  cachedContent?: string;
  safetySettings?: unknown;
}

interface GeminiThinkingConfig {
  thinkingLevel?: unknown;
  thinking_level?: unknown;
  thinkingBudget?: unknown;
  thinking_budget?: unknown;
  includeThoughts?: unknown;
  include_thoughts?: unknown;
}

type InternalContentPart =
  { type: "text"; text: string } | { type: "image_url"; image_url: { url: string } };

interface InternalMessage {
  role: string;
  content?: string | InternalContentPart[] | null;
  tool_calls?: Array<{
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }>;
  tool_call_id?: string;
  reasoning_content?: string;
}

type InternalTool =
  | { type: "function"; function: { name: string; description: string; parameters: unknown } }
  | { type: "web_search" };

export interface InternalChatBody {
  model: string;
  messages: InternalMessage[];
  stream: boolean;
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  stop?: string[];
  n?: number;
  presence_penalty?: number;
  frequency_penalty?: number;
  seed?: number;
  response_format?:
    | { type: "json_object" }
    | { type: "json_schema"; json_schema: { name: string; schema: Record<string, unknown> } };
  tools?: InternalTool[];
  cachedContent?: string;
  _omnirouteSafetySettings?: unknown[];
  tool_choice?: "none" | "auto" | "required" | { type: "function"; function: { name: string } };
  reasoning_effort?: string;
  includeThoughts?: boolean;
}

function convertResponseSchema(schema: GeminiResponseSchema): Record<string, unknown> {
  // propertyOrdering is Gemini-only; JSON Schema has no such keyword.
  const { type, nullable, properties, items, propertyOrdering: _ordering, ...converted } = schema;
  if (type) converted.type = type.toLowerCase();
  if (properties) {
    converted.properties = Object.fromEntries(
      Object.entries(properties).map(([name, property]) => [name, convertResponseSchema(property)])
    );
  }
  if (items) converted.items = convertResponseSchema(items);
  return nullable ? { anyOf: [converted, { type: "null" }] } : converted;
}

// An http(s) `fileData.fileUri` is passed on as an image url; any other uri (`gs://`) is dropped.
function httpFileUrl(part: GeminiPart): string | undefined {
  const fileData = (part.fileData ?? part.file_data) as
    { fileUri?: unknown; file_uri?: unknown } | null | undefined;
  const fileUri = fileData?.fileUri ?? fileData?.file_uri;
  return typeof fileUri === "string" && /^https?:\/\//i.test(fileUri) ? fileUri : undefined;
}

/**
 * Carry generationConfig.thinkingConfig into the internal body as `reasoning_effort`, so
 * Reasoning Routing Rules and the translators see the client's reasoning request instead of
 * losing it in the Gemini -> internal conversion. Same rule as antigravity-to-openai: a
 * positive budget is bucketed into an effort tier; an explicit thinkingLevel wins.
 */
function applyThinkingConfig(result: InternalChatBody, geminiBody: GeminiGenerateBody): void {
  // generationConfig comes from v1betaGeminiGenerateSchema, whose catchall types
  // thinkingConfig as unknown: narrow it here before reading the fields.
  const generationConfig = geminiBody.generationConfig;
  const config = (generationConfig?.thinkingConfig ?? generationConfig?.thinking_config) as
    GeminiThinkingConfig | undefined;
  if (!config || typeof config !== "object") return;
  const effort =
    effortFromGeminiThinkingLevel(config.thinkingLevel ?? config.thinking_level) ??
    effortFromGeminiThinkingBudget(config.thinkingBudget ?? config.thinking_budget);
  if (effort) result.reasoning_effort = effort;
  if ((config.includeThoughts ?? config.include_thoughts) === false) {
    result.includeThoughts = false;
  }
}

/**
 * Convert a single Gemini `content` entry into internal messages.
 *
 * `functionResponse` parts become `tool` messages; `functionCall` parts become
 * an assistant message carrying `tool_calls`; otherwise a plain text message.
 * A model turn's `thought: true` text becomes `reasoning_content`.
 * In a non-model content, `inlineData` parts become `image_url` data URLs, as in
 * the Gemini translator. Returns `null` when the content has nothing to contribute.
 */
function convertContent(
  content: GeminiContent,
  toolCallIds: ReturnType<typeof createGeminiToolCallIdPairing>
): InternalMessage | InternalMessage[] | null {
  const parts = content.parts;
  if (!parts || !Array.isArray(parts)) return null;

  // A functionResponse turn maps to `tool` role messages, one per response: Gemini answers
  // parallel calls with several functionResponse parts in a single content.
  const toolMessages: InternalMessage[] = [];
  for (const part of parts) {
    if (part.functionResponse) {
      const fr = part.functionResponse;
      const payload =
        fr.response && "result" in fr.response ? fr.response.result : (fr.response ?? {});
      toolMessages.push({
        role: "tool",
        tool_call_id: toolCallIds.responseId(fr),
        content: JSON.stringify(payload ?? {}),
      });
    }
  }
  if (toolMessages.length > 0) return toolMessages;

  const textSegments: string[] = [];
  const contentParts: InternalContentPart[] = [];
  const toolCalls: InternalMessage["tool_calls"] = [];
  let reasoning = "";
  // Chat Completions takes image parts in user content only, so a model turn keeps its text.
  const acceptsInlineData = content.role !== "model";

  for (const part of parts) {
    // This route answers reasoning as `thought: true` parts, so clients echo them in history.
    if (content.role === "model" && part.thought === true) {
      if (typeof part.text === "string") reasoning += part.text;
    } else if (typeof part.text === "string") {
      textSegments.push(part.text);
      contentParts.push({ type: "text", text: part.text });
    }
    const inlineData = (acceptsInlineData ? (part.inlineData ?? part.inline_data) : undefined) as
      { mimeType?: string; mime_type?: string; data?: unknown } | undefined;
    if (inlineData && typeof inlineData.data === "string") {
      const mimeType = inlineData.mimeType || inlineData.mime_type || "image/png";
      contentParts.push({
        type: "image_url",
        image_url: { url: `data:${mimeType};base64,${inlineData.data}` },
      });
    }
    const fileUrl = acceptsInlineData ? httpFileUrl(part) : undefined;
    if (fileUrl) contentParts.push({ type: "image_url", image_url: { url: fileUrl } });
    if (part.functionCall) {
      toolCalls.push({
        id: toolCallIds.callId(
          part.functionCall,
          geminiCallIdFromReference(part.thoughtSignature ?? part.thought_signature)
        ),
        type: "function",
        function: {
          name: part.functionCall.name || "",
          arguments: JSON.stringify(part.functionCall.args || {}),
        },
      });
    }
  }

  const text = textSegments.join("\n");
  const hasInlineData = contentParts.some((part) => part.type === "image_url");
  const reasoningField = reasoning ? { reasoning_content: reasoning } : {};

  if (toolCalls.length > 0) {
    const msg: InternalMessage = { role: "assistant", ...reasoningField };
    if (hasInlineData) msg.content = contentParts;
    else if (text) msg.content = text;
    msg.tool_calls = toolCalls;
    return msg;
  }

  const role = content.role === "model" ? "assistant" : "user";
  return { role, content: hasInlineData ? contentParts : text, ...reasoningField };
}

/**
 * Split a content holding `functionResponse` parts next to other parts into one content with
 * the responses and one with the rest, as `splitCoLocatedFunctionResponses()` does in the
 * Gemini translator. gemini-cli sends a binary file a tool read that way: the
 * functionResponse, then the file as inlineData.
 */
function splitFunctionResponses(
  content: GeminiContent
): Array<{ content: GeminiContent; coLocated: boolean }> {
  const parts = content?.parts;
  if (!Array.isArray(parts) || !parts.some((part) => part?.functionResponse)) {
    return [{ content, coLocated: false }];
  }
  // Gemini 3 nests a tool's image in `functionResponse.parts`; treat it like a sibling part.
  const nested = parts.flatMap((part) =>
    Array.isArray(part?.functionResponse?.parts) ? part.functionResponse.parts : []
  );
  const others = [...parts.filter((part) => !part?.functionResponse), ...nested];
  const pieces = [
    {
      content: { ...content, parts: parts.filter((part) => part?.functionResponse) },
      coLocated: false,
    },
  ];
  if (others.length > 0) pieces.push({ content: { ...content, parts: others }, coLocated: true });
  return pieces;
}

function appendContentMessages(contents: GeminiContent[], messages: InternalMessage[]): void {
  const toolCallIds = createGeminiToolCallIdPairing(createStableGeminiCallIdFactory(contents));
  for (const original of contents) {
    for (const { content, coLocated } of splitFunctionResponses(original)) {
      toolCallIds.beginContent(content);
      const converted = convertContent(content, toolCallIds);
      if (Array.isArray(converted)) messages.push(...converted);
      // Parts next to the responses that yield nothing (an empty text part) add no message.
      else if (converted && (!coLocated || converted.content || converted.tool_calls)) {
        messages.push(converted);
      }
    }
  }
}

// JSON mode: `responseSchema` (OpenAPI subset) is converted, `responseJsonSchema` is already JSON Schema.
function jsonResponseFormat(
  config: GeminiGenerateBody["generationConfig"]
): InternalChatBody["response_format"] {
  if (config?.responseMimeType !== "application/json") return undefined;
  const schema = config.responseSchema
    ? convertResponseSchema(config.responseSchema)
    : geminiResponseSchema(config);
  if (!schema || typeof schema !== "object") return { type: "json_object" };
  return {
    type: "json_schema",
    json_schema: { name: "response", schema: schema as Record<string, unknown> },
  };
}

/** Gemini's `stopSequences` as OpenAI `stop`, without empty or non-string entries (#22681). */
function filterStopSequences(stopSequences: readonly unknown[] | undefined): string[] | undefined {
  if (!Array.isArray(stopSequences)) return undefined;
  const stop = stopSequences.filter(
    (value): value is string => typeof value === "string" && value !== ""
  );
  return stop.length > 0 ? stop : undefined;
}

type InternalGenerationOptions = Omit<
  InternalChatBody,
  "model" | "messages" | "stream" | "tools" | "tool_choice"
>;

function mapGenerationConfig(
  config: GeminiGenerateBody["generationConfig"]
): InternalGenerationOptions {
  const options: InternalGenerationOptions = {
    max_tokens: config?.maxOutputTokens,
    temperature: config?.temperature,
    top_p: config?.topP,
    n: config?.candidateCount,
    presence_penalty: config?.presencePenalty,
    frequency_penalty: config?.frequencyPenalty,
    seed: config?.seed,
  };

  const responseFormat = jsonResponseFormat(config);
  if (responseFormat) options.response_format = responseFormat;

  // generationConfig.stopSequences is Gemini's `stop`; an empty list sends no `stop`.
  const stop = filterStopSequences(config?.stopSequences);
  if (stop) options.stop = stop;

  return options;
}

function applyToolChoice(
  result: InternalChatBody,
  toolConfig: GeminiGenerateBody["toolConfig"]
): void {
  const callingConfig = toolConfig?.functionCallingConfig;
  switch (callingConfig?.mode) {
    case "NONE":
      result.tool_choice = "none";
      break;
    case "AUTO":
      result.tool_choice = "auto";
      break;
    case "ANY": {
      const allowedNames = callingConfig.allowedFunctionNames ?? [];
      result.tool_choice =
        allowedNames.length === 1
          ? { type: "function", function: { name: allowedNames[0] } }
          : "required";
      if (allowedNames.length > 1 && result.tools) {
        // A web_search tool (from googleSearch) is not a function: it stays.
        result.tools = result.tools.filter(
          (tool) => tool.type !== "function" || allowedNames.includes(tool.function.name)
        );
      }
      break;
    }
  }
}

// `googleSearch` becomes one internal web_search tool; each function declaration one function tool.
function convertTools(geminiTools: GeminiTool[]): InternalTool[] {
  const tools: InternalTool[] = [];
  for (const tool of geminiTools) {
    if (tool.googleSearch !== undefined && !tools.some((t) => t.type === "web_search")) {
      tools.push({ type: "web_search" });
    }
    for (const func of tool.functionDeclarations ?? []) {
      tools.push({
        type: "function",
        function: {
          name: func.name || "",
          description: func.description || "",
          parameters: geminiFunctionParameters(func) || { type: "object", properties: {} },
        },
      });
    }
  }
  return tools;
}

/**
 * Convert Gemini request format to OpenAI/internal format.
 *
 * @param geminiBody parsed Gemini request body
 * @param model      resolved model string (e.g. "gemini/gemini-pro")
 * @param stream     whether to stream (derived from URL action suffix)
 */
export function convertGeminiToInternal(
  geminiBody: GeminiGenerateBody,
  model: string,
  stream: boolean
): InternalChatBody {
  const messages: InternalMessage[] = [];

  // Convert system instruction
  if (geminiBody.systemInstruction) {
    const systemText =
      geminiBody.systemInstruction.parts?.map((p) => p.text ?? "").join("\n") || "";
    if (systemText) {
      messages.push({ role: "system", content: systemText });
    }
  }

  // Convert contents to messages (text + tool calls + tool responses)
  if (geminiBody.contents) {
    appendContentMessages(geminiBody.contents, messages);
  }

  const result: InternalChatBody = {
    model,
    messages,
    stream,
    ...mapGenerationConfig(geminiBody.generationConfig),
  };
  applyThinkingConfig(result, geminiBody);

  // An explicit Gemini cache handle; the Gemini request translator forwards it upstream.
  if (typeof geminiBody.cachedContent === "string" && geminiBody.cachedContent) {
    result.cachedContent = geminiBody.cachedContent;
  }
  // Internal field: the Gemini translator reads it, and it is stripped before any other upstream.
  if (Array.isArray(geminiBody.safetySettings)) {
    result._omnirouteSafetySettings = geminiBody.safetySettings;
  }

  // Convert tool declarations → OpenAI tools.
  if (Array.isArray(geminiBody.tools)) {
    const tools = convertTools(geminiBody.tools);
    if (tools.length > 0) result.tools = tools;
  }

  // The translator only reads tool_choice next to function declarations, and a provider that
  // gets a tool_choice with no function tool can answer 400.
  if (result.tools?.some((tool) => tool.type === "function")) {
    applyToolChoice(result, geminiBody.toolConfig);
  }

  return result;
}
