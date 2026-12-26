/**
 * Remotion video generation — local render server (packages/remotion-renderer).
 *
 * OmniRoute does not bundle Remotion: the operator installs and runs the render
 * server, and this handler posts a composition id plus template props to
 * `POST {baseUrl}/render`. The server answers `{ b64_json, format: "mp4" }`.
 */
import { z } from "zod";
import { saveCallLog } from "@/lib/usageDb";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { clampPollTimeoutMs } from "../../utils/pollBounds.ts";
import { abortedVideoResult } from "./abort.ts";

const MAX_PROP_KEYS = 32;
const MAX_PROP_STRING = 2000;
/** Matches the render server's request-body cap (packages/remotion-renderer/server.mjs). */
export const MAX_RENDER_PAYLOAD_BYTES = 64 * 1024;

/**
 * Props the templates drop into CSS. Only plain colours are accepted, so a value
 * such as `url(https://…)` can never make the renderer's Chrome fetch anything.
 * Keep in sync with COLOR_PATTERN in packages/remotion-renderer/server.mjs.
 */
export const REMOTION_COLOR_PROPS = ["background", "color", "accent"] as const;
const COLOR_PATTERN = /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{1,20}|rgba?\([0-9.,%\s]{1,40}\))$/;

const propValue = z.union([z.string().max(MAX_PROP_STRING), z.number().finite(), z.boolean()]);

/** Request fields the Remotion provider reads; everything else is ignored. */
export const RemotionRenderRequestSchema = z.object({
  prompt: z.string().max(MAX_PROP_STRING).optional(),
  size: z
    .string()
    .regex(/^\d{2,4}x\d{2,4}$/, "size must look like 1280x720")
    .optional(),
  fps: z.number().int().min(1).max(60).optional(),
  duration: z.number().min(1).max(60).optional(),
  props: z
    .record(z.string().max(64), propValue)
    .refine((value) => Object.keys(value).length <= MAX_PROP_KEYS, {
      message: `props accepts at most ${MAX_PROP_KEYS} keys`,
    })
    .superRefine((value, ctx) => {
      for (const key of REMOTION_COLOR_PROPS) {
        const color = value[key];
        if (color === undefined) continue;
        if (typeof color !== "string" || !COLOR_PATTERN.test(color.trim())) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "must be a colour such as #0B84F3, rgb(11,132,243) or transparent",
          });
        }
      }
    })
    .optional(),
});

export interface RemotionRenderPayload {
  composition: string;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  inputProps: Record<string, string | number | boolean>;
}

const MIN_DIMENSION = 64;
const MAX_DIMENSION = 3840;

/** Even dimensions are required by the H.264 encoder Remotion uses for MP4. */
function toEvenDimension(value: number, fallback: number): number {
  if (!Number.isFinite(value) || value < MIN_DIMENSION || value > MAX_DIMENSION) return fallback;
  return value % 2 === 0 ? value : value - 1;
}

/**
 * Builds the render-server payload from a validated request body. The prompt
 * becomes `inputProps.text` unless `props.text` is given explicitly.
 */
export function buildRemotionRenderPayload(
  composition: string,
  body: z.infer<typeof RemotionRenderRequestSchema>
): RemotionRenderPayload {
  const [rawWidth, rawHeight] = (body.size || "1280x720").split("x").map(Number);
  const fps = body.fps ?? 30;
  const durationSeconds = body.duration ?? 5;
  const inputProps: Record<string, string | number | boolean> = {};
  if (typeof body.prompt === "string" && body.prompt.trim()) inputProps.text = body.prompt.trim();
  Object.assign(inputProps, body.props ?? {});
  return {
    composition,
    width: toEvenDimension(rawWidth, 1280),
    height: toEvenDimension(rawHeight, 720),
    fps,
    durationInFrames: Math.max(1, Math.round(durationSeconds * fps)),
    inputProps,
  };
}

function readServerError(payload: unknown, fallback: string): string {
  if (payload && typeof payload === "object") {
    const error = (payload as Record<string, unknown>).error;
    if (typeof error === "string" && error.trim()) return error;
  }
  return fallback;
}

function logCall(
  provider: string,
  model: string,
  startTime: number,
  status: number,
  error?: string
) {
  saveCallLog({
    method: "POST",
    path: "/v1/videos/generations",
    status,
    model: `${provider}/${model}`,
    provider,
    duration: Date.now() - startTime,
    ...(error ? { error: error.slice(0, 500) } : {}),
  }).catch(() => {});
}

export async function handleRemotionVideoGeneration({
  model,
  provider,
  baseUrl,
  body,
  log,
  signal = null,
}: {
  model: string;
  provider: string;
  baseUrl: string;
  body: Record<string, unknown>;
  log?: {
    info: (scope: string, message: string) => void;
    error: (scope: string, message: string) => void;
  } | null;
  signal?: AbortSignal | null;
}) {
  const startTime = Date.now();
  const parsed = RemotionRenderRequestSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const where = issue?.path?.length ? `${issue.path.join(".")}: ` : "";
    return {
      success: false,
      status: 400,
      error: `Invalid Remotion request — ${where}${issue?.message ?? "invalid input"}`,
    };
  }

  const payload = buildRemotionRenderPayload(model, parsed.data);
  const serialized = JSON.stringify(payload);
  const payloadBytes = Buffer.byteLength(serialized, "utf8");
  if (payloadBytes > MAX_RENDER_PAYLOAD_BYTES) {
    return {
      success: false,
      status: 400,
      error: `Invalid Remotion request — prompt and props total ${payloadBytes} bytes; the limit is ${MAX_RENDER_PAYLOAD_BYTES}`,
    };
  }
  const timeoutMs = clampPollTimeoutMs(body.timeout_ms, 300_000);
  const renderUrl = `${baseUrl.replace(/\/+$/, "")}/render`;
  const signals = [AbortSignal.timeout(timeoutMs), ...(signal ? [signal] : [])];

  if (log) {
    log.info(
      "VIDEO",
      `${provider}/${model} (remotion) | ${payload.width}x${payload.height} @${payload.fps}fps | frames: ${payload.durationInFrames}`
    );
  }

  try {
    const response = await fetch(renderUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: serialized,
      signal: AbortSignal.any(signals),
    });
    // An abort or timeout while the body streams must reach the catch below so it
    // maps to 499/504; only an unparseable body counts as an invalid response.
    const data = await response.json().catch((err: unknown) => {
      if (err instanceof Error && (err.name === "AbortError" || err.name === "TimeoutError")) {
        throw err;
      }
      return null;
    });

    if (!response.ok) {
      const message = sanitizeErrorMessage(
        readServerError(data, `Remotion render server returned ${response.status}`)
      );
      if (log) log.error("VIDEO", `${provider} render error ${response.status}: ${message}`);
      logCall(provider, model, startTime, response.status, message);
      return { success: false, status: response.status, error: message };
    }

    const b64 = data && typeof data.b64_json === "string" ? data.b64_json.trim() : "";
    if (!b64) {
      const message = "Remotion render server did not return a video";
      logCall(provider, model, startTime, 502, message);
      return { success: false, status: 502, error: message };
    }

    logCall(provider, model, startTime, 200);
    return {
      success: true,
      data: {
        created: Math.floor(Date.now() / 1000),
        data: [{ b64_json: b64, format: typeof data.format === "string" ? data.format : "mp4" }],
      },
    };
  } catch (err) {
    if (signal?.aborted) return abortedVideoResult();
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    const status = timedOut ? 504 : 502;
    const message = timedOut
      ? `Remotion render timed out after ${timeoutMs}ms`
      : sanitizeErrorMessage(err) || "Remotion render server unreachable";
    if (log) log.error("VIDEO", `${provider} remotion error: ${message}`);
    logCall(provider, model, startTime, status, message);
    return { success: false, status, error: message };
  }
}
