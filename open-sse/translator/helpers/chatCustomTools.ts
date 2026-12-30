type JsonRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonRecord =>
  !!value && typeof value === "object" && !Array.isArray(value);

const isChatCustom = (value: unknown): value is JsonRecord & { custom: JsonRecord } =>
  isRecord(value) && value.type === "custom" && isRecord(value.custom);

// A tool declaration or a tool_choice reference.
function toFunction(entry: unknown): unknown {
  if (!isChatCustom(entry)) return entry;
  // The rest of the wrapper stays: a client can put its cache marker there.
  const { custom, ...rest } = entry;
  const { name, description, parameters, input_schema, strict } = custom;
  return {
    ...rest,
    type: "function",
    function: {
      name,
      description,
      strict,
      parameters: parameters ??
        input_schema ?? {
          type: "object",
          properties: { input: { type: "string" } },
          required: ["input"],
        },
    },
  };
}

// The reply is always a `function` call, so a function tool wins over a custom tool with its name.
function toFunctions(tools: unknown[]): unknown[] {
  const names = new Set(
    tools.flatMap((tool) => (isRecord(tool) && isRecord(tool.function) ? [tool.function.name] : []))
  );
  return tools
    .filter((tool) => !isChatCustom(tool) || !names.has(tool.custom.name))
    .map(toFunction);
}

function toFunctionCall(call: unknown): unknown {
  if (!isChatCustom(call)) return call;
  const { custom, ...rest } = call;
  const args = JSON.stringify({ input: custom.input ?? "" });
  return { ...rest, type: "function", function: { name: custom.name, arguments: args } };
}

/**
 * Chat freeform tools (`{ type: "custom", custom }`) become functions with one `input` string, for
 * targets that have no freeform tools. Only top-level keys of `body` are replaced.
 */
export function unwrapChatCustomTools(body: JsonRecord): void {
  if (Array.isArray(body.tools)) body.tools = toFunctions(body.tools);
  if (Array.isArray(body.messages)) {
    body.messages = body.messages.map((message) =>
      isRecord(message) && Array.isArray(message.tool_calls)
        ? { ...message, tool_calls: message.tool_calls.map(toFunctionCall) }
        : message
    );
  }
  const choice = body.tool_choice;
  if (!isRecord(choice)) return;
  const allowed = choice.allowed_tools;
  body.tool_choice =
    isRecord(allowed) && Array.isArray(allowed.tools)
      ? { ...choice, allowed_tools: { ...allowed, tools: allowed.tools.map(toFunction) } }
      : toFunction(choice);
}
