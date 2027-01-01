// Pure, self-contained helpers extracted verbatim from ../openai-to-gemini.ts
// (god-file decomposition): historical-tool-context string builders, undefined-
// pruning, thought-signature extraction, tool-name remapping, and the Vertex
// provider check + Antigravity generation-config defaults. No I/O or module state;
// the host imports them back internally (these were module-private — no public API
// change). The GeminiGenerationConfig shape lives here with its only mutator.

export type GeminiGenerationConfig = {
  temperature?: unknown;
  topP?: unknown;
  topK?: unknown;
  maxOutputTokens?: unknown;
  thinkingConfig?: {
    thinkingBudget?: number;
    includeThoughts?: boolean;
    /**
     * Gemini 3.x native thinking control (string enum low|medium|high).
     * `thinkingBudget` is deprecated on 3.x models — when an operator payload
     * override (or the request itself) supplies `thinkingLevel`, the numeric
     * `thinkingBudget` is dropped so the upstream receives only the native field.
     */
    thinkingLevel?: string;
  };
  responseMimeType?: string;
  responseSchema?: unknown;
  stopSequences?: string[] | unknown[];
};

// Vertex AI (and Vertex Partner models) reject the OpenAI-style `id` field inside
// function_call / function_response parts. Detect these by the routed provider id.
export function isVertexGeminiProvider(provider: unknown): boolean {
  return provider === "vertex" || provider === "vertex-partner";
}

type OpenAIToolCallLike = {
  thoughtSignature?: unknown;
  thought_signature?: unknown;
  function?: {
    thoughtSignature?: unknown;
    thought_signature?: unknown;
  };
};

export function buildChangedToolNameMap(
  toolNameMap: Map<string, string>
): Map<string, string> | null {
  if (toolNameMap.size === 0) return null;

  const result = new Map<string, string>();
  for (const [sanitizedName, originalName] of toolNameMap.entries()) {
    result.set(sanitizedName, originalName);
    // Add lowercase-keyed alias so Gemini's lowercased tool names find the original.
    // Gemini always lowercases tool names in functionCall responses, so even identity
    // entries (Bash → Bash) need a lowercase key ("bash" → "Bash") for the response
    // translator to look them up (#9568).
    const lower = sanitizedName.toLowerCase();
    if (lower !== sanitizedName && !result.has(lower)) {
      result.set(lower, originalName);
    }
  }

  return result;
}

export function extractClientThoughtSignature(toolCall: unknown): string | null {
  if (!toolCall || typeof toolCall !== "object") return null;
  const candidate = toolCall as OpenAIToolCallLike;

  const signature =
    candidate.thoughtSignature ||
    candidate.thought_signature ||
    candidate.function?.thoughtSignature ||
    candidate.function?.thought_signature ||
    null;
  return typeof signature === "string" && signature.length > 0 ? signature : null;
}

export function deepCleanUndefined(value: unknown, depth = 0): void {
  if (depth > 10 || !value || typeof value !== "object") {
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      deepCleanUndefined(item, depth + 1);
    }
  } else {
    const obj = value as Record<string, unknown>;
    for (const key of Object.keys(obj)) {
      const val = obj[key];
      if (typeof val === "string" && val === "[undefined]") {
        delete obj[key];
      } else {
        deepCleanUndefined(val, depth + 1);
      }
    }
  }
}

export function applyAntigravityGenerationDefaults(generationConfig: GeminiGenerationConfig) {
  const config = { ...generationConfig };
  if (config.topK === undefined) {
    config.topK = 40;
  }
  if (config.topP === undefined) {
    config.topP = 1;
  }

  const thinkingBudget = Number(config.thinkingConfig?.thinkingBudget);
  const maxOutputTokens = Number(config.maxOutputTokens);
  if (
    Number.isFinite(thinkingBudget) &&
    thinkingBudget > 0 &&
    (!Number.isFinite(maxOutputTokens) || maxOutputTokens <= thinkingBudget)
  ) {
    config.maxOutputTokens = Math.floor(thinkingBudget) + 1;
  }

  return config;
}

export function stringifyHistoricalToolArguments(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value ?? {});
  } catch {
    return String(value ?? "{}");
  }
}

export function buildInertHistoricalToolCallText(name: string | undefined, args: unknown): string {
  const toolName = name || "unknown";
  return `[tool_history_call: ${toolName}] ${stringifyHistoricalToolArguments(args || "{}")}`;
}

export function buildInertHistoricalToolResponseText(name: string, response: unknown): string {
  return `[tool_history_result: ${name || "unknown"}] ${typeof response === "string" ? response : stringifyHistoricalToolArguments(response)}`;
}

export function escapeHistoricalContextAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// `<` and `>` are escaped so a tool result cannot close or reopen the context block (tag
// breakout). `&` is left alone: it cannot open or close a tag, and escaping it rewrote the
// result the model reads (`a && b` became `a &amp;&amp; b`).
export function escapeHistoricalContextContent(value: string): string {
  return value.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function buildHistoricalToolResultContext(
  name: string,
  response: unknown,
  isError = false
): string {
  const source = escapeHistoricalContextAttribute(name || "unknown");
  const rawResult =
    typeof response === "string" ? response : stringifyHistoricalToolArguments(response);
  // Same marker claude-to-openai uses: the context text has no is_error field, so the failure
  // stays visible to the model in the text itself.
  const result = escapeHistoricalContextContent(
    isError ? `[tool_error: true]\n${rawResult}` : rawResult
  );
  return [
    `<previous_tool_result_context source="${source}">`,
    result,
    "</previous_tool_result_context>",
  ].join("\n");
}

export type GeminiPart = Record<string, unknown>;
export type GeminiContent = { role: string; parts: GeminiPart[] };

// Gemini-family APIs (incl. Antigravity / Vertex) reject a `contents[]` array that
// has two adjacent entries with the same role:
//   400 INVALID_ARGUMENT "Request contains consecutive messages with the same role".
// Client history that carries consecutive user turns — or a tool-result turn (mapped
// to role:"user") immediately followed by a plain user turn — would otherwise leak
// that invalid alternation through. Merge adjacent same-role entries by concatenating
// their parts, the same normalization the Kiro and Claude request paths already apply
// (9router#2191).
//
// When the merge folds a tool-result turn (functionResponse parts) together with a
// following plain user turn, the naive concatenation yields [functionResponse, text].
// Gemini 4 (e.g. gemini-4-argon) rejects a user turn whose last part is not a
// functionResponse with 400 "Requests ending with a model turn are not supported",
// while [text, functionResponse] is accepted by Gemini 4, 3.x and 2.5 alike. So a
// merged turn keeps its functionResponse parts at the end (stable within each group)
// (9router#4802).
function isFunctionResponsePart(part: GeminiPart): boolean {
  return !!part && typeof part === "object" && "functionResponse" in part;
}

export function moveFunctionResponsesLast(parts: GeminiPart[]): GeminiPart[] {
  const others: GeminiPart[] = [];
  const responses: GeminiPart[] = [];
  for (const part of parts) {
    (isFunctionResponsePart(part) ? responses : others).push(part);
  }
  return [...others, ...responses];
}

export function mergeConsecutiveSameRoleContents(
  contents: GeminiContent[],
  model = ""
): GeminiContent[] {
  const merged: GeminiContent[] = [];
  for (const entry of contents) {
    const last = merged[merged.length - 1];
    if (last && last.role === entry.role) {
      // Claude requires tool results before user text; Gemini 4 requires them last.
      const parts = [...last.parts, ...entry.parts];
      last.parts = model.toLowerCase().includes("claude")
        ? [
            ...parts.filter(isFunctionResponsePart),
            ...parts.filter((part) => !isFunctionResponsePart(part)),
          ]
        : moveFunctionResponsesLast(parts);
    } else {
      // Shallow-copy the entry and its `parts` array so a later same-role merge
      // (`last.parts.push(...)`) never mutates the caller's input objects.
      merged.push({ ...entry, parts: [...entry.parts] });
    }
  }
  return merged;
}

/**
 * Gemini 4 ends about half of the turns that put user text right after a function response with
 * MALFORMED_RESPONSE and an empty reply; the same text folded into the tool result succeeds.
 * Run before mergeConsecutiveSameRoleContents: a text-only user turn that follows a tool-result
 * turn is appended to that turn's last functionResponse result.
 * shortcut: only a string result is folded (an object or array result keeps the plain merge);
 * extend when a measured failure needs it.
 */
export function foldUserTextIntoToolResult(contents: GeminiContent[]): GeminiContent[] {
  const folded: GeminiContent[] = [];
  for (const entry of contents) {
    const last = folded[folded.length - 1];
    const lastPart = last?.parts[last.parts.length - 1];
    const response = lastPart?.functionResponse as { response?: { result?: unknown } } | undefined;
    const result = response?.response?.result;
    const textOnly =
      entry.role === "user" &&
      entry.parts.length > 0 &&
      entry.parts.every((part) => typeof part?.text === "string" && !part.thought);
    if (!last || last.role !== "user" || typeof result !== "string" || !textOnly) {
      folded.push(entry);
      continue;
    }
    const text = entry.parts.map((part) => part.text).join("\n");
    const parts = [...last.parts];
    parts[parts.length - 1] = {
      ...lastPart,
      functionResponse: {
        ...response,
        response: { ...response?.response, result: `${result}\n\n${text}` },
      },
    };
    folded[folded.length - 1] = { ...last, parts };
  }
  return folded;
}

// Gemini also rejects a functionCall-bearing "model" turn with no preceding
// turn at all:
//   400 INVALID_ARGUMENT "Please ensure that function call turn comes
//   immediately after a user turn or after a function response turn."
// `contents[]` only ever uses role "user" or "model" here, and
// mergeConsecutiveSameRoleContents above guarantees no two adjacent entries
// share a role -- so for every index >= 1 the previous entry can only be
// "user", satisfying this rule automatically. The one case that slips
// through is history that OPENS with a functionCall-bearing "model" turn,
// e.g. because the true leading user turn was dropped somewhere upstream
// (continuation reconstruction, context compression, a truncated client
// history) while a mid-conversation assistant tool-call turn survived.
// Prepend a minimal synthetic user turn so Gemini accepts the request
// instead of rejecting it outright -- cheaper and more robust than trying to
// enumerate every possible upstream cause of a truncated leading turn.
export function ensureHistoryDoesNotOpenWithFunctionCall(
  contents: GeminiContent[]
): GeminiContent[] {
  const first = contents[0];
  if (!first || first.role !== "model") return contents;
  const opensWithFunctionCall = first.parts.some(
    (part) => part && typeof part === "object" && "functionCall" in part
  );
  if (!opensWithFunctionCall) return contents;
  return [{ role: "user", parts: [{ text: "(continuing the conversation)" }] }, ...contents];
}

// Gemini rejects a literal `$ref` token anywhere in a function response, also inside plain text
// (Python repr, YAML, unquoted output), not only as a JSON key. Same rewrite as the goose client
// (`oi-kit-providers/src/openrouter.rs`, `escape_gemini_schema_ref_keys_in_tool_responses`):
// the token becomes `dollar_ref` and a one-line note tells the model what it stands for. A longer
// name (`$refs`, `$refresh_token`) stays. Each character may be a `\uXXXX` escape, which JSON
// text decodes to the same token; a backslash that is itself escaped (odd run) is plain text.
const SCHEMA_REF_TOKEN = /(?:\$|\\u0024)(?:r|\\u0072)(?:e|\\u0065)(?:f|\\u0066)/g;
const SAFE_REF_KEY = "dollar_ref";

function continuesIdentifier(text: string, end: number): boolean {
  const next = /^(?:\\u([0-9a-fA-F]{4})|([^]))/.exec(text.slice(end));
  const char = next ? (next[1] ? String.fromCharCode(parseInt(next[1], 16)) : next[2]) : "";
  return /^[A-Za-z0-9_]$/.test(char);
}

function isEscapedBackslash(text: string, start: number): boolean {
  if (text[start] !== "\\") return false;
  let run = 0;
  while (text[start - 1 - run] === "\\") run++;
  return run % 2 === 1;
}

/** First `dollar_ref`, `dollar_ref_2`, ... that the text, raw or with its escapes decoded, lacks. */
function freeSafeRefKey(text: string): string {
  const decoded = text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );
  const taken = new Set(`${text}\n${decoded}`.match(/dollar_ref(?:_\d+)?/g));
  let key = SAFE_REF_KEY;
  for (let n = 2; taken.has(key); n++) key = `${SAFE_REF_KEY}_${n}`;
  return key;
}

function rewriteSchemaRefTokens(text: string): string {
  if (!text.includes("$") && !text.includes("\\u")) return text;
  let count = 0;
  const key = freeSafeRefKey(text);
  const rewritten = text.replace(SCHEMA_REF_TOKEN, (token, offset: number) => {
    if (isEscapedBackslash(text, offset) || continuesIdentifier(text, offset + token.length)) {
      return token;
    }
    count++;
    return key;
  });
  if (count === 0) return text;
  return `[Gemini compatibility: interpret \`${key}\` as the JSON Schema key formed by \`$\` followed by \`ref\`.]\n${rewritten}`;
}

/**
 * Recursively sanitize function response objects before forwarding to Gemini.
 * Google Cloud Code / Gemini API parses '$ref' keys inside function_response.response
 * as OpenAPI/JSONSchema references. If unresolvable, it throws HTTP 400 INVALID_ARGUMENT:
 * "The referenced name `...` in function_response.response does not match to a display_name in the function_response.parts."
 * Prefixes all $-prefixed keys with '_' to prevent parser collision. A renamed key never
 * overwrites a key the payload already carries (`$ref` next to an existing `_ref` becomes
 * `__ref`). A literal `$ref` token inside a string value is rewritten too (see above).
 */
export function sanitizeFunctionResponseData(val: unknown, depth = 0): unknown {
  if (typeof val === "string") return rewriteSchemaRefTokens(val);
  if (depth > 20 || !val || typeof val !== "object") return val;
  if (Array.isArray(val)) return val.map((item) => sanitizeFunctionResponseData(item, depth + 1));
  const source = val as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(source)) {
    if (k.startsWith("$")) continue;
    out[k] = sanitizeFunctionResponseData(v, depth + 1);
  }
  for (const [k, v] of Object.entries(source)) {
    if (!k.startsWith("$")) continue;
    let key = `_${k.slice(1)}`;
    while (Object.prototype.hasOwnProperty.call(out, key)) key = `_${key}`;
    out[key] = sanitizeFunctionResponseData(v, depth + 1);
  }
  return out;
}

export function sanitizeGeminiPartFunctionResponse(part: GeminiPart): GeminiPart {
  const fr = part.functionResponse as { response?: unknown } | undefined;
  if (!fr?.response) return part;
  return {
    ...part,
    functionResponse: {
      ...fr,
      response: sanitizeFunctionResponseData(fr.response),
    },
  };
}

// Gemini 1.x and 2.x answer HTTP 400 "Function calling with a response mime type: 'application/json'
// is unsupported" when JSON mode comes with function declarations. Gemini 3 and later accept both.
// Only an explicit 1.x/2.x id matches: aliases and unknown ids keep JSON mode.
const PRE_GEMINI_3_MODEL = /(?:^|\/)gemini-[12](?:$|[-.])/i;

/** True when `model` is an explicit Gemini 1.x/2.x id and the request declares at least one function. */
export function jsonModeBlockedByFunctionTools(
  model: string,
  tools: Array<{ functionDeclarations?: unknown[] }> | undefined
): boolean {
  return (
    PRE_GEMINI_3_MODEL.test(model) &&
    tools?.some((tool) => (tool.functionDeclarations?.length ?? 0) > 0) === true
  );
}
