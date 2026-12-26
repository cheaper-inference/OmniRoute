import { z } from "zod";

const argsObject = z.record(z.string(), z.unknown());
const toolHistoryArguments = z.string().transform((value, ctx) => {
  try {
    const result = argsObject.safeParse(JSON.parse(value));
    if (result.success) return result.data;
  } catch {
    // An argument that cannot be represented as an Ollama object uses Chat Completions.
  }
  ctx.addIssue({ code: "custom", message: "Expected a JSON object" });
  return z.NEVER;
});

const toolHistoryCall = z.strictObject({
  id: z.string(),
  type: z.literal("function"),
  function: z.strictObject({ name: z.string(), arguments: toolHistoryArguments }),
});

const messageSchema = z.strictObject({
  role: z.enum(["system", "user", "assistant", "tool"]),
  content: z.string().nullish(),
  name: z.string().optional(),
  reasoning_content: z.string().nullable().optional(),
  tool_call_id: z.string().optional(),
  tool_calls: z.array(toolHistoryCall).optional(),
});

const functionTool = z.strictObject({
  type: z.literal("function"),
  function: z.strictObject({
    name: z.string(),
    description: z.string().optional(),
    parameters: argsObject.optional(),
    strict: z.literal(false).nullable().optional(),
  }),
});

// Use the native endpoint only for fields with a native equivalent. Explicit tool selection,
// reasoning effort, multimodal blocks, and custom provider parameters stay on Chat Completions.
const chatSchema = z.strictObject({
  model: z.string().optional(),
  messages: z.array(messageSchema),
  stream: z.boolean().optional(),
  stream_options: z.strictObject({ include_usage: z.boolean().optional() }).optional(),
  tools: z.array(functionTool).optional(),
  tool_choice: z.literal("auto").optional(),
  parallel_tool_calls: z.literal(true).optional(),
  n: z.literal(1).optional(),
  temperature: z.number().optional(),
  top_p: z.number().optional(),
  seed: z.number().int().optional(),
  stop: z
    .union([z.string(), z.array(z.string())])
    .nullable()
    .optional(),
  max_tokens: z.number().int().optional(),
  max_completion_tokens: z.number().int().optional(),
  frequency_penalty: z.number().optional(),
  presence_penalty: z.number().optional(),
});

type ChatMessage = z.output<typeof messageSchema>;

function collectToolNames(messages: ChatMessage[]): Map<string, string> {
  return new Map(
    messages.flatMap(({ tool_calls }) =>
      (tool_calls ?? []).map(({ id, function: fn }) => [id, fn.name] as const)
    )
  );
}

function getToolName(message: ChatMessage, toolNames: Map<string, string>): string | undefined {
  return toolNames.get(message.tool_call_id ?? "") || message.name;
}

export function canUseOllamaNativeChat(body: unknown): boolean {
  const result = chatSchema.safeParse(body);
  if (!result.success) return false;
  const toolNames = collectToolNames(result.data.messages);
  return result.data.messages.every((message) =>
    message.role === "tool" ? Boolean(getToolName(message, toolNames)) : !message.name
  );
}

function toNativeMessage(message: ChatMessage, toolNames: Map<string, string>) {
  const native = { role: message.role, content: message.content ?? "" };
  if (message.role === "tool") return { ...native, tool_name: getToolName(message, toolNames) };
  return {
    ...native,
    thinking: message.reasoning_content ?? undefined,
    tool_calls: message.tool_calls?.map(({ function: fn }, index) => ({
      type: "function",
      function: { index, ...fn },
    })),
  };
}

export function toOllamaNativeChat(body: unknown, model: string, stream: boolean) {
  const chat = chatSchema.parse(body);
  const toolNames = collectToolNames(chat.messages);
  return {
    model: chat.model ?? model,
    stream,
    messages: chat.messages.map((message) => toNativeMessage(message, toolNames)),
    tools: chat.tools?.map(({ function: { name, description, parameters } }) => ({
      type: "function",
      function: { name, description, parameters },
    })),
    options: {
      num_predict: chat.max_completion_tokens ?? chat.max_tokens,
      temperature: chat.temperature,
      top_p: chat.top_p,
      seed: chat.seed,
      stop: typeof chat.stop === "string" ? [chat.stop] : (chat.stop ?? undefined),
      frequency_penalty: chat.frequency_penalty,
      presence_penalty: chat.presence_penalty,
    },
  };
}
