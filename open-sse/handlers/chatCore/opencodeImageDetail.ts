/**
 * OpenCode's AI SDK file-part serializer omits `image_url.detail`, which makes wide,
 * text-dense screenshots fall back to low-detail vision sampling upstream.
 *
 * `isOpencodeClient` is the request's User-Agent / `x-opencode-*` header signal, NOT the
 * `provider` field: the provider is the upstream target and can be anything regardless of
 * which client sent the request. Gating on it keeps the detail default unchanged for every
 * other caller on every provider.
 *
 * This runs twice on the normal path, and both calls matter:
 *   - DURING translation (translateRequest, on the OpenAI pivot) — the Chat -> Responses
 *     translator defaults a missing detail to "auto", so the omission must be resolved while
 *     the part is still an `image_url`; once a detail exists the later pass can no longer tell
 *     that the client omitted it. On the pivot an Anthropic or Gemini image is an `image_url` too.
 *   - AFTER translation (prepareUpstreamBody) — covers native Responses requests and retry
 *     bodies that never passed through the Chat translator.
 */

export interface ImageDetailBody {
  messages?: unknown;
  input?: unknown;
  [key: string]: unknown;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

/**
 * Chat-shape `image_url` part. The OpenAI schema allows two spellings and the translator
 * accepts both: the canonical object `{ url, detail? }` and the shorthand string
 * `"data:..."` / `"https://..."`. OpenCode's serializer uses either, so both have to be
 * resolved here — a string left alone would be given the translator's generic "auto"
 * before the post-translation pass could see that the client omitted detail.
 */
function applyChatImageDetail(part: Record<string, unknown>): Record<string, unknown> {
  if (part.type !== "image_url") return part;
  const imageUrl = part.image_url;

  if (isPlainRecord(imageUrl)) {
    if (imageUrl.detail !== undefined) return part;
    return { ...part, image_url: { ...imageUrl, detail: "high" } };
  }

  // Shorthand string form. Normalize to the canonical object so a detail can live next to
  // the URL; the URL string itself is carried over byte-for-byte, never rebuilt. An empty
  // string has no URL to preserve and is left as-is rather than turned into `{ url: "" }`.
  if (typeof imageUrl === "string" && imageUrl.length > 0) {
    return { ...part, image_url: { url: imageUrl, detail: "high" } };
  }

  return part;
}

function applyImageDetail(body: ImageDetailBody): ImageDetailBody {
  let nextBody: ImageDetailBody = body;

  if (Array.isArray(body.messages)) {
    const messages = body.messages.map((message) => {
      if (!isPlainRecord(message) || !Array.isArray(message.content)) return message;

      let changed = false;
      const content = message.content.map((part) => {
        if (!isPlainRecord(part)) return part;
        const next = applyChatImageDetail(part);
        if (next !== part) changed = true;
        return next;
      });

      return changed ? { ...message, content } : message;
    });

    if (messages.some((message, index) => message !== body.messages?.[index])) {
      nextBody = { ...nextBody, messages };
    }
  }

  if (Array.isArray(body.input)) {
    const input = body.input.map((item) => {
      if (!isPlainRecord(item) || !Array.isArray(item.content)) return item;

      let changed = false;
      const content = item.content.map((part) => {
        if (!isPlainRecord(part)) return part;
        if (part.type !== "input_image" || part.detail !== undefined) return part;
        changed = true;
        return { ...part, detail: "high" };
      });

      return changed ? { ...item, content } : item;
    });

    if (input.some((item, index) => item !== body.input?.[index])) {
      nextBody = { ...nextBody, input };
    }
  }

  return nextBody;
}

export function defaultImageDetail<T extends ImageDetailBody>(
  body: T,
  isOpencodeClient: boolean
): T {
  if (!isOpencodeClient) return body;
  return applyImageDetail(body) as T;
}
