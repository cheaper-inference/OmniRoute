export type ParsedToolSearchArgsResult =
  | { ok: true; arguments: Record<string, unknown> }
  | { ok: false; error: string };

/** Parse model-emitted tool_search arguments into a plain object or return an explicit failure. */
export function tryParseToolSearchArgumentsObject(rawArgs: unknown): ParsedToolSearchArgsResult {
  if (rawArgs === undefined || rawArgs === null) return { ok: true, arguments: {} };
  if (typeof rawArgs === "object") {
    return !Array.isArray(rawArgs)
      ? { ok: true, arguments: rawArgs as Record<string, unknown> }
      : { ok: false, error: "tool_search arguments must be a JSON object" };
  }
  if (typeof rawArgs !== "string") {
    return { ok: false, error: "tool_search arguments must be a JSON object" };
  }
  if (!rawArgs.trim()) return { ok: true, arguments: {} };
  try {
    const parsed = JSON.parse(rawArgs);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "tool_search arguments must decode to a JSON object" };
    }
    return { ok: true, arguments: parsed as Record<string, unknown> };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Invalid JSON in tool_search arguments",
    };
  }
}

/** Parse model-emitted tool_search arguments into a plain object (`{query, limit, ...}`). */
export function parseToolSearchArgumentsObject(rawArgs: unknown): Record<string, unknown> {
  const parsed = tryParseToolSearchArgumentsObject(rawArgs);
  return parsed.ok ? parsed.arguments : {};
}

/** Build the completed native Responses `tool_search_call` output item (#24121). */
export function buildCompletedResponsesToolSearchCallItem(options: {
  callId: string;
  rawArgs: unknown;
}) {
  const { callId, rawArgs } = options;
  return {
    id: `tsc_${callId}`,
    type: "tool_search_call",
    call_id: callId,
    execution: "client",
    arguments: parseToolSearchArgumentsObject(rawArgs),
    status: "completed",
  };
}

export function buildResponsesToolCallItem(options: {
  callId: string;
  toolName: string;
  custom: boolean;
  toolSearch?: boolean;
  namespace?: string | null;
}) {
  const { callId, toolName, custom, toolSearch, namespace } = options;
  if (toolSearch) {
    return {
      id: `tsc_${callId}`,
      type: "tool_search_call",
      call_id: callId,
      execution: "client",
      arguments: {} as Record<string, unknown>,
      status: "in_progress",
    };
  }
  const item: {
    id: string;
    type: string;
    arguments?: string;
    input?: string;
    call_id: string;
    name: string;
    namespace?: string;
    status: string;
  } = {
    id: `fc_${callId}`,
    type: custom ? "custom_tool_call" : "function_call",
    ...(custom ? { input: "" } : { arguments: "" }),
    call_id: callId,
    name: toolName,
    status: "in_progress",
  };
  // Codex's ResponseItem::FunctionCall / CustomToolCall both accept an optional
  // `namespace` field and dispatch on it independently of `name` (see
  // codex-rs/protocol/src/models.rs and the `function_call_deserializes_optional_namespace`
  // round-trip test). Emit it whenever the request-side identity ledger resolved
  // the bare leaf back to a namespace sub-tool.
  if (namespace) item.namespace = namespace;
  return item;
}
