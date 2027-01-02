import { z } from "zod";

import { readToolId } from "../translator/helpers/toolCallHelper.ts";
import { sniffCursorImageFormat } from "./cursorImages.ts";
import { logger } from "./logger.ts";
import { asReasoningRecord, getReadableReasoningValue } from "./reasoningFields.ts";

const log = logger("OLLAMA");
// Roles named in log lines; any other caller-supplied role is logged as "other".
const LOGGED_ROLES = new Set(["system", "assistant", "tool"]);
const objectSchema = z.record(z.string(), z.unknown());
const formatSchema = z.union([z.literal("json"), objectSchema]);
const messagesSchema = z.array(z.unknown());
const imageMessageSchema = z.object({ images: z.array(z.string()).nonempty() }).passthrough();
const toolIdSchema = z.union([z.string(), z.number()]).nullish();
const toolCallsSchema = z.array(
  z.looseObject({ id: toolIdSchema, function: z.looseObject({ name: z.string() }) })
);
const optionSchemas = {
  num_predict: z.number().int().positive(),
  stop: z.union([z.string(), z.array(z.string())]),
  temperature: z.number(),
  top_p: z.number(),
  seed: z.number().int(),
  frequency_penalty: z.number(),
  presence_penalty: z.number(),
};

function applyOllamaOptions(translated: Record<string, unknown>, options: unknown): void {
  const parsedOptions = objectSchema.safeParse(options);
  if (!parsedOptions.success) return;

  for (const [name, schema] of Object.entries(optionSchemas)) {
    const field = name === "num_predict" ? "max_tokens" : name;
    if (
      Object.hasOwn(translated, field) ||
      (field === "max_tokens" && Object.hasOwn(translated, "max_completion_tokens"))
    ) {
      continue;
    }

    const option = schema.safeParse(parsedOptions.data[name]);
    if (option.success) translated[field] = option.data;
  }
}

/**
 * Converts Ollama message content into OpenAI content parts that images can be appended to.
 * @param content - The `content` of an Ollama chat message.
 * @returns The content parts, or `null` when the content cannot be read as text.
 */
function toTextContentParts(content: unknown): unknown[] | null {
  if (Array.isArray(content)) return [...content];
  if (content === undefined || content === null || content === "") return [];
  if (typeof content === "string" || typeof content === "number" || typeof content === "boolean") {
    return [{ type: "text", text: String(content) }];
  }
  return null;
}

/**
 * Builds an OpenAI image content part from an Ollama base64 image or data URL.
 * @param image - Raw base64 image data or a `data:` URL.
 * @returns An `image_url` content part.
 */
function toImagePart(image: string): Record<string, unknown> {
  const url = image.startsWith("data:")
    ? image
    : `data:image/${sniffCursorImageFormat(Buffer.from(image.slice(0, 16), "base64")) || "png"};base64,${image}`;
  return { type: "image_url", image_url: { url } };
}

/**
 * Moves Ollama `images` into OpenAI image content parts on user messages.
 * OpenAI-format upstreams accept image parts only on user messages, so other roles lose their
 * images. A user message whose content cannot be read as text is returned unchanged.
 * @param message - One entry of the Ollama `messages` array.
 * @returns The translated message.
 */
function translateMessageImages(message: unknown): unknown {
  const parsedMessage = imageMessageSchema.safeParse(message);
  if (!parsedMessage.success) return message;

  const { images, content, ...rest } = parsedMessage.data;
  if (rest.role !== "user") {
    log.warn("Dropped images from a non-user Ollama chat message", {
      role: typeof rest.role === "string" && LOGGED_ROLES.has(rest.role) ? rest.role : "other",
      images: images.length,
    });
    return content === undefined ? rest : { ...rest, content };
  }

  const parts = toTextContentParts(content);
  if (!parts) {
    log.warn("Left an Ollama chat message with non-text content untranslated", {
      contentType: typeof content,
      images: images.length,
    });
    return message;
  }
  return { ...rest, content: [...parts, ...images.map(toImagePart)] };
}

/**
 * Moves the `thinking` of an assistant message into `reasoning_content`, the field that the
 * provider rules for replayed reasoning read. Ollama clients send it back with the tool calls.
 * @param message - One entry of the Ollama `messages` array.
 * @returns The message without `thinking`. Reasoning that it already has in another field is kept.
 */
function translateMessageThinking(message: unknown): unknown {
  const { thinking, ...rest } = asReasoningRecord(message);
  if (thinking === undefined || rest.role !== "assistant") return message;
  if (typeof thinking !== "string" || !thinking || getReadableReasoningValue(rest).trim()) {
    return rest;
  }
  return { ...rest, reasoning_content: thinking };
}

/** An assistant message with its tool calls, and the results up to the next assistant message. */
type ToolTurn = {
  index: number;
  calls: z.infer<typeof toolCallsSchema>;
  results: Array<Record<string, unknown>>;
};

/** Gives the results of a turn the ids of the calls they name, if every result without an id does. */
function linkTurn({ index, calls, results }: ToolTurn): void {
  if (!results.every((result) => toolIdSchema.safeParse(result.tool_call_id).success)) return;
  const answeredIds = new Set(results.map((result) => readToolId(result.tool_call_id)));
  const openCalls = calls
    // The position keeps the id the same on every later turn of the conversation.
    .map((call, i) => ({ call, id: readToolId(call.id) ?? `call_ollama_${index}_${i}` }))
    .filter(({ id }) => !answeredIds.has(id));
  const callsByName = new Map(
    [...Map.groupBy(openCalls, ({ call }): unknown => call.function.name)].map(
      ([name, group]) => [name, group.values()] as const
    )
  );

  const unlinked = results.filter((result) => readToolId(result.tool_call_id) === undefined);
  const matches = unlinked.map((result) => callsByName.get(result.tool_name)?.next().value);
  if (!matches.every((match) => match !== undefined)) return;
  matches.forEach(({ call, id }, i) => {
    call.id = id;
    unlinked[i].tool_call_id = id;
  });
}

/**
 * Turns the `tool_name` of Ollama tool results into call ids, as OpenAI-format upstreams expect.
 * Without ids, `ensureToolCallIds` matches the results by position, so parallel results that
 * arrive in another order end up on the wrong call.
 * @param messages - The Ollama `messages` array.
 * @returns The messages without `tool_name`. A turn that cannot be linked by name stays as it is.
 */
function linkToolResults(messages: unknown[]): unknown[] {
  const turns: ToolTurn[] = [];
  const results: ToolTurn["results"] = [];

  const linked = messages.map((message, index) => {
    const { data: copy } = objectSchema.safeParse(message);
    if (copy?.role === "assistant") {
      const { data: calls } = toolCallsSchema.safeParse(copy.tool_calls);
      turns.push({ index, calls: calls ?? [], results: [] });
      return calls ? { ...copy, tool_calls: calls } : message;
    }
    if (copy?.role !== "tool") return message;
    turns.at(-1)?.results.push(copy);
    results.push(copy);
    return copy;
  });

  turns.forEach(linkTurn);
  for (const result of results) delete result.tool_name;
  return linked;
}

export function translateOllamaChatRequest(body: Record<string, unknown>): Record<string, unknown> {
  const { options, format, keep_alive: _keepAlive, ...translated } = body;
  applyOllamaOptions(translated, options);

  const parsedMessages = messagesSchema.safeParse(translated.messages);
  if (parsedMessages.success) {
    translated.messages = linkToolResults(parsedMessages.data)
      .map(translateMessageImages)
      .map(translateMessageThinking);
  }

  const parsedFormat = formatSchema.safeParse(format);
  if (parsedFormat.success && !Object.hasOwn(translated, "response_format")) {
    translated.response_format =
      parsedFormat.data === "json"
        ? { type: "json_object" }
        : { type: "json_schema", json_schema: { name: "response", schema: parsedFormat.data } };
  }

  return translated;
}
