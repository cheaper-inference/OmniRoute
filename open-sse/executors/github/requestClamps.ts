// GitHub Copilot rejects two OpenAI request values with a 400: the image `detail: "original"`
// hint (Responses `input_image` and chat `image_url`) and the top-level `service_tier` field.
// Clamp the first to the closest value Copilot accepts and drop the second. Arrays and parts
// are rebuilt, never edited: a combo fallback reuses the caller's objects.

type Json = Record<string, unknown>;

const isRecord = (value: unknown): value is Json =>
  !!value && typeof value === "object" && !Array.isArray(value);

function clampPart(part: unknown): unknown {
  if (!isRecord(part)) return part;
  if (part.type === "input_image" && part.detail === "original") return { ...part, detail: "auto" };
  const image = part.image_url;
  if (part.type === "image_url" && isRecord(image) && image.detail === "original") {
    return { ...part, image_url: { ...image, detail: "auto" } };
  }
  return part;
}

function clampParts(parts: unknown): unknown {
  if (!Array.isArray(parts)) return parts;
  const next = parts.map(clampPart);
  return next.some((part, i) => part !== parts[i]) ? next : parts;
}

/** Clamp `detail: "original"` in every message/input item that carries image parts. */
function clampItems(items: unknown): unknown {
  if (!Array.isArray(items)) return items;
  return items.map((item) => {
    if (!isRecord(item)) return item;
    // Message content parts, and the array a function_call_output can carry.
    const content = clampParts(item.content);
    const output = clampParts(item.output);
    if (content === item.content && output === item.output) return item;
    return {
      ...item,
      ...(content !== item.content ? { content } : {}),
      ...(output !== item.output ? { output } : {}),
    };
  });
}

/** Mutates `body` (the executor's own shallow copy); nested parts are replaced, not edited. */
export function applyCopilotRequestClamps(body: Json): void {
  if (Array.isArray(body.input)) body.input = clampItems(body.input);
  if (Array.isArray(body.messages)) body.messages = clampItems(body.messages);
  delete body.service_tier;
}
