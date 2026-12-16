import { z } from "zod";

import { sniffCursorImageFormat } from "./cursorImages.ts";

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

export function translateOllamaChatRequest(body: Record<string, unknown>): Record<string, unknown> {
  const { options, format, keep_alive: _keepAlive, ...translated } = body;
  applyOllamaOptions(translated, options);

  const parsedMessages = messagesSchema.safeParse(translated.messages);
  if (parsedMessages.success) {
    translated.messages = parsedMessages.data.map((message) => {
      const parsedMessage = imageMessageSchema.safeParse(message);
      if (!parsedMessage.success) return message;

      const { images, content, ...rest } = parsedMessage.data;
      const parts = Array.isArray(content)
        ? [...content]
        : typeof content === "string" && content.length > 0
          ? [{ type: "text", text: content }]
          : [];
      for (const image of images) {
        const url = image.startsWith("data:")
          ? image
          : `data:image/${sniffCursorImageFormat(Buffer.from(image.slice(0, 16), "base64")) || "png"};base64,${image}`;
        parts.push({ type: "image_url", image_url: { url } });
      }
      return { ...rest, content: parts };
    });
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
