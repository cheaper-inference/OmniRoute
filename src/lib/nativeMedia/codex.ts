import { createHash } from "node:crypto";
import { readCodexConnectionFence } from "@/lib/db/codexConnectionFences";
import { peekCodexClientVersion } from "@omniroute/open-sse/config/codexClient.ts";
import { getCachedBodySizeSettings } from "@/lib/db/readCache";
import { getBodySizeLimit } from "@/shared/middleware/bodySizeGuard";
import { checkAndRefreshToken } from "@/sse/services/tokenRefresh";
import { isExclusiveLeaseManagedKey } from "@/sse/services/leaseContext";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "@omniroute/open-sse/utils/proxyFetchTransportSupport.ts";
import type { MediaTarget } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import {
  registeredFiles,
  codexMediaTransport,
} from "@omniroute/open-sse/executors/codex/nativeMedia.ts";
import { codexProvider } from "@omniroute/open-sse/config/providers/registry/codex/index.ts";
import {
  CodexExecutor,
  isCodexAppServerRequired,
  isCodexResponsesWebSocketRequired,
} from "@omniroute/open-sse/executors/codex.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { safeResolveProxy } from "@/sse/handlers/chatHelpers";
import { withApiKeyCodexServiceMode } from "@/lib/providers/codexApiKeyServiceMode";
import { resolveEnforcedPolicyKey } from "@/shared/utils/apiKeyPolicy";
import { mediaModelEligibility } from "./catalog";
import {
  MediaError,
  upstreamFailure,
  type NativeRoute,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { getModelInfo } from "@/sse/services/model";
import { getRawProviderConnections } from "@/lib/db/providers";
import { getSyncedAvailableModelsByConnection } from "@/lib/db/models";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { resolveApiKeyUpstreamScope } from "@/shared/utils/apiKeyUpstreamScope";
import { wouldRefuseAgent } from "@/lib/guardrails/agentGuard/enforcement";
import * as log from "@/sse/utils/logger";
import { isDraining } from "@/lib/gracefulShutdown";
import { PendingMediaCleanup } from "./cleanup";
import { MediaGateway } from "./gateway";

function unavailable(): never {
  throw new MediaError(
    "unsupported",
    "This exact model is unavailable for the selected Codex OAuth route. Check the model catalog.",
    422
  );
}

function workspaceOf(value: unknown): string {
  const data = value as { workspaceId?: unknown } | null;
  return typeof data?.workspaceId === "string" ? data.workspaceId : "";
}

function requireHttp(model: string, credentials: unknown) {
  if (
    isCodexAppServerRequired(credentials) ||
    isCodexResponsesWebSocketRequired(model, credentials)
  ) {
    throw new MediaError(
      "unsupported",
      "Select an HTTP Codex Responses connection for original media.",
      422
    );
  }
}

function checkAccountStatus(model: string, account: Record<string, unknown>) {
  requireHttp(model, account);
  if (
    Date.parse(String(account.rateLimitedUntil)) > Date.now() ||
    account.testStatus === "credits_exhausted"
  )
    throw upstreamFailure(429);
  if (
    account.testStatus === "expired" ||
    Date.parse(String(account.tokenExpiresAt ?? account.expiresAt)) <= Date.now()
  )
    throw upstreamFailure(401);
  if (["banned", "disabled", "invalid", "error"].includes(String(account.testStatus)))
    throw upstreamFailure(403);
}

function activeMediaConnections() {
  return getRawProviderConnections({ provider: "codex", isActive: true }, undefined, undefined, [
    "id",
    "auth_type",
    "provider_specific_data",
    "is_active",
    "expires_at",
    "token_expires_at",
    "test_status",
    "rate_limited_until",
    "synced_models_at",
  ]);
}

function checkMediaModel(
  model: string,
  offers: Parameters<typeof mediaModelEligibility>[1],
  account: Record<string, unknown>,
  version: ReturnType<typeof peekCodexClientVersion>
) {
  const reason = mediaModelEligibility(
    model,
    offers,
    {
      syncedModelsAt: account.syncedModelsAt,
      providerSpecificData: account.providerSpecificData,
      authType: account.authType,
      isActive: account.isActive,
      testStatus: account.testStatus,
    },
    version
  );
  if (reason === "stale-discovery" || reason === "account-unverified")
    throw new MediaError("unverified", "Refresh the selected account's model catalog first.", 422);
  if (reason !== "available") unavailable();
}

async function resolveExactModel(requested: string) {
  const resolved = await getModelInfo(requested);
  if (resolved?.provider !== "codex" || !resolved.model) unavailable();
  const model = String(resolved.model);
  if (![model, "codex/" + model, "cx/" + model].includes(requested)) unavailable();
  return model;
}

async function resolveAccount(request: Request, requested: string, pinned?: string) {
  const model = await resolveExactModel(requested);
  const scope = await resolveApiKeyUpstreamScope(request, requested, { provider: "codex", model });
  if (!scope.permitted || wouldRefuseAgent({ headers: request.headers, provider: "codex", log }))
    throw new MediaError(
      "unsupported",
      "This key or client cannot use the selected Codex route.",
      403
    );
  const requestedConnection = request.headers.get("x-omniroute-connection")?.trim();
  const connections = await activeMediaConnections();
  const permitted = connections.filter(
    (c) =>
      c.authType === "oauth" &&
      typeof c.id === "string" &&
      (!scope.allowedConnections || scope.allowedConnections.includes(c.id)) &&
      (!pinned || c.id === pinned) &&
      (!requestedConnection || c.id === requestedConnection)
  );
  if (!permitted.length)
    throw new MediaError(
      "unavailable",
      "No permitted Codex OAuth connection is active. Connect the account first.",
      503
    );
  const catalog = await getSyncedAvailableModelsByConnection("codex");
  const version = peekCodexClientVersion();
  const eligible = [];
  let failure: MediaError | undefined;
  for (const account of permitted) {
    try {
      checkAccountStatus(model, account);
      const offers = catalog[String(account.id)];
      checkMediaModel(model, offers, account, version);
      eligible.push({ selected: account, offer: offers?.find((row) => row.id === model) });
    } catch (error) {
      if (!(error instanceof MediaError)) throw error;
      failure ??= error;
    }
  }
  if (!eligible.length) throw failure ?? upstreamFailure(503);
  if (eligible.length !== 1)
    throw new MediaError(
      "unavailable",
      "Select one permitted Codex connection in the Claude profile.",
      409
    );
  return { model, version, ...eligible[0] };
}

async function resolveTarget(request: Request, requested: string, pinned?: string) {
  const { model, version, selected, offer } = await resolveAccount(request, requested, pinned);
  const key = await mediaKey(request);
  const capabilities = getResolvedModelCapabilities({ provider: "codex", model });
  if (capabilities.status === "disabled") unavailable();
  const connectionId = String(selected.id);
  const fence = readCodexConnectionFence(connectionId);
  if (!fence) throw upstreamFailure(503);
  // The OAuth fence changes on replacement or credential rotation. updatedAt also
  // changes on ordinary last-use bookkeeping and cannot identify the connection.
  const revision = createHash("sha256")
    .update(
      JSON.stringify([
        fence,
        version,
        selected.syncedModelsAt,
        selected.providerSpecificData,
        offer,
        capabilities.lastUpdated,
        capabilities.supportsAudio,
        capabilities.supportsVideo,
        key.id,
        key.allowedEndpoints,
        key.allowedConnections,
        key.scopes,
        key.modelAccessMode,
        key.allowedModels,
        key.blockedModels,
        key.codexServiceMode,
        key.forcedModel,
        key.expiresAt,
        key.accessSchedule,
        key.rateLimits,
        key.usageLimitEnabled,
        key.maxRequestsPerDay,
        key.maxRequestsPerMinute,
        key.dailyUsageLimitUsd,
        key.weeklyUsageLimitUsd,
        key.fiveHourUsageLimitUsd,
      ])
    )
    .digest("base64url");
  const target = {
    provider: "codex",
    route: "responses",
    transport: "http",
    model,
    connectionId,
    workspace: workspaceOf(selected.providerSpecificData),
    revision,
  };
  const files = registeredFiles(target, process.env.OMNIROUTE_CODEX_MEDIA_FILES);
  target.revision = JSON.stringify([revision, files]);
  return { target, files };
}

async function refreshedAccount(
  target: MediaTarget,
  request: Request,
  owner: string,
  signal: AbortSignal
) {
  const { connectionId, model } = target;
  signal.throwIfAborted();
  const key = await mediaKey(request, owner);
  const account = await getProviderCredentialsWithQuotaPreflight(
    "codex",
    null,
    [connectionId],
    model
  );
  if (!account) throw upstreamFailure(503);
  if ("allRateLimited" in account) throw upstreamFailure(429);
  if ("allExpired" in account) throw upstreamFailure(401);
  if (
    !("authType" in account) ||
    account.authType !== "oauth" ||
    account.connectionId !== connectionId
  )
    throw upstreamFailure(403);
  requireHttp(model, account);
  if (workspaceOf(account.providerSpecificData) !== target.workspace) throw upstreamFailure(403);
  const refreshed = await checkAndRefreshToken("codex", account);
  if (!refreshed?.accessToken) throw upstreamFailure(401);
  if (
    refreshed.connectionId !== connectionId ||
    refreshed.authType !== "oauth" ||
    workspaceOf(refreshed.providerSpecificData) !== target.workspace
  )
    throw upstreamFailure(403);
  const credentials = withApiKeyCodexServiceMode("codex", refreshed, key.codexServiceMode);
  requireHttp(model, credentials);
  return credentials;
}

type Transport = Parameters<typeof codexMediaTransport>[2];

/** Only account-scoped discovery is relevant. Never probe user media. */
export async function resolveNativeRoute(
  request: Request,
  requested: string,
  pinned?: string
): Promise<NativeRoute> {
  const { target, files } = await resolveTarget(request, requested, pinned);
  const { connectionId, model } = target;
  let transport: Transport | undefined;
  const { recover, ...route } = codexMediaTransport(
    target,
    files,
    (operation, init) => {
      if (!transport) throw upstreamFailure(403);
      return transport(operation, init);
    },
    files?.deletePath ? new PendingMediaCleanup(target) : undefined,
    async () => {
      // Recheck the caller, account fence, policy and Files contract after
      // a credential refresh or continuation wait and before every DELETE.
      const current = await resolveTarget(request, requested, connectionId);
      if (isDraining()) throw upstreamFailure(403);
      return current;
    }
  );
  route.limits = {
    maxBytes: getBodySizeLimit("/api/v1/native-media", await getCachedBodySizeSettings()),
  };
  // Defer account selection until the authenticated Messages turn has passed policy,
  // budget and guardrails. Neither preflight nor staging can spend inference quota.
  route.connector!.transform = async (body, owner, signal) => {
    const credentials = await refreshedAccount(target, request, owner, signal);
    const executor = new CodexExecutor();
    const url = executor.buildUrl(model, true, 0, credentials);
    if (url !== codexProvider.baseUrl || new URL(url).protocol !== "https:")
      throw upstreamFailure(403);
    const proxy = await safeResolveProxy(connectionId, owner, "codex");
    signal.throwIfAborted();
    transport = boundTransport(executor, url, credentials, model, proxy);
    // Only an authorized dispatch can retry cleanup. Discovery and staging never send.
    try {
      await recover(signal);
    } catch {
      log.warn("NATIVE_MEDIA", "Temporary file recovery is unavailable. Cleanup remains pending.");
    }
    signal.throwIfAborted();
    return executor.transformRequest(model, body, true, credentials);
  };
  return route;
}

function boundTransport(
  executor: CodexExecutor,
  url: string,
  credentials: Parameters<CodexExecutor["buildHeaders"]>[0],
  model: string,
  proxy: Awaited<ReturnType<typeof safeResolveProxy>>
): Transport {
  // Single HTTP operation, pinned to the registered OAuth origin. Do not enter
  // compatibility retries that can change a media part or repeat inference.
  return async (operation, init) => {
    const destination = operation === "responses" ? url : new URL(operation, url).href;
    if (new URL(destination).origin !== new URL(url).origin) throw upstreamFailure(403);
    const headers = new Headers(executor.buildHeaders(credentials, true, null, model));
    new Headers(init.headers).forEach((v, k) => headers.set(k, v));
    const timeout = AbortSignal.timeout(operation === "responses" ? 600_000 : 120_000);
    const current = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
    current.throwIfAborted();
    const options: FetchWithDispatcherOptions = {
      ...init,
      headers,
      redirect: "error",
      cache: "no-store",
      signal: current,
      [PROXY_FETCH_NO_REPLAY]: true,
    };
    return runWithProxyContext(proxy?.proxy, () => fetch(destination, options), {
      noFastFail: true,
    });
  };
}
// Different route bundles in a single Node process must share the same expiring handles.
const runtime = globalThis as typeof globalThis & { omniRouteNativeMedia?: MediaGateway };
export const mediaGateway = (runtime.omniRouteNativeMedia ??= new MediaGateway(resolveNativeRoute));

async function mediaKey(request: Request, owner?: string) {
  const policy = await resolveEnforcedPolicyKey(request);
  if (policy.rejection || !policy.apiKey) throw upstreamFailure(403);
  const key = policy.apiKeyInfo ?? (await getApiKeyMetadata(policy.apiKey));
  if (
    !key ||
    (owner && key.id !== owner) ||
    isExclusiveLeaseManagedKey(key) ||
    (key.allowedEndpoints?.length &&
      (!key.allowedEndpoints.includes("files") || !key.allowedEndpoints.includes("chat")))
  )
    throw upstreamFailure(403);
  return key;
}
