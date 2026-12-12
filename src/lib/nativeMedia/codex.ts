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
import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import {
  MediaError,
  upstreamFailure,
  type NativeRoute,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { getModelInfo } from "@/sse/services/model";
import { getRawProviderConnections } from "@/lib/db/providers";
import { getModelIsHidden, getSyncedAvailableModelsByConnection } from "@/lib/db/models";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { resolveApiKeyUpstreamScope } from "@/shared/utils/apiKeyUpstreamScope";
import { wouldRefuseAgent } from "@/lib/guardrails/agentGuard/enforcement";
import * as log from "@/sse/utils/logger";
import { MediaGateway } from "./gateway";

function unavailable(): never {
  throw new MediaError(
    "unsupported",
    "This exact model is unavailable for the selected Codex OAuth route. Check the model catalog.",
    422
  );
}

/** Only account-scoped discovery is relevant. Never probe user media or infer an operation
 * from a vision flag, a public API example, or a matching model name. */
export async function resolveNativeRoute(
  request: Request,
  requested: string,
  pinned?: string
): Promise<NativeRoute> {
  const resolved = await getModelInfo(requested);
  if (resolved?.provider !== "codex" || !resolved.model) unavailable();
  const model = String(resolved.model);
  if (
    ![model, "codex/" + model, "cx/" + model].includes(requested) ||
    getModelIsHidden("codex", model)
  )
    unavailable();
  const scope = await resolveApiKeyUpstreamScope(request, requested, { provider: "codex", model });
  if (!scope.permitted || wouldRefuseAgent({ headers: request.headers, provider: "codex", log }))
    throw new MediaError(
      "unsupported",
      "This key or client cannot use the selected Codex route.",
      403
    );
  const requestedConnection = request.headers.get("x-omniroute-connection")?.trim();
  const connections = await getRawProviderConnections(
    { provider: "codex", isActive: true },
    undefined,
    undefined,
    [
      "id",
      "auth_type",
      "project_id",
      "updated_at",
      "test_status",
      "rate_limited_until",
      "synced_models_at",
    ]
  );
  const selected = connections.find(
    (c) =>
      c.authType === "oauth" &&
      typeof c.id === "string" &&
      (!scope.allowedConnections || scope.allowedConnections.includes(c.id)) &&
      (!pinned || c.id === pinned) &&
      (!requestedConnection || c.id === requestedConnection)
  );
  const catalog = await getSyncedAvailableModelsByConnection("codex");
  const discovered = selected ? catalog[String(selected.id)] : undefined;
  if (
    discovered?.length
      ? !discovered.some((m) => m.id === model && m.supportedInApi !== false)
      : !getProviderModels("codex").some((m) => m.id === model)
  )
    unavailable();
  if (!selected)
    throw new MediaError(
      "unavailable",
      "No permitted Codex OAuth connection is active. Connect the account first.",
      503
    );
  if (Date.parse(String(selected.rateLimitedUntil)) > Date.now()) throw upstreamFailure(429);
  if (selected.testStatus === "expired") throw upstreamFailure(401);
  const capabilities = getResolvedModelCapabilities({ provider: "codex", model });
  if (capabilities.status === "disabled") unavailable();
  // "available" means the selected operation can be attempted. Only a response
  // from this account can establish acceptance, and only for that request.
  const target = {
    provider: "codex",
    route: "responses",
    transport: "http",
    model,
    connectionId: String(selected.id),
    workspace: String(selected.projectId ?? selected.id),
    revision: JSON.stringify([
      selected.updatedAt,
      selected.syncedModelsAt,
      capabilities.lastUpdated,
      capabilities.supportsAudio,
      capabilities.supportsVideo,
    ]),
  };
  const files = registeredFiles(target, process.env.OMNIROUTE_CODEX_MEDIA_FILES);
  target.revision = JSON.stringify([target.revision, files]);
  let transport: Parameters<typeof codexMediaTransport>[2] | undefined;
  const route = codexMediaTransport(target, files, (operation, init) => {
    if (!transport) throw upstreamFailure(403);
    return transport(operation, init);
  });
  // Defer account selection until the authenticated Messages turn has passed policy,
  // budget and guardrails. Neither preflight nor staging can spend inference quota.
  route.connector!.transform = async (body, owner, signal) => {
    signal.throwIfAborted();
    const policy = await resolveEnforcedPolicyKey(request);
    if (policy.rejection || !policy.apiKey) throw upstreamFailure(403);
    const key = policy.apiKeyInfo ?? (await getApiKeyMetadata(policy.apiKey));
    if (!key || key.id !== owner) throw upstreamFailure(403);
    const { connectionId, workspace } = target;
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
      !("connectionId" in account) ||
      account.connectionId !== connectionId ||
      !("authType" in account) ||
      account.authType !== "oauth" ||
      !("projectId" in account) ||
      String(account.projectId ?? connectionId) !== workspace
    )
      throw upstreamFailure(403);
    if (!account.accessToken) throw upstreamFailure(401);
    const credentials = withApiKeyCodexServiceMode("codex", account, key.codexServiceMode);
    if (
      isCodexAppServerRequired(credentials) ||
      isCodexResponsesWebSocketRequired(model, credentials)
    )
      throw new MediaError(
        "unsupported",
        "Select an HTTP Codex Responses connection for original media.",
        422
      );
    const executor = new CodexExecutor();
    const url = executor.buildUrl(model, true, 0, credentials);
    if (url !== codexProvider.baseUrl || new URL(url).protocol !== "https:")
      throw upstreamFailure(403);
    const proxy = await safeResolveProxy(connectionId, owner, "codex");
    signal.throwIfAborted();
    // Single HTTP operation, pinned to the registered OAuth origin. Do not enter
    // compatibility retries that can change a media part or repeat inference.
    transport = async (operation, init) => {
      const destination = operation === "responses" ? url : new URL(operation, url).href;
      if (new URL(destination).origin !== new URL(url).origin) throw upstreamFailure(403);
      const headers = new Headers(executor.buildHeaders(credentials, true, null, model));
      new Headers(init.headers).forEach((v, k) => headers.set(k, v));
      const timeout = AbortSignal.timeout(120000);
      const current = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
      current.throwIfAborted();
      return runWithProxyContext(
        proxy?.proxy,
        () =>
          fetch(destination, {
            ...init,
            headers,
            redirect: "error",
            cache: "no-store",
            signal: current,
          }),
        { noFastFail: true }
      );
    };
    return executor.transformRequest(model, body, true, credentials);
  };
  return route;
}

// Different route bundles in a single Node process must share the same expiring handles.
const runtime = globalThis as typeof globalThis & { omniRouteNativeMedia?: MediaGateway };
export const mediaGateway = (runtime.omniRouteNativeMedia ??= new MediaGateway(resolveNativeRoute));
