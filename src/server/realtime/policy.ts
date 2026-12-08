import { randomUUID } from "node:crypto";
import { z } from "zod";
import {
  getRealtimeAdapter,
  isRealtimeModel,
  listRealtimeProviders,
  type RealtimeUsage,
} from "@omniroute/open-sse/services/realtime/adapter.ts";
import { checkRequestIP } from "@omniroute/open-sse/services/ipFilter.ts";
import { resolveProviderAlias } from "@omniroute/open-sse/services/providerAlias.ts";
import {
  checkSessionLimit,
  registerKeySession,
  unregisterKeySession,
} from "@omniroute/open-sse/services/sessionManager.ts";
import { checkTokenLimits } from "@omniroute/open-sse/services/tokenLimitCounter.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { isRelayType, proxyConfigToUrl } from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { resolveEnvProxyUrl } from "@omniroute/open-sse/utils/proxyEnv.ts";
import {
  enforceApiKeyPolicyWithScope,
  unusableCredentialsResponse,
} from "@/app/api/v1/_shared/keyScopedRoute";
import { getBudget } from "@/domain/costRules";
import { checkKeyQuota, recordKeyQuotaUsage } from "@/domain/keyQuota";
import { getPresentedApiKeyStatus, isModelAllowedForKey } from "@/lib/db/apiKeys";
import { isSelfLoopBearer } from "@/lib/db/apiKeys/selfLoopKey";
import { isExclusiveConnectionActivelyLeased } from "@/lib/db/exclusiveConnectionLeases";
import { getKeyQuotaLimits } from "@/lib/db/keyQuota";
import { hasBlockingProxyAssignment } from "@/lib/db/proxies";
import {
  getCachedComboByName,
  getCachedComboForModel,
  getCachedProviderConnectionById,
} from "@/lib/db/readCache";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { getActiveBillingTeamForApiKey } from "@/lib/db/teams";
import { getTokenLimitsForRequest } from "@/lib/db/tokenLimits";
import { getUpstreamProxyConfig } from "@/lib/db/upstreamProxy";
import { CLIENT_IP_HEADER, PEER_IP_HEADER, VIA_PROXY_HEADER } from "@/server/authz/headers";
import {
  classifyStampedPeerLocality,
  resolveStampedPeer,
  resolveStampedViaProxy,
} from "@/server/authz/peerStamp";
import { isReservedComboName } from "@/shared/constants/autoComboNames";
import { buildDefaultRateLimits, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { isExclusiveLeaseManagedKey } from "@/sse/services/leaseContext";
import { createModelAvailabilitySelection } from "@/sse/services/modelAvailabilitySelection";
import * as log from "@/sse/utils/logger";
import { hasRealtimePricing, recordRealtimeUsage } from "./metering";

const modelQuery = z.tuple([
  z
    .string()
    .max(200)
    .regex(/^[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)?$/),
]);
const MAX_REMEMBERED_RESPONSES = 2_048;
const pendingUsageByKey = new Map<string, Promise<void>>();
const manualResponseByKey = new Map<string, string>();

export interface RealtimeSessionPolicy {
  provider: string;
  model: string;
  apiKey: string;
  proxy: string | null;
  allowAutomaticResponses: boolean;
  checkResponseAdmission(): Promise<Response | null>;
  authorizeAutomaticResponse(): Promise<Response | null>;
  authorizeResponse(): Promise<Response | null>;
  recordUsage(usage: RealtimeUsage): Promise<void>;
  recordMissingUsage(responseId?: string): Promise<void>;
  close(): void;
}

function checkRealtimeIp(request: Request): Response | null {
  const token = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  const peer = request.headers.get(PEER_IP_HEADER);
  const viaProxy = request.headers.get(VIA_PROXY_HEADER);
  if (classifyStampedPeerLocality(peer, viaProxy, token) === "loopback") return null;
  const clientIp = resolveStampedPeer(request.headers.get(CLIENT_IP_HEADER), token);
  const directPeer = resolveStampedViaProxy(viaProxy, token)
    ? null
    : resolveStampedPeer(peer, token);
  // Only stamped addresses are trusted. A missing stamp never authorizes client header input.
  const decision = checkRequestIP({ headers: new Headers() }, clientIp ?? directPeer);
  return decision.allowed ? null : errorResponse(403, "Access denied");
}

async function resolveTarget(requested: string) {
  const [prefixOrModel, explicitModel] = requested.split("/");
  if (isReservedComboName(requested) || prefixOrModel === "combo" || prefixOrModel === "qtSd") {
    return null;
  }

  const model = explicitModel ?? prefixOrModel;
  const providers = explicitModel
    ? [resolveProviderAlias(prefixOrModel)]
    : listRealtimeProviders(model);
  const provider = providers.length === 1 ? providers[0] : null;
  if (!provider || !isRealtimeModel(provider, model)) return null;

  const canonical = `${provider}/${model}`;
  if (
    (await getCachedComboByName(requested)) ||
    (await getCachedComboForModel(requested)) ||
    (canonical !== requested &&
      ((await getCachedComboByName(canonical)) || (await getCachedComboForModel(canonical))))
  ) {
    return null;
  }
  return { provider, model, canonical };
}

async function resolveRealtimeKey(request: Request, key: string, model: string, response = false) {
  const ipRejection = checkRealtimeIp(request);
  if (ipRejection) return ipRejection;
  request.signal.throwIfAborted();

  if ((await getPresentedApiKeyStatus(key, { bypassCache: true })) !== "valid") {
    return errorResponse(401, "Invalid API key");
  }
  const policyRequest = new Request(request.url, {
    headers: { authorization: `Bearer ${key}` },
    signal: request.signal,
  });
  const result = await enforceApiKeyPolicyWithScope(policyRequest, model, {
    directModelDispatch: true,
    realtime: response ? "response" : "session",
  });
  if (result.rejection) return result.rejection;
  const info = result.policy.apiKeyInfo;
  if (result.policy.apiKey !== key || !info?.id || info.revokedAt) {
    return errorResponse(401, "Invalid API key");
  }
  if (isExclusiveLeaseManagedKey(info)) {
    return errorResponse(
      403,
      "Realtime does not support API keys with exclusive connection leases"
    );
  }
  if (info.forcedModel && info.forcedModel !== model && info.forcedModel !== model.split("/")[1]) {
    return errorResponse(403, "Realtime model conflicts with the API key's forced model");
  }
  // Direct Realtime dispatch must never inherit an allow decision for a combo.
  if (!(await isModelAllowedForKey(key, model))) {
    return errorResponse(403, "Realtime model is not allowed for this API key");
  }
  return { keyInfo: info, allowedConnections: result.allowedConnections };
}

function hasCustomUpstreamOrigin(configuredBaseUrl: unknown, target: string): boolean {
  if (typeof configuredBaseUrl !== "string" || !configuredBaseUrl.trim()) return false;
  try {
    const configured = new URL(configuredBaseUrl);
    return (
      configured.origin !== new URL(target).origin ||
      Boolean(configured.username || configured.password)
    );
  } catch {
    return true;
  }
}

async function resolveSessionProxy(
  connectionId: string,
  keyId: string,
  provider: string,
  sessionId: string,
  target: string
): Promise<string | null> {
  const resolved = await resolveProxyForConnection(connectionId, keyId, provider, {
    sessionKey: sessionId,
  });
  if (
    "directBy" in resolved &&
    (resolved.directBy === "global-disabled" || resolved.directBy === "connection-disabled")
  ) {
    return null;
  }
  const { proxy } = resolved;
  if (!proxy && hasBlockingProxyAssignment(connectionId, provider)) {
    throw new Error("Assigned proxy unavailable");
  }
  if (proxy && typeof proxy === "object" && isRelayType(String(proxy.type ?? ""))) {
    throw new Error("Relay proxies do not support Realtime");
  }
  const proxyUrl = proxy
    ? proxyConfigToUrl(proxy, { allowSocks5: false })
    : resolveEnvProxyUrl(target);
  if (
    (proxy && !proxyUrl) ||
    (proxyUrl && !["http:", "https:"].includes(new URL(proxyUrl).protocol))
  ) {
    throw new Error("Realtime requires an HTTP CONNECT proxy");
  }
  return proxyUrl;
}

function hasRealtimeUsdLimit(info: ApiKeyMetadata, monthlyQuota: number | null): boolean {
  if (info.usageLimitEnabled || monthlyQuota !== null) return true;
  const budget = getBudget(info.id);
  if (budget && (budget.dailyLimitUsd || budget.weeklyLimitUsd || budget.monthlyLimitUsd)) {
    return true;
  }
  const team = getActiveBillingTeamForApiKey(info.id);
  return Boolean(team?.maxBudgetUsd && team.budgetDuration);
}

function checkRealtimeLimits(
  info: ApiKeyMetadata,
  target: { provider: string; model: string; canonical: string }
): Response | { allowAutomaticResponses: boolean } {
  const { provider, model, canonical } = target;
  const tokenBreach = checkTokenLimits(info.id, provider, model);
  if (tokenBreach) {
    return errorResponse(429, "Realtime token limit exceeded", {
      code: "token_limit_exceeded",
      retryAfter: tokenBreach.nextResetAt,
    });
  }
  const limits = getKeyQuotaLimits(info.id);
  const meteredCap = hasRealtimeUsdLimit(info, limits.monthlyAmountUsd);
  if (meteredCap && !hasRealtimePricing(provider, model)) {
    return errorResponse(403, "Select a Realtime model with complete pricing for this API key");
  }
  const hasRateLimit = info.rateLimits?.length
    ? true
    : Boolean(
        info.maxRequestsPerDay ||
        info.maxRequestsPerMinute ||
        buildDefaultRateLimits(process.env.DEFAULT_RATE_LIMIT_PER_DAY).length
      );
  return {
    allowAutomaticResponses:
      !hasRateLimit &&
      !info.throttleDelayMs &&
      !info.accessSchedule?.enabled &&
      !meteredCap &&
      limits.tpmLimit === null &&
      limits.rpmLimit === null &&
      getTokenLimitsForRequest(info.id, provider, model).length === 0 &&
      getTokenLimitsForRequest(info.id, provider, canonical).length === 0,
  };
}

function buildSessionPolicy(
  request: Request,
  key: string,
  keyInfo: { id: string; name?: string },
  target: { provider: string; model: string; canonical: string },
  connectionId: string,
  apiKey: string,
  proxy: string | null,
  sessionId: string,
  allowAutomaticResponses: boolean
): RealtimeSessionPolicy {
  const { provider, model, canonical } = target;
  const recordedResponses = new Set<string>();
  let closed = false;
  async function authorizeResponse(count: boolean, automatic: boolean): Promise<Response | null> {
    if (closed) return errorResponse(503, "Realtime session closed");
    try {
      await pendingUsageByKey.get(keyInfo.id);
      const scope = await resolveRealtimeKey(request, key, canonical, count);
      if (scope instanceof Response) return scope;
      if (
        scope.keyInfo.id !== keyInfo.id ||
        (scope.allowedConnections && !scope.allowedConnections.includes(connectionId))
      ) {
        return errorResponse(403, "Realtime connection is outside this API key's scope");
      }
      const limits = checkRealtimeLimits(scope.keyInfo, target);
      if (limits instanceof Response) return limits;
      if (automatic && !limits.allowAutomaticResponses) {
        return errorResponse(403, "API key limits require manual Realtime responses");
      }
      const current = await getCachedProviderConnectionById(connectionId);
      if (
        !current ||
        current.isActive === false ||
        current.provider !== provider ||
        isExclusiveConnectionActivelyLeased(connectionId)
      ) {
        return errorResponse(503, "Realtime connection is unavailable");
      }
      if (closed || request.signal.aborted) {
        return errorResponse(503, "Realtime session closed");
      }
      if (count) {
        const reserveManualResponse = !automatic && !limits.allowAutomaticResponses;
        if (reserveManualResponse && manualResponseByKey.has(keyInfo.id)) {
          return errorResponse(429, "This API key already has a Realtime response in progress");
        }
        // Recheck synchronously before incrementing so simultaneous sessions
        // cannot all admit work against a single remaining request.
        const quota = checkKeyQuota(keyInfo.id);
        if (!quota.allowed) return errorResponse(429, quota.reason || "API key quota exceeded");
        if (reserveManualResponse) manualResponseByKey.set(keyInfo.id, sessionId);
        recordKeyQuotaUsage(keyInfo.id, 0);
      }
      return null;
    } catch {
      return errorResponse(503, "Realtime authorization unavailable");
    }
  }
  function releaseManualResponse() {
    if (manualResponseByKey.get(keyInfo.id) === sessionId) {
      manualResponseByKey.delete(keyInfo.id);
    }
  }

  function recordUsage(responseId: string, usage?: RealtimeUsage): Promise<void> {
    const previous = pendingUsageByKey.get(keyInfo.id) ?? Promise.resolve();
    if (recordedResponses.has(responseId)) return previous;
    recordedResponses.add(responseId);
    if (recordedResponses.size > MAX_REMEMBERED_RESPONSES) {
      const oldest = recordedResponses.values().next().value;
      if (oldest !== undefined) recordedResponses.delete(oldest);
    }
    const pending = previous
      .catch(() => undefined)
      .then(() =>
        recordRealtimeUsage({
          usage,
          provider,
          model,
          connectionId,
          keyInfo,
          requestId: `${sessionId}:${responseId}`,
        })
      );
    pendingUsageByKey.set(keyInfo.id, pending);
    releaseManualResponse();
    const clearPending = () => {
      if (pendingUsageByKey.get(keyInfo.id) === pending) pendingUsageByKey.delete(keyInfo.id);
    };
    void pending.then(clearPending, () => {
      log.warn("REALTIME", "Unable to record realtime usage");
      clearPending();
    });
    return pending;
  }
  return {
    provider,
    model,
    apiKey,
    proxy,
    allowAutomaticResponses,
    checkResponseAdmission: () => authorizeResponse(false, true),
    authorizeAutomaticResponse: () => authorizeResponse(true, true),
    authorizeResponse: () => authorizeResponse(true, false),
    recordUsage: (usage) => recordUsage(usage.responseId, usage),
    recordMissingUsage: (responseId = randomUUID()) => recordUsage(responseId),
    close() {
      if (closed) return;
      closed = true;
      releaseManualResponse();
      unregisterKeySession(keyInfo.id, sessionId);
    },
  };
}

export async function authorizeRealtimeSession(
  request: Request
): Promise<RealtimeSessionPolicy | Response> {
  const ipRejection = checkRealtimeIp(request);
  if (ipRejection) return ipRejection;

  const key = request.headers.get("authorization")?.match(/^Bearer ([^,\s]+)$/i)?.[1];
  if (!key || isSelfLoopBearer(key))
    return errorResponse(401, "Realtime requires a Bearer API key");

  const url = new URL(request.url);
  if (request.method !== "GET" || !["/v1/realtime", "/api/v1/realtime"].includes(url.pathname)) {
    return errorResponse(404, "Realtime endpoint not found");
  }
  const parsed = modelQuery.safeParse(url.searchParams.getAll("model"));
  if (!parsed.success) return errorResponse(400, "A single Realtime model is required");

  try {
    request.signal.throwIfAborted();
    if ((await getPresentedApiKeyStatus(key, { bypassCache: true })) !== "valid") {
      return errorResponse(401, "Invalid API key");
    }
    const target = await resolveTarget(parsed.data[0]);
    if (!target) return errorResponse(400, "Select a supported native Realtime model");
    const scope = await resolveRealtimeKey(request, key, target.canonical);
    if (scope instanceof Response) return scope;

    const limits = checkRealtimeLimits(scope.keyInfo, target);
    if (limits instanceof Response) return limits;
    const { provider, model } = target;
    const adapter = getRealtimeAdapter(provider);
    if (!adapter) return errorResponse(400, "Select a supported native Realtime model");
    const sessionId = `realtime:${randomUUID()}`;
    const upstreamMode = await getUpstreamProxyConfig(provider);
    if (upstreamMode?.enabled && !["native", "fallback"].includes(upstreamMode.mode)) {
      return errorResponse(503, "Configured upstream routing does not support native Realtime");
    }
    const credentials = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      scope.allowedConnections,
      model,
      {
        preferredConnectionIds: scope.keyInfo.preferredConnections,
        modelAvailability: createModelAvailabilitySelection(false),
      }
    );
    const unusable = unusableCredentialsResponse(provider, credentials);
    if (unusable) return unusable;
    if (
      !credentials ||
      !("connectionId" in credentials) ||
      !credentials.connectionId ||
      !("providerSpecificData" in credentials) ||
      !("provider" in credentials) ||
      credentials.provider !== provider ||
      !("apiKey" in credentials) ||
      typeof credentials.apiKey !== "string" ||
      !credentials.apiKey
    ) {
      return errorResponse(503, "No available credentials for the Realtime provider");
    }
    if (
      credentials.providerSpecificData?.cliproxyapiMode === "claude-native" ||
      credentials.providerSpecificData?.darioMode === "claude-native" ||
      hasCustomUpstreamOrigin(credentials.providerSpecificData?.baseUrl, adapter.proxyTarget)
    ) {
      return errorResponse(503, "Configured connection routing does not support native Realtime");
    }
    let proxy: string | null;
    try {
      proxy = await resolveSessionProxy(
        credentials.connectionId,
        scope.keyInfo.id,
        provider,
        sessionId,
        adapter.proxyTarget
      );
    } catch {
      return errorResponse(503, "Configured Realtime proxy unavailable");
    }
    request.signal.throwIfAborted();
    const limit = checkSessionLimit(scope.keyInfo.id, scope.keyInfo.maxSessions ?? 0);
    if (limit) return errorResponse(429, limit.message, { code: limit.code });
    registerKeySession(scope.keyInfo.id, sessionId);
    return buildSessionPolicy(
      request,
      key,
      scope.keyInfo,
      target,
      credentials.connectionId,
      credentials.apiKey,
      proxy,
      sessionId,
      limits.allowAutomaticResponses
    );
  } catch {
    return errorResponse(503, "Realtime authorization unavailable");
  }
}
