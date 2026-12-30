import { isLocalProvider } from "../../../config/providerRegistry.ts";
import {
  containsSensitiveErrorCredential,
  containsStrongCredentialToken,
} from "../../../utils/errorSanitization.ts";
import {
  h3ErrorBody,
  h3Failure,
  h3ImageFailure,
  h3ProviderError,
  isRecord,
  preferredH3Code,
  type H3Failure,
  type H3ImageFailure,
} from "./minimaxH3Errors.ts";
import { isCanonicalImageBase64 } from "./minimaxH3ImageHeaders.ts";
import type { H3Operation } from "./minimaxH3Request.ts";

export type H3Context = {
  model: string;
  operation: H3Operation;
  n: number;
  format: "url" | "b64_json";
  secrets: readonly string[];
};

export type H3Image = {
  url?: string;
  b64_json?: string;
  revised_prompt?: string;
  size?: string;
  error?: never;
};
export type H3ImageResult = H3Image | H3ImageFailure;
export type H3Success = {
  success: true;
  data: {
    created: number;
    data: H3ImageResult[];
    output_format?: "png" | "webp" | "jpeg";
    request_id?: string;
    usage?: Record<string, unknown>;
  };
  usage?: Record<string, unknown>;
};
export type H3Result = H3Failure | H3Success;

function validImageUrl(value: string): boolean {
  if (
    value.length > 4096 ||
    !/^https:\/\/[^/?#]/i.test(value) ||
    /[<>"\s\\\p{Cc}\p{Cs}]/u.test(value) ||
    !URL.canParse(value)
  ) {
    return false;
  }
  const url = new URL(value);
  if (url.username || url.password || isLocalProvider(value)) return false;
  const host = url.hostname.replace(/\.$/u, "");
  if (host.startsWith("[")) return true;
  return (
    host.length <= 253 &&
    host.includes(".") &&
    !host.endsWith(".lan") &&
    !host.endsWith(".home.arpa") &&
    host !== "metadata.goog" &&
    host.split(".").every((part) => /^[a-z0-9-]{1,63}$/u.test(part))
  );
}

// Scan the decoded bytes in overlapping, quartet-aligned windows. A credential
// split across windows must be detected without buffering a second whole batch.
function safeBase64(value: string, secrets: readonly string[]): boolean {
  if (!isCanonicalImageBase64(value) || secrets.some((secret) => value.includes(secret)))
    return false;
  const chunk = 1024 * 1024;
  const longest = Math.max(0, ...secrets.map((secret) => Buffer.byteLength(secret)));
  const overlap = 4 * Math.ceil(longest / 3);
  for (let i = 0; i < value.length; i += chunk) {
    const decoded = Buffer.from(value.slice(i, i + chunk + overlap), "base64");
    if (secrets.some((secret) => decoded.includes(secret))) return false;
  }
  return true;
}

function containsSecret(value: string, secrets: readonly string[]): boolean {
  // Check percent-encoded credentials too, including partially escaped URL components.
  const decoded = value.includes("%")
    ? value.replace(/%([\da-f]{2})/giu, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    : value;
  return (
    containsStrongCredentialToken(decoded) ||
    secrets.some((secret) => value.includes(secret) || decoded.includes(secret))
  );
}

function revisedPrompt(value: unknown, ctx: H3Context): string | undefined {
  if (typeof value !== "string" || value.length > 65536 || !value.trim()) return;
  if (!containsSecret(value, ctx.secrets) && !containsSensitiveErrorCredential(value)) return value;
}

export function h3Image(item: Record<string, unknown>, ctx: H3Context): H3Image | undefined {
  const image = item[ctx.format];
  if (typeof image !== "string") return;
  if (ctx.format === "url") {
    if (!validImageUrl(image) || containsSecret(image, ctx.secrets)) return;
  } else if (!safeBase64(image, ctx.secrets)) return;
  const prompt = revisedPrompt(item.revised_prompt, ctx);
  const size = item.size;
  return {
    [ctx.format]: image,
    ...(typeof size === "string" && /^[1-9]\d{0,3}x[1-9]\d{0,3}$/u.test(size) && { size }),
    ...(prompt && { revised_prompt: prompt }),
  };
}

export function h3OutputFormat(format: unknown) {
  if (format === "jpg") return "jpeg";
  if (format === "png" || format === "webp" || format === "jpeg") return format;
}

function nonnegativeInt(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function readUsage(value: unknown, count: number): Record<string, unknown> | undefined {
  if (!isRecord(value)) return;
  // H3 charges only successful images. An error can carry an explicit zero
  // usage breakdown; contradictory positive fields are not billing evidence.
  function tokenCounts(source: unknown, fields: string[]): Record<string, number> {
    const result: Record<string, number> = {};
    if (!isRecord(source)) return result;
    for (const key of fields) {
      const tokens = source[key];
      if (nonnegativeInt(tokens) && (count > 0 || tokens === 0)) result[key] = tokens;
    }
    return result;
  }
  const usage: Record<string, unknown> = tokenCounts(value, [
    "total_tokens",
    "input_tokens",
    "output_tokens",
  ]);
  if (
    typeof value.cost_usd === "number" &&
    Number.isFinite(value.cost_usd) &&
    value.cost_usd >= 0 &&
    (count > 0 || value.cost_usd === 0)
  ) {
    usage.cost_usd = value.cost_usd;
  }
  if (value.generated_images === count) usage.generated_images = count;
  const input = tokenCounts(value.input_tokens_details, ["text_tokens", "image_tokens"]);
  const output = tokenCounts(value.output_tokens_details, ["image_tokens"]);
  if (Object.keys(input).length) usage.input_tokens_details = input;
  if (Object.keys(output).length) usage.output_tokens_details = output;
  return Object.keys(usage).length ? usage : undefined;
}

export function h3Metadata(payload: Record<string, unknown>, ctx: H3Context, count: number) {
  const id = payload.request_id;
  const usage = readUsage(payload.usage, count);
  return {
    ...(typeof id === "string" &&
      /^[\w.-]{1,128}$/u.test(id) &&
      !containsSecret(id, ctx.secrets) && {
        request_id: id,
      }),
    ...(usage && { usage }),
  };
}

export function h3Created(value: unknown) {
  return nonnegativeInt(value) ? value : Math.floor(Date.now() / 1000);
}

export function h3Success(data: H3Success["data"]): H3Success {
  return { success: true, data, ...(isRecord(data.usage) && { usage: data.usage }) };
}

function readH3Items(data: unknown, ctx: H3Context, allowImages: boolean) {
  const items: unknown[] = Array.isArray(data) ? data : [];
  const complete = items.length === ctx.n;
  const results: H3ImageResult[] = [];
  const failures: H3Failure[] = [];
  let delivered = 0;
  // Inspect even unexpected extra items for plan errors before failing a single-image request.
  for (const item of items.slice(0, 10)) {
    const failure = isRecord(item) ? h3ProviderError(item) : undefined;
    if (failure) {
      failures.push(failure);
      results.push(h3ImageFailure(failure.code));
    } else if (complete && allowImages) {
      const image = isRecord(item) ? h3Image(item, ctx) : undefined;
      // An unsafe or malformed slot cannot move the later images to different positions.
      results.push(image ?? h3ImageFailure());
      if (image) delivered++;
    }
  }
  return { results, failures, delivered, allFailed: complete && failures.length === ctx.n };
}

function resolveH3BatchFailure(
  httpError: number | undefined,
  envelope: H3Failure | undefined,
  failures: H3Failure[],
  allFailed: boolean
): H3Failure {
  const code = envelope?.code ?? preferredH3Code(failures.map((failure) => failure.code));
  const mixed = allFailed && failures.some((item) => item.status !== failures[0].status);
  const fallback = failures.find((item) => item.code === code)?.status;
  return h3Failure(httpError ?? envelope?.status ?? (mixed ? 500 : fallback), code);
}

export function parseH3Json(text: string, status: number, ctx: H3Context): H3Result {
  const httpError = status >= 400 ? status : undefined;
  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    return h3Failure(httpError);
  }
  if (!isRecord(payload)) return h3Failure(httpError);
  const envelope = h3ProviderError(payload);
  const { results, failures, delivered, allFailed } = readH3Items(
    payload.data,
    ctx,
    !httpError && !envelope
  );
  const metadata = h3Metadata(payload, ctx, delivered);
  if (delivered === 0) {
    if (!httpError && !envelope && !failures.length) return h3Failure();
    const failure = resolveH3BatchFailure(httpError, envelope, failures, allFailed);
    failure.body = {
      ...h3ErrorBody(failure),
      ...metadata,
      ...(allFailed && {
        created: h3Created(payload.created),
        data: failures.map((item) => h3ImageFailure(item.code)),
      }),
    };
    return failure;
  }
  const format = h3OutputFormat(payload.output_format);
  return h3Success({
    created: h3Created(payload.created),
    data: results,
    ...(format && { output_format: format }),
    ...metadata,
  });
}
