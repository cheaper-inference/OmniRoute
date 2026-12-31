import { randomUUID } from "node:crypto";
import { z } from "zod";
import { isJsonObject } from "../../utils/kieTask.ts";
import { isHttpUrl } from "../imageGeneration/imagePayload.ts";

const MIB = 1024 * 1024;

/**
 * KIE reads source photos from links and refuses file content, so a photo that arrives as bytes
 * goes through KIE's File Upload API first. This is a second KIE host: it receives the API key
 * only when a request carries bytes. A photo the caller sent as a link is never uploaded.
 * KIE serves the file from a temporary public link and deletes it 24 hours later.
 * https://docs.kie.ai/file-upload-api/upload-file-stream (2026-12-30)
 */
export const KIE_FILE_UPLOAD_URL = "https://kieai.redpandaai.co/api/file-stream-upload";
const KIE_UPLOAD_PATH = "images/user-uploads";
const KIE_UPLOAD_TIMEOUT_MS = 60_000;

/** Ceiling for the bytes of one request, on top of the per-photo limit of each model. */
export const MAX_KIE_UPLOAD_TOTAL_BYTES = 30 * MIB;

/** A refusal decided here (400) or by KIE's upload host, before any generation job exists. */
export class KieMediaError extends Error {
  readonly status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "KieMediaError";
    this.status = status;
  }
}

export interface KieUploadContext {
  token: string;
  /** Per-photo limit documented for the model, in MiB. */
  maxPhotoMib: number;
  signal?: AbortSignal | null;
}

interface KiePhoto {
  bytes: Buffer;
  mime: string;
  extension: string;
}

const isPng = (bytes: Buffer) => bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
const isJpeg = (bytes: Buffer) => bytes.subarray(0, 3).toString("hex") === "ffd8ff";
const isWebp = (bytes: Buffer) =>
  bytes.subarray(0, 4).toString("latin1") === "RIFF" &&
  bytes.subarray(8, 12).toString("latin1") === "WEBP";

const photoTooLarge = (maxPhotoMib: number) =>
  new KieMediaError(`KIE accepts source photos up to ${maxPhotoMib} MiB for this model`);

/** The type comes from the content: a multipart upload can declare any MIME. */
export function readKiePhoto(bytes: Buffer, maxPhotoMib: number): KiePhoto {
  if (bytes.length > maxPhotoMib * MIB) throw photoTooLarge(maxPhotoMib);
  if (isPng(bytes)) return { bytes, mime: "image/png", extension: "png" };
  if (isJpeg(bytes)) return { bytes, mime: "image/jpeg", extension: "jpg" };
  if (isWebp(bytes)) return { bytes, mime: "image/webp", extension: "webp" };
  throw new KieMediaError("KIE accepts PNG, JPEG or WebP source photos");
}

function decodePhoto(source: string, maxPhotoMib: number): KiePhoto {
  const comma = source.indexOf(",");
  const header = source.slice(0, Math.max(comma, 0)).toLowerCase();
  if (!header.startsWith("data:") || !header.endsWith(";base64")) {
    throw new KieMediaError("KIE source photos must be http(s) links or base64 data URLs");
  }
  // Refuse an oversized photo from its encoded length, before decoding it.
  const encodedLength = source.length - comma - 1;
  if (encodedLength > Math.ceil((maxPhotoMib * MIB) / 3) * 4) throw photoTooLarge(maxPhotoMib);
  return readKiePhoto(Buffer.from(source.slice(comma + 1), "base64"), maxPhotoMib);
}

/** One photo of the request: a link stays as it is, bytes are checked against the model's limit. */
export function readKieSource(source: string, maxPhotoMib: number): string | KiePhoto {
  return isHttpUrl(source) ? source : decodePhoto(source, maxPhotoMib);
}

function readUploadedLink(payload: unknown): string {
  const record = isJsonObject(payload) ? payload : {};
  const data = isJsonObject(record.data) ? record.data : {};
  const link = data.downloadUrl;
  if (typeof link === "string" && link.startsWith("https://")) return link;
  // The upload host can answer HTTP 200 with the failure in `code`.
  const code = Number(record.code);
  throw new KieMediaError("KIE file upload failed", code >= 400 && code <= 599 ? code : 502);
}

async function uploadPhoto(photo: KiePhoto, context: KieUploadContext): Promise<string> {
  // A repeated name overwrites the earlier file, so every upload gets its own.
  const fileName = `${randomUUID()}.${photo.extension}`;
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(photo.bytes)], { type: photo.mime }), fileName);
  form.append("uploadPath", KIE_UPLOAD_PATH);
  form.append("fileName", fileName);
  // Pre-encoded: the patched fetch does not carry a FormData body reliably (see leonardo.ts).
  const encoded = new Response(form);
  // One deadline until the answer is read: fetchWithTimeout stops counting at the headers.
  const deadline = new AbortController();
  const timer = setTimeout(() => deadline.abort(), KIE_UPLOAD_TIMEOUT_MS);
  const signal = AbortSignal.any([deadline.signal, ...(context.signal ? [context.signal] : [])]);
  try {
    const response = await fetch(KIE_FILE_UPLOAD_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${context.token}`,
        "Content-Type": encoded.headers.get("content-type") ?? "",
      },
      body: Buffer.from(await encoded.arrayBuffer()),
      // The key must not follow a redirect to another host.
      redirect: "manual",
      signal,
    });
    if (!response.ok) {
      throw new KieMediaError(
        `KIE file upload failed (HTTP ${response.status})`,
        response.status >= 400 ? response.status : 502
      );
    }
    return readUploadedLink(await response.json());
  } catch (error) {
    if (context.signal?.aborted) throw new KieMediaError("Request aborted", 499);
    if (error instanceof KieMediaError) throw error;
    throw new KieMediaError("KIE file upload could not be completed", 502);
  } finally {
    clearTimeout(timer);
  }
}

/** Turn photos into links KIE can read, in order. Every photo is checked before one is sent. */
export async function resolveKieSourceLinks(
  sources: string[],
  context: KieUploadContext
): Promise<string[]> {
  const photos = sources.map((source) => readKieSource(source, context.maxPhotoMib));
  const totalBytes = photos.reduce(
    (sum, photo) => sum + (typeof photo === "string" ? 0 : photo.bytes.length),
    0
  );
  if (totalBytes > MAX_KIE_UPLOAD_TOTAL_BYTES) {
    throw new KieMediaError(
      `KIE source photos exceed ${MAX_KIE_UPLOAD_TOTAL_BYTES / MIB} MiB in one request`
    );
  }
  const links: string[] = [];
  for (const photo of photos) {
    links.push(typeof photo === "string" ? photo : await uploadPhoto(photo, context));
  }
  return links;
}

/**
 * Validate caller options against one model's documented list. The schemas are strict and never
 * name the prompt, the media fields or a value computed here, so `input` cannot replace them.
 */
export function readKieOptions(
  schema: z.ZodType<Record<string, unknown>>,
  value: unknown,
  model: string,
  scope: string
): Record<string, unknown> {
  const parsed = schema.safeParse(value ?? {});
  if (parsed.success) return parsed.data;
  const names = parsed.error.issues.flatMap((issue) =>
    issue.code === "unrecognized_keys" ? issue.keys : [issue.path.join(".") || "value"]
  );
  const listed = [...new Set(names)].slice(0, 10).map((name) => name.slice(0, 40));
  throw new KieMediaError(`Invalid ${scope} for KIE model ${model}: ${listed.join(", ")}`);
}
