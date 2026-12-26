import { FormData, Request as UndiciRequest } from "undici";
import { z } from "zod";

import { QODER_CLOUD_API_BASE } from "../config/providers/registry/qoder/imageModels.ts";
import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";
import { sleep } from "../utils/sleep.ts";

const REQUEST_TIMEOUT_MS = 20_000;
const CLEANUP_TIMEOUT_MS = 5_000;
const POLL_TIMEOUT_MS = 180_000;
const SETUP_CACHE_LIMIT = 256;
const ENVIRONMENT_NAME = "omniroute";
const AGENT_NAME = "omniroute-imagegen-v1";

export class QoderCloudError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}

const upstreamError = z
  .object({
    code: z.string().optional(),
    message: z.string().optional(),
    error: z.object({ type: z.string().optional(), message: z.string().optional() }).optional(),
  })
  .nullish();

function isThrottled(value: unknown): boolean {
  const parsed = upstreamError.safeParse(value);
  if (!parsed.success || !parsed.data) return false;
  const { code, message, error } = parsed.data;
  return /throttl|queuequota|queue.*(?:full|quota)/i.test(
    [code, message, error?.type, error?.message].filter(Boolean).join(" ")
  );
}

function cloudFailure(response: Response, value: unknown): QoderCloudError {
  const status = isThrottled(value) ? 429 : response.status;
  return new QoderCloudError(
    status >= 400 ? status : 502,
    `Qoder Cloud Agents request failed (HTTP ${status})`
  );
}

type CloudRequest = {
  method?: "GET" | "POST" | "DELETE";
  json?: object;
  multipart?: { body: ArrayBuffer; contentType: string };
  signal?: AbortSignal;
  timeoutMs?: number;
};

async function request<T>(
  pat: string,
  path: string,
  schema: z.ZodType<T>,
  { method = "GET", json, multipart, signal, timeoutMs = REQUEST_TIMEOUT_MS }: CloudRequest = {}
): Promise<T> {
  const timeout = AbortSignal.timeout(timeoutMs);
  const headers = new Headers({ Authorization: `Bearer ${pat}`, Accept: "application/json" });
  if (json) headers.set("Content-Type", "application/json");
  if (multipart) headers.set("Content-Type", multipart.contentType);
  const res = await fetch(`${QODER_CLOUD_API_BASE}${path}`, {
    method,
    headers,
    body: json ? JSON.stringify(json) : multipart?.body,
    redirect: "error",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  const value: unknown = await res.json().catch((error: unknown) => {
    if (signal?.aborted || timeout.aborted) throw error;
    return null;
  });
  if (!res.ok) throw cloudFailure(res, value);
  const data = schema.safeParse(value);
  if (!data.success) throw new QoderCloudError(502, "Invalid response from Qoder Cloud Agents");
  return data.data;
}

const resourceId = z
  .string()
  .regex(/^[A-Za-z0-9_-]+$/)
  .max(256);
const resource = z.object({ id: resourceId });
const resourcePage = z.object({
  data: z.array(resource.extend({ name: z.string(), archived_at: z.unknown().optional() })),
  has_more: z.boolean().optional(),
  last_id: z.string().nullish(),
});

async function findResource(
  pat: string,
  path: string,
  name: string,
  signal: AbortSignal
): Promise<string | undefined> {
  const query = new URLSearchParams({ limit: "100" });
  for (let page = 0; page < 20; page++) {
    const result = await request(pat, `${path}?${query}`, resourcePage, { signal });
    const found = result.data.find((item) => item.name === name && !item.archived_at);
    if (found) return found.id;
    const cursor = result.last_id || result.data.at(-1)?.id;
    if (!result.has_more) return undefined;
    if (!cursor || query.get("after_id") === cursor) break;
    query.set("after_id", cursor);
  }
  throw new QoderCloudError(502, "Qoder Cloud Agents resource listing did not complete");
}

async function prepareSetup(pat: string) {
  const signal = AbortSignal.timeout(45_000);
  const environmentId =
    (await findResource(pat, "/environments", ENVIRONMENT_NAME, signal)) ??
    (
      await request(pat, "/environments", resource, {
        method: "POST",
        json: { name: ENVIRONMENT_NAME },
        signal,
      })
    ).id;
  const agentId =
    (await findResource(pat, "/agents", AGENT_NAME, signal)) ??
    (
      await request(pat, "/agents", resource, {
        method: "POST",
        json: {
          name: AGENT_NAME,
          model: "efficient",
          system:
            "Call ImageGen once with the supplied parameters, then return the result with DeliverArtifacts. Do not ask follow-up questions.",
          tools: [
            { type: "agent_toolset_20260401", enabled_tools: ["ImageGen", "DeliverArtifacts"] },
          ],
        },
        signal,
      })
    ).id;
  return { environmentId, agentId };
}

type Setup = Awaited<ReturnType<typeof prepareSetup>>;
const setups = new Map<string, Promise<Setup>>();

function imageSetup(pat: string, stale?: Promise<Setup>): Promise<Setup> {
  const key = opaqueTokenFingerprint(pat);
  const cached = setups.get(key);
  if (cached !== undefined && cached !== stale) return cached;
  if (setups.size >= SETUP_CACHE_LIMIT && cached === undefined) {
    const oldest = setups.keys().next().value;
    if (oldest !== undefined) setups.delete(oldest);
  }
  const current = prepareSetup(pat).catch((error: unknown) => {
    if (setups.get(key) === current) setups.delete(key);
    throw error;
  });
  setups.set(key, current);
  return current;
}

function awaitSetup(setup: Promise<Setup>, signal: AbortSignal): Promise<Setup> {
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    void setup.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
    if (signal.aborted) abort();
  });
}

function openSession(pat: string, ids: Setup) {
  // Keep the response available for archival if the caller disconnects during creation.
  return request(pat, "/sessions", resource, {
    method: "POST",
    json: { agent: ids.agentId, environment_id: ids.environmentId, title: "OmniRoute ImageGen" },
  });
}

export async function createQoderImageSession(pat: string, signal: AbortSignal): Promise<string> {
  signal.throwIfAborted();
  const setup = imageSetup(pat);
  const ids = await awaitSetup(setup, signal);
  signal.throwIfAborted();
  try {
    return (await openSession(pat, ids)).id;
  } catch (error) {
    if (!(error instanceof QoderCloudError) || error.status !== 404) throw error;
    signal.throwIfAborted();
    const refreshed = await awaitSetup(imageSetup(pat, setup), signal);
    signal.throwIfAborted();
    return (await openSession(pat, refreshed)).id;
  }
}

export async function uploadQoderImage(
  pat: string,
  bytes: Uint8Array<ArrayBuffer>,
  mime: string,
  filename: string
): Promise<string> {
  const form = new FormData();
  form.append("file", new Blob([bytes], { type: mime }), filename);
  // Serialize with the same implementation that created the form. The native
  // Node and patched Next transports can both forward the bytes unchanged.
  const encoded = new UndiciRequest(QODER_CLOUD_API_BASE, { method: "POST", body: form });
  const contentType = encoded.headers.get("content-type");
  if (!contentType) throw new QoderCloudError(502, "Could not encode Qoder image upload");
  const multipart = { body: await encoded.arrayBuffer(), contentType };
  return (await request(pat, "/files", resource, { method: "POST", multipart })).id;
}

export function mountQoderImage(
  pat: string,
  sessionId: string,
  fileId: string,
  path: string,
  signal: AbortSignal
) {
  return request(pat, `/sessions/${sessionId}/resources`, z.unknown(), {
    method: "POST",
    json: { type: "file", file_id: fileId, mount_path: path },
    signal,
  });
}

export function sendQoderImagePrompt(
  pat: string,
  sessionId: string,
  text: string,
  signal: AbortSignal
) {
  return request(pat, `/sessions/${sessionId}/events`, z.unknown(), {
    method: "POST",
    json: { events: [{ type: "user.message", content: [{ type: "text", text }] }] },
    signal,
  });
}

export async function getQoderArtifactUrl(pat: string, fileId: string, signal: AbortSignal) {
  return (
    await request(pat, `/files/${fileId}/content`, z.object({ url: z.string().url() }), { signal })
  ).url;
}

export function archiveQoderImageSession(pat: string, sessionId: string) {
  return request(pat, `/sessions/${sessionId}/archive`, z.unknown(), {
    method: "POST",
    json: {},
    timeoutMs: CLEANUP_TIMEOUT_MS,
  });
}

export function deleteQoderImageUpload(pat: string, fileId: string) {
  return request(pat, `/files/${fileId}`, z.unknown(), {
    method: "DELETE",
    timeoutMs: CLEANUP_TIMEOUT_MS,
  });
}

const eventPage = z.object({
  data: z.array(z.looseObject({ type: z.string(), id: z.string() })),
  has_more: z.boolean().optional(),
});
type CloudEvent = z.infer<typeof eventPage>["data"][number];
type Turn = { started: boolean; fileId?: string; credits?: number; toolFailure?: QoderCloudError };

const imageArtifact = z.object({
  file_id: resourceId,
  content_type: z.string().startsWith("image/"),
});
const usageEvent = z.object({
  total_credits: z
    .union([z.number(), z.string().regex(/^\d+(?:\.\d+)?$/)])
    .transform(Number)
    .pipe(z.number().nonnegative()),
});
const toolContent = z.array(z.object({ text: z.string().optional() }));

function turnFailure(value: unknown, message: string): QoderCloudError {
  return new QoderCloudError(isThrottled(value) ? 429 : 502, message);
}

function applyQoderEvent(turn: Turn, event: CloudEvent): boolean {
  switch (event.type) {
    case "session.status_running":
    case "session.thread_status_running":
      turn.started = true;
      return false;
    case "agent.artifact_delivered": {
      const artifact = imageArtifact.safeParse(event);
      if (artifact.success) turn.fileId ??= artifact.data.file_id;
      return false;
    }
    case "agent.tool_result": {
      if (event.is_error !== true) return false;
      const content = toolContent.safeParse(event.content);
      const message = content.data?.map((item) => item.text).join(" ");
      turn.toolFailure = turnFailure({ message }, "Qoder ImageGen tool failed");
      turn.started = true;
      return false;
    }
    case "session.usage": {
      const usage = usageEvent.safeParse(event);
      if (usage.success) turn.credits = usage.data.total_credits;
      return false;
    }
    case "session.error":
      throw turnFailure(event, "Qoder Cloud Agents session failed");
    case "session.status_terminated":
      return true;
    case "session.status_idle":
      return turn.started || Boolean(turn.fileId);
    default:
      return false;
  }
}

export async function waitForQoderImage(pat: string, sessionId: string, caller: AbortSignal) {
  const deadline = AbortSignal.timeout(POLL_TIMEOUT_MS);
  const signal = AbortSignal.any([caller, deadline]);
  const query = new URLSearchParams({ limit: "100" });
  const turn: Turn = { started: false };
  try {
    while (!signal.aborted) {
      const page = await request(pat, `/sessions/${sessionId}/events?${query}`, eventPage, {
        signal,
      });
      for (const event of page.data) {
        query.set("after_id", event.id);
        if (!applyQoderEvent(turn, event)) continue;
        if (turn.fileId) return { fileId: turn.fileId, credits: turn.credits };
        throw turn.toolFailure ?? new QoderCloudError(502, "Qoder ImageGen delivered no image");
      }
      if (!page.has_more || !page.data.length) await sleep(2_000, signal);
    }
    signal.throwIfAborted();
    throw new QoderCloudError(502, "Qoder Cloud Agents polling ended unexpectedly");
  } catch (error) {
    if (deadline.aborted && !caller.aborted) {
      throw new QoderCloudError(504, "Qoder ImageGen timed out");
    }
    throw error;
  }
}
