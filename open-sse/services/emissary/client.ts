/**
 * The HTTP client of the Emissary router. It holds the API key, so:
 *
 * - redirects are refused and response bodies are read up to 256 KB;
 * - one timeout covers headers and body, and a caller abort cancels both;
 * - it never throws, and a failure carries only a reason, a status and field paths: never the
 *   key, a URL or upstream text.
 */
import { z } from "zod";

import { isSelfGatewayUrl, normalizeDecisionBaseUrl } from "../decision/config.ts";
import {
  resolveDecisionConnectionCredentials,
  type DecisionCredentialDeps,
} from "../decision/credentials.ts";
import {
  defaultDecisionTransport,
  readBoundedJson,
  type DecisionTransport,
  type DecisionTransportInit,
} from "../decision/transport.ts";
import { EMISSARY_PROVIDER_ID } from "./schema.ts";

const DEFAULT_BASE_URL = "https://api.withemissary.com";
const MAX_REQUEST_BYTES = 4 * 1024 * 1024;
const MAX_RESPONSE_BYTES = 256 * 1024;
const MAX_LIST_ENTRIES = 20;
const MAX_FIELD_PATH_LENGTH = 200;

/** Values that are logged: short plain codes only. */
const CODE_PATTERN = /^[A-Za-z0-9_.:-]{1,100}$/;

function isCode(value: unknown): value is string {
  return typeof value === "string" && CODE_PATTERN.test(value);
}

export type EmissaryEffort = "low" | "medium" | "high";

export interface EmissaryCandidate {
  label: string;
  confidence: number | null;
  effort: EmissaryEffort | null;
}

export interface EmissaryEndpoint {
  baseUrl: string;
  apiKey: string;
}

export type EmissaryFailureReason =
  | "timeout"
  | "network_error"
  | "http_5xx"
  | "unauthorized"
  | "invalid_router_config"
  | "invalid_response"
  | "request_too_large"
  | "aborted";

/** Emissary couldn't be reached or is failing: the next call would likely fail too. */
export const OUTAGE_REASONS: ReadonlySet<string> = new Set<EmissaryFailureReason>([
  "timeout",
  "network_error",
  "http_5xx",
]);

type EmissaryFailure = {
  ok: false;
  reason: EmissaryFailureReason;
  status?: number;
  fields?: string[];
};

export type EmissaryResult<T> = { ok: true; value: T } | EmissaryFailure;

/** The decision router's HTTP seam and transport: guarded, no redirects, no retries. */
export type EmissaryTransportInit = DecisionTransportInit;
export type EmissaryTransport = DecisionTransport;

export interface EmissaryCallOptions {
  timeoutMs: number;
  signal?: AbortSignal | null;
  transport?: EmissaryTransport;
}

/** Host configuration only; `null` when unusable. */
export function resolveEmissaryBaseUrl(): string | null {
  const baseUrl = normalizeDecisionBaseUrl(
    process.env.OMNIROUTE_EMISSARY_BASE_URL?.trim() || DEFAULT_BASE_URL
  );
  return baseUrl && !isSelfGatewayUrl(baseUrl) ? baseUrl : null;
}

/**
 * The key comes from the named connection (inside the caller's allowlist), else, only when no
 * connection is named, from the environment. The base URL is host configuration only. `null`
 * when either is unusable.
 */
export async function resolveEmissaryEndpoint(
  args: { connectionId?: string; apiKeyAllowedConnections?: string[] | null },
  deps: DecisionCredentialDeps = {}
): Promise<EmissaryEndpoint | null> {
  const baseUrl = resolveEmissaryBaseUrl();
  if (!baseUrl) return null;

  let key: unknown = process.env.OMNIROUTE_EMISSARY_API_KEY;
  if (args.connectionId?.trim()) {
    try {
      const credentials = await resolveDecisionConnectionCredentials(
        { ...args, provider: EMISSARY_PROVIDER_ID },
        deps
      );
      key = (credentials as { apiKey?: unknown } | null)?.apiKey;
    } catch {
      return null;
    }
  }
  const apiKey = typeof key === "string" ? key.trim() : "";
  return apiKey ? { baseUrl, apiKey } : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * The body as JSON, at most 256 KB; `undefined` when it is oversized or not JSON. A stream
 * error is thrown. Piping under the signal cancels a stalled body, which the reader lock
 * inside `readBoundedJson` would otherwise prevent.
 */
async function readJson(response: Response, signal: AbortSignal): Promise<unknown> {
  const body = response.body?.pipeThrough(new TransformStream(), { signal }) ?? null;
  try {
    return await readBoundedJson({ body }, MAX_RESPONSE_BYTES);
  } catch (error) {
    const message = (error as Error).message;
    if (message === "oversized" || message === "invalid_json") return undefined;
    throw error;
  }
}

function discard(response: Response): void {
  response.body?.cancel().catch(() => {});
}

/** The `loc` paths of a rejected router_config: field names and indexes, never other text. */
function fieldPaths(details: unknown): string[] {
  if (!Array.isArray(details)) return [];
  return details
    .flatMap((detail) => {
      const loc = isRecord(detail) ? detail.loc : null;
      if (!Array.isArray(loc)) return [];
      const names = loc.filter((segment) => typeof segment === "number" || isCode(segment));
      const path = names.join(".").slice(0, MAX_FIELD_PATH_LENGTH);
      return path ? [path] : [];
    })
    .slice(0, MAX_LIST_ENTRIES);
}

async function statusFailure(response: Response, signal: AbortSignal): Promise<EmissaryFailure> {
  const { status } = response;
  if (status === 400) {
    const body = await readJson(response, signal);
    if (isRecord(body) && body.error === "Invalid router_config") {
      const fields = fieldPaths(body.details);
      return { ok: false, reason: "invalid_router_config", status, fields };
    }
    return { ok: false, reason: "invalid_response", status };
  }
  discard(response);
  if (status === 401 || status === 403) return { ok: false, reason: "unauthorized", status };
  return { ok: false, reason: status >= 500 ? "http_5xx" : "invalid_response", status };
}

/** Maps a thrown transport error to a reason; its message is never read. */
function thrownReason(error: unknown): EmissaryFailureReason {
  const { name, code } = (error ?? {}) as { name?: unknown; code?: unknown };
  if (name === "AbortError" || code === "TIMEOUT") return "timeout";
  return code === "REDIRECT_BLOCKED" ? "invalid_response" : "network_error";
}

/** One round trip. `parse` returns `undefined` for an unusable answer. Never throws. */
async function send<T>(
  endpoint: EmissaryEndpoint,
  request: { method: "GET" | "POST"; path: string; body?: string },
  options: EmissaryCallOptions,
  parse: (response: Response, signal: AbortSignal) => Promise<T | undefined>
): Promise<EmissaryResult<T>> {
  if (options.signal?.aborted) return { ok: false, reason: "aborted" };

  const controller = new AbortController();
  let stoppedBy: "timeout" | "aborted" | undefined;
  let rejectStop: () => void = () => {};
  const stopped = new Promise<never>((_, reject) => {
    rejectStop = () => reject(new Error("stopped"));
  });
  // The race below observes the rejection; this keeps a late one from surfacing as unhandled.
  stopped.catch(() => {});
  const stop = (reason: "timeout" | "aborted") => {
    if (stoppedBy) return;
    stoppedBy = reason;
    controller.abort();
    rejectStop();
  };
  const onCallerAbort = () => stop("aborted");
  options.signal?.addEventListener("abort", onCallerAbort, { once: true });
  const timer = setTimeout(() => stop("timeout"), options.timeoutMs);
  let status: number | undefined;

  const operation = async (): Promise<EmissaryResult<T>> => {
    const { body } = request;
    const response = await (options.transport ?? defaultDecisionTransport)(
      `${endpoint.baseUrl}${request.path}`,
      {
        method: request.method,
        headers: {
          Authorization: `Bearer ${endpoint.apiKey}`,
          "User-Agent": "OmniRoute/1.0",
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        ...(body === undefined ? {} : { body }),
        timeoutMs: options.timeoutMs,
        signal: controller.signal,
        redirect: "error",
      }
    );
    status = response.status;
    if (!response.ok) return statusFailure(response, controller.signal);
    const value = await parse(response, controller.signal);
    return value === undefined
      ? { ok: false, reason: "invalid_response", status }
      : { ok: true, value };
  };

  try {
    return await Promise.race([operation(), stopped]);
  } catch (error) {
    return {
      ok: false,
      reason: stoppedBy ?? thrownReason(error),
      ...(status === undefined ? {} : { status }),
    };
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", onCallerAbort);
  }
}

export interface RouteRequest {
  router_config: Record<string, unknown>;
  body: Record<string, unknown>;
  headers: Record<string, string>;
  session_id?: string;
  request_id?: string;
}

export interface RouteAnswer {
  decisionId: string;
  reason: string;
  candidates: EmissaryCandidate[];
  warningCodes: string[];
}

/** A decision id also goes into a URL path. */
function isSafeDecisionId(value: unknown): value is string {
  return isCode(value) && value !== "." && value !== "..";
}

function toCode(value: unknown): string {
  return isCode(value) ? value : "unknown";
}

function toCandidate(entry: unknown): EmissaryCandidate[] {
  if (!isRecord(entry) || typeof entry.model !== "string" || !entry.model) return [];
  const { model, confidence, effort } = entry;
  return [
    {
      label: model,
      confidence: typeof confidence === "number" ? confidence : null,
      effort: effort === "low" || effort === "medium" || effort === "high" ? effort : null,
    },
  ];
}

function parseRouteAnswer(data: unknown): RouteAnswer | undefined {
  if (!isRecord(data) || !isSafeDecisionId(data.decision_id) || !Array.isArray(data.candidates)) {
    return undefined;
  }
  const warnings = Array.isArray(data.warnings) ? data.warnings.filter(isRecord) : [];
  return {
    decisionId: data.decision_id,
    reason: toCode(data.reason),
    candidates: data.candidates.flatMap(toCandidate),
    warningCodes: warnings.slice(0, MAX_LIST_ENTRIES).map((warning) => toCode(warning.code)),
  };
}

/** A request over 4 MB isn't sent. */
export async function requestRoute(
  endpoint: EmissaryEndpoint,
  payload: RouteRequest,
  options: EmissaryCallOptions
): Promise<EmissaryResult<RouteAnswer>> {
  const body = JSON.stringify(payload);
  if (Buffer.byteLength(body) > MAX_REQUEST_BYTES) {
    return { ok: false, reason: "request_too_large" };
  }
  return send(
    endpoint,
    { method: "POST", path: "/v1/route", body },
    options,
    async (response, signal) => parseRouteAnswer(await readJson(response, signal))
  );
}

/** Any 2xx is success (Emissary answers an empty 202); its body is never parsed. */
export async function sendUsageReport(
  endpoint: EmissaryEndpoint,
  decisionId: string,
  payload: { model: string; usage: Record<string, number>; status: number },
  options: EmissaryCallOptions
): Promise<EmissaryResult<null>> {
  if (!isSafeDecisionId(decisionId)) return { ok: false, reason: "invalid_response" };
  const path = `/v1/route/${encodeURIComponent(decisionId)}/usage`;
  const body = JSON.stringify(payload);
  return send(endpoint, { method: "POST", path, body }, options, async (response) => {
    discard(response);
    return null;
  });
}

/** An entry that does not parse is skipped rather than failing the whole list. */
function lenientArray<T extends z.ZodType>(item: T) {
  return z
    .array(z.unknown())
    .catch([])
    .transform((entries) =>
      entries.flatMap((entry) => {
        const parsed = item.safeParse(entry);
        return parsed.success ? [parsed.data as z.output<T>] : [];
      })
    );
}

const text = z.string().catch("");
const confidence = z.number().min(0).max(1).nullable().catch(null);
const strings = z.array(z.string()).catch([]);

const presetSchema = z
  .object({
    id: text,
    name: z.string().min(1),
    description: text,
    default: z.string(),
    models: z.array(z.string()),
    effort_routing: strings,
    confidence,
  })
  .transform(({ effort_routing, ...preset }) => ({
    ...preset,
    id: preset.id || preset.name,
    effortRouting: effort_routing,
  }));

const labelSchema = z
  .object({
    name: z.string().min(1),
    providers: z.record(z.string(), z.unknown()).catch({}),
    efforts: strings,
    input_per_mtok: z.number().nullable().catch(null),
  })
  .transform(({ name, providers, efforts, input_per_mtok }) => ({
    label: name,
    providers: Object.fromEntries(
      Object.entries(providers).filter(
        (entry): entry is [string, string] => typeof entry[1] === "string"
      )
    ),
    efforts,
    inputPerMtok: input_per_mtok,
  }));

const routerModelSchema = z
  .object({
    id: z.string().min(1),
    display_name: text,
    status: text,
    stage: text,
    recommended: z
      .object({ confidence, presets: lenientArray(presetSchema) })
      .catch({ confidence: null, presets: [] }),
    models: lenientArray(labelSchema).refine((labels) => labels.length > 0),
  })
  .transform(({ display_name, recommended, ...model }) => ({
    id: model.id,
    displayName: display_name || model.id,
    status: model.status,
    stage: model.stage,
    recommendedConfidence: recommended.confidence,
    presets: recommended.presets,
    models: model.models,
  }));

export type EmissaryRouterModel = z.output<typeof routerModelSchema>;

const routerModelsSchema = z.object({
  default: z.string().nullable().catch(null),
  router_models: z.array(z.unknown()),
});

export function fetchRouterModels(
  endpoint: EmissaryEndpoint,
  options: EmissaryCallOptions
): Promise<EmissaryResult<{ default: string | null; routerModels: EmissaryRouterModel[] }>> {
  return send(
    endpoint,
    { method: "GET", path: "/v1/router-models" },
    options,
    async (response, signal) => {
      const parsed = routerModelsSchema.safeParse(await readJson(response, signal));
      if (!parsed.success) return undefined;
      return {
        default: parsed.data.default,
        routerModels: lenientArray(routerModelSchema).parse(parsed.data.router_models),
      };
    }
  );
}
