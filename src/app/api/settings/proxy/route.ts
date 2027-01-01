import {
  getProxyConfig,
  setProxyConfig,
  getProxyForLevel,
  deleteProxyForLevel,
  resolveProxyForConnection,
} from "@/lib/db/settings";
import { getProxyAssignments, getProxyById } from "@/lib/db/proxies";
import {
  clearDispatcherCache,
  isSocks5ProxyEnabled,
} from "@omniroute/open-sse/utils/proxyDispatcher";
import { updateProxyConfigSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  createErrorResponse,
  createErrorResponseFromUnknown,
  type ApiErrorType,
} from "@/lib/api/errorResponse";
import type { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { hasNewAddress, requireAdminForNewAddress } from "@/lib/api/savedCredentialAddress";

const BASE_SUPPORTED_PROXY_TYPES = new Set(["http", "https"]);
type UpdateProxyConfigInput = z.infer<typeof updateProxyConfigSchema>;
type ProxyConfigInput = NonNullable<UpdateProxyConfigInput["proxy"]>;
type ProxyMapInput = Record<string, ProxyConfigInput | null>;
type ApiRouteError = Error & { status?: number; type?: string };
/** What a stored secret reads as: the same placeholder the proxy registry route returns. */
const REDACTED_SECRET = "***";
const PROXY_SECRET_FIELDS = ["username", "password", "relayAuth"] as const;
const PROXY_MAP_KEYS = ["providers", "combos", "keys"] as const;
type JsonObject = Record<string, unknown>;

function isJsonObject(value: unknown): value is JsonObject {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function redactProxyUrl(value: string): string {
  try {
    const url = new URL(value);
    if (!url.username && !url.password) return value;
    if (url.username) url.username = REDACTED_SECRET;
    if (url.password) url.password = REDACTED_SECRET;
    return url.toString();
  } catch {
    return value;
  }
}

/** A proxy value as this route returns it: every stored credential reads as the placeholder. */
function redactProxyValue(proxy: unknown): unknown {
  if (typeof proxy === "string") return redactProxyUrl(proxy);
  if (!isJsonObject(proxy)) return proxy;
  const out: JsonObject = { ...proxy };
  for (const field of PROXY_SECRET_FIELDS) {
    if (out[field]) out[field] = REDACTED_SECRET;
  }
  return out;
}

/** A proxy config (or a level read) with the credentials of every entry redacted. */
function redactProxyConfig<T>(config: T): T {
  if (!isJsonObject(config)) return config;
  const out: JsonObject = { ...config };
  if ("global" in out) out.global = redactProxyValue(out.global);
  if ("proxy" in out) out.proxy = redactProxyValue(out.proxy);
  for (const key of PROXY_MAP_KEYS) {
    const map = out[key];
    if (isJsonObject(map)) {
      out[key] = Object.fromEntries(
        Object.entries(map).map(([id, value]) => [id, redactProxyValue(value)])
      );
    }
  }
  return out as T;
}

function parseStoredProxy(stored: unknown): JsonObject | null {
  if (typeof stored === "string") {
    try {
      const url = new URL(stored);
      return {
        host: url.hostname,
        port: url.port,
        username: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
      };
    } catch {
      return null;
    }
  }
  return isJsonObject(stored) ? stored : null;
}

/**
 * A client that sends back what GET returned keeps the stored username and password: the
 * placeholder is replaced by the stored value, or dropped when nothing is stored.
 * `onNewAddress` runs when a stored value is kept for an entry whose address changed.
 */
function keepStoredSecrets(incoming: unknown, stored: unknown, onNewAddress: () => void): unknown {
  if (!isJsonObject(incoming)) return incoming;
  const out: JsonObject = { ...incoming };
  const current = parseStoredProxy(stored);
  for (const field of ["username", "password"] as const) {
    if (out[field] !== REDACTED_SECRET) continue;
    if (!current?.[field]) {
      delete out[field];
      continue;
    }
    out[field] = current[field];
    // The entry replaces the stored one, so an address field it leaves out is a change too.
    const { host = null, port = null } = out;
    if (hasNewAddress(current, { host, port })) onNewAddress();
  }
  return out;
}

async function withStoredSecrets(
  body: UpdateProxyConfigInput
): Promise<{ body: UpdateProxyConfigInput; newAddress: boolean }> {
  const out: JsonObject = { ...body };
  let newAddress = false;
  const keep = (incoming: unknown, stored: unknown) =>
    keepStoredSecrets(incoming, stored, () => {
      newAddress = true;
    });
  if (body.level !== undefined) {
    if (isJsonObject(body.proxy)) {
      const level = typeof body.level === "string" ? body.level : "global";
      const id = typeof body.id === "string" ? body.id : null;
      out.proxy = keep(body.proxy, await getProxyForLevel(level, id));
    }
    return { body: out as UpdateProxyConfigInput, newAddress };
  }
  const current = (await getProxyConfig()) as JsonObject;
  if (isJsonObject(body.global)) out.global = keep(body.global, current.global);
  for (const key of PROXY_MAP_KEYS) {
    const map = (body as JsonObject)[key];
    if (!isJsonObject(map)) continue;
    const storedMap = isJsonObject(current[key]) ? current[key] : {};
    out[key] = Object.fromEntries(
      Object.entries(map).map(([id, value]) => [id, keep(value, storedMap[id])])
    );
  }
  return { body: out as UpdateProxyConfigInput, newAddress };
}

const PROXY_LEVEL_TO_REGISTRY_SCOPE = {
  global: "global",
  provider: "provider",
  combo: "combo",
  key: "account",
} as const;

function getSupportedProxyTypes() {
  if (isSocks5ProxyEnabled()) {
    return new Set([...BASE_SUPPORTED_PROXY_TYPES, "socks5"]);
  }
  return BASE_SUPPORTED_PROXY_TYPES;
}

function supportedTypesMessage() {
  return isSocks5ProxyEnabled() ? "http, https, or socks5" : "http or https";
}

function createInvalidProxyError(message: string): ApiRouteError {
  const error = new Error(message) as ApiRouteError;
  error.status = 400;
  error.type = "invalid_request";
  return error;
}

function toApiRouteError(error: unknown): ApiRouteError {
  if (error instanceof Error) {
    return error as ApiRouteError;
  }
  return new Error("Unexpected error") as ApiRouteError;
}

function getRegistryScopeForLevel(
  level: string
): "global" | "provider" | "combo" | "account" | undefined {
  if (!Object.prototype.hasOwnProperty.call(PROXY_LEVEL_TO_REGISTRY_SCOPE, level)) {
    return undefined;
  }

  return PROXY_LEVEL_TO_REGISTRY_SCOPE[level as keyof typeof PROXY_LEVEL_TO_REGISTRY_SCOPE];
}

async function getRegistryProxyForLevel(level: string, id: string | null) {
  const scope = getRegistryScopeForLevel(level);
  if (!scope) return null;
  if (scope !== "global" && !id) return null;

  const assignments = await getProxyAssignments({ scope });
  const assignment =
    scope === "global" ? assignments[0] : assignments.find((entry) => entry.scopeId === id);
  if (!assignment?.proxyId) return null;

  return getProxyById(assignment.proxyId, { includeSecrets: true });
}

function toProxyConfig(proxyData: NonNullable<Awaited<ReturnType<typeof getProxyById>>>) {
  return {
    type: proxyData.type,
    host: proxyData.host,
    port: proxyData.port,
    username: proxyData.username,
    password: proxyData.password,
    name: proxyData.name,
  };
}

function normalizeAndValidateProxy(
  proxy: ProxyConfigInput | null | undefined,
  pathLabel: string
): ProxyConfigInput | null | undefined {
  if (proxy === null || proxy === undefined) return proxy;
  if (typeof proxy !== "object" || Array.isArray(proxy)) {
    throw createInvalidProxyError(`${pathLabel} must be an object`);
  }

  const type = String(proxy.type || "http").toLowerCase() as NonNullable<ProxyConfigInput["type"]>;
  if (type === "socks5" && !isSocks5ProxyEnabled()) {
    throw createInvalidProxyError(
      "SOCKS5 proxy is disabled (remove ENABLE_SOCKS5_PROXY=false to enable — it is ON by default)"
    );
  }
  if (type.startsWith("socks") && type !== "socks5") {
    throw createInvalidProxyError(`${pathLabel}.type must be ${supportedTypesMessage()}`);
  }
  if (!getSupportedProxyTypes().has(type)) {
    throw createInvalidProxyError(`${pathLabel}.type must be ${supportedTypesMessage()}`);
  }

  return { ...proxy, type } as ProxyConfigInput;
}

function normalizeAndValidateProxyMap(
  proxyMap: ProxyMapInput | undefined,
  mapName: string
): ProxyMapInput | undefined {
  if (proxyMap === undefined) return undefined;
  if (proxyMap === null || typeof proxyMap !== "object" || Array.isArray(proxyMap)) {
    throw createInvalidProxyError(`${mapName} must be an object`);
  }

  const normalizedMap: ProxyMapInput = { ...proxyMap };
  for (const [id, proxy] of Object.entries(proxyMap) as Array<[string, ProxyConfigInput | null]>) {
    const normalizedProxy = normalizeAndValidateProxy(proxy, `${mapName}.${id}`);
    normalizedMap[id] = normalizedProxy ?? null;
  }
  return normalizedMap;
}

function normalizeProxyPayload(body: UpdateProxyConfigInput): UpdateProxyConfigInput {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createInvalidProxyError("Request body must be an object");
  }

  const normalized = { ...body };
  if (Object.prototype.hasOwnProperty.call(body, "proxy")) {
    normalized.proxy = normalizeAndValidateProxy(body.proxy, "proxy");
  }
  if (Object.prototype.hasOwnProperty.call(body, "global")) {
    normalized.global = normalizeAndValidateProxy(body.global, "global");
  }
  for (const key of ["providers", "combos", "keys"]) {
    if (Object.prototype.hasOwnProperty.call(body, key)) {
      normalized[key] = normalizeAndValidateProxyMap(body[key], key);
    }
  }
  return normalized;
}

/** Cap on `?resolveIds=` entries: bounds one request's resolve fan-out. */
const MAX_RESOLVE_IDS = 200;

/**
 * Parse the comma-separated `resolveIds` query value into a de-duplicated,
 * capped id list. Returns null when the parameter is absent or empty so the
 * request falls through to the existing single-resolve/full-config branches.
 */
function parseResolveIds(raw: string | null): string[] | null {
  if (!raw) return null;
  const ids = [
    ...new Set(
      raw
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
    ),
  ];
  if (ids.length === 0) return null;
  return ids.slice(0, MAX_RESOLVE_IDS);
}

/** Resolve every requested connection, mapping failures to `null`. */
async function resolveProxyBatch(ids: string[]): Promise<Response> {
  const results = await Promise.all(
    ids.map(async (connectionId) => {
      try {
        const resolved = await resolveProxyForConnection(connectionId);
        return [
          connectionId,
          resolved?.proxy ? { ...resolved, proxy: redactProxyValue(resolved.proxy) } : null,
        ] as const;
      } catch {
        return [connectionId, null] as const;
      }
    })
  );
  return Response.json({ results: Object.fromEntries(results) });
}

/**
 * GET /api/settings/proxy — get proxy configuration
 * Optional query params: ?level=global|provider|combo|key&id=xxx
 * Or: ?resolve=connectionId to resolve effective proxy
 * Or: ?resolveIds=id1,id2,... to resolve effective proxies for many connections
 * Every username, password and relay token in the answer reads as "***", as in
 * GET /api/settings/proxies; PUT keeps the stored value when it receives "***".
 */
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  // Batch resolution runs before the config path so the dashboard can refresh
  // every connection's badge in one request instead of one request per
  // connection (that burst slowed both the UI and the shared proxy process).
  const resolveIds = parseResolveIds(new URL(request.url).searchParams.get("resolveIds"));
  if (resolveIds) return resolveProxyBatch(resolveIds);

  return readProxyConfig(request);
}

/** Effective proxy of one connection, credentials redacted. */
async function readResolvedProxy(resolveId: string): Promise<Response> {
  const result = await resolveProxyForConnection(resolveId);
  return Response.json(
    isJsonObject(result) ? { ...result, proxy: redactProxyValue(result.proxy) } : result
  );
}

/** Proxy of one level: the registry assignment first, then the legacy config. */
async function readLevelProxy(level: string, id: string | null): Promise<Response> {
  const proxyData = await getRegistryProxyForLevel(level, id);
  if (proxyData) {
    return Response.json({
      level,
      id: level === "global" ? null : id,
      proxy: redactProxyValue(toProxyConfig(proxyData)),
    });
  }

  const proxy = await getProxyForLevel(level, id);
  return Response.json({ level, id, proxy: redactProxyValue(proxy) });
}

/** Single-resolve, level-scoped and full-config reads. */
async function readProxyConfig(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);
    const level = searchParams.get("level");
    const id = searchParams.get("id");
    const resolveId = searchParams.get("resolve");

    // Resolve effective proxy for a connection
    if (resolveId) return await readResolvedProxy(resolveId);
    if (level) return await readLevelProxy(level, id);

    // Get full config
    const config = await getProxyConfig();
    const providerAssignments = await getProxyAssignments({ scope: "provider" });
    if (providerAssignments.length > 0) {
      config.providers = { ...(config.providers || {}) };
      const providerProxyResults = await Promise.all(
        providerAssignments.map(async (assignment) => {
          if (!assignment.scopeId || !assignment.proxyId) {
            return null;
          }
          const proxyData = await getProxyById(assignment.proxyId, { includeSecrets: true });
          if (!proxyData) return null;
          return { scopeId: assignment.scopeId, proxyData };
        })
      );

      for (const result of providerProxyResults) {
        if (!result) continue;
        config.providers[result.scopeId] = toProxyConfig(result.proxyData);
      }
    }
    return Response.json(redactProxyConfig(config));
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to load proxy config");
  }
}

/**
 * PUT /api/settings/proxy — update proxy configuration
 * Body: { level, id?, proxy } or legacy { global?, providers? }
 */
export async function PUT(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return createErrorResponse({
      status: 400,
      message: "Invalid JSON body",
      type: "invalid_request",
    });
  }

  try {
    const validation = validateBody(updateProxyConfigSchema, rawBody);
    if (isValidationFailure(validation)) {
      return createErrorResponse({
        status: 400,
        message: validation.error.message,
        details: validation.error.details,
        type: "invalid_request",
      });
    }
    const body = validation.data;
    const { body: normalizedBody, newAddress } = await withStoredSecrets(
      normalizeProxyPayload(body)
    );
    if (newAddress) {
      const scopeError = await requireAdminForNewAddress(request);
      if (scopeError) return scopeError;
    }
    const updated = await setProxyConfig(normalizedBody);
    clearDispatcherCache();
    return Response.json(redactProxyConfig(updated));
  } catch (error) {
    const routeError = toApiRouteError(error);
    const status = Number(routeError.status) || 500;
    const type = (routeError.type ||
      (status === 400 ? "invalid_request" : "server_error")) as ApiErrorType;
    return createErrorResponse({ status, message: routeError.message, type });
  }
}

/**
 * DELETE /api/settings/proxy — remove proxy at a level
 * Query: ?level=provider&id=xxx
 */
export async function DELETE(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const level = searchParams.get("level");
    const id = searchParams.get("id");

    if (!level) {
      return createErrorResponse({
        status: 400,
        message: "level is required",
        type: "invalid_request",
      });
    }

    const updated = await deleteProxyForLevel(level, id);
    clearDispatcherCache();
    return Response.json(redactProxyConfig(updated));
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to delete proxy");
  }
}
