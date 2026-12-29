import { z } from "zod";

import { sniffCursorImageFormat } from "./cursorImages.ts";
import { logger } from "./logger.ts";

const log = logger("OLLAMA");
// Roles named in log lines; any other caller-supplied role is logged as "other".
const LOGGED_ROLES = new Set(["system", "assistant", "tool"]);
const objectSchema = z.record(z.string(), z.unknown());
const formatSchema = z.union([z.literal("json"), objectSchema]);
const messagesSchema = z.array(z.unknown());
const imageMessageSchema = z.object({ images: z.array(z.string()).nonempty() }).passthrough();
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

export function translateOllamaChatRequest(body: Record<string, unknown>): Record<string, unknown> {
  const { options, format, keep_alive: _keepAlive, ...translated } = body;
  applyOllamaOptions(translated, options);

  const parsedMessages = messagesSchema.safeParse(translated.messages);
  if (parsedMessages.success) {
    translated.messages = parsedMessages.data.map(translateMessageImages);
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
