// Fields that, when literally named in an upstream 400 body, are safe to strip and
// retry once (FCC NIM-style recovery). Mirrors the existing context_management 400
// fallback in base.ts, generalized to these OpenAI-compat / NIM reasoning fields.
// `context_management` (9router#1468): Claude Code sends it top-level; strict
// anthropic-compatible gateways 400 with "context_management: Extra inputs are not
// permitted". The dedicated base.ts fallback only fires when OmniRoute's own
// contextEditing feature is enabled, so a client-sent field passed through
// untouched when the feature is off — this generic strip covers that case.
export const KNOWN_OFFENDING_FIELDS: readonly string[] = [
  "reasoning_budget",
  // OpenAI's reasoning-effort knob, sent top-level on Chat Completions.
  // Strict OpenAI-compatible gateways that don't implement it 400 with
  // "Unsupported parameter: reasoning_effort" — findOffendingField() must
  // recognize it so the reactive strip-and-retry in base.ts fires instead
  // of surfacing the 400 to the client.
  "reasoning_effort",
  "chat_template",
  "reasoning_content",
  "context_management",
  // GPT-5's Chat Completions-only output control. It can be present when a
  // routing rule substitutes a non-GPT OpenAI-compatible target (for example
  // Codex → GLM or Ollama Cloud), whose strict endpoint rejects it as an extra
  // field. Retrying without it is safe because it only changes output style.
  "verbosity",
  // Claude Code's top-level telemetry object. paramSupport.ts drops it up front
  // for claude-* model ids; this catches Claude-shaped gateways whose model id
  // does not contain "claude" and 400 with "diagnostics: Extra inputs are not
  // permitted".
  "diagnostics",
  // Sampling hint some models disable. Mistral: 400 "top_k sampling is not enabled for this
  // model" (live-verified). Dropping it only changes sampling, never the request's meaning.
  "top_k",
  // The usage option OmniRoute adds to streaming Chat Completions. Only usage data is lost
  // without it. Needs refusal wording too, see findOffendingField().
  "stream_options",
];

// "stream_options requires stream=true" names the field and does not refuse it.
const STREAM_OPTIONS_REFUSAL =
  /\b(?:extra|not supported|unsupported|unrecognized|unexpected|unknown)\b/i;

// A structured validation error can echo any text under `input`; its `loc` names the refused field,
// and detectRejectedTopLevelFields() reads that.
const refusesStreamOptions = (bodyText: string) =>
  pydanticDetail(bodyText).length === 0 && STREAM_OPTIONS_REFUSAL.test(bodyText);

const asObject = (value: unknown): Record<string, unknown> | null =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

function parseJsonObject(bodyText: string): Record<string, unknown> | null {
  try {
    return asObject(JSON.parse(bodyText));
  } catch {
    return null;
  }
}

function extractErrorMessage(
  record: Record<string, unknown>,
  err: Record<string, unknown>
): string {
  if (typeof err.message === "string") return err.message;
  return typeof record.message === "string" ? record.message : "";
}

// Mistral 400s when a reasoning-controlled model receives a non-default sampling param:
//   "temperature is controlled by reasoning_effort for this model; omit it or use 1.0."
// Checked BEFORE KNOWN_OFFENDING_FIELDS so `reasoning_effort` inside that message is not matched.
const SAMPLING_PARAM_REFUSAL_RE =
  /\b(temperature|top_p)\b\s+(?:is\s+controlled\s+by\s+reasoning_effort|sampling\s+is\s+not\s+enabled)\b/gi;

/** A refusal can name both params: pick the first one that the request still carries. */
function pickRefusedParam(named: string[], sent?: Record<string, unknown>): string | null {
  const fields = named.map((name) => name.toLowerCase());
  return fields.find((field) => sent?.[field] !== undefined) ?? fields[0] ?? null;
}

function findMistralSamplingRefusal(
  bodyText: string,
  sent?: Record<string, unknown>
): string | null {
  if (pydanticDetail(bodyText).length > 0) return null;
  const direct = Array.from(bodyText.matchAll(SAMPLING_PARAM_REFUSAL_RE), (match) => match[1]);
  if (direct.length > 0) return pickRefusedParam(direct, sent);
  const record = parseJsonObject(bodyText);
  if (!record) return null;
  const err = asObject(record.error) ?? record;
  if (String(err.code ?? record.code ?? "") !== "3051") return null;
  const param = typeof err.param === "string" ? err.param : "";
  const candidate = `${param} ${extractErrorMessage(record, err)}`;
  return pickRefusedParam(candidate.match(/\b(?:temperature|top_p)\b/gi) ?? [], sent);
}

/**
 * Return the first known-offending field literally named in a 400 body, or null. `sent` is the
 * request body: it tells which sampling param is still there when the refusal names both.
 */
export function findOffendingField(
  bodyText: string,
  sent?: Record<string, unknown>
): string | null {
  if (typeof bodyText !== "string" || !bodyText) return null;
  const samplingRefusal = findMistralSamplingRefusal(bodyText, sent);
  if (samplingRefusal) return samplingRefusal;
  for (const field of KNOWN_OFFENDING_FIELDS) {
    if (!bodyText.includes(field)) continue;
    if (field === "stream_options" && !refusesStreamOptions(bodyText)) continue;
    return field;
  }
  // A structured validation error names the refused field in `loc` and can echo any text in `input`.
  if (pydanticDetail(bodyText).length > 0) return null;
  return REASONING_OBJECT_REFUSAL.test(bodyText) ? "reasoning" : null;
}

/**
 * Regex to extract an unsupported parameter name from upstream 400 error text.
 * Matches:
 *   - "Unsupported parameter(s): thinking"
 *   - "Unsupported parameter: max_tokens"
 *   - "Unsupported parameter 'reasoning_budget'"
 */
export const UNSUPPORTED_PARAM_RE =
  /unsupported\s+parameter\w*(?:\s*\(s\))?[:\s]+["'`]?(\w+)["'`]?/i;

/**
 * Anthropic's wording for a retired sampling param:
 *   "`temperature` is deprecated for this model."
 * The name must be backtick-quoted so plain prose never matches.
 */
export const DEPRECATED_PARAM_RE = /`(\w+)`\s+is\s+deprecated\b/i;

// Stripping these changes what is asked, not how, so auto-learn must never block them.
const NON_STRIPPABLE_PARAMS = new Set([
  "model",
  "messages",
  "input",
  "contents",
  "system",
  "stream",
]);

/**
 * Extract a single unsupported parameter name from a 400 error body,
 * or null if the error does not match a known pattern.
 */
export function detectUnsupportedParam(bodyText: string): string | null {
  if (typeof bodyText !== "string" || !bodyText) return null;
  const name =
    UNSUPPORTED_PARAM_RE.exec(bodyText)?.[1] ?? DEPRECATED_PARAM_RE.exec(bodyText)?.[1] ?? null;
  return name && !NON_STRIPPABLE_PARAMS.has(name.toLowerCase()) ? name : null;
}

/**
 * Groq names a rejected per-message field as
 *   `'messages.3' : property 'reasoning_content' is unsupported`.
 * Every quantifier is bounded and the field class excludes quotes (ReDoS-safe).
 */
const MESSAGE_PROPERTY_REJECTED_RE =
  /messages\.\d{1,6}['"`]?\s{0,4}:\s{0,4}property\s{1,4}['"`]([A-Za-z0-9_]{1,64})['"`]\s{1,4}(?:is|was)\s{1,4}(?:unsupported|not\s{1,4}supported)/gi;

const MESSAGE_FIELD_NAME_RE = /^[a-z_][a-z0-9_]{0,63}$/;

// Removing these changes what a message says, not how it is encoded.
const NON_STRIPPABLE_MESSAGE_FIELDS = new Set(["content", "role", "tool_calls", "tool_call_id"]);

// Removing these destroys a `messages[*].tool_calls[*]` entry.
export const NON_STRIPPABLE_TOOL_CALL_FIELDS: ReadonlySet<string> = new Set([
  "id",
  "type",
  "function",
]);

/** True when `msg` or any of its `tool_calls[*]` entries carries `field`. */
export function messageHasRejectedField(msg: unknown, field: string): boolean {
  const record = asObject(msg);
  if (!record) return false;
  if (Object.hasOwn(record, field)) return true;
  if (NON_STRIPPABLE_TOOL_CALL_FIELDS.has(field) || !Array.isArray(record.tool_calls)) return false;
  return record.tool_calls.some((tc) => {
    const call = asObject(tc);
    return call !== null && Object.hasOwn(call, field);
  });
}

/**
 * Immutably remove `fields` from `messages[*]` and (excluding semantic tool-call keys)
 * `messages[*].tool_calls[*]`. Returns the original array reference when nothing changed.
 */
export function stripMessageFields(messages: unknown[], fields: readonly string[]): unknown[] {
  const toolCallFields = fields.filter((f) => !NON_STRIPPABLE_TOOL_CALL_FIELDS.has(f));
  let mutated = false;
  const next = messages.map((m) => {
    const msg = asObject(m);
    if (!msg) return m;
    const hasTop = fields.some((f) => Object.hasOwn(msg, f));
    let nextCalls: unknown[] | null = null;
    if (toolCallFields.length > 0 && Array.isArray(msg.tool_calls)) {
      let tcChanged = false;
      const mapped = msg.tool_calls.map((tc) => {
        const call = asObject(tc);
        if (!call || !toolCallFields.some((f) => Object.hasOwn(call, f))) return tc;
        tcChanged = true;
        const copy = { ...call };
        for (const f of toolCallFields) delete copy[f];
        return copy;
      });
      if (tcChanged) nextCalls = mapped;
    }
    if (!hasTop && !nextCalls) return m;
    mutated = true;
    const copy = { ...msg };
    for (const f of fields) delete copy[f];
    if (nextCalls) copy.tool_calls = nextCalls;
    return copy;
  });
  return mutated ? next : messages;
}

/**
 * The `detail` array of a pydantic/FastAPI validation error body: top level, under `error`,
 * or under `message` (Mistral wraps it as `{"object":"error","message":{"detail":[...]}}`).
 */
function pydanticDetail(bodyText: string): Array<{ type?: unknown; loc?: unknown }> {
  const record = parseJsonObject(bodyText);
  if (!record) return [];
  const detail = [
    record.detail,
    asObject(record.error)?.detail,
    asObject(record.message)?.detail,
  ].find(Array.isArray);
  return Array.isArray(detail) ? (detail as Array<{ type?: unknown; loc?: unknown }>) : [];
}

/** pydantic/FastAPI `extra_forbidden` entries whose `loc` passes through `messages` (including `tool_calls[*]`). */
function extraForbiddenMessageFields(bodyText: string): string[] {
  const fields: string[] = [];
  for (const item of pydanticDetail(bodyText)) {
    if (item?.type !== "extra_forbidden" || !Array.isArray(item.loc)) continue;
    const messagesIdx = item.loc.indexOf("messages");
    if (messagesIdx < 0) continue;
    const last = item.loc[item.loc.length - 1];
    if (typeof last !== "string") continue;
    const toolCallsIdx = item.loc.indexOf("tool_calls", messagesIdx + 1);
    if (toolCallsIdx > messagesIdx) {
      if (item.loc.slice(toolCallsIdx + 1, -1).includes("function")) continue;
      if (NON_STRIPPABLE_TOOL_CALL_FIELDS.has(last)) continue;
    }
    fields.push(last);
  }
  return fields;
}

// Stripping these would change what is asked for, so a validation error naming them is final.
const NON_STRIPPABLE_TOP_LEVEL_FIELDS = new Set([...NON_STRIPPABLE_PARAMS, "tools", "tool_choice"]);

// Optional hints that only select a service lane. A pydantic enum/literal error on one of
// these is safe to answer by dropping the field (Mistral: service_tier accepts only
// auto|standard_only, so an OpenAI "flex" 422s).
const DROPPABLE_ON_ENUM_ERROR = new Set(["service_tier"]);

/** True when the gateway wants a string where `response_format.json_schema` holds an object. */
export function isSchemaObjectRefusal(bodyText: string): boolean {
  return pydanticDetail(bodyText).some(
    (item) =>
      (item?.type === "string_type" || item?.type === "type_error.str") &&
      Array.isArray(item.loc) &&
      item.loc.join(".") === "body.response_format.json_schema"
  );
}

// Mistral can reject the client-side retry hint `maxRetries`. Other camelCase fields stay untouched.
const isDroppableTopLevelName = (name: unknown): name is string =>
  typeof name === "string" &&
  (MESSAGE_FIELD_NAME_RE.test(name) || name === "maxRetries") &&
  !NON_STRIPPABLE_TOP_LEVEL_FIELDS.has(name);

const FLAT_EXTRA_FIELD_RE =
  /\b(?:extra inputs are not permitted|extra_forbidden|unrecognized|unsupported parameter|unknown parameter|unexpected (?:field|parameter|keyword))\b/i;
const FLAT_ENUM_ERROR_RE = /\b(?:input should be|invalid.{0,80}value|enum|literal_error)\b/i;

function detectFlatJsonRejectedTopLevelField(
  bodyText: string,
  allowFlatEnvelope = false
): string | null {
  const record = parseJsonObject(bodyText);
  if (!record) return null;
  if (!allowFlatEnvelope && record.raw_status_code !== 422) return null;
  const err = asObject(record.error) ?? record;
  const param = err.param ?? record.param;
  if (
    typeof param !== "string" ||
    !MESSAGE_FIELD_NAME_RE.test(param) ||
    NON_STRIPPABLE_TOP_LEVEL_FIELDS.has(param)
  ) {
    return null;
  }
  const message = extractErrorMessage(record, err);
  return FLAT_EXTRA_FIELD_RE.test(message) ||
    (DROPPABLE_ON_ENUM_ERROR.has(param) && FLAT_ENUM_ERROR_RE.test(message))
    ? param
    : null;
}

function extractPydanticTopLevelField(item: { type?: unknown; loc?: unknown }): string | null {
  if (!item || !Array.isArray(item.loc) || item.loc.length !== 2 || item.loc[0] !== "body") {
    return null;
  }
  const name = item.loc[1];
  if (!isDroppableTopLevelName(name)) return null;
  const isEnumDrop =
    (item.type === "enum" || item.type === "literal_error") && DROPPABLE_ON_ENUM_ERROR.has(name);
  return item.type === "extra_forbidden" || isEnumDrop ? name : null;
}

/**
 * Top-level request fields a pydantic/FastAPI validation error (HTTP 422, also some 400s)
 * rejects: `extra_forbidden` on `loc: ["body", "<field>"]`, an enum/literal mismatch on a
 * field in DROPPABLE_ON_ENUM_ERROR, or a flat-JSON 422 envelope naming a droppable `param`
 * when `detail[]` is absent. Nested locs and semantic fields are never returned.
 */
export function detectRejectedTopLevelFields(
  bodyText: string,
  options: { allowFlatEnvelope?: boolean } = {}
): string[] {
  if (typeof bodyText !== "string" || !bodyText) return [];
  const fields = new Set<string>();
  const detail = pydanticDetail(bodyText);
  if (detail.length > 0) {
    for (const item of detail) {
      const name = extractPydanticTopLevelField(item);
      if (name) fields.add(name);
    }
    return [...fields];
  }
  const flatParam = detectFlatJsonRejectedTopLevelField(bodyText, options.allowFlatEnvelope);
  if (flatParam) fields.add(flatParam);
  return [...fields];
}

/**
 * Field names an upstream 400 rejects on individual `messages[*]` entries. Only
 * snake_case names up to 64 chars are returned, never semantic message fields.
 * `structuredOnly` limits detection to pydantic `extra_forbidden` `loc` paths.
 */
export function detectRejectedMessageFields(
  bodyText: string,
  options: { structuredOnly?: boolean } = {}
): string[] {
  if (typeof bodyText !== "string" || !bodyText) return [];
  // structuredOnly (HTTP 422): trust only pydantic `loc` entries, never prose that may be
  // user content echoed back in `detail[].input`.
  const candidates = [
    ...(options.structuredOnly
      ? []
      : Array.from(bodyText.matchAll(MESSAGE_PROPERTY_REJECTED_RE), (match) => match[1])),
    ...extraForbiddenMessageFields(bodyText),
  ];
  const fields = new Set<string>();
  for (const name of candidates) {
    if (MESSAGE_FIELD_NAME_RE.test(name) && !NON_STRIPPABLE_MESSAGE_FIELDS.has(name)) {
      fields.add(name);
    }
  }
  return [...fields];
}

/**
 * Reasoning fields a request can carry into an OpenAI-compatible upstream. Ordered
 * most to least common so the retry drops the real one first when several are set.
 */
export const REASONING_REQUEST_FIELDS: readonly string[] = [
  "reasoning_effort",
  "reasoning",
  "thinking",
  "think",
];

/**
 * Some upstreams reject thinking by naming the MODEL, not the offending field, so
 * neither `findOffendingField` nor `detectUnsupportedParam` can see anything to strip.
 * Ollama does this for non-thinking models such as Qwen3-Coder (an Instruct-only
 * build): `"Qwen3-Coder:latest" does not support thinking`. Matches:
 *   - `"<model>" does not support thinking`
 *   - `model X does not support reasoning`
 */
export const UNSUPPORTED_THINKING_RE = /does\s+not\s+support\s+(?:thinking|reasoning)\b/i;

// A 400 that refuses the nested `reasoning` object by name. It needs refusal wording next to the
// name; `reasoning.effort`, `messages.0.reasoning` and "reasoning models" do not match. The text is
// raw JSON, so a quote after the name can carry a backslash.
const REASONING_OBJECT_REFUSAL =
  /(?:extra inputs are not permitted|unrecognized request arguments? supplied|(?:unsupported|unknown|unrecognized) parameters?(?:\(s\))?)\W{0,6}(?:field\W{1,4})?reasoning(?![\w-]|\.\w)(?!\s{1,4}models?\b)|(?<![\w.-])reasoning\\?['"`]?\s{0,4}:\s{0,4}extra inputs are not permitted/i;

/** True when a 400 body says the model has no thinking mode at all. */
export function isUnsupportedThinkingError(bodyText: string): boolean {
  if (typeof bodyText !== "string" || !bodyText) return false;
  return UNSUPPORTED_THINKING_RE.test(bodyText);
}

const CACHE_CONTROL_REFUSAL =
  /\b(?:unexpected|unrecognized|unsupported|not permitted|not allowed|not recognized|not supported|invalid[_ ]field|extra (?:inputs?|fields?))\b/i;

/**
 * True when a 400 body refuses `cache_control` or an option under it. A block-cap 400 ("a maximum
 * of 4 blocks with cache_control") has no refusal wording: caching works there. In a structured
 * validation error only `loc` counts, because `input` echoes request text.
 */
export function isCacheControlRejection(bodyText: string): boolean {
  if (!CACHE_CONTROL_REFUSAL.test(bodyText)) return false;
  const detail = pydanticDetail(bodyText);
  if (detail.length === 0) return /\bcache_control\b/i.test(bodyText);
  return detail.some((item) => Array.isArray(item?.loc) && item.loc.includes("cache_control"));
}

/** Same object or array when nothing changed. Follows `content` only, never tool schemas. */
function withoutCacheMarkers(node: unknown, ttlOnly: boolean): unknown {
  if (Array.isArray(node)) {
    const next = node.map((item) => withoutCacheMarkers(item, ttlOnly));
    return next.some((item, i) => item !== node[i]) ? next : node;
  }
  if (!node || typeof node !== "object") return node;
  const { cache_control: marker, ...rest } = node as Record<string, unknown>;
  let next = node as Record<string, unknown>;
  if (marker !== undefined && !ttlOnly) next = rest;
  else if (marker && typeof marker === "object" && ("ttl" in marker || "scope" in marker)) {
    const { ttl: _ttl, scope: _scope, ...kept } = marker as Record<string, unknown>;
    next = { ...next, cache_control: kept };
  }
  const content = withoutCacheMarkers(next.content, ttlOnly);
  return content === next.content ? next : { ...next, content };
}

/**
 * Remove the `cache_control` markers from a request body (`ttlOnly`: keep each marker, drop its
 * `ttl`/`scope`). Changed arrays are rebuilt, not edited, because combo fallback reuses the
 * caller's objects. Returns true when something changed.
 */
export function stripCacheControl(body: Record<string, unknown>, ttlOnly: boolean): boolean {
  let changed = false;
  for (const key of ["system", "tools", "messages"]) {
    const next = withoutCacheMarkers(body[key], ttlOnly);
    if (next === body[key]) continue;
    body[key] = next;
    changed = true;
  }
  const top = { cache_control: body.cache_control };
  const nextTop = withoutCacheMarkers(top, ttlOnly) as { cache_control?: unknown };
  if (nextTop !== top) {
    if (nextTop.cache_control === undefined) delete body.cache_control;
    else body.cache_control = nextTop.cache_control;
    changed = true;
  }
  return changed;
}

/**
 * Anthropic's 400 message when a request carries an `advisor_redacted_result` whose
 * `encrypted_content` was produced by a different organization.
 */
export const ADVISOR_UNDECRYPTABLE_MESSAGE = "Advisor tool result content could not be processed.";

/** True when a 400 body is Anthropic's undecryptable-advisor-result error. */
export function isAdvisorUndecryptableError(bodyText: string): boolean {
  if (typeof bodyText !== "string" || !bodyText) return false;
  try {
    const parsed = JSON.parse(bodyText) as { error?: { message?: unknown } };
    return parsed?.error?.message === ADVISOR_UNDECRYPTABLE_MESSAGE;
  } catch {
    return false;
  }
}

/**
 * Replace the content of every `advisor_tool_result` block that holds an encrypted
 * `advisor_redacted_result` with an `advisor_tool_result_error` (`unavailable`). The
 * paired `server_tool_use` and every other block stay as they are, so the message
 * structure is unchanged. Returns the same body when nothing was replaced.
 */
export function replaceRedactedAdvisorResults<T>(body: T): { body: T; replaced: number } {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return { body, replaced: 0 };
  let replaced = 0;
  const nextMessages = messages.map((message) => {
    const content = (message as { content?: unknown } | null)?.content;
    if (!Array.isArray(content)) return message;
    let changed = false;
    const nextContent = content.map((block) => {
      const b = block as { type?: unknown; content?: { type?: unknown } } | null;
      if (b?.type !== "advisor_tool_result" || b.content?.type !== "advisor_redacted_result") {
        return block;
      }
      changed = true;
      replaced += 1;
      return {
        ...b,
        content: { type: "advisor_tool_result_error", error_code: "unavailable" },
      };
    });
    return changed ? { ...(message as object), content: nextContent } : message;
  });
  if (replaced === 0) return { body, replaced: 0 };
  return { body: { ...(body as object), messages: nextMessages } as T, replaced };
}
/** Immutably drop request fields Groq rejects with a 400. */
export function stripGroqUnsupportedFields<T extends Record<string, unknown>>(
  body: T,
  model?: string,
  forcedEffort?: string
): T {
  if (!body || typeof body !== "object") return body;
  const next: Record<string, unknown> = { ...body };
  delete next.logprobs;
  delete next.logit_bias;
  delete next.top_logprobs;
  // Groq Chat Completions accepts reasoning_effort, not the other protocol envelopes.
  const requestedEffort =
    forcedEffort ??
    next.reasoning_effort ??
    (next.reasoning as Record<string, unknown> | undefined)?.effort ??
    (next.output_config as Record<string, unknown> | undefined)?.effort;
  if (model === "openai/gpt-oss-20b" && (requestedEffort === "none" || requestedEffort === "low")) {
    next.reasoning_effort = "low";
  }
  delete next.reasoning;
  delete next.output_config;
  if (Array.isArray(next.messages)) {
    next.messages = next.messages.map((m) => {
      if (m && typeof m === "object") {
        const {
          name: _name,
          model: _model,
          messageId: _msgId,
          sender: _sender,
          // Groq rejects replayed reasoning on any message:
          // "'messages.N' : property 'reasoning_content' is unsupported".
          reasoning_content: _reasoningContent,
          ...rest
        } = m as Record<string, unknown>;

        return rest;
      }

      return m;
    });
  }
  return next as T;
}
