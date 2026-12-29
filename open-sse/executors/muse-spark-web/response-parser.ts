// Pure Meta AI SSE/JSON response parsing + content/reasoning/error extraction.
// Extracted verbatim from muse-spark-web.ts. No host state/fetch/auth.

export type MetaSseFrame = {
  event: string;
  data: string;
};

export type ParsedMetaAiResponse = {
  content: string;
  deltas: string[];
  reasoningContent: string;
  reasoningDeltas: string[];
  errorCode: string | null;
  errorMessage: string | null;
  status: number;
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function parseMetaSseFrames(text: string): MetaSseFrame[] {
  const frames: MetaSseFrame[] = [];
  const lines = text.split(/\r?\n/);
  let currentEvent = "message";
  let dataLines: string[] = [];

  const flush = () => {
    if (dataLines.length === 0 && currentEvent === "message") {
      return;
    }

    frames.push({
      event: currentEvent,
      data: dataLines.join("\n").trim(),
    });

    currentEvent = "message";
    dataLines = [];
  };

  for (const line of lines) {
    if (!line) {
      flush();
      continue;
    }

    if (line.startsWith(":")) {
      continue;
    }

    if (line.startsWith("event:")) {
      currentEvent = line.slice("event:".length).trim() || "message";
      continue;
    }

    if (line.startsWith("data:")) {
      dataLines.push(line.slice("data:".length).trimStart());
    }
  }

  flush();
  return frames;
}

export function readMetaJsonPayloads(text: string): Array<Record<string, unknown>> {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      return isRecord(parsed) ? [parsed] : [];
    } catch {
      return [];
    }
  }

  return parseMetaSseFrames(text)
    .filter((frame) => frame.data)
    .map((frame) => {
      try {
        const parsed = JSON.parse(frame.data);
        return isRecord(parsed) ? parsed : null;
      } catch {
        return null;
      }
    })
    .filter((frame): frame is Record<string, unknown> => !!frame);
}

export const META_AI_REASONING_KEYS = [
  "reasoning",
  "reasoningContent",
  "reasoning_content",
  "reasoningText",
  "thinking",
  "thinkingContent",
  "thinkingText",
  "thought",
  "thoughtText",
  "thoughts",
  "internalThoughts",
  "chainOfThought",
  "thinkingTrace",
  "thinking_trace",
] as const;

export const META_AI_NESTED_RENDERER_KEYS = [
  "contentRenderer",
  "textContent",
  "message",
  "mediaContent",
  "unified_response",
  "unifiedResponseContent",
  "sections",
  "view_model",
  "primitive",
  "primitives",
  "nested_responses",
] as const;

export function collectRendererTexts(value: unknown, seen: Set<string>, depth = 0): string[] {
  if (depth > 8) {
    return [];
  }

  if (typeof value === "string") {
    const normalized = value.trim();
    if (!normalized || seen.has(normalized)) {
      return [];
    }
    seen.add(normalized);
    return [normalized];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectRendererTexts(item, seen, depth + 1));
  }

  if (!isRecord(value)) {
    return [];
  }

  const parts: string[] = [];
  if (typeof value.text === "string") {
    parts.push(...collectRendererTexts(value.text, seen, depth + 1));
  }

  for (const key of [
    "contentRenderer",
    "textContent",
    "message",
    "mediaContent",
    "unified_response",
    "unifiedResponseContent",
    "sections",
    "view_model",
    "primitive",
    "primitives",
    "nested_responses",
  ]) {
    if (key in value) {
      parts.push(...collectRendererTexts(value[key], seen, depth + 1));
    }
  }

  return parts;
}

export function collectReasoningTexts(
  value: unknown,
  seen: Set<string>,
  depth = 0,
  force = false
): string[] {
  if (depth > 8) {
    return [];
  }

  if (typeof value === "string") {
    const normalized = value.trim();
    if (!force || !normalized || seen.has(normalized)) {
      return [];
    }
    seen.add(normalized);
    return [normalized];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectReasoningTexts(item, seen, depth + 1, force));
  }

  if (!isRecord(value)) {
    return [];
  }

  const typename = typeof value.__typename === "string" ? value.__typename : "";
  const localForce = force || /reasoning|thinking|thought/i.test(typename);
  const parts: string[] = [];

  if (typeof value.text === "string" && localForce) {
    parts.push(...collectReasoningTexts(value.text, seen, depth + 1, true));
  }

  for (const key of META_AI_REASONING_KEYS) {
    if (key in value) {
      parts.push(...collectReasoningTexts(value[key], seen, depth + 1, true));
    }
  }

  for (const key of META_AI_NESTED_RENDERER_KEYS) {
    if (key in value) {
      parts.push(...collectReasoningTexts(value[key], seen, depth + 1, localForce));
    }
  }

  return parts;
}

export function extractAssistantContent(message: Record<string, unknown>): string {
  if (typeof message.content === "string" && message.content.length > 0) {
    return message.content;
  }

  const contentRenderer = isRecord(message.contentRenderer) ? message.contentRenderer : null;
  if (!contentRenderer) {
    return "";
  }

  const parts = collectRendererTexts(contentRenderer, new Set());
  return parts.join("\n\n").trim();
}

export function extractAssistantReasoning(message: Record<string, unknown>): string {
  const parts = collectReasoningTexts(message, new Set());
  return parts.join("\n\n").trim();
}

export function extractAssistantError(message: Record<string, unknown>) {
  const error = isRecord(message.error) ? message.error : null;
  const streamingState =
    typeof message.streamingState === "string" ? message.streamingState.toUpperCase() : null;
  return {
    code: typeof error?.code === "string" ? error.code : null,
    message:
      typeof error?.message === "string"
        ? error.message.trim()
        : streamingState === "ERROR" &&
            typeof message.content === "string" &&
            message.content.trim()
          ? message.content.trim()
          : null,
  };
}

export function classifyMetaAiError(errorMessage: string | null, content: string) {
  const combined = `${errorMessage || ""}\n${content}`.trim();
  if (!combined) {
    return null;
  }

  if (/authentication required to send messages|login is required|sign in/i.test(combined)) {
    return {
      status: 401,
      message: "Meta AI auth failed — your meta.ai ecto_1_sess cookie may be missing or expired.",
    };
  }

  if (/limit exceeded|rate limit|too many requests/i.test(combined)) {
    return {
      status: 429,
      message: "Meta AI rate limited the session. Wait a moment and retry.",
    };
  }

  if (/blocked by our security system|security system/i.test(combined)) {
    return {
      status: 403,
      message:
        "Meta AI blocked the request through its web security checks. Refresh the session cookie and retry.",
    };
  }

  return null;
}

export function parseMetaAiResponseText(
  text: string,
  isThinkingModel: boolean
): ParsedMetaAiResponse {
  let lastContent = "";
  const deltas: string[] = [];
  let lastReasoning = "";
  const reasoningDeltas: string[] = [];
  let errorCode: string | null = null;
  let errorMessage: string | null = null;

  for (const payload of readMetaJsonPayloads(text)) {
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      const firstError = payload.errors.find(
        (item) => isRecord(item) && typeof item.message === "string"
      );
      if (isRecord(firstError) && typeof firstError.message === "string") {
        errorMessage = firstError.message.trim();
      }
    }

    const data = isRecord(payload.data) ? payload.data : null;
    const sendMessageStream = isRecord(data?.sendMessageStream) ? data?.sendMessageStream : null;
    if (!sendMessageStream || sendMessageStream.__typename !== "AssistantMessage") {
      continue;
    }

    const content = extractAssistantContent(sendMessageStream);
    if (content && content !== lastContent) {
      deltas.push(content.startsWith(lastContent) ? content.slice(lastContent.length) : content);
      lastContent = content;
    }

    if (isThinkingModel) {
      const reasoning = extractAssistantReasoning(sendMessageStream);
      if (reasoning && reasoning !== content && reasoning !== lastReasoning) {
        reasoningDeltas.push(
          reasoning.startsWith(lastReasoning) ? reasoning.slice(lastReasoning.length) : reasoning
        );
        lastReasoning = reasoning;
      }
    }

    const upstreamError = extractAssistantError(sendMessageStream);
    if (upstreamError.message) {
      errorMessage = upstreamError.message;
      errorCode = upstreamError.code;
    }
  }

  const classifiedError = classifyMetaAiError(errorMessage, lastContent);
  if (classifiedError) {
    return {
      content: lastContent,
      deltas,
      reasoningContent: lastReasoning,
      reasoningDeltas,
      errorCode,
      errorMessage: classifiedError.message,
      status: classifiedError.status,
    };
  }

  if (errorMessage) {
    return {
      content: lastContent,
      deltas,
      reasoningContent: lastReasoning,
      reasoningDeltas,
      errorCode,
      errorMessage: `Meta AI returned an error: ${errorMessage}`,
      status: 502,
    };
  }

  if (!lastContent) {
    return {
      content: "",
      deltas: [],
      reasoningContent: lastReasoning,
      reasoningDeltas,
      errorCode: null,
      errorMessage: "Meta AI returned no assistant content",
      status: 502,
    };
  }

  return {
    content: lastContent,
    deltas: deltas.filter((delta) => delta.length > 0),
    reasoningContent: lastReasoning,
    reasoningDeltas: reasoningDeltas.filter((delta) => delta.length > 0),
    errorCode: null,
    errorMessage: null,
    status: 200,
  };
}

// ─── WebSocket section extraction, entity sanitization, and delta reconciliation ───

const META_INLINE_ENTITY_RUN_RE =
  /([ \t]{0,4})(?:\{\{IE_\d{1,6}\}\}[^{}]{0,256}\{\{\/IE_\d{1,6}\}\}){1,32}/g;
const META_STRAY_INLINE_ENTITY_TAG_RE = /\{\{\/?IE_\d{1,6}\}\}/g;
const SECTION_TEXT_PATH_RE = /^\/sections\/(\d{1,3})\/view_model\/primitive\/text$/;
const NO_SPACE_BEFORE_RE =
  /[\s.,;:!?)\]}"'’”\u3001\u3002\uFF0C\uFF0E\uFF1B\uFF1A\uFF01\uFF1F\uFF09\u3011\u300B\u300D\u300F]/;
const NON_ANSWER_TYPENAME_RE =
  /spinner|loading|progress|status|thinking|reasoning|thought|disclaimer|feedback|citation|source|follow.?up|suggestion/i;

const WIDGET_SCALAR_KEYS = [
  "time",
  "date",
  "label",
  "title",
  "heading",
  "subtitle",
  "temperature",
  "value",
  "condition",
  "description",
  "summary",
  "caption",
  "markdown",
  "text",
  "body",
] as const;

const WIDGET_CONTAINER_KEYS = [
  "view_model",
  "primitive",
  "primitives",
  "children",
  "sections",
  "items",
  "cards",
  "entries",
  "content",
  "nested_responses",
] as const;

function isLineIndentPrefix(full: string, offset: number): boolean {
  for (let i = offset - 1; i >= 0; i--) {
    const ch = full[i];
    if (ch === "\n" || ch === "\r") return true;
    if (ch !== " " && ch !== "\t") return false;
  }
  return true;
}

/**
 * Strip Meta AI internal inline-entity citation markers (`{{IE_n}}...{{/IE_n}}`)
 * without mutating unrelated whitespace or markdown indentation.
 */
export function stripMetaInlineEntities(text: string): string {
  if (!text.includes("{{IE_") && !text.includes("{{/IE_")) {
    return text;
  }

  const stripped = text.replace(
    META_INLINE_ENTITY_RUN_RE,
    (match: string, leadingSpace: string, offset: number, full: string) => {
      const before = offset > 0 ? full[offset - 1] : "";
      const after = full[offset + match.length] ?? "";
      if (isLineIndentPrefix(full, offset)) {
        return after !== "" && after !== "\n" && after !== "\r" ? leadingSpace : "";
      }
      const needsSpace =
        leadingSpace.length > 0 &&
        before !== "" &&
        !/\s/.test(before) &&
        after !== "" &&
        !NO_SPACE_BEFORE_RE.test(after);
      return needsSpace ? " " : "";
    }
  );

  return stripped.replace(META_STRAY_INLINE_ENTITY_TAG_RE, "");
}

function isNonAnswerNode(node: Record<string, unknown>): boolean {
  return typeof node.__typename === "string" && NON_ANSWER_TYPENAME_RE.test(node.__typename);
}

function scalarToText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function cellToText(cell: unknown): string {
  const direct = scalarToText(cell);
  if (direct) return direct;
  if (!isRecord(cell)) return "";
  for (const key of ["text", "value", "label", "title"]) {
    const text = scalarToText(cell[key]);
    if (text) return text;
  }
  return "";
}

function formatTableRow(row: unknown): string | null {
  const rawCells = Array.isArray(row)
    ? row
    : isRecord(row) && Array.isArray(row.cells)
      ? row.cells
      : null;
  if (!rawCells) return null;
  const cells = rawCells.map(cellToText);
  return cells.some((cell) => cell.length > 0) ? cells.join(" | ") : null;
}

function formatWidgetTable(node: Record<string, unknown>): string[] {
  const headerSource = Array.isArray(node.headers)
    ? node.headers
    : Array.isArray(node.columns)
      ? node.columns
      : null;
  const rows = Array.isArray(node.rows) ? node.rows : null;
  if (!headerSource && !rows) return [];

  const lines: string[] = [];
  if (headerSource) {
    const headerLine = formatTableRow(headerSource);
    if (headerLine) lines.push(headerLine);
  }
  for (const row of rows || []) {
    const line = formatTableRow(row);
    if (line) lines.push(line);
  }
  return lines;
}

function formatStructuredWidgetObject(node: Record<string, unknown>): string | null {
  let hasStringField = false;
  const parts: string[] = [];
  for (const key of WIDGET_SCALAR_KEYS) {
    const val = node[key];
    if (typeof val === "string" && val.trim()) {
      hasStringField = true;
      parts.push(val.trim());
    } else if (
      (key === "temperature" || key === "value") &&
      typeof val === "number" &&
      Number.isFinite(val)
    ) {
      parts.push(String(val));
    }
  }
  return hasStringField && parts.length > 0 ? parts.join(" · ") : null;
}

function pushUniqueLine(lines: string[], seen: Set<string>, line: string): void {
  const normalized = line.trim();
  if (!normalized || seen.has(normalized)) return;
  seen.add(normalized);
  lines.push(normalized);
}

function collectWidgetLines(value: unknown, seen: Set<string>, depth = 0): string[] {
  if (depth > 8 || value === null || value === undefined) return [];
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectWidgetLines(entry, seen, depth + 1));
  }
  if (!isRecord(value) || isNonAnswerNode(value)) return [];

  const lines: string[] = [];
  const headerLine = formatStructuredWidgetObject(value);
  if (headerLine) pushUniqueLine(lines, seen, headerLine);

  for (const tableLine of formatWidgetTable(value)) {
    const normalized = tableLine.trim();
    if (normalized) lines.push(normalized);
  }

  for (const key of WIDGET_CONTAINER_KEYS) {
    if (key in value) {
      lines.push(...collectWidgetLines(value[key], seen, depth + 1));
    }
  }
  return lines;
}

function readDirectPrimitiveText(viewModel: Record<string, unknown> | null): string | null {
  if (!viewModel || isNonAnswerNode(viewModel)) return null;
  if (Array.isArray(viewModel.primitives) && viewModel.primitives.length > 0) return null;
  const primitive = isRecord(viewModel.primitive) ? viewModel.primitive : null;
  if (!primitive || isNonAnswerNode(primitive)) return null;
  return typeof primitive.text === "string" && primitive.text.length > 0 ? primitive.text : null;
}

function extractWsSectionText(section: unknown): string {
  if (!isRecord(section) || isNonAnswerNode(section)) return "";
  const viewModel = isRecord(section.view_model) ? section.view_model : null;
  if (viewModel && isNonAnswerNode(viewModel)) return "";
  const directText = readDirectPrimitiveText(viewModel);
  if (directText !== null) return directText;
  return collectWidgetLines(viewModel ?? section, new Set()).join("\n");
}

/**
 * Extract per-section text preserving original section slot indices so subsequent
 * JSON-patch paths (`/sections/<idx>/...`) align with the right slot.
 */
export function extractWsSectionsText(sections: readonly unknown[] | undefined): string[] {
  if (!Array.isArray(sections)) return [];
  return sections.map((section) => extractWsSectionText(section));
}

/**
 * Apply Meta AI JSON-patch operations targeting section primitive text paths.
 * Returns true if any section text was modified.
 */
export function applyWsPatchOperations(
  rawSections: string[],
  operations: ReadonlyArray<{ op?: string; path?: string; value?: unknown }> | undefined
): boolean {
  let changed = false;
  for (const op of operations || []) {
    if (typeof op.path !== "string" || typeof op.value !== "string") continue;
    const match = SECTION_TEXT_PATH_RE.exec(op.path);
    if (!match) continue;
    const idx = Number(match[1]);
    if (idx < 0 || idx >= 64) continue;
    while (rawSections.length <= idx) rawSections.push("");

    if (op.op === "delta") {
      rawSections[idx] += op.value;
      changed = true;
    } else if (op.op === "replace" || op.op === "add") {
      rawSections[idx] = op.value;
      changed = true;
    }
  }
  return changed;
}

/**
 * Reconcile buffered SSE `deltas` against a new canonical text value so that
 * `deltas.join("") === nextText` always holds without duplicating or mid-slicing
 * text across interleaved `patch` and `full` frames.
 */
export function reconcileStreamDeltas(
  deltas: string[],
  emittedText: string,
  nextText: string
): string {
  if (nextText === emittedText) return emittedText;

  if (nextText.startsWith(emittedText)) {
    const suffix = nextText.slice(emittedText.length);
    if (suffix) deltas.push(suffix);
    return nextText;
  }

  let matched = 0;
  let keepCount = 0;
  while (keepCount < deltas.length) {
    const chunk = deltas[keepCount];
    if (nextText.startsWith(chunk, matched)) {
      matched += chunk.length;
      keepCount++;
    } else {
      break;
    }
  }

  deltas.length = keepCount;
  const remainder = nextText.slice(matched);
  if (remainder) deltas.push(remainder);
  return nextText;
}
