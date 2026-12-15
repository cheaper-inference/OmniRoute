import { z } from "zod";

const objectSchema = z.record(z.string(), z.unknown());
const formatSchema = z.union([z.literal("json"), objectSchema]);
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

  const parsedFormat = formatSchema.safeParse(format);
  if (parsedFormat.success && !Object.hasOwn(translated, "response_format")) {
    translated.response_format =
      parsedFormat.data === "json"
        ? { type: "json_object" }
        : { type: "json_schema", json_schema: { name: "response", schema: parsedFormat.data } };
  }

  return translated;
}
