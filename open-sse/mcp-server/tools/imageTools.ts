/**
 * Image MCP tool handlers: generate, edit, list image models.
 *
 * Each handler is a thin server-to-server hop to OmniRoute's own OpenAI-compatible image
 * endpoints (`/v1/images/generations`, `/v1/images/edits`) through `omniRouteFetch`, so the
 * caller's identity, API-key policy, combo routing and usage accounting apply exactly as for
 * a direct HTTP call. Images are returned as native MCP `image` content blocks (base64), plus
 * a short text block with the model, revised prompt and any remote URL.
 */

import { logToolCall } from "../audit.ts";
import { toSafeMcpErrorMessage } from "../errorMessage.ts";
import { omniRouteFetch } from "../internalFetch.ts";
import { fetchUntrustedRemoteImage } from "../../utils/remoteMediaFetch.ts";

/** Image generation can take minutes on some providers; the default hop timeout is too short. */
const IMAGE_TIMEOUT_MS = 180_000;

export type GenerateImageArgs = {
  prompt: string;
  model: string;
  n?: number;
  size?: string;
  quality?: string;
  style?: string;
  background?: string;
  output_format?: string;
  negative_prompt?: string;
  seed?: number;
  extra?: Record<string, unknown>;
};

export type EditImageArgs = {
  prompt: string;
  model: string;
  images: string[];
  mask?: string;
  n?: number;
  size?: string;
  quality?: string;
  output_format?: string;
  extra?: Record<string, unknown>;
};

type McpTextBlock = { type: "text"; text: string };
type McpImageBlock = { type: "image"; data: string; mimeType: string };
type McpContent = McpTextBlock | McpImageBlock;

/** Sniff the mime type from the first bytes of a base64 payload (default: PNG). */
export function sniffImageMime(b64: string): string {
  const head = b64.slice(0, 16);
  if (head.startsWith("/9j/")) return "image/jpeg";
  if (head.startsWith("iVBOR")) return "image/png";
  if (head.startsWith("R0lGOD")) return "image/gif";
  if (head.startsWith("UklGR")) return "image/webp";
  if (head.startsWith("PHN2Zy") || head.startsWith("PD94bW")) return "image/svg+xml";
  return "image/png";
}

function stripDataUrl(value: string): { data: string; mime?: string } {
  const match = /^data:([^;,]+)?;base64,(.*)$/s.exec(value);
  return match ? { data: match[2], mime: match[1] } : { data: value };
}

/** Convert an `/v1/images/*` response into MCP content blocks. */
export function imageResponseToContent(result: unknown, model: string): McpContent[] {
  const record = (result && typeof result === "object" ? result : {}) as Record<string, unknown>;
  const items = Array.isArray(record.data) ? (record.data as unknown[]) : [];
  const content: McpContent[] = [];
  const notes: string[] = [];

  items.forEach((raw, index) => {
    const item = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    if (typeof item.b64_json === "string" && item.b64_json.length > 0) {
      const { data, mime } = stripDataUrl(item.b64_json);
      content.push({ type: "image", data, mimeType: mime || sniffImageMime(data) });
    }
    if (typeof item.url === "string" && item.url.length > 0 && !item.url.startsWith("data:")) {
      notes.push(`image ${index + 1} url: ${item.url}`);
    } else if (typeof item.url === "string" && item.url.startsWith("data:")) {
      const { data, mime } = stripDataUrl(item.url);
      if (!item.b64_json)
        content.push({ type: "image", data, mimeType: mime || sniffImageMime(data) });
    }
    if (typeof item.revised_prompt === "string" && item.revised_prompt) {
      notes.push(`image ${index + 1} revised_prompt: ${item.revised_prompt}`);
    }
  });

  const summary = `model: ${model}; images: ${content.filter((c) => c.type === "image").length}`;
  content.unshift({ type: "text", text: [summary, ...notes].join("\n") });
  return content;
}

function dropUndefined<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as T;
}

/** Upper bound for an image downloaded to be inlined as base64. */
const MAX_INLINE_IMAGE_BYTES = 12 * 1024 * 1024;
const INLINE_FETCH_TIMEOUT_MS = 30_000;

/**
 * Some providers answer with a hosted `url` instead of `b64_json` (and the OpenAI gpt-image
 * family rejects `response_format`, so it cannot be forced). Download those images so the MCP
 * client always receives native image blocks. Failures keep the url (surfaced as a text note).
 */
export async function inlineRemoteImages(result: unknown): Promise<unknown> {
  const record = (result && typeof result === "object" ? result : null) as Record<
    string,
    unknown
  > | null;
  if (!record || !Array.isArray(record.data)) return result;
  const data = await Promise.all(
    (record.data as unknown[]).map(async (raw) => {
      const item = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
      if (item.b64_json || typeof item.url !== "string" || !/^https:\/\//i.test(item.url)) {
        return raw;
      }
      try {
        // Destination guard (public hosts only, DNS-pinned) and a hard byte cap while reading.
        const remote = await fetchUntrustedRemoteImage(item.url, {
          enforceHttps: true,
          maxBytes: MAX_INLINE_IMAGE_BYTES,
          timeoutMs: INLINE_FETCH_TIMEOUT_MS,
        });
        if (remote.buffer.length === 0) return raw;
        return { ...item, b64_json: remote.buffer.toString("base64"), url: undefined };
      } catch {
        return raw;
      }
    })
  );
  return { ...record, data };
}

async function runImageTool(
  toolName: string,
  path: string,
  args: unknown,
  body: Record<string, unknown>,
  model: string
) {
  const start = Date.now();
  try {
    const result = await omniRouteFetch(path, {
      method: "POST",
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(IMAGE_TIMEOUT_MS),
    });
    const content = imageResponseToContent(await inlineRemoteImages(result), model);
    const hasImage = content.some((c) => c.type === "image");
    const hasUrl = content.some((c) => c.type === "text" && c.text.includes("url:"));
    const ok = hasImage || hasUrl;
    // Audit the shape, never the (potentially multi-MB) base64 payload.
    await logToolCall(
      toolName,
      args,
      { images: content.filter((c) => c.type === "image").length },
      Date.now() - start,
      ok,
      ok ? undefined : "upstream returned no image data"
    );
    if (!ok) {
      return {
        content: [{ type: "text" as const, text: "Error: upstream returned no image data" }],
        isError: true,
      };
    }
    return { content };
  } catch (err) {
    const msg = toSafeMcpErrorMessage(err);
    await logToolCall(toolName, args, null, Date.now() - start, false, msg);
    return { content: [{ type: "text" as const, text: `Error: ${msg}` }], isError: true };
  }
}

export async function handleGenerateImage(args: GenerateImageArgs) {
  const { extra, ...rest } = args;
  const body = dropUndefined({
    ...(extra ?? {}),
    ...rest,
    n: args.n ?? 1,
  });
  return runImageTool("omniroute_generate_image", "/v1/images/generations", args, body, args.model);
}

export async function handleEditImage(args: EditImageArgs) {
  const { extra, images, mask, ...rest } = args;
  const body = dropUndefined({
    ...(extra ?? {}),
    ...rest,
    images: images.map((image_url) => ({ image_url })),
    mask,
    n: args.n ?? 1,
  });
  return runImageTool("omniroute_edit_image", "/v1/images/edits", args, body, args.model);
}

/**
 * Lists image models from `/v1/models` (the same list any API key sees), which tags image
 * models with `type: "image"` / `output_modalities: ["image"]`. The management catalog behind
 * omniroute_list_models_catalog needs a management scope, so it is useless for a remote key
 * that only holds MCP scopes.
 */
export async function handleListImageModels(args: { provider?: string }) {
  const start = Date.now();
  try {
    const result = (await omniRouteFetch("/v1/models", { method: "GET" })) as {
      data?: Array<Record<string, unknown>>;
    };
    const provider = args.provider?.trim().toLowerCase();
    const models = (Array.isArray(result?.data) ? result.data : [])
      .filter((m) => {
        const id = typeof m.id === "string" ? m.id : "";
        const out = Array.isArray(m.output_modalities) ? m.output_modalities : [];
        const isImage = m.type === "image" || out.includes("image");
        return isImage && (!provider || id.toLowerCase().startsWith(`${provider}/`));
      })
      .map((m) => ({
        id: m.id,
        name: m.name,
        owned_by: m.owned_by,
        supported_sizes: m.supported_sizes,
        pricing: m.pricing,
      }));
    await logToolCall(
      "omniroute_list_image_models",
      args,
      { modelCount: models.length },
      Date.now() - start,
      true
    );
    const payload = { models, source: "v1_models" };
    return { content: [{ type: "text" as const, text: JSON.stringify(payload, null, 2) }] };
  } catch (err) {
    const msg = toSafeMcpErrorMessage(err);
    await logToolCall("omniroute_list_image_models", args, null, Date.now() - start, false, msg);
    return { content: [{ type: "text" as const, text: `Error: ${msg}` }], isError: true };
  }
}
