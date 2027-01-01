import { z } from "zod";
import { raceClientAbort } from "../../../utils/clientAbort.ts";
import {
  getMaxNonStreamingResponseBytes,
  readResponseTextWithinCap,
} from "../../../utils/responseBodyCap.ts";
import type { StreamDeadlineSignal } from "../../../utils/streamDeadlineSignal.ts";
import { h3Failure, interruptedH3, type H3Failure } from "./minimaxH3Errors.ts";
import {
  isMinimaxH3,
  prepareH3Request,
  type H3Input,
  type H3Operation,
} from "./minimaxH3Request.ts";
import { parseH3Json, type H3Context, type H3Result } from "./minimaxH3Response.ts";
import { streamH3, type H3Stream } from "./minimaxH3Stream.ts";

export type { H3ErrorBody, H3Failure, H3ImageFailure } from "./minimaxH3Errors.ts";
export type { H3Image, H3ImageResult, H3Success, H3Result } from "./minimaxH3Response.ts";
export type { H3Stream } from "./minimaxH3Stream.ts";

type H3Request = H3Input & {
  provider: string;
  credentials: { apiKey?: string; accessToken?: string };
  signal?: AbortSignal | null;
  /** Synchronous reservation after validation. A rejection must not dispatch a request. */
  beforeSubmit?: () => H3Failure | null;
};

const PATHS: Record<H3Operation, string> = {
  generations: "/v1/images/generations",
  edits: "/v1/images/edits",
};
const TOKEN = z.string().regex(/^[!-~]{1,8192}$/u);
const DEADLINE_MS = 610_000;
const MAX_JSON_BYTES = 2 * 1024 * 1024;
const MAX_BASE64_BYTES = 128 * 1024 * 1024;
const MAX_ERROR_BYTES = 64 * 1024;

function h3ResponseByteLimit(response: Response, ctx: H3Context, streaming: boolean): number {
  // Even a streaming request can be rejected with a normal HTTP JSON error.
  const limit =
    !response.ok || streaming
      ? MAX_ERROR_BYTES
      : ctx.format === "b64_json"
        ? MAX_BASE64_BYTES
        : MAX_JSON_BYTES;
  // A 20 MP PNG alone can exceed the generic 64 MiB text default after Base64
  // encoding. Keep the bounded H3 limit and respect a stricter operator setting.
  return process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES?.trim()
    ? Math.min(limit, getMaxNonStreamingResponseBytes())
    : limit;
}

function cancelH3Body(response: Response): void {
  void response.body?.cancel().catch(() => {});
}

async function readH3Response(
  response: Response,
  ctx: H3Context,
  streaming: boolean,
  deadline: StreamDeadlineSignal
): Promise<H3Result | H3Stream> {
  const { signal } = deadline;
  if (signal.aborted || response.redirected || (response.status < 400 && response.status !== 200)) {
    cancelH3Body(response);
    return signal.aborted ? interruptedH3(signal) : h3Failure();
  }
  const mime = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (response.ok && mime === "text/event-stream") {
    if (streaming && response.body) return streamH3(response.body, ctx, deadline);
    cancelH3Body(response);
    return h3Failure();
  }
  const maxBytes = h3ResponseByteLimit(response, ctx, streaming);
  const text = await readResponseTextWithinCap(response, maxBytes, signal);
  signal.throwIfAborted();
  const result = parseH3Json(text, response.status, ctx);
  return streaming && result.success ? h3Failure() : result;
}

function prepareH3Submission(input: H3Request) {
  const { provider, operation, model, credentials, signal: client } = input;
  if (
    (provider !== "minimax" && provider !== "minimax-cn") ||
    !Object.hasOwn(PATHS, operation) ||
    !isMinimaxH3(provider, model)
  ) {
    return h3Failure(400);
  }
  const token = TOKEN.safeParse(credentials?.apiKey || credentials?.accessToken);
  if (!token.success) return h3Failure(401);
  if (client?.aborted) return h3Failure(499);
  const prepared = prepareH3Request(input);
  if (prepared.ok === false) {
    return {
      success: false,
      status: prepared.status,
      error: prepared.error,
      submissionState: "definitive-failure",
    } satisfies H3Failure;
  }

  const host = provider === "minimax-cn" ? "https://api.minimax.cn" : "https://api.minimax.io";
  const ctx: H3Context = {
    operation,
    model,
    format: prepared.format,
    n: prepared.n,
    secrets: [credentials.apiKey, credentials.accessToken].filter(
      (secret): secret is string => typeof secret === "string" && secret.length > 0
    ),
  };
  return { success: true, client, host, ctx, prepared, token: token.data } as const;
}

function startH3Deadline(client: H3Request["signal"]) {
  const deadlineController = new AbortController();
  const { signal } = deadlineController;
  const abort = () => deadlineController.abort(client?.reason);
  const timer = setTimeout(
    () =>
      deadlineController.abort(new DOMException("MiniMax H3 request timed out", "TimeoutError")),
    DEADLINE_MS
  );
  timer.unref?.();
  client?.addEventListener("abort", abort, { once: true });
  const cleanup = () => {
    clearTimeout(timer);
    client?.removeEventListener("abort", abort);
  };
  return { signal, deadlineController, cleanup };
}

/** H3 is non-idempotent. The caller owns the proxy context; submit exactly once, with no redirects. */
export async function requestMinimaxH3(input: H3Request): Promise<H3Result | H3Stream> {
  const submission = prepareH3Submission(input);
  if (submission.success === false) return submission;
  const { client, host, ctx, prepared, token } = submission;
  const { signal, deadlineController, cleanup } = startH3Deadline(client);
  let sent = false;
  let streaming = false;
  try {
    const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
    const { body } = prepared;
    const form = body instanceof FormData;
    if (!form) headers["Content-Type"] = "application/json";
    const init: RequestInit = {
      method: "POST",
      headers,
      body: form ? body : JSON.stringify(body),
      signal,
      redirect: "manual",
      cache: "no-store",
    };
    if (client?.aborted) return h3Failure(499);
    const denied = input.beforeSubmit?.();
    if (denied) return denied;
    if (signal.aborted) return h3Failure(499);
    sent = true;
    // A transport may ignore abort and eventually hand back a live response.
    // Keep the response guard attached so that a late body is still cancelled.
    const upstream = fetch(host + PATHS[ctx.operation], init).then((response) =>
      readH3Response(response, ctx, prepared.stream, { signal, deadlineController })
    );
    const result = await raceClientAbort(upstream, signal);
    if ("done" in result) {
      streaming = true;
      void result.done.then(cleanup);
    } else if (signal.aborted) {
      return interruptedH3(signal);
    }
    return result;
  } catch (cause) {
    return sent ? interruptedH3(signal, cause) : h3Failure(500);
  } finally {
    if (!streaming) cleanup();
  }
}
