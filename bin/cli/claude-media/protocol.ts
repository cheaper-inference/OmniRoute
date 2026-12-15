import { randomUUID } from "node:crypto";
import { z } from "zod";
import { t } from "../i18n.mjs";

const reasonSchema = z.enum([
  "native_media_invalid",
  "native_media_too_large",
  "native_media_integrity_failed",
  "native_media_unavailable",
  "native_media_unverified",
  "native_media_unsupported",
  "native_media_client_incompatible",
  "native_media_upstream_rejected",
]);
export type Reason = z.infer<typeof reasonSchema>;
export class MediaError extends Error {
  readonly reason: Reason;
  constructor(reason: Reason, index?: number, limits?: Limits, status?: number) {
    const position = index === undefined ? "" : t("media.position", { position: index + 1 });
    const details = limits ? limitText(limits) : "";
    super(
      [reason, position, t("media." + reason), details, status ? "HTTP " + status : ""]
        .filter(Boolean)
        .join(" ")
    );
    this.reason = reason;
  }
}

const id = randomUUID();
export function log(level: "DEBUG" | "INFO" | "WARNING" | "ERROR", code: string, count = 0) {
  process.stderr.write(
    `[${new Date().toISOString()}] [${level}] [omni-media] id=${id} code=${code} count=${count}\n`
  );
}

export const invocation = z
  .object({
    hook_event_name: z.literal("UserPromptExpansion"),
    expansion_type: z.literal("slash_command"),
    command_name: z.literal("omni-media"),
    command_source: z.literal("userSettings"),
    command_args: z.string().min(1).max(32768),
    prompt: z.string().max(33000),
    cwd: z.string().min(1),
    session_id: z.uuid(),
    prompt_id: z.uuid(),
  })
  .refine(
    (event) =>
      event.prompt.startsWith("/omni-media ") &&
      event.prompt.slice(11).trimStart() === event.command_args
  );

const mime = z.enum(["audio/mpeg", "video/mp4"]);
const positive = z.number().int().positive();
const verdict = z.enum(["available", "verified", "unverified", "unsupported"]);
export const receipt = z.object({ selectionId: z.uuidv4() });
export const decision = z.strictObject({
  version: z.literal(1),
  token: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  validUntil: positive,
});
export const capabilities = z.object({
  operations: z.object({
    inlineAudio: verdict,
    audioFile: verdict,
    videoUpload: verdict,
    hostedVideo: verdict,
    mixed: verdict,
  }),
  limits: z.object({
    maxFiles: positive,
    maxBytes: positive,
    maxTotalBytes: positive,
    maxEncodedBytes: z.number().int().nonnegative(),
    maxDurationSeconds: z.number().positive().nullable(),
    mimeTypes: z.array(mime).nonempty(),
  }),
});
export const checked = capabilities.extend({ decision });
export const prepared = capabilities.extend({ selectionId: z.uuidv4(), expiresAt: positive });
export type Limits = z.infer<typeof capabilities>["limits"];
export type Descriptor = { size: number; mime: z.infer<typeof mime> };
export type RequestFn = (url: string, init: RequestInit) => Promise<Response>;

export function gatewayUrl(input: string) {
  const endpoint = new URL(input);
  if (
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash ||
    (endpoint.protocol !== "https:" &&
      !(
        endpoint.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname)
      ))
  )
    throw new MediaError("native_media_client_incompatible");
  return endpoint.href.replace(/\/+$/, "");
}

export function limitText(limits: Limits) {
  return t("media.limits", {
    ...limits,
    mimeTypes: limits.mimeTypes.join(", "),
    maxDurationSeconds: limits.maxDurationSeconds ?? t("media.unspecified"),
  });
}

export const localLimits: Limits = {
  maxFiles: 2,
  maxBytes: 128 * 1024 * 1024,
  maxTotalBytes: 192 * 1024 * 1024,
  maxEncodedBytes: 8 * 1024 * 1024,
  maxDurationSeconds: null,
  mimeTypes: ["audio/mpeg", "video/mp4"],
};

type Operations = z.infer<typeof capabilities>["operations"];

function checkOperations(
  operations: Operations,
  file: Descriptor,
  mixed: boolean,
  index: number,
  limits: Limits
) {
  const { audioFile, inlineAudio, videoUpload, hostedVideo } = operations;
  const useInline = audioFile !== "verified";
  const audio =
    !useInline || inlineAudio === "verified"
      ? "verified"
      : audioFile === "unsupported" && inlineAudio === "unsupported"
        ? "unsupported"
        : "unverified";
  const required = file.mime === "video/mp4" ? [videoUpload, hostedVideo] : [audio];
  if (mixed) required.push(operations.mixed);
  if (required.includes("unsupported"))
    throw new MediaError("native_media_unsupported", index, limits);
  if (required.some((mode) => mode !== "verified"))
    throw new MediaError("native_media_unverified", index, limits);
  return file.mime === "audio/mpeg" && useInline
    ? 4 * Math.ceil(file.size / 3) + "data:audio/mpeg;base64,".length
    : 0;
}

export function checkLimits(
  files: Descriptor[],
  result?: z.infer<typeof capabilities>,
  durations?: number[]
) {
  const { operations, limits } = result ?? { limits: localLimits };
  const effective = {
    ...limits,
    maxFiles: Math.min(limits.maxFiles, localLimits.maxFiles),
    maxBytes: Math.min(limits.maxBytes, localLimits.maxBytes),
    maxTotalBytes: Math.min(limits.maxTotalBytes, localLimits.maxTotalBytes),
    maxEncodedBytes: Math.min(limits.maxEncodedBytes, localLimits.maxEncodedBytes),
  };
  let total = 0,
    encoded = 0;
  const mixed = new Set(files.map((file) => file.mime)).size > 1;
  for (const [i, { mime, size }] of files.entries()) {
    if (!limits.mimeTypes.includes(mime))
      throw new MediaError("native_media_unsupported", i, effective);
    total += size;
    encoded += operations ? checkOperations(operations, files[i], mixed, i, effective) : 0;
    if (
      i >= effective.maxFiles ||
      size > effective.maxBytes ||
      total > effective.maxTotalBytes ||
      encoded > effective.maxEncodedBytes ||
      (limits.maxDurationSeconds !== null && (durations?.[i] ?? 0) > limits.maxDurationSeconds)
    )
      throw new MediaError("native_media_too_large", i, effective);
  }
  return effective;
}

/** Read only the same explicit connection pin Claude sends on Messages. */
export function connectionHeaders(customHeaders = ""): Record<string, string> {
  const name = "x-omniroute-connection";
  const pins = customHeaders
    .split(/\r?\n/)
    .filter((line) => line.split(":", 1)[0].trim().toLowerCase() === name);
  if (!pins.length) return {};
  const value = pins[0].slice(pins[0].indexOf(":") + 1).trim();
  if (pins.length !== 1 || !pins[0].includes(":") || !/^[A-Za-z0-9._-]{1,256}$/.test(value))
    throw new MediaError("native_media_client_incompatible");
  return { [name]: value };
}

// apiFetch serializes objects and may add machine credentials. This endpoint needs
// a streaming body, one pinned destination and only the active Claude bearer.
export async function exchange(
  request: RequestFn,
  endpoint: string,
  token: string,
  signal: AbortSignal,
  body: object,
  headers?: Record<string, string>,
  index?: number
): Promise<unknown> {
  signal.throwIfAborted();
  const init: RequestInit & { duplex?: "half" } = {
    method: body instanceof ReadableStream ? "PUT" : "POST",
    signal,
    redirect: "error",
    headers: { authorization: "Bearer " + token, "content-type": "application/json", ...headers },
    ...(body instanceof ReadableStream ? { body, duplex: "half" } : { body: JSON.stringify(body) }),
  };
  const response = await request(endpoint, init);
  const reader = response.body?.getReader();
  if (!reader) throw new MediaError("native_media_unavailable", index, undefined, response.status);
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 65536) throw new MediaError("native_media_unavailable", index);
      chunks.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  let value;
  try {
    value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    value = null;
  }
  if (!response.ok) {
    const reason = reasonSchema.safeParse(value?.error?.reason);
    throw new MediaError(
      reason.success ? reason.data : "native_media_unavailable",
      index,
      undefined,
      response.status
    );
  }
  return value;
}
