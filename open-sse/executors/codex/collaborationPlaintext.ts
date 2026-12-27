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

type JsonRecord = Record<string, unknown>;

const CODEX_COLLABORATION_NAMESPACE = "collaboration";
const DEFAULT_ALIAS_NAMESPACE = "agents";
const FALLBACK_ALIAS_PREFIX = "codex_agents";

const PLAINTEXT_COLLABORATION_TOOLS: ReadonlySet<string> = new Set([
  "spawn_agent",
  "send_message",
  "followup_task",
]);

const SSE_BLOCK_SEP_RE = /\r?\n\r?\n/;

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
  if (envValue === undefined || envValue.trim() === "") return false;
  const normalized = envValue.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes" || normalized === "on";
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
    if (nsName === CODEX_COLLABORATION_NAMESPACE && Array.isArray(entry.tools)) {
      for (const subTool of entry.tools) {
        if (
          isPlainObject(subTool) &&
          typeof subTool.name === "string" &&
          PLAINTEXT_COLLABORATION_TOOLS.has(subTool.name)
        ) {
          state.hasCollaborationTools = true;
        }
      }
    }
  }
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
  if (Array.isArray(body.input)) {
    for (const item of body.input) {
      if (isPlainObject(item) && item.type === "additional_tools") {
        inspectToolList(item.tools, declaredNamespaces, state);
      }
    }
  }

  if (!state.hasCollaborationTools) return null;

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

function stripEncryptedFlag(schema: unknown): unknown {
  if (!isPlainObject(schema)) return schema;
  let changed = false;
  const copy: JsonRecord = { ...schema };

  if ("encrypted" in copy) {
    delete copy.encrypted;
    changed = true;
  }

  for (const unionKey of ["anyOf", "oneOf"] as const) {
    const branches = copy[unionKey];
    if (Array.isArray(branches)) {
      let branchChanged = false;
      const nextBranches = branches.map((branch) => {
        const stripped = stripEncryptedFlag(branch);
        if (stripped !== branch) branchChanged = true;
        return stripped;
      });
      if (branchChanged) {
        copy[unionKey] = nextBranches;
        changed = true;
      }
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

function rewriteToolChoice(toolChoice: unknown, alias: string): unknown {
  if (!isPlainObject(toolChoice)) return toolChoice;

  if (toolChoice.type === "function" && toolChoice.namespace === CODEX_COLLABORATION_NAMESPACE) {
    return { ...toolChoice, namespace: alias };
  }

  if (toolChoice.type === "allowed_tools" && Array.isArray(toolChoice.tools)) {
    let changed = false;
    const nextTools = toolChoice.tools.map((descriptor) => {
      if (isPlainObject(descriptor) && descriptor.namespace === CODEX_COLLABORATION_NAMESPACE) {
        changed = true;
        return { ...descriptor, namespace: alias };
      }
      return descriptor;
    });
    if (changed) return { ...toolChoice, tools: nextTools };
  }

  return toolChoice;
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
  if (nextTools !== body.tools) {
    body.tools = nextTools;
  }

  if (Array.isArray(body.input)) {
    let inputChanged = false;
    const nextInput = body.input.map((item) => {
      if (!isPlainObject(item)) return item;
      if (item.type === "additional_tools") {
        const nextAddTools = rewriteToolDeclarations(item.tools, alias);
        if (nextAddTools !== item.tools) {
          inputChanged = true;
          return { ...item, tools: nextAddTools };
        }
        return item;
      }
      if (item.type === "function_call" && item.namespace === CODEX_COLLABORATION_NAMESPACE) {
        inputChanged = true;
        return { ...item, namespace: alias };
      }
      return item;
    });
    if (inputChanged) {
      body.input = nextInput;
    }
  }

  if (body.tool_choice !== undefined) {
    const nextChoice = rewriteToolChoice(body.tool_choice, alias);
    if (nextChoice !== body.tool_choice) {
      body.tool_choice = nextChoice;
    }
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

  let changed = false;
  let next: JsonRecord = payload;

  if (payload.item !== undefined) {
    const rewrittenItem = rewriteFunctionCallItem(payload.item, alias);
    if (rewrittenItem.changed) {
      next = { ...next, item: rewrittenItem.item };
      changed = true;
    }
  }

  if (isPlainObject(payload.response) && payload.response.output !== undefined) {
    const rewrittenOutput = rewriteOutputArray(payload.response.output, alias);
    if (rewrittenOutput.changed) {
      next = {
        ...(next === payload ? { ...payload } : next),
        response: {
          ...payload.response,
          output: rewrittenOutput.output,
        },
      };
      changed = true;
    }
  }

  if (payload.output !== undefined) {
    const rewrittenOutput = rewriteOutputArray(payload.output, alias);
    if (rewrittenOutput.changed) {
      next = {
        ...(next === payload ? { ...payload } : next),
        output: rewrittenOutput.output,
      };
      changed = true;
    }
  }

  return { payload: next, changed };
}

function rewriteSseBlock(block: string, alias: string): string {
  if (!block.includes(alias)) return block;

  const lineSep = block.includes("\r\n") ? "\r\n" : "\n";
  const trailingSepMatch = block.match(/(\r?\n)+$/);
  const trailingSep = trailingSepMatch ? trailingSepMatch[0] : "";
  const bodyText = trailingSep ? block.slice(0, -trailingSep.length) : block;
  const lines = bodyText.split(/\r?\n/);

  const nonDataLines: string[] = [];
  const dataLines: string[] = [];
  let dataPrefix = "data: ";

  for (const line of lines) {
    if (line.startsWith("data:")) {
      if (dataLines.length === 0) {
        dataPrefix = line.startsWith("data: ") ? "data: " : "data:";
      }
      dataLines.push(line.slice("data:".length).trimStart());
    } else {
      nonDataLines.push(line);
    }
  }

  if (dataLines.length === 0) return block;
  const rawData = dataLines.join("\n");
  if (!rawData || rawData === "[DONE]") return block;

  try {
    const parsed = JSON.parse(rawData);
    const rewritten = rewriteCodexCollaborationPayload(parsed, alias);
    if (!rewritten.changed) return block;
    const serialized = JSON.stringify(rewritten.payload);
    return [...nonDataLines, `${dataPrefix}${serialized}`].join(lineSep) + trailingSep;
  } catch {
    return block;
  }
}

/**
 * Wrap a streaming SSE or non-streaming JSON Responses `Response` so aliased
 * collaboration tool calls are restored to `namespace: "collaboration"` with
 * `encrypted_function_args: []` on the three plaintext-message tools.
 */
export async function rewriteCodexCollaborationResponse(
  response: Response,
  alias: string | null,
  assumeSse = false
): Promise<Response> {
  if (!alias || !response.ok) return response;

  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  const isSse = contentType.includes("text/event-stream") || (assumeSse && contentType === "");

  if (isSse && response.body) {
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

    return new Response(response.body.pipeThrough(transform), {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  if (contentType.includes("application/json")) {
    const rawText = await response.text();
    let nextText = rawText;
    try {
      const parsed = JSON.parse(rawText);
      const rewritten = rewriteCodexCollaborationPayload(parsed, alias);
      if (rewritten.changed) {
        nextText = JSON.stringify(rewritten.payload);
      }
    } catch {
      // Preserve non-JSON or malformed upstream bodies verbatim.
    }
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    return new Response(nextText, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
}
