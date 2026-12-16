/**
 * Owner-scoped lifecycle service for Persistent & Background OpenAI Responses
 * and Codex app-server turns (`GET /v1/responses/:id`, `POST /v1/responses/:id/cancel`,
 * `POST /v1/responses/:id/steer`).
 *
 * Guarantees:
 * - Strict owner verification (one caller cannot read, cancel, or steer another caller's turn).
 * - Exact connection binding (status/cancel never fail over onto another account or provider).
 * - Zero fabricated steering substitutes or duplicate turn resubmissions after disconnect.
 */
import { z } from "zod";
import { PROVIDERS } from "@omniroute/open-sse/config/constants.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { getResponsesSubpath } from "@omniroute/open-sse/executors/codex/responsesSubpath.ts";
import {
  parsePersistentModeIntent,
  type PersistentModeIntent,
} from "@omniroute/open-sse/executors/codex/persistentMode.ts";
import {
  asRegistryActionFailure,
  persistentTurnRegistry,
} from "@omniroute/open-sse/executors/codex/appServerPersistent.ts";
import { isNoLog } from "@/lib/compliance/noLog";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { getProviderConnectionById } from "@/lib/db/providers";
import {
  getPersistentResponseByIdForOwner,
  recordPersistentResponse,
  updatePersistentResponseStatus,
  type PersistentResponseRecord,
} from "@/lib/db/persistentResponses";
import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { resolveClientApiKey } from "@/sse/services/clientApiKeyResolver";
import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";

const SAFE_RESPONSE_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_-]{2,127}$/;
const DEFAULT_LIFECYCLE_FETCH_TIMEOUT_MS = 15_000;

export const steerBodySchema = z.object({
  input: z.union([z.string().trim().min(1), z.array(z.unknown()).min(1)]),
});

export interface ResolvedResponseOwner {
  ownerKeyId: string;
  noLog: boolean;
}

export function inspectPersistentRequestIntent(body: unknown): PersistentModeIntent {
  return parsePersistentModeIntent(body);
}

/** Resolve canonical owner identity for `/v1/responses` lifecycle authorization. */
export async function resolveVerifiedResponseOwner(
  request: Request
): Promise<ResolvedResponseOwner> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) === "sso_user") {
    const oid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
    if (oid) {
      return { ownerKeyId: `sso:${oid}`, noLog: false };
    }
  }

  const resolvedKey = await resolveClientApiKey(request);
  if (resolvedKey.valid && resolvedKey.apiKey) {
    const metadata = await getApiKeyMetadata(resolvedKey.apiKey);
    if (metadata?.id) {
      const keyId = String(metadata.id);
      return { ownerKeyId: keyId, noLog: isNoLog(keyId) };
    }
  }

  if (await isDashboardSessionAuthenticated(request)) {
    return { ownerKeyId: "dashboard:session", noLog: false };
  }

  return { ownerKeyId: "anonymous:local", noLog: false };
}

/** Parse `{ action, responseId }` from `/responses/:id`, `/responses/:id/cancel`, or `/responses/:id/steer`. */
export function parseResponsesLifecycleSubpath(
  urlInput: string
):
  | { kind: "retrieve"; responseId: string }
  | { kind: "cancel"; responseId: string }
  | { kind: "steer"; responseId: string }
  | { kind: "passthrough" }
  | { kind: "invalid" } {
  let pathname = "";
  try {
    pathname = new URL(urlInput, "http://localhost").pathname;
  } catch {
    return { kind: "invalid" };
  }

  const subpath = getResponsesSubpath(pathname);
  if (subpath === null) return { kind: "invalid" };
  if (subpath === "") return { kind: "passthrough" };

  const segments = subpath.split("/").filter(Boolean);
  if (segments.length === 1) {
    const id = segments[0];
    if (id.toLowerCase() === "compact" || id.toLowerCase() === "input_tokens") {
      return { kind: "passthrough" };
    }
    return SAFE_RESPONSE_ID_RE.test(id)
      ? { kind: "retrieve", responseId: id }
      : { kind: "invalid" };
  }

  if (segments.length === 2) {
    const [id, action] = segments;
    if (!SAFE_RESPONSE_ID_RE.test(id)) return { kind: "invalid" };
    if (action === "cancel") return { kind: "cancel", responseId: id };
    if (action === "steer") return { kind: "steer", responseId: id };
  }

  return { kind: "passthrough" };
}

function buildPublicUpstreamResponsesUrl(
  baseUrlInput: unknown,
  provider: string,
  responseId: string,
  suffix = ""
): string {
  const providerDefault =
    typeof PROVIDERS[provider]?.baseUrl === "string"
      ? PROVIDERS[provider].baseUrl
      : "https://api.openai.com/v1/responses";
  const rawBase =
    typeof baseUrlInput === "string" && baseUrlInput.trim() ? baseUrlInput.trim() : providerDefault;
  const trimmed = rawBase
    .replace(/\/chat(?:\/completions)?\/?$/i, "")
    .replace(/\/responses\/?$/i, "")
    .replace(/\/$/, "");
  return `${trimmed}/responses/${encodeURIComponent(responseId)}${suffix}`;
}

function jsonError(status: number, message: string, code: string): Response {
  return Response.json(buildErrorBody(status, message, undefined, { code }), { status });
}

export type FetchLike = typeof fetch;

function extractSteerText(input: string | unknown[]): string {
  if (typeof input === "string") return input.trim();
  const chunks: string[] = [];
  for (const item of input) {
    if (typeof item === "string" && item.trim()) {
      chunks.push(item.trim());
    } else if (item && typeof item === "object") {
      const rec = item as Record<string, unknown>;
      if (typeof rec.text === "string" && rec.text.trim()) chunks.push(rec.text.trim());
      else if (typeof rec.content === "string" && rec.content.trim()) chunks.push(rec.content.trim());
    }
  }
  return chunks.join("\n").trim();
}

function mapStoredSnapshot(record: PersistentResponseRecord): Record<string, unknown> {
  return {
    id: record.responseId,
    object: "response",
    created_at: Math.floor(record.createdAt / 1000),
    status: record.status,
    model: record.model,
    output: [],
    metadata: {
      persistent_mode: record.persistentMode,
      transport: record.transport,
      ...(record.deadline ? { deadline: record.deadline } : {}),
      ...(record.threadId ? { thread_id: record.threadId } : {}),
      ...(record.turnId ? { turn_id: record.turnId } : {}),
    },
  };
}

/** Persist response metadata created by a `POST /v1/responses` turn when async/persistent. */
export async function recordCreatedPersistentResponse(params: {
  response: Response;
  ownerKeyId: string;
  noLog: boolean;
  provider: string;
  connectionId: string | null;
  model: string;
  transport: "openai-responses" | "codex-app-server";
  persistentMode: boolean;
  deadline: string | null;
  background: boolean;
}): Promise<PersistentResponseRecord | null> {
  if (!params.response.ok) return null;
  const contentType = params.response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return null;

  let parsed: Record<string, unknown> | null = null;
  try {
    const raw = await params.response.clone().json();
    parsed =
      raw && typeof raw === "object" && !Array.isArray(raw)
        ? (raw as Record<string, unknown>)
        : null;
  } catch {
    return null;
  }

  const responseId = typeof parsed?.id === "string" ? parsed.id.trim() : "";
  if (!responseId || !SAFE_RESPONSE_ID_RE.test(responseId)) return null;

  const status = typeof parsed?.status === "string" ? parsed.status : "in_progress";
  const shouldTrack =
    params.background || params.persistentMode || status === "queued" || status === "in_progress";
  if (!shouldTrack) return null;

  const meta =
    parsed?.metadata && typeof parsed.metadata === "object"
      ? (parsed.metadata as Record<string, unknown>)
      : null;

  return recordPersistentResponse({
    responseId,
    ownerKeyId: params.ownerKeyId,
    provider: params.provider,
    connectionId: params.connectionId,
    model: typeof parsed?.model === "string" ? parsed.model : params.model,
    transport: params.transport,
    persistentMode: params.persistentMode,
    deadline: params.deadline,
    status,
    threadId: typeof meta?.thread_id === "string" ? meta.thread_id : null,
    turnId: typeof meta?.turn_id === "string" ? meta.turn_id : null,
    noLog: params.noLog,
  });
}

async function resolveBoundConnectionCredentials(connectionId: string | null) {
  if (!connectionId) {
    return {
      ok: false as const,
      response: jsonError(
        503,
        "Original connection metadata for this response is unavailable.",
        "connection_unavailable"
      ),
    };
  }
  const connection = await getProviderConnectionById(connectionId);
  if (!connection || connection.isActive === false) {
    return {
      ok: false as const,
      response: jsonError(
        503,
        "Original upstream connection is disabled or unavailable; never falling back to a different account.",
        "connection_unavailable"
      ),
    };
  }
  const token =
    (typeof connection.apiKey === "string" && connection.apiKey.trim()) ||
    (typeof connection.accessToken === "string" && connection.accessToken.trim()) ||
    "";
  if (!token) {
    return {
      ok: false as const,
      response: jsonError(
        401,
        "Original connection credentials are unavailable.",
        "missing_credentials"
      ),
    };
  }
  return { ok: true as const, connection, token };
}

/** Retrieve current state for an owned background or Persistent response without re-dispatching. */
export async function retrievePersistentResponse(
  responseId: string,
  ownerKeyId: string,
  options?: { fetchFn?: FetchLike; timeoutMs?: number }
): Promise<Response> {
  const liveSnapshot = persistentTurnRegistry.getSnapshot(responseId, ownerKeyId);
  const record = getPersistentResponseByIdForOwner(responseId, ownerKeyId);

  if (liveSnapshot) {
    if (record && liveSnapshot.status !== record.status) {
      updatePersistentResponseStatus(responseId, ownerKeyId, {
        status: liveSnapshot.status,
        turnId: liveSnapshot.metadata.turn_id || null,
      });
    }
    return Response.json(liveSnapshot, { status: 200 });
  }

  if (!record) {
    return jsonError(404, `Response "${responseId}" was not found.`, "not_found");
  }

  if (record.transport === "codex-app-server") {
    return Response.json(mapStoredSnapshot(record), { status: 200 });
  }

  const bound = await resolveBoundConnectionCredentials(record.connectionId);
  if (!bound.ok) return bound.response;

  const url = buildPublicUpstreamResponsesUrl(
    bound.connection.providerSpecificData?.baseUrl,
    record.provider,
    responseId
  );
  const fetchFn = options?.fetchFn ?? fetch;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_LIFECYCLE_FETCH_TIMEOUT_MS;

  try {
    const upstreamRes = await fetchFn(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${bound.token}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });

    const data = await upstreamRes.json().catch(() => null);
    if (!upstreamRes.ok) {
      const msg =
        (data &&
          typeof data === "object" &&
          typeof (data as { error?: { message?: unknown } }).error?.message === "string" &&
          (data as { error: { message: string } }).error.message) ||
        `Upstream retrieve returned HTTP ${upstreamRes.status}`;
      return jsonError(upstreamRes.status, msg, "upstream_error");
    }

    const dataRec =
      data && typeof data === "object" && !Array.isArray(data)
        ? (data as Record<string, unknown>)
        : {};
    if (typeof dataRec.status === "string" && dataRec.status !== record.status) {
      updatePersistentResponseStatus(responseId, ownerKeyId, { status: dataRec.status });
    }
    if (record.noLog) {
      return Response.json({ ...dataRec, output: [] }, { status: 200 });
    }
    return Response.json(dataRec, { status: 200 });
  } catch (err) {
    return jsonError(
      504,
      err instanceof Error ? err.message : "Timed out retrieving upstream response.",
      "timeout_error"
    );
  }
}

/** Cancel an owned in-progress background or Persistent response on its bound upstream/turn. */
export async function cancelPersistentResponse(
  responseId: string,
  ownerKeyId: string,
  options?: { fetchFn?: FetchLike; timeoutMs?: number }
): Promise<Response> {
  const liveResult = await persistentTurnRegistry.cancelTurn(responseId, ownerKeyId);
  const record = getPersistentResponseByIdForOwner(responseId, ownerKeyId);

  if (liveResult.ok) {
    if (record) {
      updatePersistentResponseStatus(responseId, ownerKeyId, {
        status: liveResult.response.status,
        turnId: liveResult.response.metadata.turn_id || null,
      });
    }
    return Response.json(liveResult.response, { status: 200 });
  }

  if (!record) {
    return jsonError(404, `Response "${responseId}" was not found.`, "not_found");
  }

  if (record.transport === "codex-app-server") {
    if (record.status === "completed" || record.status === "cancelled" || record.status === "failed") {
      return Response.json(mapStoredSnapshot(record), { status: 200 });
    }
    updatePersistentResponseStatus(responseId, ownerKeyId, { status: "cancelled" });
    return Response.json(
      mapStoredSnapshot({ ...record, status: "cancelled" }),
      { status: 200 }
    );
  }

  const bound = await resolveBoundConnectionCredentials(record.connectionId);
  if (!bound.ok) return bound.response;

  const url = buildPublicUpstreamResponsesUrl(
    bound.connection.providerSpecificData?.baseUrl,
    record.provider,
    responseId,
    "/cancel"
  );
  const fetchFn = options?.fetchFn ?? fetch;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_LIFECYCLE_FETCH_TIMEOUT_MS;

  try {
    const upstreamRes = await fetchFn(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${bound.token}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });

    const data = await upstreamRes.json().catch(() => null);
    if (!upstreamRes.ok) {
      const msg =
        (data &&
          typeof data === "object" &&
          typeof (data as { error?: { message?: unknown } }).error?.message === "string" &&
          (data as { error: { message: string } }).error.message) ||
        `Upstream cancel returned HTTP ${upstreamRes.status}`;
      return jsonError(upstreamRes.status, msg, "upstream_error");
    }

    const dataRec =
      data && typeof data === "object" && !Array.isArray(data)
        ? (data as Record<string, unknown>)
        : { id: responseId, status: "cancelled" };
    const nextStatus =
      typeof dataRec.status === "string" ? dataRec.status : "cancelled";
    updatePersistentResponseStatus(responseId, ownerKeyId, { status: nextStatus });
    return Response.json(dataRec, { status: 200 });
  } catch (err) {
    return jsonError(
      504,
      err instanceof Error ? err.message : "Timed out cancelling upstream response.",
      "timeout_error"
    );
  }
}

/** Mid-turn steering (`turn/steer`) for active owned `codex-app-server` Persistent turns. */
export async function steerPersistentResponse(
  responseId: string,
  ownerKeyId: string,
  rawBody: unknown
): Promise<Response> {
  const parsed = steerBodySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError(
      400,
      "Invalid steer payload: expected non-empty `input` string or item array.",
      "bad_request"
    );
  }

  const inputText = extractSteerText(parsed.data.input);
  if (!inputText) {
    return jsonError(
      400,
      "Steer `input` must contain non-empty text instructions.",
      "bad_request"
    );
  }

  const liveResult = await persistentTurnRegistry.steerTurn(responseId, ownerKeyId, inputText);
  const liveFailure = asRegistryActionFailure(liveResult);
  if (!liveFailure) {
    return Response.json(
      (liveResult as { ok: true; response: unknown }).response,
      { status: 200 }
    );
  }

  const record = getPersistentResponseByIdForOwner(responseId, ownerKeyId);
  if (!record) {
    return jsonError(404, `Response "${responseId}" was not found.`, "not_found");
  }

  if (record.transport !== "codex-app-server") {
    return jsonError(
      400,
      "Mid-turn HTTP /steer is only supported for active codex-app-server Persistent turns; public OpenAI Responses steering requires WebSocket `response.steer`.",
      "persistent_steering_unsupported"
    );
  }

  return jsonError(liveFailure.status, liveFailure.message, liveFailure.code);
}
