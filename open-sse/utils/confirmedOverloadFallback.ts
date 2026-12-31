import { AsyncLocalStorage } from "node:async_hooks";
import type { ComboLike } from "../services/combo/types.ts";
import { isNoReplayResponse } from "./noReplayResponse.ts";

type JsonRecord = Record<string, unknown>;
const attempts = new AsyncLocalStorage<{ confirmed: boolean }>();
const MAX_PROBE_BYTES = 64 * 1024;
const MAX_PROBE_MS = 10_000;
const ENVELOPE_FIELDS = new Set([
  "id",
  "object",
  "created",
  "model",
  "provider",
  "system_fingerprint",
  "service_tier",
  "openrouter_metadata",
  "usage",
  "choices",
  "error",
]);
const CHOICE_FIELDS = new Set([
  "index",
  "delta",
  "finish_reason",
  "native_finish_reason",
  "message",
  "logprobs",
]);

function record(value: unknown): JsonRecord | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : undefined;
}

export function usesConfirmedOverloadFallback(combo: ComboLike): boolean {
  return combo.config?.fallbackOnlyOnConfirmedOverload === true;
}

export function currentAttemptConfirmedOverload(): boolean {
  return attempts.getStore()?.confirmed === true;
}

function isModelStep(value: unknown): boolean {
  const step = record(value);
  return step?.kind === "model" && typeof step.model === "string" && step.model.trim() !== "";
}

function isolatedTarget(combo: ComboLike, target: unknown): ComboLike {
  return {
    ...combo,
    models: [target],
    config: {
      ...combo.config,
      fallbackOnlyOnConfirmedOverload: false,
      disableSessionStickiness: true,
      failoverBeforeRetry: true,
      hedging: false,
      zeroLatencyOptimizationsEnabled: false,
      shadowRouting: { enabled: false },
      resumeStreamFromCheckpoint: false,
      maxGlobalAttempts: 1,
      maxSetRetries: 0,
      maxRetries: 0,
    },
  };
}

/**
 * Run the ordinary routing pipeline for each leg, including availability,
 * model authorization and admission. No second leg is visible to the normal
 * retry ladder, so a skipped primary or a policy failure cannot trigger it.
 */
export async function runConfirmedOverloadFallback(
  combo: ComboLike,
  run: (combo: ComboLike) => Promise<Response>,
  signal?: AbortSignal | null
): Promise<Response> {
  if (!usesConfirmedOverloadFallback(combo)) return run(combo);
  if (
    combo.strategy !== "priority" ||
    combo.models.length !== 2 ||
    !combo.models.every(isModelStep)
  ) {
    return Response.json(
      {
        error: {
          message:
            "Confirmed-overload fallback requires two explicit model targets in a priority combo.",
        },
      },
      { status: 400 }
    );
  }
  const [primary, backup] = combo.models;
  const first = { confirmed: false };
  const response = await attempts.run(first, () => run(isolatedTarget(combo, primary)));
  if (
    response.status !== 503 ||
    !first.confirmed ||
    signal?.aborted ||
    isNoReplayResponse(response)
  )
    return response;

  void response.body?.cancel().catch(() => undefined);
  // Same request, so the backup gets the original messages, without a model-switch note or summary.
  const leg = { ...isolatedTarget(combo, backup), universal_handoff: { enabled: false } };
  return attempts.run({ confirmed: false }, () => run(leg));
}

function hasNoOutput(choices: unknown, failure: boolean): boolean {
  if (choices === undefined) return true;
  if (!Array.isArray(choices)) return false;
  return choices.every((value) => {
    const choice = record(value);
    if (
      !choice ||
      Object.keys(choice).some((key) => !CHOICE_FIELDS.has(key)) ||
      choice.message != null ||
      choice.logprobs != null
    )
      return false;
    if (choice.finish_reason != null && !(failure && choice.finish_reason === "error"))
      return false;
    const delta = record(choice.delta);
    if (choice.delta != null && !delta) return false;
    return (
      !delta ||
      Object.entries(delta).every(
        ([key, val]) =>
          (key === "role" && val === "assistant") ||
          (key === "content" && (val === "" || val === null))
      )
    );
  });
}

function isTypedOverload(value: JsonRecord | undefined): boolean {
  if (!value || Object.keys(value).some((key) => !ENVELOPE_FIELDS.has(key))) return false;
  const error = record(value?.error);
  return (
    error?.code === 503 &&
    record(error.metadata)?.error_type === "provider_overloaded" &&
    hasNoOutput(value.choices, true)
  );
}

function inspectEvent(frame: string): "bootstrap" | "overload" | "other" {
  const lines = frame.split(/\r?\n/).filter((line) => line && !line.startsWith(":"));
  if (lines.length === 0) return "bootstrap";
  if (lines.some((line) => !line.startsWith("data:"))) return "other";
  const event = record(JSON.parse(lines.map((line) => line.slice(5).trimStart()).join("\n")));
  if (isTypedOverload(event)) return "overload";
  // Only ignore known role/empty frames. An unfamiliar payload, a tool call,
  // or reasoning content commits this attempt rather than authorizing a replay.
  return event?.object === "chat.completion.chunk" &&
    event.error == null &&
    Object.keys(event).every((key) => ENVELOPE_FIELDS.has(key)) &&
    Array.isArray(event.choices) &&
    hasNoOutput(event.choices, false)
    ? "bootstrap"
    : "other";
}

function overloadProbeMode(response: Response): "sse" | "json" | null {
  if (
    (response.status !== 503 && response.status !== 200) ||
    !response.body ||
    response.bodyUsed ||
    response.body.locked
  )
    return null;
  const mime = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (mime === "text/event-stream") return "sse";
  return mime === "application/json" ? "json" : null;
}

function inspectCompleteEvents(buffer: string): { pending: string; verdict: boolean | null } {
  const frames = buffer.split(/\r?\n\r?\n/);
  const pending = frames.pop() ?? "";
  for (const frame of frames) {
    const result = inspectEvent(frame);
    if (result !== "bootstrap") return { pending, verdict: result === "overload" };
  }
  return { pending, verdict: null };
}

/** Probe raw OpenAI-compatible JSON/SSE. Ambiguity never authorizes a fallback. */
async function confirmsPreOutputOverload(response: Response): Promise<boolean> {
  const mode = overloadProbeMode(response);
  if (!mode) return false;

  const reader = response.clone().body?.getReader();
  if (!reader) return false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), MAX_PROBE_MS);
  });
  const decoder = new TextDecoder();
  let buffer = "";
  let bytes = 0;
  try {
    for (;;) {
      const read = await Promise.race([reader.read(), deadline]);
      if (!read) return false;
      if (read.done)
        return mode === "json" && isTypedOverload(record(JSON.parse(buffer + decoder.decode())));
      bytes += read.value.byteLength;
      if (bytes > MAX_PROBE_BYTES) return false;
      buffer += decoder.decode(read.value, { stream: true });
      if (mode === "json") continue;
      const { pending, verdict } = inspectCompleteEvents(buffer);
      if (verdict !== null) return verdict;
      buffer = pending;
    }
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    void reader.cancel().catch(() => undefined);
  }
}

/** Only called on the actual upstream response, not on caller headers or body. */
export async function observeConfirmedOverload(
  dispatch: () => Promise<Response>
): Promise<Response> {
  const attempt = attempts.getStore();
  if (!attempt) return dispatch();
  // One target can be dispatched again: the next account after a 429, or a renewed login.
  // Only its latest response counts.
  attempt.confirmed = false;
  const response = await dispatch();
  if (isNoReplayResponse(response) || !(await confirmsPreOutputOverload(response))) return response;
  attempt.confirmed = true;
  if (response.status === 503) return response;
  void response.body?.cancel().catch(() => undefined);
  return Response.json(
    { error: { message: "Upstream provider reported an overload before output." } },
    { status: 503 }
  );
}
