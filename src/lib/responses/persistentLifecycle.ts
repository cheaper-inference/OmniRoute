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
import { parsePersistentModeIntent } from "@omniroute/open-sse/executors/codex/persistentMode.ts";
import {
  ASSIGNED_PROXY_UNAVAILABLE,
  runWithAssignedConnectionProxy,
} from "@omniroute/open-sse/utils/assignedConnectionProxy.ts";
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
import { getSsoIdentity } from "@/lib/db/ssoIdentities";
import { runWithPersistentDispatchCapture } from "@/lib/responses/persistentDispatchContext";
import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { resolveClientApiKey } from "@/sse/services/clientApiKeyResolver";
import { isSyntheticApiKeyId } from "@/shared/constants/apiKeyIdentities";
import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";

const SAFE_RESPONSE_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_-]{2,127}$/;
const DEFAULT_LIFECYCLE_FETCH_TIMEOUT_MS = 15_000;

export const steerBodySchema = z.object({
  input: z.union([z.string().trim().min(1), z.array(z.unknown()).min(1)]),
});

const SSO_OWNER_PREFIX = "sso:";
const DASHBOARD_OWNER = "dashboard:session";
const ANONYMOUS_OWNER = "anonymous:local";

/**
 * The stored API key of an owner, whose proxy the request uses. A session, a keyless caller and the
 * key of the environment have none.
 */
function ownerApiKeyId(ownerKeyId: string): string | undefined {
  if (ownerKeyId === DASHBOARD_OWNER || ownerKeyId === ANONYMOUS_OWNER) return undefined;
  if (ownerKeyId.startsWith(SSO_OWNER_PREFIX)) {
    return getSsoIdentity(ownerKeyId.slice(SSO_OWNER_PREFIX.length))?.apiKeyId;
  }
  return isSyntheticApiKeyId(ownerKeyId) ? undefined : ownerKeyId;
}

export interface ResolvedResponseOwner {
  ownerKeyId: string;
  noLog: boolean;
}

/** Resolve canonical owner identity for `/v1/responses` lifecycle authorization. */
export async function resolveVerifiedResponseOwner(
  request: Request
): Promise<ResolvedResponseOwner> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) === "sso_user") {
    const oid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
    if (oid) return { ownerKeyId: `${SSO_OWNER_PREFIX}${oid}`, noLog: false };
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
    return { ownerKeyId: DASHBOARD_OWNER, noLog: false };
  }

  return { ownerKeyId: ANONYMOUS_OWNER, noLog: false };
}

function asBodyRecord(body: unknown): Record<string, unknown> | null {
  return body && typeof body === "object" && !Array.isArray(body)
    ? (body as Record<string, unknown>)
    : null;
}

function buildRecordCreatedInput(params: {
  response: Response;
  owner: { ownerKeyId: string; noLog: boolean };
  captureMeta: {
    provider?: string;
    connectionId?: string | null;
    model?: string;
    transport?: "openai-responses" | "codex-app-server";
  } | null;
  bodyRec: Record<string, unknown> | null;
  intent: { active: boolean; deadline?: string | null };
}) {
  const { captureMeta, bodyRec, intent } = params;
  return {
    response: params.response,
    ownerKeyId: params.owner.ownerKeyId,
    noLog: params.owner.noLog,
    provider: captureMeta?.provider || "openai",
    connectionId: captureMeta?.connectionId ?? null,
    model: captureMeta?.model || (typeof bodyRec?.model === "string" ? bodyRec.model : ""),
    transport: captureMeta?.transport || "openai-responses",
    persistentMode: intent.active,
    deadline: intent.deadline ?? null,
    background: bodyRec?.background === true,
  };
}

/** Wrap a `/v1/responses` dispatch and persist background/Persistent tracking metadata. */
export async function dispatchWithPersistentLifecycle(
  request: Request,
  body: unknown,
  dispatchFn: () => Promise<Response>
): Promise<Response> {
  const intent = parsePersistentModeIntent(body);
  const bodyRec = asBodyRecord(body);
  if (!intent.active && bodyRec?.background !== true) {
    return await dispatchFn();
  }

  const owner = await resolveVerifiedResponseOwner(request);
  const capture = { ownerKeyId: owner.ownerKeyId, noLog: owner.noLog, meta: null };
  const response = await runWithPersistentDispatchCapture(capture, dispatchFn);
  await recordCreatedPersistentResponse(
    buildRecordCreatedInput({ response, owner, captureMeta: capture.meta, bodyRec, intent })
  );
  return response;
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

  if (segments.length === 2 && SAFE_RESPONSE_ID_RE.test(segments[0])) {
    if (segments[1] === "cancel") return { kind: "cancel", responseId: segments[0] };
    if (segments[1] === "steer") return { kind: "steer", responseId: segments[0] };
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

function readSteerItemText(item: unknown): string {
  if (typeof item === "string") return item.trim();
  if (!item || typeof item !== "object") return "";
  const rec = item as Record<string, unknown>;
  const raw = typeof rec.text === "string" ? rec.text : rec.content;
  return typeof raw === "string" ? raw.trim() : "";
}

function extractSteerText(input: string | unknown[]): string {
  if (typeof input === "string") return input.trim();
  return input.map(readSteerItemText).filter(Boolean).join("\n").trim();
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

async function parseJsonRecord(response: Response): Promise<Record<string, unknown> | null> {
  try {
    const raw = await response.clone().json();
    return raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function extractOptionalStringField(
  obj: Record<string, unknown> | null,
  key: string
): string | null {
  const val = obj?.[key];
  return typeof val === "string" ? val : null;
}

function isAsyncCreatedResponse(
  status: string,
  background: boolean,
  persistentMode: boolean
): boolean {
  return background || persistentMode || status === "queued" || status === "in_progress";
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

  const parsed = await parseJsonRecord(params.response);
  const rawId = typeof parsed?.id === "string" ? parsed.id.trim() : "";
  if (!rawId || !SAFE_RESPONSE_ID_RE.test(rawId)) return null;

  const status = extractOptionalStringField(parsed, "status") ?? "in_progress";
  if (!isAsyncCreatedResponse(status, params.background, params.persistentMode)) return null;

  const meta = asBodyRecord(parsed?.metadata);
  return recordPersistentResponse({
    responseId: rawId,
    ownerKeyId: params.ownerKeyId,
    provider: params.provider,
    connectionId: params.connectionId,
    model: extractOptionalStringField(parsed, "model") ?? params.model,
    transport: params.transport,
    persistentMode: params.persistentMode,
    deadline: params.deadline,
    status,
    threadId: extractOptionalStringField(meta, "thread_id"),
    turnId: extractOptionalStringField(meta, "turn_id"),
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

function readUpstreamErrorMessage(data: unknown, status: number): string {
  if (data && typeof data === "object") {
    const err = (data as { error?: { message?: unknown } }).error;
    if (typeof err?.message === "string" && err.message.trim()) {
      return err.message;
    }
  }
  return `Upstream lifecycle request returned HTTP ${status}`;
}

interface BoundUpstreamCall {
  record: PersistentResponseRecord;
  suffix: "" | "/cancel";
  method: "GET" | "POST";
  options?: { fetchFn?: FetchLike; timeoutMs?: number };
}

type BoundUpstreamResult =
  { ok: true; data: Record<string, unknown> } | { ok: false; response: Response };

/** Call the connection that created the response, through the proxy assigned to it. */
async function callBoundUpstreamResponsesApi(
  params: BoundUpstreamCall
): Promise<BoundUpstreamResult> {
  const bound = await resolveBoundConnectionCredentials(params.record.connectionId);
  if (bound.ok === false) return bound;
  return runWithAssignedConnectionProxy<BoundUpstreamResult, BoundUpstreamResult>(
    params.record.connectionId,
    () => sendBoundUpstreamRequest(params, bound),
    () => ({
      ok: false,
      response: jsonError(
        ASSIGNED_PROXY_UNAVAILABLE.status,
        ASSIGNED_PROXY_UNAVAILABLE.error,
        "proxy_unavailable"
      ),
    }),
    ownerApiKeyId(params.record.ownerKeyId)
  );
}

async function sendBoundUpstreamRequest(
  params: BoundUpstreamCall,
  bound: Extract<Awaited<ReturnType<typeof resolveBoundConnectionCredentials>>, { ok: true }>
): Promise<BoundUpstreamResult> {
  const url = buildPublicUpstreamResponsesUrl(
    bound.connection.providerSpecificData?.baseUrl,
    params.record.provider,
    params.record.responseId,
    params.suffix
  );
  const fetchFn = params.options?.fetchFn ?? fetch;
  const timeoutMs = params.options?.timeoutMs ?? DEFAULT_LIFECYCLE_FETCH_TIMEOUT_MS;

  try {
    const upstreamRes = await fetchFn(url, {
      method: params.method,
      headers: {
        Authorization: `Bearer ${bound.token}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const data = await upstreamRes.json().catch(() => null);
    if (!upstreamRes.ok) {
      return {
        ok: false,
        response: jsonError(
          upstreamRes.status,
          readUpstreamErrorMessage(data, upstreamRes.status),
          "upstream_error"
        ),
      };
    }
    const dataRec =
      data && typeof data === "object" && !Array.isArray(data)
        ? (data as Record<string, unknown>)
        : {};
    return { ok: true, data: dataRec };
  } catch (err) {
    return {
      ok: false,
      response: jsonError(
        504,
        err instanceof Error ? err.message : "Timed out contacting upstream response.",
        "timeout_error"
      ),
    };
  }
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

  const upstream = await callBoundUpstreamResponsesApi({
    record,
    suffix: "",
    method: "GET",
    options,
  });
  if (upstream.ok === false) return upstream.response;

  if (typeof upstream.data.status === "string" && upstream.data.status !== record.status) {
    updatePersistentResponseStatus(responseId, ownerKeyId, { status: upstream.data.status });
  }
  return Response.json(record.noLog ? { ...upstream.data, output: [] } : upstream.data, {
    status: 200,
  });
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
    const isFinal =
      record.status === "completed" || record.status === "cancelled" || record.status === "failed";
    if (!isFinal) updatePersistentResponseStatus(responseId, ownerKeyId, { status: "cancelled" });
    return Response.json(mapStoredSnapshot(isFinal ? record : { ...record, status: "cancelled" }), {
      status: 200,
    });
  }

  const upstream = await callBoundUpstreamResponsesApi({
    record,
    suffix: "/cancel",
    method: "POST",
    options,
  });
  if (upstream.ok === false) return upstream.response;

  const nextStatus = typeof upstream.data.status === "string" ? upstream.data.status : "cancelled";
  updatePersistentResponseStatus(responseId, ownerKeyId, { status: nextStatus });
  return Response.json(
    Object.keys(upstream.data).length > 0 ? upstream.data : { id: responseId, status: nextStatus },
    { status: 200 }
  );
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
    return jsonError(400, "Steer `input` must contain non-empty text instructions.", "bad_request");
  }

  const liveResult = await persistentTurnRegistry.steerTurn(responseId, ownerKeyId, inputText);
  const liveFailure = asRegistryActionFailure(liveResult);
  if (!liveFailure) {
    return Response.json((liveResult as { ok: true; response: unknown }).response, { status: 200 });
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
