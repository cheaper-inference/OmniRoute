import { getModelContextLimit } from "@/lib/modelCapabilities";
import { hasContextLengthEnvOverride, getTokenLimit } from "../services/contextManager.ts";
import { canUseOllamaNativeChat, toOllamaNativeChat } from "./ollamaCloudRequest.ts";

type JsonRecord = Record<string, unknown>;

const PROVIDER = "ollama-local";
const DATA_IMAGE = /^data:image\/[a-z0-9.+-]+;base64,([A-Za-z0-9+/=]+)$/i;

const isRecord = (value: unknown): value is JsonRecord =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

const isPositiveInt = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value > 0;

/** Text and base64 images of one multimodal message, or null for any other block. */
function splitContent(content: unknown[]): { text: string; images: string[] } | null {
  const texts: string[] = [];
  const images: string[] = [];
  for (const part of content) {
    if (!isRecord(part)) return null;
    if (part.type === "text" && typeof part.text === "string") {
      texts.push(part.text);
      continue;
    }
    const url = isRecord(part.image_url) ? part.image_url.url : undefined;
    const base64 = part.type === "image_url" && typeof url === "string" && DATA_IMAGE.exec(url);
    if (!base64) return null;
    images.push(base64[1]);
  }
  return { text: texts.join("\n"), images };
}

/**
 * num_ctx for a request: the client's options.num_ctx, else a SOURCED model limit
 * (CONTEXT_LENGTH_* env, per-model override, discovered window). The name heuristics and the
 * 128k generic default of resolveTokenLimit are skipped: a guessed window would make Ollama
 * allocate a context the machine may not have.
 */
function resolveNumCtx(model: string, clientNumCtx: unknown): number | undefined {
  if (isPositiveInt(clientNumCtx)) return clientNumCtx;
  const envLimit = hasContextLengthEnvOverride(PROVIDER) ? getTokenLimit(PROVIDER, model) : null;
  return envLimit ?? getModelContextLimit(PROVIDER, model) ?? undefined;
}

/** Message contents as plain text, with the base64 images of each message set aside. */
function splitMessages(messages: unknown[]) {
  const images: Array<string[] | undefined> = [];
  const out: unknown[] = [];
  for (const message of messages) {
    const parts = isRecord(message) && Array.isArray(message.content) ? message.content : null;
    const split = parts && splitContent(parts);
    if (parts && !split) return null;
    out.push(split ? { ...(message as JsonRecord), content: split.text } : message);
    images.push(split?.images.length ? split.images : undefined);
  }
  return { messages: out, images };
}

/**
 * The body in the shape the Ollama Cloud native mapper accepts, plus what that shape cannot
 * carry (data-URL images, options.num_ctx). Null: leave the request on /v1/chat/completions.
 */
function prepare(body: unknown) {
  if (!isRecord(body) || !Array.isArray(body.messages)) return null;
  const { options, ...rest } = body;
  const onlyNumCtx = isRecord(options) && Object.keys(options).every((k) => k === "num_ctx");
  if (options !== undefined && !onlyNumCtx) return null;
  const split = splitMessages(body.messages);
  if (!split) return null;
  const chatBody = { ...rest, messages: split.messages };
  if (!canUseOllamaNativeChat(chatBody)) return null;
  return {
    chatBody,
    images: split.images,
    clientNumCtx: isRecord(options) ? options.num_ctx : undefined,
  };
}

export function canUseOllamaLocalNativeChat(body: unknown): boolean {
  return prepare(body) !== null;
}

export function toOllamaLocalNativeChat(body: unknown, model: string, stream: boolean) {
  const prepared = prepare(body);
  if (!prepared) throw new Error("Request cannot use the Ollama native chat API");
  const native = toOllamaNativeChat(prepared.chatBody, model, stream);
  const numCtx = resolveNumCtx(native.model, prepared.clientNumCtx);
  return {
    ...native,
    messages: native.messages.map((message, index) =>
      prepared.images[index] ? { ...message, images: prepared.images[index] } : message
    ),
    options: numCtx === undefined ? native.options : { ...native.options, num_ctx: numCtx },
  };
}
