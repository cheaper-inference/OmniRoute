import { sanitizeErrorMessage } from "../../utils/error.ts";
import { isJsonObject } from "../../utils/kieTask.ts";
import { clampPollTimeoutMs, clampVideoPollIntervalMs } from "../../utils/pollBounds.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../../utils/proxyFetchTransportSupport.ts";
import { sleep } from "../../utils/sleep.ts";
import { abortedVideoResult } from "./abort.ts";
import type { RecordVideoJobCall, VideoJobResult } from "./job.ts";
import {
  MAX_CONSECUTIVE_POLL_RETRIES,
  computePollRetryDelayMs,
  isRetryablePollStatus,
  parseRetryAfterMs,
} from "./pollRetry.ts";

const DEFAULT_TIMEOUT_MS = 300_000;
const DEFAULT_POLL_INTERVAL_MS = 5_000;

export type JsonObject = Record<string, unknown>;

export interface VideoTaskArgs {
  model: string;
  provider: string;
  providerConfig: { baseUrl: string; models: { id: string }[] };
  body: JsonObject;
  credentials?: { apiKey?: string; accessToken?: string } | null;
  log?: { info?: (scope: string, message: string) => void } | null;
  signal?: AbortSignal | null;
  /** Call-log and usage recorder injected by the dispatcher. */
  recordCall?: RecordVideoJobCall;
}

/** What a create or poll answer says about the task. */
export type VideoTaskState =
  | { state: "pending" }
  | { state: "done"; url: unknown }
  | { state: "failed"; status: number; error: string };

export interface VideoTask {
  name: string;
  authScheme: "Bearer" | "Token";
  createUrl: string;
  request: JsonObject;
  idField: string;
  /** The documented error text. Nothing else from a refused answer reaches the caller. */
  errorField: string;
  pollUrl: (taskId: string) => string;
  readState: (answer: JsonObject) => VideoTaskState;
}

export function videoFailure(status: number, error: string): VideoJobResult {
  return { success: false, status, error };
}

export function firstImage(body: JsonObject): string | undefined {
  const image = [body.image_url, body.image].find(
    (candidate) => typeof candidate === "string" && candidate.trim()
  );
  return typeof image === "string" ? image.trim() : undefined;
}

/** The result of a task that ended, or that was still pending when its time ran out. */
function taskResult({ name }: VideoTask, last: VideoTaskState): VideoJobResult {
  if (last.state === "pending") return videoFailure(504, `${name} video timed out`);
  if (last.state === "failed") {
    return videoFailure(last.status, sanitizeErrorMessage(last.error).slice(0, 300));
  }
  if (typeof last.url !== "string" || !last.url) {
    return videoFailure(502, `${name} finished without a video URL`);
  }
  return {
    success: true,
    data: {
      created: Math.floor(Date.now() / 1000),
      data: [{ url: last.url, format: "mp4" }],
    },
  };
}

async function runTask(
  { body, signal }: VideoTaskArgs,
  task: VideoTask,
  apiKey: string,
  onCreated: (taskId: string) => void
): Promise<VideoJobResult> {
  const deadline = Date.now() + clampPollTimeoutMs(body.timeout_ms, DEFAULT_TIMEOUT_MS);
  const pollIntervalMs = clampVideoPollIntervalMs(body.poll_interval_ms, DEFAULT_POLL_INTERVAL_MS);
  const headers = {
    Authorization: `${task.authScheme} ${apiKey}`,
    "Content-Type": "application/json",
  };
  const send = async (url: string, init: FetchWithDispatcherOptions) => {
    const timeLeft = AbortSignal.timeout(Math.max(1, deadline - Date.now()));
    const response = await fetch(url, {
      ...init,
      headers,
      redirect: "error",
      signal: init.signal ? AbortSignal.any([init.signal, timeLeft]) : timeLeft,
    });
    const data: unknown = await response.json().catch((error: unknown) => {
      if (timeLeft.aborted) throw error;
      return null;
    });
    return { response, answer: isJsonObject(data) ? data : {} };
  };
  const refused = (step: string, { status }: Response, answer: JsonObject) => {
    const detail = sanitizeErrorMessage(answer[task.errorField] ?? "").slice(0, 300);
    const summary = `${task.name} video ${step} failed (HTTP ${status})`;
    return videoFailure(status, detail ? `${summary}: ${detail}` : summary);
  };

  // A create cut halfway can still be billed. So the caller's signal is not passed on, and a
  // create that may have arrived is never sent again.
  const created = await send(task.createUrl, {
    method: "POST",
    body: JSON.stringify(task.request),
    [PROXY_FETCH_NO_REPLAY]: true,
  });
  if (!created.response.ok) return refused("create", created.response, created.answer);
  let current = task.readState(created.answer);
  const taskId = created.answer[task.idField];
  if (typeof taskId === "string" && taskId) {
    onCreated(taskId);
  } else if (current.state === "pending") {
    return videoFailure(502, `${task.name} did not return a video task id`);
  }

  const pollUrl = task.pollUrl(encodeURIComponent(String(taskId)));
  let retries = 0;
  let delay = pollIntervalMs;
  while (current.state === "pending") {
    const nextCheck = Date.now() + delay;
    await sleep(Math.min(nextCheck, deadline) - Date.now(), signal);
    if (signal?.aborted) return abortedVideoResult();
    if (nextCheck >= deadline) break;
    const { response, answer } = await send(pollUrl, { method: "GET", signal });
    if (isRetryablePollStatus(response.status) && retries < MAX_CONSECUTIVE_POLL_RETRIES) {
      retries += 1;
      const retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));
      delay = computePollRetryDelayMs(pollIntervalMs, retries, retryAfterMs);
      continue;
    }
    if (!response.ok) return refused("poll", response, answer);
    retries = 0;
    delay = pollIntervalMs;
    current = task.readState(answer);
  }

  return taskResult(task, current);
}

function thrownResult({ name }: VideoTask, error: unknown): VideoJobResult {
  // The TLS client route reports a timeout as an AbortError.
  if (error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name)) {
    return videoFailure(504, `${name} video request timed out`);
  }
  return videoFailure(502, `${name} video error: ${sanitizeErrorMessage(error)}`);
}

/** Create one task, poll it on the provider's own host and return the video URL. */
export async function runVideoTask(args: VideoTaskArgs, task: VideoTask): Promise<VideoJobResult> {
  const { model, provider, credentials, log, signal, recordCall } = args;
  const apiKey = credentials?.apiKey || credentials?.accessToken;
  if (!apiKey) return videoFailure(401, `${task.name} API key is required`);

  const startTime = Date.now();
  let taskId = "";
  const onCreated = (id: string) => {
    taskId = sanitizeErrorMessage(id).slice(0, 100);
    log?.info?.("VIDEO", `${provider}/${model} | created task ${taskId}`);
  };
  log?.info?.("VIDEO", `${provider}/${model} | creating a video task`);
  let result: VideoJobResult;
  try {
    result = await runTask(args, task, apiKey, onCreated);
  } catch (error) {
    result = signal?.aborted ? abortedVideoResult() : thrownResult(task, error);
  }
  // The provider may still finish and bill the task, so the failure says which one it is.
  if (result.success === false && taskId) {
    result = videoFailure(result.status, `${result.error} [task ${taskId}]`);
  }
  // A recording failure must never turn a finished generation into an error.
  try {
    await recordCall?.({ provider, model, result, durationMs: Date.now() - startTime });
  } catch {
    // ignored: the generation's own result is what the caller needs
  }
  return result;
}
