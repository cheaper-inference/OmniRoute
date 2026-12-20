// One-shot resend for a Claude feature an Anthropic-format endpoint refuses, the way Claude Code
// does (changelog 2.1.304, 2.1.275, 2.1.300, 2.1.321). Extracted from BaseExecutor.execute()
// (base.ts), like advisorRecovery.ts, to keep that file under its size cap.
//   400/422 "Input tag 'tool_reference'"  -> no tool search (no deferred tools, no tool_reference)
//   400/422 "Input tag 'advisor_2026…'"   -> no advisor tool
//   400 "tools.N.custom.input_schema"     -> that tool without parameters
//   429/529 on a request with speed:fast  -> the same request on standard speed
// Each feature is dropped at most once per execute(); `dropped` lets a re-run keep it dropped.
import { readErrorBodyText } from "../../utils/error.ts";
import { redactUrlQuerySecrets } from "../../utils/errorSanitization.ts";

type Body = Record<string, unknown>;

const TOOL_REFERENCES_REMOVED = "[Tool references removed - tools no longer available]";
const INPUT_TAG_RE = /Input tag '([\w.-]+)'/g;
const SCHEMA_INDEX_RE = /\btools\.(\d+)\.(?:custom\.)?input_schema\b/g;
const ADVISOR_TYPE_RE = /^advisor_\d+$/;
const SCHEMA_PREFIX = "schema:";

const asRecord = (value: unknown): Body | null =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Body) : null;

/** Each strip returns the new body, or null when the body has nothing of that feature. */
const isToolSearchTool = (tool: Body | null) =>
  typeof tool?.type === "string" && tool.type.startsWith("tool_search_tool");

/** The tools without the tool-search tool and without defer_loading; null when none was there. */
function withoutToolSearchTools(tools: unknown): unknown[] | null {
  if (!Array.isArray(tools)) return null;
  let changed = false;
  const kept = tools.flatMap((entry) => {
    const tool = asRecord(entry);
    if (isToolSearchTool(tool)) {
      changed = true;
      return [];
    }
    if (!tool || !("defer_loading" in tool)) return [entry];
    changed = true;
    const { defer_loading: _deferred, ...rest } = tool;
    return [rest];
  });
  return changed ? kept : null;
}

/** A tool_result block with its tool_reference parts replaced by one text part; else null. */
function withoutToolReferences(blockEntry: unknown): Body | null {
  const block = asRecord(blockEntry);
  const parts = block?.type === "tool_result" ? block.content : null;
  if (!block || !Array.isArray(parts)) return null;
  if (!parts.some((part) => asRecord(part)?.type === "tool_reference")) return null;
  const kept = parts.filter((part) => asRecord(part)?.type !== "tool_reference");
  return { ...block, content: [...kept, { type: "text", text: TOOL_REFERENCES_REMOVED }] };
}

/** The messages with every tool_reference replaced; null when none was there. */
function withoutMessageToolReferences(messages: unknown): unknown[] | null {
  if (!Array.isArray(messages)) return null;
  let changed = false;
  const kept = messages.map((entry) => {
    const message = asRecord(entry);
    const blocks = message?.content;
    if (!message || !Array.isArray(blocks)) return entry;
    const content = blocks.map((block) => withoutToolReferences(block) ?? block);
    if (content.every((block, index) => block === blocks[index])) return entry;
    changed = true;
    return { ...message, content };
  });
  return changed ? kept : null;
}

function stripToolSearch(body: Body): Body | null {
  const tools = withoutToolSearchTools(body.tools);
  const messages = withoutMessageToolReferences(body.messages);
  if (!tools && !messages) return null;
  return { ...body, ...(tools ? { tools } : {}), ...(messages ? { messages } : {}) };
}

function stripAdvisorTool(body: Body): Body | null {
  if (!Array.isArray(body.tools)) return null;
  const tools = body.tools.filter((tool) => !ADVISOR_TYPE_RE.test(String(asRecord(tool)?.type)));
  return tools.length === body.tools.length ? null : { ...body, tools };
}

function stripSpeed(body: Body): Body | null {
  if (!("speed" in body)) return null;
  const { speed: _speed, ...rest } = body;
  return rest;
}

/** A schema with no named property, no pattern property and no required list takes no parameters. */
const isEmptySchema = (schema: Body) =>
  Object.keys(asRecord(schema.properties) ?? {}).length === 0 &&
  Object.keys(asRecord(schema.patternProperties) ?? {}).length === 0 &&
  !schema.required;

/** Send the named tools without parameters; a tool that already has none is left alone. */
function stripSchemas(body: Body, names: Set<string>): Body | null {
  if (!Array.isArray(body.tools)) return null;
  let changed = false;
  const tools = body.tools.map((entry) => {
    const tool = asRecord(entry);
    const schema = asRecord(tool?.input_schema);
    if (!tool || !schema || !names.has(String(tool.name))) return entry;
    if (isEmptySchema(schema)) return entry;
    changed = true;
    return { ...tool, input_schema: { type: "object", properties: {} } };
  });
  return changed ? { ...body, tools } : null;
}

/**
 * A tool_choice must name a tool the request still declares, and needs at least one tool:
 * a removal that takes the forced tool, or the last tool, takes the choice with it.
 */
function withConsistentToolChoice(stripped: Body): Body {
  const choice = asRecord(stripped.tool_choice);
  if (!choice) return stripped;
  const tools = Array.isArray(stripped.tools) ? stripped.tools : [];
  const named = choice.type === "tool" && typeof choice.name === "string";
  const stillDeclared = !named || tools.some((tool) => asRecord(tool)?.name === choice.name);
  if (tools.length > 0 && stillDeclared) return stripped;
  const { tool_choice: _choice, ...rest } = stripped;
  return rest;
}

function strip(body: Body, key: string): Body | null {
  let stripped: Body | null = null;
  if (key === "tool_search") stripped = stripToolSearch(body);
  else if (key === "advisor") stripped = stripAdvisorTool(body);
  else if (key === "speed") return stripSpeed(body);
  else if (key.startsWith(SCHEMA_PREFIX)) {
    stripped = stripSchemas(body, new Set([key.slice(SCHEMA_PREFIX.length)]));
  }
  return stripped ? withConsistentToolChoice(stripped) : null;
}

/** Keep a freshly built body (re-run of the same URL, fallback URL) free of what an earlier 400 refused. */
export function reapplyDroppedClaudeFeatures(body: unknown, dropped: Set<string>): unknown {
  const record = asRecord(body);
  if (!record || dropped.size === 0) return body;
  let next = record;
  for (const key of dropped) next = strip(next, key) ?? next;
  if (next === record) return body;
  // The reverse tool-name map is non-enumerable: a spread copy drops it unless it is carried over.
  const toolNameMap = record._toolNameMap;
  if (toolNameMap instanceof Map && !(next._toolNameMap instanceof Map)) {
    Object.defineProperty(next, "_toolNameMap", {
      value: toolNameMap,
      enumerable: false,
      configurable: true,
      writable: true,
    });
  }
  return next;
}

export interface ClaudeFeatureRecoveryParams {
  response: Response;
  url: string;
  provider: string;
  body: unknown;
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
  /** Serializes (and, for Claude Code protocol, signs) the body before retrying. */
  serializeBody: (body: unknown) => string | Promise<string>;
  /** Features already dropped in this execute() (mutated). */
  dropped: Set<string>;
  /** The caller (a combo) owns the retry decision: the standard-speed resend is not sent. */
  skipUpstreamRetry?: boolean;
  log?: { info?: (tag: string, message: string) => void } | null;
}

export interface ClaudeFeatureRecoveryResult {
  response: Response;
  /** The (possibly rewritten) body: callers must keep using this one. */
  body: unknown;
}

/** The features a refusal names, in strip order; schema keys carry the tool name. */
function refusedFeatures(
  record: Body,
  status: number,
  errText: string,
  skipUpstreamRetry: boolean
): string[] {
  const keys: string[] = [];
  // The speed resend is a retry of the same request: a combo that asked for none makes that call.
  if (!skipUpstreamRetry && (status === 429 || status === 529) && record.speed === "fast") {
    keys.push("speed");
  }
  const tags = [...errText.matchAll(INPUT_TAG_RE)].map((match) => match[1]);
  if (tags.includes("tool_reference")) keys.push("tool_search");
  if (tags.some((tag) => ADVISOR_TYPE_RE.test(tag))) keys.push("advisor");
  if (status === 400 && Array.isArray(record.tools)) {
    for (const match of errText.matchAll(SCHEMA_INDEX_RE)) {
      const name = asRecord(record.tools[Number(match[1])])?.name;
      if (typeof name === "string") keys.push(SCHEMA_PREFIX + name);
    }
  }
  return keys;
}

const isClaudeShape = (provider: string) =>
  provider === "claude" || provider === "anthropic" || provider.startsWith("anthropic-compatible-");

/** Strip every refused feature that is not already dropped; returns the new body and what went. */
function stripRefused(record: Body, keys: string[], dropped: Set<string>) {
  // One schema refusal per execute(): a second one is a tool the client really sent wrong.
  const schemaDone = [...dropped].some((key) => key.startsWith(SCHEMA_PREFIX));
  let next = record;
  const applied: string[] = [];
  for (const key of keys) {
    if (dropped.has(key) || (schemaDone && key.startsWith(SCHEMA_PREFIX))) continue;
    const stripped = strip(next, key);
    if (!stripped) continue;
    next = stripped;
    applied.push(key);
  }
  return { next, applied };
}

export async function applyClaudeFeatureRecovery(
  params: ClaudeFeatureRecoveryParams
): Promise<ClaudeFeatureRecoveryResult> {
  const { response, body, dropped } = params;
  const record = asRecord(body);
  const status = response.status;
  const unchanged = { response, body };
  if (!record || !isClaudeShape(params.provider) || ![400, 422, 429, 529].includes(status)) {
    return unchanged;
  }

  const errText =
    status === 400 || status === 422
      ? await readErrorBodyText(response.clone()).catch(() => "")
      : "";
  const { next, applied } = stripRefused(
    record,
    refusedFeatures(record, status, errText, params.skipUpstreamRetry === true),
    dropped
  );
  if (applied.length === 0) return unchanged;
  for (const key of applied) dropped.add(key);

  params.log?.info?.(
    "CLAUDE_FEATURE_RETRY",
    `Upstream ${status} refused ${applied.join(", ")} on ${redactUrlQuerySecrets(params.url)}, retrying once without it`
  );
  const retryBody = await params.serializeBody(next);
  // The refused response is replaced: release its body, in parallel with the resend, as the
  // executor's own retries do. Reading a clone does not release the original branch.
  void response.body?.cancel().catch(() => undefined);
  return {
    response: await params.fetchFn(params.url, { ...params.fetchOptions, body: retryBody }),
    body: next,
  };
}
