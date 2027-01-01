import { z } from "zod";

import { isLocalProvider } from "../../../config/providerRegistry.ts";
import { isCanonicalImageBase64, validH3Image } from "./minimaxH3ImageHeaders.ts";

export type H3Operation = "generations" | "edits";
export type H3Input = {
  model: string;
  operation: H3Operation;
  body: Record<string, unknown>;
  files?: ReadonlyArray<{ bytes: Uint8Array; mime: string }>;
};
export type H3Prepared =
  | {
      ok: true;
      body: Record<string, unknown> | FormData;
      n: number;
      stream: boolean;
      format: "url" | "b64_json";
    }
  | { ok: false; status: number; error: string };

const STANDARD = "MiniMax-H3-Image";
const HIGHSPEED = "MiniMax-H3-Image-Highspeed";
const MAX_BYTES = 64 * 1024 * 1024;
const MAX_IMAGES = 16;
const AREA_PIXELS = { "1K": 1024 ** 2, "2K": 2048 ** 2, "4K": 4096 ** 2 };
const MAX_PROMPT_CHARS = 32_000;
const ASPECT = /^([1-9]\d{0,2}):([1-9]\d{0,2})$/;
const DIMENSIONS = /^([1-9]\d{0,3})x([1-9]\d{0,3})$/;

export function isMinimaxH3(provider: unknown, model: unknown): boolean {
  return (
    (provider === "minimax" || provider === "minimax-cn") &&
    (model === STANDARD || model === HIGHSPEED)
  );
}

function validAspect(value: string): boolean {
  if (value === "auto") return true;
  const match = ASPECT.exec(value);
  if (!match) return false;
  const x = Number(match[1]);
  const y = Number(match[2]);
  return x <= 300 && y <= 300 && x <= 3 * y && y <= 3 * x;
}

function validSize(value: string): boolean {
  if (value === "auto") return true;
  const match = DIMENSIONS.exec(value);
  if (!match) return false;
  const w = Number(match[1]);
  const h = Number(match[2]);
  return w * h >= 655_360 && w * h <= 20_000_000 && w <= 3 * h && h <= 3 * w;
}

const common = {
  model: z.enum([STANDARD, HIGHSPEED]),
  prompt: z
    .string()
    .trim()
    .min(1)
    .refine(
      (text) =>
        text.length <= MAX_PROMPT_CHARS * 2 &&
        text.isWellFormed() &&
        (text.length <= MAX_PROMPT_CHARS || Array.from(text).length <= MAX_PROMPT_CHARS)
    ),
  size: z.string().refine(validSize).optional(),
  aspect_ratio: z.string().refine(validAspect).optional(),
  area: z.enum(["1K", "2K", "4K"]).optional(),
};
const count = z.number().int().min(1).max(10);
const compression = z.number().int().min(0).max(100);
const output = {
  n: count.optional(),
  stream: z.boolean().optional(),
  output_format: z.enum(["png", "jpeg", "jpg", "webp"]).optional(),
  response_format: z.enum(["url", "b64_json"]).optional(),
  output_compression: compression.optional(),
  aigc_watermark: z.boolean().optional(),
};
const reference = z.union([
  z.strictObject({ image_url: z.string() }),
  z.string().transform((image_url) => ({ image_url })),
  z.strictObject({ url: z.string() }).transform(({ url }) => ({ image_url: url })),
  z.strictObject({ b64_json: z.string().startsWith("data:") }).transform(({ b64_json }) => ({
    image_url: b64_json,
  })),
]);
const images = z.array(reference).min(1).max(MAX_IMAGES);
const generation = z.strictObject({
  ...common,
  ...output,
  disable_prompt_enhanced: z.boolean().optional(),
});
const edit = z.strictObject({ ...common, ...output, images });
const jsonSchemas = { generations: generation, edits: edit };

// Only multipart scalars may arrive as strings. In particular, "false" must stay false.
const formNumber = z.union([
  z.number(),
  z
    .string()
    .regex(/^(?:0|[1-9]\d{0,2})$/)
    .transform(Number),
]);
const formBoolean = z.union([
  z.boolean(),
  z.enum(["true", "false", "1", "0"]).transform((value) => value === "true" || value === "1"),
]);
const multipart = z.strictObject({
  ...common,
  ...output,
  n: formNumber.pipe(count).optional(),
  output_compression: formNumber.pipe(compression).optional(),
  stream: formBoolean.optional(),
  aigc_watermark: formBoolean.optional(),
});
const uploads = z
  .array(
    z.strictObject({
      bytes: z.instanceof(Uint8Array),
      mime: z
        .string()
        .toLowerCase()
        .pipe(
          z.enum(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/heic", "image/heif"])
        ),
    })
  )
  .min(1)
  .max(MAX_IMAGES);

type Body = z.infer<typeof generation> & { images?: z.infer<typeof images> };
type Failure = Extract<H3Prepared, { ok: false }>;

function invalid(error: string): Failure {
  return { ok: false, status: 400, error };
}

function tooLarge(): Failure {
  return { ok: false, status: 413, error: "MiniMax H3 requests must not exceed 64 MiB" };
}

function normalize(input: H3Input): Record<string, unknown> {
  const body: Record<string, unknown> = { ...input.body, model: input.model };
  if (typeof body.size === "string" && ASPECT.test(body.size) && body.aspect_ratio === undefined) {
    body.aspect_ratio = body.size;
    delete body.size;
  }
  if (body.image !== undefined && body.images === undefined) {
    body.images = Array.isArray(body.image) ? body.image : [body.image];
    delete body.image;
  }
  return body;
}

function validateOutput(body: Body): Failure | undefined {
  const explicit = body.size && body.size !== "auto";
  if (explicit && (body.area !== undefined || body.aspect_ratio !== undefined)) {
    return invalid("Explicit size cannot be combined with aspect_ratio or area");
  }
  if (
    body.disable_prompt_enhanced &&
    !explicit &&
    (!body.aspect_ratio || body.aspect_ratio === "auto")
  ) {
    return invalid("disable_prompt_enhanced requires explicit size or aspect_ratio");
  }
  if (body.response_format !== "b64_json") return;
  return validateBase64Output(body);
}

function validateBase64Output(body: Body): Failure | undefined {
  if (body.stream) return invalid("MiniMax H3 streaming requires response_format=url");
  let pixels = AREA_PIXELS[body.area ?? "4K"];
  if (body.size && body.size !== "auto") {
    const [w, h] = body.size.split("x").map(Number);
    pixels = w * h;
  }
  const limit = body.output_format === "png" ? 20_000_000 : 80_000_000;
  if (pixels * (body.n ?? 1) > limit) {
    return invalid(`MiniMax H3 b64_json output exceeds ${limit} total pixels`);
  }
}

function publicReference(value: string): boolean {
  if (
    !/^https?:\/\/[^/?#]/i.test(value) ||
    /[\s\\<>"\p{Cc}\p{Cs}]/u.test(value) ||
    !URL.canParse(value)
  ) {
    return false;
  }
  // The registry uses the shared isPrivateHost guard, including mapped IPv6.
  // MiniMax resolves the URL: no local DNS lookup, fetch or redirect handling.
  const url = new URL(value);
  if (url.username || url.password || isLocalProvider(value)) return false;
  const host = url.hostname.replace(/\.$/, "");
  if (host.startsWith("[")) return true;
  return (
    host.length <= 253 &&
    host.includes(".") &&
    !host.endsWith(".lan") &&
    !host.endsWith(".home.arpa") &&
    host !== "metadata.goog" &&
    host.split(".").every((part) => /^[a-z0-9-]{1,63}$/.test(part))
  );
}

function validReference(value: string): boolean {
  if (value.startsWith("mm_file://")) return /^mm_file:\/\/[A-Za-z0-9_-]{1,256}$/.test(value);
  if (!value.startsWith("data:")) return publicReference(value);
  const prefix = /^data:(image\/(?:png|jpe?g|webp|hei[cf]));base64,/.exec(value);
  if (!prefix) return false;
  const payload = value.slice(prefix[0].length);
  return isCanonicalImageBase64(payload) && validH3Image(Buffer.from(payload, "base64"), prefix[1]);
}

function prepareJson(body: Body): Failure | undefined {
  const references = body.images;
  if (!references) return;
  // Valid references contain no characters that need JSON escaping. Count their
  // encoded bytes separately to avoid materializing a second 64 MiB body here.
  const envelope = { ...body, images: references.map(() => ({ image_url: "" })) };
  let total = Buffer.byteLength(JSON.stringify(envelope));
  for (const { image_url } of references) {
    total += Buffer.byteLength(image_url);
    if (total > MAX_BYTES) return tooLarge();
  }
  if (!references.every(({ image_url }) => validReference(image_url))) {
    return invalid(
      "Invalid reference image: expected a public URL, mm_file ID or supported image data URL"
    );
  }
}

function prepareForm(body: Body, files: H3Input["files"]): FormData | Failure {
  const parsed = uploads.safeParse(files);
  if (!parsed.success) return invalid("Expected 1–16 JPEG, PNG, WebP, HEIC or HEIF image files");
  const form = new FormData();
  // Count the multipart envelope too. Node's FormData encoder uses a fixed-width boundary.
  const boundary =
    new Response(form).headers.get("content-type")?.split("boundary=")[1] ?? "-".repeat(70);
  const prefix = `--${boundary}\r\nContent-Disposition: form-data; name=`;
  let total = `--${boundary}--\r\n`.length;
  for (const [key, value] of Object.entries(body)) {
    if (value === undefined) continue;
    const text = String(value);
    total += Buffer.byteLength(`${prefix}"${key}"\r\n\r\n${text.replace(/\r\n?|\n/g, "\r\n")}\r\n`);
    form.append(key, text);
  }
  const parts = parsed.data.map(({ bytes, mime }, index) => {
    const name = `image-${index + 1}.${mime.slice(6)}`;
    total +=
      `${prefix}"image[]"; filename="${name}"\r\nContent-Type: ${mime}\r\n\r\n\r\n`.length +
      bytes.byteLength;
    return { bytes, mime, name };
  });
  if (total > MAX_BYTES) return tooLarge();
  if (!parts.every(({ bytes, mime }) => validH3Image(bytes, mime))) {
    return invalid("Invalid image MIME, dimensions or aspect ratio");
  }
  for (const { bytes, mime, name } of parts) {
    const view =
      bytes.buffer instanceof ArrayBuffer
        ? new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
        : new Uint8Array(bytes);
    form.append("image[]", new Blob([view], { type: mime }), name);
  }
  return form;
}

function validateInputs(input: H3Input, fields: Record<string, unknown>): Failure | undefined {
  const { operation, files } = input;
  if (!Object.hasOwn(jsonSchemas, operation)) return invalid("Unsupported MiniMax H3 operation");
  if (files !== undefined && operation !== "edits") return invalid("Only image edits accept files");
  if ("mask" in fields || "mask_url" in fields) return invalid("MiniMax H3 does not support masks");
  if (
    (Array.isArray(fields.images) && fields.images.length > MAX_IMAGES) ||
    (files?.length ?? 0) > MAX_IMAGES
  ) {
    return invalid("Expected at most 16 images");
  }
}

/** Build one allowlisted upstream payload, leaving absent options to MiniMax. */
export function prepareH3Request(input: H3Input): H3Prepared {
  const { operation, files } = input;
  const fields = normalize(input);
  const invalidInput = validateInputs(input, fields);
  if (invalidInput) return invalidInput;
  const schema = files === undefined ? jsonSchemas[operation] : multipart;
  const parsed = schema.safeParse(fields);
  if (!parsed.success) {
    const field = parsed.error.issues[0].path[0];
    return invalid(
      field ? `Invalid MiniMax H3 ${String(field)}` : "Unsupported MiniMax H3 parameter"
    );
  }
  const body: Body = parsed.data;
  const failure = validateOutput(body);
  if (failure) return failure;
  const meta = {
    n: body.n ?? 1,
    stream: body.stream ?? false,
    format: body.response_format ?? "url",
  };
  if (files !== undefined) {
    const form = prepareForm(body, files);
    return form instanceof FormData ? { ok: true, body: form, ...meta } : form;
  }
  return prepareJson(body) ?? { ok: true, body, ...meta };
}
