/**
 * Inline image types a target accepts. One image it rejects fails the whole request, and the
 * stored image fails every later turn too, so the image is replaced by a text note naming the
 * type and the target. The bytes are never echoed.
 *  - xAI accepts png, jpeg and webp only (OpenCode 2.4.5, `session/model-request.ts`).
 *  - OpenAI and Codex Responses reject svg, bmp and tiff (Hermes 0.23.6,
 *    `agent/codex_responses_adapter.py`).
 * Only `data:image/...` URLs are judged; a remote URL is left to the provider.
 */
type Target = "xai" | "openai" | "codex";
type JsonRecord = Record<string, unknown>;

const XAI_TYPES = ["png", "jpeg", "webp"];
const OPENAI_TYPES = ["png", "jpeg", "gif", "webp"];
const ACCEPTED: Record<Target, string[]> = {
  xai: XAI_TYPES,
  openai: OPENAI_TYPES,
  codex: OPENAI_TYPES,
};
const DATA_IMAGE = /^data:image\/([^;,\s]+)/i;

const isRecord = (v: unknown): v is JsonRecord => !!v && typeof v === "object" && !Array.isArray(v);

function inlineImageSubtype(part: JsonRecord): string | null {
  if (part.type !== "image_url" && part.type !== "input_image") return null;
  const raw = part.image_url;
  const url = typeof raw === "string" ? raw : isRecord(raw) ? raw.url : null;
  const match = typeof url === "string" ? DATA_IMAGE.exec(url.trim()) : null;
  return match ? match[1].toLowerCase() : null;
}

function noteFor(part: JsonRecord, subtype: string, target: Target): JsonRecord {
  const accepted = ACCEPTED[target].join(", ");
  return {
    type: part.type === "input_image" ? "input_text" : "text",
    text: `[Image omitted: image/${subtype} is not supported by ${target} (accepted: ${accepted}).]`,
  };
}

function filterParts(parts: unknown[], target: Target): unknown[] | null {
  let changed = false;
  const next = parts.map((part) => {
    const subtype = isRecord(part) ? inlineImageSubtype(part) : null;
    if (!isRecord(part) || subtype === null) return part;
    if (ACCEPTED[target].includes(subtype === "jpg" ? "jpeg" : subtype)) return part;
    changed = true;
    return noteFor(part, subtype, target);
  });
  return changed ? next : null;
}

/** Replace unsupported inline images in `messages` and `input`. Returns `body` itself when none. */
export function replaceUnsupportedImages<T>(body: T, target: Target): T {
  if (!isRecord(body)) return body;
  let out: JsonRecord | null = null;
  for (const key of ["messages", "input"]) {
    const items = body[key];
    if (!Array.isArray(items)) continue;
    let changed = false;
    const next = items.map((item) => {
      const parts =
        isRecord(item) && Array.isArray(item.content) ? filterParts(item.content, target) : null;
      if (!parts) return item;
      changed = true;
      return { ...(item as JsonRecord), content: parts };
    });
    if (changed) out = { ...(out ?? body), [key]: next };
  }
  return (out ?? body) as T;
}
