import { BlockList, isIP } from "node:net";
import { z } from "zod";
import { OAUTH_ENDPOINTS } from "@omniroute/open-sse/config/constants.ts";
import {
  resolveCodexLiveModel,
  type CodexLiveTarget,
  CODEX_LIVE_SIGNALING_ENDPOINT,
} from "@omniroute/open-sse/config/codexLiveRegistry.ts";
import {
  codexAccountId,
  hasCodexLiveOAuthIdentity,
} from "@omniroute/open-sse/services/codexAccountHeaders.ts";
import { checkRequestIP, getIPFilterConfig } from "@omniroute/open-sse/services/ipFilter.ts";
import { CODEX_LIVE_CALL_URL } from "@omniroute/open-sse/services/realtime/codexLive.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { isRelayType, proxyConfigToUrl } from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { noProxyMatch, resolveEnvProxyUrl } from "@omniroute/open-sse/utils/proxyEnv.ts";
import { parseTokenExpiryMs } from "@omniroute/open-sse/utils/tokenExpiry.ts";
import {
  enforceApiKeyPolicyWithScope,
  unusableCredentialsResponse,
} from "@/app/api/v1/_shared/keyScopedRoute";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { getBudget } from "@/domain/costRules";
import { getPresentedApiKeyStatus, isModelAllowedForKey } from "@/lib/db/apiKeys";
import { isSelfLoopBearer } from "@/lib/db/apiKeys/selfLoopKey";
import {
  captureCodexConnectionFence,
  isCodexConnectionFenceCurrent,
  type CodexConnectionFence,
} from "@/lib/db/codexConnectionFences";
import { isExclusiveConnectionActivelyLeased } from "@/lib/db/exclusiveConnectionLeases";
import { getKeyQuotaLimits } from "@/lib/db/keyQuota";
import { isLaunchSessionToken } from "@/lib/db/launchSessions";
import { getProviderConnectionById, getProviderConnections } from "@/lib/db/providers";
import { getProxyById, hasBlockingProxyAssignment } from "@/lib/db/proxies";
import { isProxyRegistryStatusAlive } from "@/lib/db/proxies/guards";
import { getCachedComboByName, getCachedComboForModel } from "@/lib/db/readCache";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { getActiveBillingTeamForApiKey } from "@/lib/db/teams";
import { getTokenLimitsForRequest } from "@/lib/db/tokenLimits";
import { getUpstreamProxyConfig } from "@/lib/db/upstreamProxy";
import { AUTHZ_HEADER_PEER_LOCALITY, AUTHZ_HEADER_TRUSTED_CLIENT_IP } from "@/server/authz/headers";
import { buildDefaultRateLimits, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { getProcessStore } from "@/shared/utils/processSingleton";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { isExclusiveLeaseManagedKey } from "@/sse/services/leaseContext";
import { checkAndRefreshToken } from "@/sse/services/tokenRefresh";

const PROVIDER = "codex";
const SIDEBAND_PROXY_TARGET = "https://api.openai.com/v1/live/";
const CALL_PATH = CODEX_LIVE_SIGNALING_ENDPOINT.path;
const modelQuery = z.tuple([z.string()]);
const MAX_CONCURRENT_CODEX_LIVE_CALLS = 64;
const connectionPin = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/);
const callSlots = getProcessStore("codex-live-call-slots", () => ({
  signalingKeys: new Set<string>(),
  activeCalls: 0,
}));

type LiveApiKeyMetadata = ApiKeyMetadata & { ipAllowlist?: string[]; proxyId?: string | null };

export interface CodexLiveControlGrant {
  readonly authorize: (request: Request) => Promise<Response | null>;
}

type CodexLiveCallAuthorization =
  | {
      ok: true;
      model: CodexLiveTarget["model"];
      account: {
        accessToken: string;
        accountId: string;
        connectionId: string;
        proxyConfig: string | null;
        sidebandProxyConfig: string | null;
      };
      controlGrant: CodexLiveControlGrant;
      checkBeforeDispatch(): Promise<Response | null>;
      releaseSignaling(): void;
      release(): void;
    }
  | { ok: false; response: Response };

const reject = (status: number, message: string): { ok: false; response: Response } => ({
  ok: false,
  response: errorResponse(status, message),
});

function reserveCall(keyId: string) {
  if (callSlots.signalingKeys.has(keyId)) {
    return errorResponse(429, "Codex WebRTC signaling is already in progress for this API key");
  }
  if (callSlots.activeCalls >= MAX_CONCURRENT_CODEX_LIVE_CALLS) {
    return errorResponse(429, "Codex WebRTC capacity is temporarily unavailable");
  }
  callSlots.signalingKeys.add(keyId);
  callSlots.activeCalls++;

  let signaling = true;
  let released = false;
  const releaseSignaling = () => {
    if (!signaling) return;
    signaling = false;
    callSlots.signalingKeys.delete(keyId);
  };
  return {
    releaseSignaling,
    isSignaling: () => signaling,
    release() {
      releaseSignaling();
      if (released) return;
      released = true;
      callSlots.activeCalls--;
    },
  };
}

function trustedSignalingIp(request: Request): string | null {
  const ip = request.headers.get(AUTHZ_HEADER_TRUSTED_CLIENT_IP)?.replace(/^::ffff:/i, "") ?? null;
  return ip && isIP(ip) ? ip : null;
}

function checkSignalingIp(request: Request): Response | null {
  // The HTTP authz pipeline strips user-supplied copies and stamps these headers
  // from the socket and trusted proxy hops, before forwarding to the route.
  if (request.headers.get(AUTHZ_HEADER_PEER_LOCALITY) === "loopback") return null;
  const ip = trustedSignalingIp(request);
  if (!ip && getIPFilterConfig().enabled) {
    return errorResponse(403, "Could not verify the WebRTC caller's IP address");
  }
  return checkRequestIP({ headers: new Headers() }, ip).allowed
    ? null
    : errorResponse(403, "Access denied");
}

function matchesKeyIpAllowlist(ip: string | null, entries: string[]): boolean {
  if (!entries.length) return true;
  if (!ip) return false;
  const allowlist = new BlockList();
  for (const entry of entries) {
    const [address, bits, extra] = entry.trim().split("/");
    const family = isIP(address);
    if (!family || extra !== undefined) continue;
    const type = family === 4 ? "ipv4" : "ipv6";
    if (bits === undefined) allowlist.addAddress(address, type);
    else if (/^\d{1,3}$/.test(bits) && Number(bits) <= (family === 4 ? 32 : 128)) {
      allowlist.addSubnet(address, Number(bits), type);
    }
  }
  return allowlist.check(ip, isIP(ip) === 4 ? "ipv4" : "ipv6");
}

function hasUnsupportedKeyLimit(info: ApiKeyMetadata, target: CodexLiveTarget): boolean {
  const quota = getKeyQuotaLimits(info.id);
  const budget = getBudget(info.id);
  const team = getActiveBillingTeamForApiKey(info.id);
  const keyUsageLimits = [
    info.dailyUsageLimitUsd,
    info.weeklyUsageLimitUsd,
    info.fiveHourUsageLimitUsd,
  ];
  const tokenLimits = [
    ...getTokenLimitsForRequest(info.id, PROVIDER, target.model),
    ...getTokenLimitsForRequest(info.id, PROVIDER, target.id),
    ...getTokenLimitsForRequest(info.id, PROVIDER, target.alias),
  ];
  return [
    info.usageLimitEnabled && keyUsageLimits.some((value) => Number(value) > 0),
    quota.monthlyAmountUsd,
    quota.tpmLimit,
    quota.rpmLimit,
    budget?.dailyLimitUsd,
    budget?.weeklyLimitUsd,
    budget?.monthlyLimitUsd,
    team?.maxBudgetUsd && team.budgetDuration,
    info.rateLimits?.length,
    info.maxRequestsPerDay,
    info.maxRequestsPerMinute,
    buildDefaultRateLimits(process.env.DEFAULT_RATE_LIMIT_PER_DAY).length,
    info.throttleDelayMs,
    info.maxSessions,
    info.accessSchedule?.enabled,
    info.expiresAt,
    // A configured zero token limit is a hard stop, unlike zero TPM/RPM quota.
    tokenLimits.some(({ tokenLimit }) => Number.isFinite(tokenLimit) && tokenLimit >= 0),
  ].some(Boolean);
}

async function checkKey(request: Request, key: string, url: URL, target: CodexLiveTarget) {
  request.signal.throwIfAborted();
  const ipRejection = checkSignalingIp(request);
  if (ipRejection) return ipRejection;
  if ((await getPresentedApiKeyStatus(key, { bypassCache: true })) !== "valid") {
    return errorResponse(401, "Invalid API key");
  }
  const policyRequest = new Request(url, {
    method: "POST",
    headers: { authorization: `Bearer ${key}` },
    signal: request.signal,
  });
  const { policy, allowedConnections, rejection } = await enforceApiKeyPolicyWithScope(
    policyRequest,
    target.id,
    {
      directModelDispatch: true,
      codexWebRtcAdmission: true,
    }
  );
  if (rejection) return rejection;
  const info = policy.apiKeyInfo as LiveApiKeyMetadata | null;
  if (policy.apiKey !== key || !info?.id || info.revokedAt) {
    return errorResponse(401, "Invalid API key");
  }
  const restriction = checkKeyRestrictions(request, info, target);
  if (restriction) return restriction;
  // A direct SDP exchange never dispatches a combo. Do not inherit its model allow decision.
  if (!(await isModelAllowedForKey(key, target.id, target.id, info.id))) {
    return errorResponse(403, "Codex WebRTC model is not allowed for this API key");
  }
  if (info.codexServiceMode && info.codexServiceMode !== "inherit") {
    return errorResponse(403, "Codex WebRTC does not support API keys with a forced service tier");
  }
  // Generation events and the media lifetime are outside the HTTP proxy's control.
  if (hasUnsupportedKeyLimit(info, target)) {
    return errorResponse(
      403,
      "This API key has limits that require a gateway-managed Realtime session"
    );
  }
  return { info, allowedConnections };
}

function checkKeyRestrictions(
  request: Request,
  info: LiveApiKeyMetadata,
  target: CodexLiveTarget
): Response | null {
  if (!matchesKeyIpAllowlist(trustedSignalingIp(request), info.ipAllowlist ?? [])) {
    return errorResponse(403, "Caller IP is outside this API key's allowlist");
  }
  if (isExclusiveLeaseManagedKey(info)) {
    return errorResponse(
      403,
      "Codex WebRTC does not support API keys with exclusive connection leases"
    );
  }
  if (
    info.forcedModel &&
    info.forcedModel !== target.id &&
    info.forcedModel !== target.alias &&
    info.forcedModel !== target.model
  ) {
    return errorResponse(403, "Codex WebRTC model conflicts with the API key's forced model");
  }
  return null;
}

async function resolveProxy(
  connectionId: string,
  info: { id: string; proxyId?: string | null },
  target: string
) {
  const upstreamMode = await getUpstreamProxyConfig(PROVIDER);
  if (upstreamMode?.enabled && !["native", "fallback"].includes(upstreamMode.mode)) {
    throw new Error("Configured upstream routing does not support Codex WebRTC");
  }
  const resolved = await resolveProxyForConnection(connectionId, info.id, PROVIDER);
  if ("directBy" in resolved && resolved.directBy) return null;
  if (resolved.level === "apiKey" && info.proxyId) {
    const assigned = await getProxyById(info.proxyId);
    if (!assigned || !isProxyRegistryStatusAlive(assigned.status)) {
      throw new Error("Assigned API key proxy unavailable");
    }
  }
  const { proxy } = resolved;
  if (!proxy && hasBlockingProxyAssignment(connectionId, PROVIDER)) {
    throw new Error("Assigned proxy unavailable");
  }
  return resolveConnectProxyUrl(proxy, target);
}

function resolveConnectProxyUrl(
  proxy: Awaited<ReturnType<typeof resolveProxyForConnection>>["proxy"],
  target: string
) {
  if (proxy && typeof proxy === "object" && isRelayType(String(proxy.type ?? ""))) {
    throw new Error("Relay proxies do not support Codex WebRTC");
  }
  const proxyUrl = proxy
    ? proxyConfigToUrl(proxy, { allowSocks5: false })
    : resolveEnvProxyUrl(target);
  if (
    (proxy && !proxyUrl) ||
    (proxyUrl && !["http:", "https:"].includes(new URL(proxyUrl).protocol))
  ) {
    throw new Error("Codex WebRTC requires an HTTP CONNECT proxy");
  }
  // An explicit proxy assignment must not silently downgrade during OAuth exchange.
  if (proxy && target === OAUTH_ENDPOINTS.openai.token && noProxyMatch(target)) {
    throw new Error("Codex OAuth proxy is bypassed by NO_PROXY");
  }
  return proxyUrl;
}

function checkConnection(
  connection: Record<string, unknown> | null,
  connectionId: string,
  target: CodexLiveTarget
): Response | null {
  if (
    !connection ||
    !hasCodexLiveOAuthIdentity(connection) ||
    connection.isActive === false ||
    isExclusiveConnectionActivelyLeased(connectionId)
  ) {
    return errorResponse(503, "Codex OAuth connection is unavailable for WebRTC");
  }
  const data = (connection.providerSpecificData ?? {}) as Record<string, unknown>;
  if (
    data.baseUrl ||
    isModelExcludedByConnection(target.id, data) ||
    isModelExcludedByConnection(target.alias, data)
  ) {
    return errorResponse(503, "Configured connection routing does not support Codex WebRTC");
  }
  if (hasUnsupportedConnectionLimits(connection, target)) {
    return errorResponse(503, "Codex connection limits require a gateway-managed Realtime session");
  }
  return null;
}

function hasUnsupportedConnectionLimits(
  connection: Record<string, unknown>,
  target: CodexLiveTarget
): boolean {
  const limits = connection.rateLimitOverrides as Record<string, unknown> | null | undefined;
  const modelConcurrency = limits?.modelConcurrency as Record<string, unknown> | undefined;
  return (
    Number(connection.maxConcurrent) > 0 ||
    [
      limits?.rpm,
      limits?.rpd,
      limits?.tpm,
      limits?.tpd,
      limits?.minTime,
      limits?.maxConcurrent,
      limits?.newSessionMaxConcurrent,
      modelConcurrency?.[target.model],
      modelConcurrency?.[target.id],
      modelConcurrency?.[target.alias],
    ].some((value) => Number(value) > 0)
  );
}

function getCallerKey(request: Request): string | undefined {
  const key = request.headers.get("authorization")?.match(/^Bearer ([^,\s]+)$/i)?.[1];
  return key && !isSelfLoopBearer(key) && !isLaunchSessionToken(key) ? key : undefined;
}

function createControlGrant({
  target,
  keyId,
  accountId,
  fence,
  expiry,
  proxyConfig,
  sidebandProxyConfig,
}: {
  target: CodexLiveTarget;
  keyId: string;
  accountId: string;
  fence: CodexConnectionFence;
  expiry: number;
  proxyConfig: string | null;
  sidebandProxyConfig: string | null;
}): CodexLiveControlGrant {
  const { connectionId } = fence;
  return Object.freeze({
    async authorize(request: Request) {
      try {
        const key = getCallerKey(request);
        if (!key) return errorResponse(401, "Codex WebRTC requires a Bearer API key");
        // Control keeps the same model and endpoint policy used to issue the call.
        const url = new URL(CALL_PATH, request.url);
        url.searchParams.set("model", target.id);
        const scope = await checkKey(request, key, url, target);
        if (scope instanceof Response) return scope;
        if (
          scope.info.id !== keyId ||
          (scope.allowedConnections && !scope.allowedConnections.includes(connectionId))
        ) {
          return errorResponse(403, "Codex connection is outside this API key's scope");
        }
        const currentSignalingProxy = await resolveProxy(
          connectionId,
          scope.info,
          CODEX_LIVE_CALL_URL
        );
        const currentSidebandProxy = await resolveProxy(
          connectionId,
          scope.info,
          SIDEBAND_PROXY_TARGET
        );
        if (currentSignalingProxy !== proxyConfig || currentSidebandProxy !== sidebandProxyConfig) {
          return errorResponse(503, "Codex WebRTC proxy changed before dispatch");
        }
        const current = await getProviderConnectionById(connectionId);
        request.signal.throwIfAborted();
        if (
          !isCodexConnectionFenceCurrent(fence, true) ||
          codexAccountId(current?.providerSpecificData) !== accountId ||
          (expiry > 0 && expiry <= Date.now())
        ) {
          return errorResponse(503, "Codex OAuth connection is unavailable for WebRTC");
        }
        return checkConnection(current, connectionId, target);
      } catch {
        return errorResponse(503, "Codex WebRTC authorization unavailable");
      }
    },
  });
}

/** Call only with trusted peer metadata from the upgrade pipeline. */
export function authorizeCodexLiveControl(request: Request, grant: CodexLiveControlGrant) {
  return grant.authorize(request);
}

function parseCallRequest(request: Request) {
  const key = getCallerKey(request);
  if (!key) return errorResponse(401, "Codex WebRTC requires a Bearer API key");

  const url = new URL(request.url);
  const nextPath = (request as Request & { nextUrl?: { pathname: string } }).nextUrl?.pathname;
  if (nextPath) url.pathname = nextPath;
  if (request.method !== "POST" || ![CALL_PATH, `/api${CALL_PATH}`].includes(url.pathname)) {
    return errorResponse(404, "Codex WebRTC endpoint not found");
  }
  const parsed = modelQuery.safeParse(url.searchParams.getAll("model"));
  const requested = parsed.success ? parsed.data[0] : "";
  const target = resolveCodexLiveModel(PROVIDER, requested);
  if (!target || requested === target.model) {
    return errorResponse(400, "Set model to a supported codex/ or cx/ Live model for Codex WebRTC");
  }
  // Both prefixes must be authorized and rechecked against the same model.
  url.searchParams.set("model", target.id);
  const pin = request.headers.get("x-omniroute-connection");
  if (pin !== null && !connectionPin.safeParse(pin).success) {
    return errorResponse(400, "Invalid Codex connection pin");
  }

  return { key, url, pin, target };
}

async function selectCallCredentials(
  info: LiveApiKeyMetadata,
  allowedConnections: string[] | null,
  pin: string | null,
  target: CodexLiveTarget
) {
  if (
    (await getCachedComboByName(target.id)) ||
    (await getCachedComboForModel(target.id)) ||
    (await getCachedComboByName(target.alias)) ||
    (await getCachedComboForModel(target.alias))
  ) {
    return errorResponse(400, "Select the native Codex WebRTC model without a combo alias");
  }

  const routingScope = pin ? [pin] : allowedConnections;
  const inventory = await getProviderConnections({ provider: PROVIDER, isActive: true });
  const eligibleIds = inventory.flatMap((connection) => {
    const id = String(connection.id ?? "");
    if (!id || (routingScope && !routingScope.includes(id))) return [];
    return checkConnection(connection, id, target) ? [] : [id];
  });
  if (!eligibleIds.length)
    return errorResponse(503, "No available Codex OAuth connection for WebRTC");
  const credentials = await getProviderCredentialsWithQuotaPreflight(
    PROVIDER,
    null,
    eligibleIds,
    target.model,
    { preferredConnectionIds: info.preferredConnections, requireCodexLiveOAuth: true }
  );
  const unusable = unusableCredentialsResponse(PROVIDER, credentials);
  if (unusable) return unusable;
  return validateSelectedCredentials(credentials, allowedConnections, pin, target);
}

async function validateSelectedCredentials(
  credentials: Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>>,
  allowedConnections: string[] | null,
  pin: string | null,
  target: CodexLiveTarget
) {
  if (
    !credentials ||
    !("connectionId" in credentials) ||
    typeof credentials.connectionId !== "string" ||
    !credentials.connectionId
  ) {
    return errorResponse(503, "No available Codex OAuth connection for WebRTC");
  }
  const { connectionId } = credentials;
  if (
    (pin && pin !== connectionId) ||
    (allowedConnections && !allowedConnections.includes(connectionId))
  ) {
    return errorResponse(403, "Codex connection is outside this API key's scope");
  }

  const current = await getProviderConnectionById(connectionId);
  const blockedConnection = checkConnection(current, connectionId, target);
  if (blockedConnection) return blockedConnection;
  if (
    !("accessToken" in credentials) ||
    !("providerSpecificData" in credentials) ||
    !hasCodexLiveOAuthIdentity(credentials)
  ) {
    return errorResponse(503, "No available Codex OAuth credentials for WebRTC");
  }
  return { credentials, connectionId };
}

type SelectedCall = Exclude<Awaited<ReturnType<typeof selectCallCredentials>>, Response>;

async function refreshCallAccount(
  { credentials, connectionId }: SelectedCall,
  info: LiveApiKeyMetadata,
  signal: AbortSignal
) {
  const proxyConfig = await resolveProxy(connectionId, info, CODEX_LIVE_CALL_URL);
  const sidebandProxyConfig = await resolveProxy(connectionId, info, SIDEBAND_PROXY_TARGET);
  const refreshProxy = await resolveProxy(connectionId, info, OAUTH_ENDPOINTS.openai.token);
  signal.throwIfAborted();
  if (isExclusiveConnectionActivelyLeased(connectionId)) {
    return errorResponse(503, "Codex OAuth connection is unavailable for WebRTC");
  }
  const refreshed: Record<string, unknown> = await checkAndRefreshToken(PROVIDER, credentials, {
    force: !credentials.accessToken,
    proxyOverride: refreshProxy,
  });
  const { accessToken } = refreshed;
  const accountId = codexAccountId(refreshed.providerSpecificData);
  const expiry = parseTokenExpiryMs(refreshed.expiresAt);
  if (
    typeof accessToken !== "string" ||
    !accessToken ||
    !accountId ||
    (expiry > 0 && expiry <= Date.now())
  ) {
    return errorResponse(503, "No available Codex OAuth credentials for WebRTC");
  }
  const fence = captureCodexConnectionFence(refreshed, connectionId);
  if (!fence) return errorResponse(503, "Codex OAuth connection is unavailable for WebRTC");
  signal.throwIfAborted();
  return {
    account: { accessToken, accountId, connectionId, proxyConfig, sidebandProxyConfig },
    fence,
    expiry,
  };
}

export async function authorizeCodexLiveCall(
  request: Request
): Promise<CodexLiveCallAuthorization> {
  const parsed = parseCallRequest(request);
  if (parsed instanceof Response) return { ok: false, response: parsed };
  const { key, url, pin, target } = parsed;

  let releaseOnFailure: (() => void) | undefined;
  try {
    const scope = await checkKey(request, key, url, target);
    if (scope instanceof Response) return { ok: false, response: scope };
    const { info, allowedConnections } = scope;
    if (pin && allowedConnections && !allowedConnections.includes(pin)) {
      return reject(403, "Codex connection is outside this API key's scope");
    }
    const slot = reserveCall(info.id);
    if (slot instanceof Response) return { ok: false, response: slot };
    releaseOnFailure = slot.release;
    const selected = await selectCallCredentials(info, allowedConnections, pin, target);
    if (selected instanceof Response) return { ok: false, response: selected };
    const binding = await refreshCallAccount(selected, info, request.signal);
    if (binding instanceof Response) return { ok: false, response: binding };
    const { account, fence, expiry } = binding;
    const { accountId, proxyConfig, sidebandProxyConfig } = account;
    const controlGrant = createControlGrant({
      target,
      keyId: info.id,
      accountId,
      fence,
      expiry,
      proxyConfig,
      sidebandProxyConfig,
    });

    releaseOnFailure = undefined;
    return {
      ok: true,
      model: target.model,
      account,
      controlGrant,
      async checkBeforeDispatch() {
        if (!slot.isSignaling()) return errorResponse(503, "Codex WebRTC signaling is closed");
        const rejection = await controlGrant.authorize(request);
        return slot.isSignaling()
          ? rejection
          : errorResponse(503, "Codex WebRTC signaling is closed");
      },
      releaseSignaling: slot.releaseSignaling,
      release: slot.release,
    };
  } catch {
    return reject(503, "Codex WebRTC authorization unavailable");
  } finally {
    releaseOnFailure?.();
  }
}
