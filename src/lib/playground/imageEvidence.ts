import { z } from "zod";

const imageResult = z.object({
  type: z.literal("image_result"),
  image_url: z.string().min(1).max(8192),
  source_website_url: z.unknown().optional(),
  thumbnail_url: z.unknown().optional(),
  caption: z.unknown().optional(),
  image_width: z.unknown().optional(),
  image_height: z.unknown().optional(),
});

export interface ImageReference {
  url: string;
  source?: string;
  thumbnail?: string;
  caption?: string;
  width?: number;
  height?: number;
}

type Detail = "auto" | "low" | "high" | "original" | "unknown";
export type ImageEvidenceSnapshot = { images: ImageReference[]; detail: Detail | null };

function url(value: unknown) {
  if (typeof value !== "string" || value.length > 8192) return;
  try {
    const link = new URL(value);
    if (
      (link.protocol === "https:" || link.protocol === "http:") &&
      !link.username &&
      !link.password
    )
      return link.href;
  } catch {
    return;
  }
}

function positiveInt(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : undefined;
}

function record(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function imagePart(raw: unknown): { id: string; detail: Detail } | undefined {
  const item = record(raw);
  if (item.type !== "input_image" && item.type !== "image_url") return;
  const image = record(item.image_url);
  const id = item.file_id ?? image.url ?? item.image_url;
  const detail = image.detail ?? item.detail;
  if (
    typeof id === "string" &&
    id &&
    (detail === "auto" || detail === "low" || detail === "high" || detail === "original")
  )
    return { id, detail };
}

function parts(body: Record<string, unknown>) {
  const messages = body.input ?? body.messages;
  const result: { id: string; detail: Detail }[] = [];
  for (const row of Array.isArray(messages) ? messages : [messages]) {
    const message = record(row);
    if (message.role === "assistant") continue;
    const content = message.content;
    if (!Array.isArray(content)) continue;
    for (const raw of content) {
      const part = imagePart(raw);
      if (part) result.push(part);
    }
  }
  return result;
}

function* imageResults(
  frame: Record<string, unknown>,
  body: Record<string, unknown>
): Generator<unknown> {
  const items = Array.isArray(body.output)
    ? body.output
    : frame.type === "response.output_item.done" || frame.type === "response.output_item.added"
      ? [frame.item]
      : [];
  for (const entry of items) {
    const call = record(entry);
    if (
      call.type !== "web_search_call" ||
      !Array.isArray(call.results) ||
      (call.status && call.status !== "completed")
    )
      continue;
    for (const hit of call.results.slice(0, 100)) {
      yield hit;
    }
  }
}

function mergeImage(
  image: string,
  data: z.infer<typeof imageResult>,
  previous?: ImageReference
): ImageReference {
  return {
    url: image,
    source: url(data.source_website_url) ?? previous?.source,
    thumbnail: url(data.thumbnail_url) ?? previous?.thumbnail,
    caption:
      typeof data.caption === "string" && data.caption.trim()
        ? data.caption.trim().slice(0, 512)
        : previous?.caption,
    width: positiveInt(data.image_width) ?? previous?.width,
    height: positiveInt(data.image_height) ?? previous?.height,
  };
}

/**
 * Collect image references and provider-reported detail for one API request.
 * This observer never adds a tool, changes a tier or transmits local files.
 *
 * @param request - The caller's existing Responses or Chat Completions JSON body.
 * @returns A collector whose `read` accepts a parsed response or event, `push`
 * accepts SSE text chunks and returns true when the display needs refreshing,
 * and `snapshot` returns deduplicated references and the latest detail report.
 * Pass true as the second argument to `push` to flush the last event.
 * Malformed frames and unsupported results are ignored.
 */
export function createImageEvidence(request: Record<string, unknown>) {
  const originals = new Set(
    parts(request)
      .filter((part) => part.detail === "original")
      .map((part) => part.id)
  );
  const reported = new Map<string, Detail>();
  const images = new Map<string, ImageReference>();
  let buffer = "";
  let changed = false;
  function read(value: unknown) {
    const frame = record(value);
    const body = frame.response ? record(frame.response) : frame;
    if (originals.size) {
      for (const part of parts(body)) {
        if (originals.has(part.id)) {
          reported.set(part.id, part.detail);
          changed = true;
        }
      }
    }
    for (const hit of imageResults(frame, body)) {
      const parsed = imageResult.safeParse(hit);
      if (!parsed.success) continue;
      const data = parsed.data;
      const image = url(data.image_url);
      if (!image || (images.size >= 24 && !images.has(image))) continue;
      images.set(image, mergeImage(image, data, images.get(image)));
      changed = true;
    }
  }

  function push(chunk: string, finished = false) {
    // Raw text still goes to the API editor. Ignore oversized side-channel frames.
    buffer += chunk;
    const frames = buffer.split(/\r?\n\r?\n/);
    buffer = finished ? "" : (frames.pop() ?? "");
    if (buffer.length > 2_000_000) buffer = "";
    for (const event of frames) {
      if (event.length > 2_000_000) continue;
      const data = event
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart())
        .join("\n");
      if (!data || data === "[DONE]") continue;
      try {
        read(JSON.parse(data));
      } catch {
        /* Non-JSON SSE events remain in the raw response. */
      }
    }
    const updated = changed;
    changed = false;
    return updated;
  }

  function snapshot(): ImageEvidenceSnapshot {
    const downgrade = [...reported.values()].find((d) => d !== "original");
    const detail =
      originals.size === 0
        ? null
        : (downgrade ?? (reported.size === originals.size ? "original" : "unknown"));
    return { images: [...images.values()], detail };
  }
  return { read, push, snapshot };
}
