// #24229 — Opt-in plaintext collaboration rewrite for Codex Responses requests.
//
// Codex CLI's multi_agent_v2 declares `spawn_agent`, `send_message`, and
// `followup_task` inside the `collaboration` namespace with `encrypted: true`
// on the `message` argument. The Codex backend returns ciphertext for those
// arguments, which sub-agents routed to non-Codex providers cannot decrypt.
//
// When enabled via `OMNIROUTE_CODEX_PLAINTEXT_COLLABORATION=true` (or
// `providerSpecificData.codexPlaintextCollaboration === true`), this helper:
//   1. Renames the `collaboration` namespace to a non-colliding alias (default
//      `agents`) on outgoing Codex requests (`tools`, `additional_tools`,
//      replayed `function_call` items, and `tool_choice`) and removes
//      `encrypted` from `message` on the three collaboration tools.
//   2. Rewrites matching `function_call` items on incoming Codex responses
//      (streaming SSE and non-streaming JSON) back to `namespace: "collaboration"`
//      and sets `encrypted_function_args: []` on the three calls so Codex CLI
//      delivers the arguments in plain text (`ToolCall::direct_source`).

import { plaintextCollaborationFields } from "../../translator/response/openai-responses/collaborationPlaintextMarker.ts";
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";

type JsonRecord = Record<string, unknown>;

const CODEX_COLLABORATION_NAMESPACE = "collaboration";
const DEFAULT_ALIAS_NAMESPACE = "agents";
const FALLBACK_ALIAS_PREFIX = "codex_agents";

const PLAINTEXT_COLLABORATION_TOOLS: ReadonlySet<string> = new Set([
  "spawn_agent",
  "send_message",
  "followup_task",
]);

const ENABLED_ENV_VALUES: ReadonlySet<string> = new Set(["1", "true", "yes", "on"]);
const SSE_BLOCK_SEP_RE = /\r?\n\r?\n/;
const SSE_LINE_PREFIX_RE = /(^|\n)\s*(event|data):/m;

function isPlainObject(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Whether the opt-in Codex plaintext collaboration rewrite is enabled.
 * Per-connection `providerSpecificData.codexPlaintextCollaboration` takes
 * precedence when explicitly set to a boolean; otherwise falls back to
 * `OMNIROUTE_CODEX_PLAINTEXT_COLLABORATION` (default OFF).
 */
export function codexPlaintextCollaborationEnabled(providerSpecificData?: unknown): boolean {
  if (isPlainObject(providerSpecificData)) {
    const perConnection = providerSpecificData.codexPlaintextCollaboration;
    if (typeof perConnection === "boolean") return perConnection;
  }
  const envValue = process.env.OMNIROUTE_CODEX_PLAINTEXT_COLLABORATION;
  if (!envValue) return false;
  return ENABLED_ENV_VALUES.has(envValue.trim().toLowerCase());
}

function hasPlaintextCollaborationSubTool(subTools: unknown): boolean {
  if (!Array.isArray(subTools)) return false;
  return subTools.some(
    (subTool) =>
      isPlainObject(subTool) &&
      typeof subTool.name === "string" &&
      PLAINTEXT_COLLABORATION_TOOLS.has(subTool.name)
  );
}

function inspectToolList(
  tools: unknown,
  declaredNamespaces: Set<string>,
  state: { hasCollaborationTools: boolean }
): void {
  if (!Array.isArray(tools)) return;
  for (const entry of tools) {
    if (!isPlainObject(entry) || entry.type !== "namespace") continue;
    const nsName = typeof entry.name === "string" ? entry.name.trim() : "";
    if (!nsName) continue;
    declaredNamespaces.add(nsName);
    if (nsName === CODEX_COLLABORATION_NAMESPACE && hasPlaintextCollaborationSubTool(entry.tools)) {
      state.hasCollaborationTools = true;
    }
  }
}

function pickNonCollidingAlias(declaredNamespaces: ReadonlySet<string>): string {
  if (!declaredNamespaces.has(DEFAULT_ALIAS_NAMESPACE)) {
    return DEFAULT_ALIAS_NAMESPACE;
  }
  if (!declaredNamespaces.has(FALLBACK_ALIAS_PREFIX)) {
    return FALLBACK_ALIAS_PREFIX;
  }
  let suffix = 2;
  while (declaredNamespaces.has(`${FALLBACK_ALIAS_PREFIX}_${suffix}`)) {
    suffix += 1;
  }
  return `${FALLBACK_ALIAS_PREFIX}_${suffix}`;
}

function getRequestInputItems(input: unknown): unknown[] {
  if (Array.isArray(input)) return input;
  return isPlainObject(input) ? [input] : [];
}

/**
 * Determine the non-colliding wire alias namespace for a Codex request if the
 * opt-in flag is enabled and the request declares collaboration multi-agent
 * tools (in `tools` or `input` `additional_tools` items). Returns `null` when
 * no rewrite should be performed.
 */
export function resolveCodexPlaintextCollaborationAlias(
  body: unknown,
  providerSpecificData?: unknown
): string | null {
  if (!codexPlaintextCollaborationEnabled(providerSpecificData) || !isPlainObject(body)) {
    return null;
  }

  const declaredNamespaces = new Set<string>();
  const state = { hasCollaborationTools: false };

  inspectToolList(body.tools, declaredNamespaces, state);
  for (const item of getRequestInputItems(body.input)) {
    if (isPlainObject(item) && item.type === "additional_tools") {
      inspectToolList(item.tools, declaredNamespaces, state);
    }
  }

  if (!state.hasCollaborationTools) return null;
  return pickNonCollidingAlias(declaredNamespaces);
}

function stripEncryptedUnionBranches(branches: unknown): {
  branches: unknown;
  changed: boolean;
} {
  if (!Array.isArray(branches)) return { branches, changed: false };
  let changed = false;
  const next = branches.map((branch) => {
    const stripped = stripEncryptedFlag(branch);
    if (stripped !== branch) changed = true;
    return stripped;
  });
  return changed ? { branches: next, changed: true } : { branches, changed: false };
}

function stripEncryptedFlag(schema: unknown): unknown {
  if (!isPlainObject(schema)) return schema;
  let changed = false;
  const copy: JsonRecord = { ...schema };

  if ("encrypted" in copy) {
    delete copy.encrypted;
    changed = true;
  }

  for (const unionKey of ["anyOf", "oneOf"] as const) {
    const res = stripEncryptedUnionBranches(copy[unionKey]);
    if (res.changed) {
      copy[unionKey] = res.branches;
      changed = true;
    }
  }

  return changed ? copy : schema;
}

function stripMessageEncryptedFromTool(tool: JsonRecord): JsonRecord {
  if (typeof tool.name !== "string" || !PLAINTEXT_COLLABORATION_TOOLS.has(tool.name)) {
    return tool;
  }
  const params = tool.parameters;
  if (!isPlainObject(params) || !isPlainObject(params.properties)) return tool;
  const messageSchema = params.properties.message;
  if (!isPlainObject(messageSchema)) return tool;

  const nextMessage = stripEncryptedFlag(messageSchema);
  if (nextMessage === messageSchema) return tool;

  return {
    ...tool,
    parameters: {
      ...params,
      properties: {
        ...params.properties,
        message: nextMessage,
      },
    },
  };
}

function rewriteToolDeclarations(tools: unknown, alias: string): unknown {
  if (!Array.isArray(tools)) return tools;
  let changed = false;
  const next = tools.map((entry) => {
    if (
      !isPlainObject(entry) ||
      entry.type !== "namespace" ||
      entry.name !== CODEX_COLLABORATION_NAMESPACE
    ) {
      return entry;
    }
    changed = true;
    const subTools = Array.isArray(entry.tools)
      ? entry.tools.map((subTool) =>
          isPlainObject(subTool) ? stripMessageEncryptedFromTool(subTool) : subTool
        )
      : entry.tools;
    return {
      ...entry,
      name: alias,
      ...(subTools !== undefined ? { tools: subTools } : {}),
    };
  });
  return changed ? next : tools;
}

function rewriteAllowedToolChoiceList(tools: unknown[], alias: string): unknown[] | null {
  let changed = false;
  const next = tools.map((descriptor) => {
    if (isPlainObject(descriptor) && descriptor.namespace === CODEX_COLLABORATION_NAMESPACE) {
      changed = true;
      return { ...descriptor, namespace: alias };
    }
    return descriptor;
  });
  return changed ? next : null;
}

function rewriteToolChoice(toolChoice: unknown, alias: string): unknown {
  if (!isPlainObject(toolChoice)) return toolChoice;

  if (toolChoice.type === "function" && toolChoice.namespace === CODEX_COLLABORATION_NAMESPACE) {
    return { ...toolChoice, namespace: alias };
  }

  if (toolChoice.type === "allowed_tools" && Array.isArray(toolChoice.tools)) {
    const nextTools = rewriteAllowedToolChoiceList(toolChoice.tools, alias);
    if (nextTools) return { ...toolChoice, tools: nextTools };
  }

  return toolChoice;
}

function rewriteInputItem(item: unknown, alias: string): unknown {
  if (!isPlainObject(item)) return item;
  if (item.type === "additional_tools") {
    const nextAddTools = rewriteToolDeclarations(item.tools, alias);
    return nextAddTools !== item.tools ? { ...item, tools: nextAddTools } : item;
  }
  if (item.type === "function_call" && item.namespace === CODEX_COLLABORATION_NAMESPACE) {
    return { ...item, namespace: alias };
  }
  return item;
}

function rewriteInput(input: unknown, alias: string): unknown {
  if (!Array.isArray(input)) {
    return rewriteInputItem(input, alias);
  }
  let changed = false;
  const next = input.map((item) => {
    const rewritten = rewriteInputItem(item, alias);
    if (rewritten !== item) changed = true;
    return rewritten;
  });
  return changed ? next : input;
}

/**
 * Rewrite an outgoing Codex Responses request body in place (with copy-on-write
 * for nested arrays/objects) when the opt-in plaintext collaboration setting is
 * enabled. Returns the wire alias used, or `null` when unchanged.
 */
export function rewriteCodexCollaborationRequest(
  body: Record<string, unknown>,
  providerSpecificData?: unknown
): string | null {
  const alias = resolveCodexPlaintextCollaborationAlias(body, providerSpecificData);
  if (!alias) return null;

  const nextTools = rewriteToolDeclarations(body.tools, alias);
  if (nextTools !== body.tools) body.tools = nextTools;

  const nextInput = rewriteInput(body.input, alias);
  if (nextInput !== body.input) body.input = nextInput;

  if (body.tool_choice !== undefined) {
    const nextChoice = rewriteToolChoice(body.tool_choice, alias);
    if (nextChoice !== body.tool_choice) body.tool_choice = nextChoice;
  }

  return alias;
}

function rewriteFunctionCallItem(
  item: unknown,
  alias: string
): { item: unknown; changed: boolean } {
  if (!isPlainObject(item)) return { item, changed: false };
  if (item.type !== "function_call" || item.namespace !== alias) {
    return { item, changed: false };
  }
  const name = typeof item.name === "string" ? item.name : undefined;
  return {
    item: {
      ...item,
      namespace: CODEX_COLLABORATION_NAMESPACE,
      ...plaintextCollaborationFields(CODEX_COLLABORATION_NAMESPACE, name),
    },
    changed: true,
  };
}

function rewriteOutputArray(output: unknown, alias: string): { output: unknown; changed: boolean } {
  if (!Array.isArray(output)) return { output, changed: false };
  let changed = false;
  const next = output.map((entry) => {
    const rewritten = rewriteFunctionCallItem(entry, alias);
    if (rewritten.changed) changed = true;
    return rewritten.item;
  });
  return changed ? { output: next, changed: true } : { output, changed: false };
}

function rewritePayloadResponse(
  responseField: unknown,
  alias: string
): { value: unknown; changed: boolean } {
  if (!isPlainObject(responseField) || responseField.output === undefined) {
    return { value: responseField, changed: false };
  }
  const rewritten = rewriteOutputArray(responseField.output, alias);
  if (!rewritten.changed) return { value: responseField, changed: false };
  return { value: { ...responseField, output: rewritten.output }, changed: true };
}

/**
 * Rewrite a parsed Responses API event or non-streaming response payload,
 * restoring `alias` -> `"collaboration"` on `function_call` items and stamping
 * `encrypted_function_args: []` on `spawn_agent`, `send_message`, and
 * `followup_task`.
 */
export function rewriteCodexCollaborationPayload(
  payload: unknown,
  alias: string
): { payload: unknown; changed: boolean } {
  if (!isPlainObject(payload)) return { payload, changed: false };

  const itemRes = rewriteFunctionCallItem(payload.item, alias);
  const respRes = rewritePayloadResponse(payload.response, alias);
  const outRes = rewriteOutputArray(payload.output, alias);

  if (!itemRes.changed && !respRes.changed && !outRes.changed) {
    return { payload, changed: false };
  }

  const next: JsonRecord = { ...payload };
  if (itemRes.changed) next.item = itemRes.item;
  if (respRes.changed) next.response = respRes.value;
  if (outRes.changed) next.output = outRes.output;
  return { payload: next, changed: true };
}

function splitSseBlockLines(block: string): {
  lineSep: string;
  trailingSep: string;
  nonDataLines: string[];
  dataLines: string[];
  dataPrefix: string;
} {
  const lineSep = block.includes("\r\n") ? "\r\n" : "\n";
  const trailingSepMatch = block.match(/(\r?\n)+$/);
  const trailingSep = trailingSepMatch ? trailingSepMatch[0] : "";
  const bodyText = trailingSep ? block.slice(0, -trailingSep.length) : block;

  const nonDataLines: string[] = [];
  const dataLines: string[] = [];
  let dataPrefix = "data: ";

  for (const line of bodyText.split(/\r?\n/)) {
    if (!line.startsWith("data:")) {
      nonDataLines.push(line);
      continue;
    }
    if (dataLines.length === 0) {
      dataPrefix = line.startsWith("data: ") ? "data: " : "data:";
    }
    dataLines.push(line.slice("data:".length).trimStart());
  }

  return { lineSep, trailingSep, nonDataLines, dataLines, dataPrefix };
}

function rewriteSseBlock(block: string, alias: string): string {
  if (!block.includes(alias)) return block;

  const { lineSep, trailingSep, nonDataLines, dataLines, dataPrefix } = splitSseBlockLines(block);
  if (dataLines.length === 0) return block;

  const rawData = dataLines.join("\n");
  if (!rawData || rawData === "[DONE]") return block;

  try {
    const rewritten = rewriteCodexCollaborationPayload(JSON.parse(rawData), alias);
    if (!rewritten.changed) return block;
    return (
      [...nonDataLines, `${dataPrefix}${JSON.stringify(rewritten.payload)}`].join(lineSep) +
      trailingSep
    );
  } catch {
    return block;
  }
}

function rewriteSseResponseStream(response: Response, alias: string): Response {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      while (true) {
        const separator = SSE_BLOCK_SEP_RE.exec(buffer);
        if (!separator) break;
        const blockEnd = separator.index + separator[0].length;
        const block = buffer.slice(0, blockEnd);
        buffer = buffer.slice(blockEnd);
        controller.enqueue(encoder.encode(rewriteSseBlock(block, alias)));
      }
    },
    flush(controller) {
      buffer += decoder.decode();
      if (buffer) {
        controller.enqueue(encoder.encode(rewriteSseBlock(buffer, alias)));
      }
    },
  });

  return new Response(response.body!.pipeThrough(transform), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

function rewriteBufferedSseText(rawText: string, alias: string): string {
  if (!rawText.includes(alias)) return rawText;
  const parts = rawText.split(/(\r?\n\r?\n)/);
  let out = "";
  for (let i = 0; i < parts.length; i += 2) {
    const block = parts[i] + (parts[i + 1] ?? "");
    if (block) out += rewriteSseBlock(block, alias);
  }
  return out;
}

function rewriteNonStreamingBodyText(rawText: string, alias: string): string {
  try {
    const rewritten = rewriteCodexCollaborationPayload(JSON.parse(rawText), alias);
    return rewritten.changed ? JSON.stringify(rewritten.payload) : rawText;
  } catch {
    // Untyped non-streaming responses may carry buffered SSE frames (see
    // nonStreamingResponseParse.ts); preserve non-JSON, non-SSE bodies verbatim.
    return SSE_LINE_PREFIX_RE.test(rawText) ? rewriteBufferedSseText(rawText, alias) : rawText;
  }
}

function rewriteJsonResponseBody(response: Response, alias: string): Response {
  const encoder = new TextEncoder();
  const abort = new AbortController();
  let started = false;
  // Defer body consumption to pull() with highWaterMark=0 so the executor's
  // response-start deadline only covers response arrival, native body handles
  // (#7536) stay untouched until downstream reads, and OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES
  // stays enforced before buffering/parsing JSON.
  const stream = new ReadableStream<Uint8Array>(
    {
      async pull(controller) {
        started = true;
        try {
          const rawText = await readResponseTextWithinCap(response, undefined, abort.signal);
          const nextText = rewriteNonStreamingBodyText(rawText, alias);
          if (nextText.length > 0) {
            controller.enqueue(encoder.encode(nextText));
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
      cancel(reason) {
        abort.abort(reason);
        if (!started) {
          void response.body?.cancel(reason).catch(() => {});
        }
      },
    },
    { highWaterMark: 0 }
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(stream, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/**
 * Wrap a streaming SSE or non-streaming JSON Responses `Response` so aliased
 * collaboration tool calls are restored to `namespace: "collaboration"` with
 * `encrypted_function_args: []` on the three plaintext-message tools.
 */
export function rewriteCodexCollaborationResponse(
  response: Response,
  alias: string | null,
  assumeSse = false
): Response {
  if (!alias || !response.ok) return response;

  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  const isSse = contentType.includes("text/event-stream") || (assumeSse && contentType === "");

  if (isSse) {
    return response.body ? rewriteSseResponseStream(response, alias) : response;
  }
  if (contentType.includes("application/json") || (contentType === "" && !assumeSse)) {
    return rewriteJsonResponseBody(response, alias);
  }
  return response;
}
