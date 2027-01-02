import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { requireRosebudAccess, requireRosebudLocalPeer } from "@/lib/rosebud/authorization";
import { discoverRosebud, projectRosebudCatalog } from "@/lib/rosebud/provider";
import { GPT_6_3_ASTRA, isAstraSlug } from "@omniroute/open-sse/config/gpt62Models.ts";
import { isSyncedAtFresh } from "@/lib/db/models/syncedCatalogFreshness";
import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  createDiscoveryReconciliation,
  discoveryReconciliationPayload,
  type DiscoveryReconciliationRecorder,
} from "@/lib/providerModels/discoveryReconciliation";
import { isQwenworkProvider } from "@omniroute/open-sse/services/qwenwork.ts";
import { getQwenworkCatalog } from "@omniroute/open-sse/services/qwenworkCatalog.ts";
import { getByteplusBaseUrl } from "@omniroute/open-sse/config/byteplus.ts";
import { FalClient } from "@omniroute/open-sse/handlers/fal/client";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch";
import { isFalNativeEnabled } from "@/shared/utils/featureFlags";
import {
  captureCodexConnectionFence,
  runWithCodexConnectionFence,
  isCodexConnectionFenceCurrent,
  StaleCodexOperationError,
} from "@/lib/db/codexConnectionFences";
import {
  getProviderConnectionFamilyIds,
  resolveProviderId,
  isClaudeCodeCompatibleProvider,
  isAnthropicCompatibleProvider,
  isOpenAICompatibleProvider,
} from "@/shared/constants/providers";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getModelsByProviderId } from "@/shared/constants/models";
import { resolveAlibabaProviderModelsUrl } from "@/shared/constants/alibabaProviderRegions";
import { getStaticModelsForProvider } from "@/lib/providers/staticModels";
import {
  isDiscoveryImportedCustomSource,
  providerUsesCuratedModelsOnly,
} from "@/lib/providers/modelListingCapability";
import { mergeModelsWithCustomPrecedence } from "@/lib/providers/modelMetadataPrecedence";
import { usesOwnServer } from "@/lib/providers/validation/savedAddress";
import { addModelsSuffix } from "@/lib/providers/validation/urlHelpers";
import { getCachedProviderConnectionById } from "@/lib/db/readCache";
import {
  goesDirectWithoutProxy,
  resolveGuardedProxyConfig,
} from "@/lib/tokenHealthCheckProxyGuard";
import { resolveProxyForConnection } from "@/lib/db/settings";
import {
  SAFE_OUTBOUND_FETCH_PRESETS,
  SafeOutboundFetchError,
  getSafeOutboundFetchErrorStatus,
  safeOutboundFetch,
} from "@/shared/network/safeOutboundFetch";
import {
  getProviderOutboundGuard,
  getProviderValidationGuard,
} from "@/shared/network/outboundUrlGuardPolicy";
import { errorResponse, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { parseInnerAiCredential } from "@omniroute/open-sse/utils/innerAiCredential.ts";
import {
  applyDiscoveryDegradation,
  fromCopilotDiscoveryFailure,
  toDiscoveryFailure,
  type DiscoveryFailure,
} from "@/shared/discovery/degradedCause";
import { getStaticQoderModels } from "@omniroute/open-sse/services/qoderCli.ts";
import { getCodexDiscoveryMode } from "@/shared/services/codexDiscoveryPolicy";
import { deriveConfigFromRegistryModelsUrl } from "./discoveryConfig";
import {
  buildDotHooshConnectionModelsResponse,
  buildDotHooshPublicModelsResponse,
} from "./discovery/dothoosh";
import { recordDiscoveryOutcome } from "./discovery/discoveryOutcome";
import {
  buildTokenPlanCatalogRequest,
  isTokenPlanCatalogProvider,
  parseTokenPlanCatalog,
} from "@/lib/providerModels/tokenPlanModelDiscovery";
import { resolveZedModels } from "@omniroute/open-sse/shared/zedAuth.ts";
import {
  fetchGitHubCopilotModels,
  fetchGheCopilotModels,
} from "@omniroute/open-sse/services/githubCopilotModels.ts";
import { fetchKiroAvailableModels } from "@omniroute/open-sse/services/kiroModels.ts";
import { resolveClineModels } from "@omniroute/open-sse/services/clinepassModels.ts";
import {
  buildGlmCodingHeaders,
  buildGlmModelsUrl,
} from "@omniroute/open-sse/config/glmProvider.ts";
import { getImageProvider } from "@omniroute/open-sse/config/imageRegistry.ts";
import { getVideoProvider } from "@omniroute/open-sse/config/videoRegistry.ts";
import {
  discoverBedrockNativeModels,
  isBedrockNativeApiError,
} from "@omniroute/open-sse/services/bedrock.ts";
import {
  discoverPromptQlModels,
  PROMPTQL_FALLBACK_MODELS,
} from "@omniroute/open-sse/services/promptqlModels.ts";
import {
  discoverNotionWebModels,
  NOTION_WEB_FALLBACK_MODELS,
} from "@omniroute/open-sse/services/notionWebModels.ts";
import {
  discoverMaxaiModels,
  MAXAI_REGISTRY_MODELS,
} from "@omniroute/open-sse/services/maxaiModels.ts";
import {
  AZURE_AI_DEFAULT_BASE_URL,
  buildAzureAiModelsUrl,
} from "@omniroute/open-sse/config/azureAi.ts";
import {
  DATAROBOT_DEFAULT_BASE_URL,
  buildDataRobotCatalogUrl,
  isDataRobotDeploymentUrl,
} from "@omniroute/open-sse/config/datarobot.ts";
import { OCI_DEFAULT_BASE_URL, buildOciModelsUrl } from "@omniroute/open-sse/config/oci.ts";
import {
  SAP_DEFAULT_BASE_URL,
  buildSapModelsUrl,
  getSapResourceGroup,
} from "@omniroute/open-sse/config/sap.ts";
import {
  WATSONX_DEFAULT_BASE_URL,
  buildWatsonxModelsUrl,
} from "@omniroute/open-sse/config/watsonx.ts";
import { getEmbeddingProvider } from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { getRerankProvider } from "@omniroute/open-sse/config/rerankRegistry.ts";
import {
  getSpeechProvider,
  getTranscriptionProvider,
} from "@omniroute/open-sse/config/audioRegistry.ts";
import {
  getCachedDiscoveredModels,
  isAutoFetchModelsEnabled,
  persistDiscoveredModels,
  persistNonEmptyDiscoveredModels,
  prepareDiscoveredModels,
} from "@/lib/providerModels/modelDiscovery";
import { selectModelsForImport } from "@/shared/utils/freeModels";
import { buildProviderModelsUrl, getDiscoveryClientVersionOptions } from "./discoveryClientVersion";
import { selectRetainedCodexModels, shouldKeepStoredCodexCatalog } from "./codexDegradedGuard";
import { getAdobeModels } from "./adobeFireflyDiscovery";
import {
  getSyncedAvailableModels,
  getCustomModels,
  getModelIsHidden,
  removeSyncedAvailableModelsForConnection,
} from "@/lib/db/models";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import { isModelSyncLocalSpawnDenied } from "@/shared/services/modelSyncScheduler";
import { fetchCursorAgentModels } from "@/lib/providerModels/cursorAgent";
import { fetchCursorAvailableModels } from "@/lib/providerModels/cursorAvailableModels";
import { ensureCursorAutoCatalogEntry } from "@/lib/providerModels/cursorAutoCatalog";
import { resolveCursorBearerToken } from "@omniroute/open-sse/services/cursorApiKeyAuth.ts";
import { resolveCopilotDiscoveryToken } from "@/lib/providerModels/copilotDiscoveryToken";
import { toDiscoveryCatalogModel } from "./discovery/catalogModels";
import { fetchDataRobotCatalogModels } from "./discovery/datarobot";
import {
  type JsonRecord,
  asRecord,
  toNonEmptyString,
  getProviderBaseUrl,
  normalizeAzureOpenAIBaseUrl,
  getAzureOpenAIApiVersion,
  isLocalOpenAIStyleProvider,
  mergeLocalCatalogModels,
  mergeSpecialtyCatalogIntoLiveModels,
  enrichLiveModelsWithDiscoveredCapabilities,
  buildOptionalBearerHeaders,
  buildNamedOpenAiStyleHeaders,
  enrichOllamaModels,
} from "./discovery/helpers";
import {
  fetchAntigravityDiscoveryModelsCached,
  normalizeOpenAiLikeModelsResponse,
  normalizeSapModelsResponse,
  normalizeAzureModelsResponse,
} from "./discovery/normalizers";
import { isNamedOpenAIStyleProvider } from "./discovery/providerSets";
import { INFOMANIAK_HTTPS_REQUIRED_MESSAGE, isHttpsBaseUrl } from "@/shared/constants/infomaniak";
import { buildStaleEncryptionKeyResponse } from "./staleEncryptionGuard";
import {
  type ProviderModelsConfigEntry,
  assembleProviderModelsHeaders,
  getXaiOauthLiveModelsConfig,
  PROVIDER_MODELS_CONFIG,
} from "./discovery/providerModelsConfig";
import {
  buildCodexLocalFallbackCatalog,
  enrichCodexModelsFromGithubCatalog,
  fetchCodexDiscoveryModels,
  fetchCodexGithubCatalogModels,
} from "./discovery/codex";
import {
  createCodexDiscoveryFetch,
  createCodexCatalogReconciler,
  codexRetirementSuggestions,
} from "./discovery/codexRoute";
import {
  getCodexClientVersion,
  getCodexClientVersionSource,
} from "@omniroute/open-sse/config/codexClient.ts";
import { fetchClaudeDiscoveryModels } from "./discovery/claude";
import { applyConnectionCustomHeaders } from "./discovery/connectionCustomHeaders";
import { maybeHandleConolOrSyntxModelDiscovery } from "./webSessionDiscovery";
import { maybeHandleTwinmindModelDiscovery } from "./twinmindDiscovery";
import { maybeHandleDevinDesktopModelDiscovery } from "./devinDesktopDiscovery";
import { maybeHandleMuseCodeModelDiscovery } from "./museCodeDiscovery";
import { maybeHandleVertexModelDiscovery } from "./vertexDiscovery";
import { maybeHandleCodeBuddyIntlModelDiscovery } from "./codebuddyIntlDiscovery";
import { buildChatGptModelsResponse } from "./chatgptModels";
import {
  buildNoAuthModelsResponse,
  filterModelsForRoute,
  resolveNoAuthProviderId,
} from "./modelRouteProjection";
import { isCustomJsonProviderData } from "@omniroute/open-sse/utils/customJson.ts";

function supportsModelDiscoveryPreview(provider: string): boolean {
  return (
    isOpenAICompatibleProvider(provider) ||
    (isAnthropicCompatibleProvider(provider) && !isClaudeCodeCompatibleProvider(provider))
  );
}

function prepareModelDiscoveryPreview(provider: string, models: unknown, providerData: unknown) {
  const candidates = Array.isArray(models)
    ? models.map((model: unknown) => (typeof model === "string" ? { id: model } : asRecord(model)))
    : [];
  const { models: eligibleModels, freeFilterEmpty } = selectModelsForImport(
    provider,
    candidates,
    Boolean(asRecord(providerData).importFreeModelsOnly)
  );
  return { models: prepareDiscoveredModels(provider, eligibleModels), freeFilterEmpty };
}

function getConfiguredModelsPath(providerData: unknown): string | null {
  const path = toNonEmptyString(asRecord(providerData).modelsPath);
  return path?.startsWith("/") ? path : null;
}

/** GET /api/providers/[id]/models — discover models from a provider. */
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const params = await context.params;
    const { id } = params;

    // Check if we should exclude hidden models (used by MCP tools to prevent hidden model leaks)
    const { searchParams } = new URL(request.url);
    const excludeHidden = searchParams.get("excludeHidden") === "true";
    const preview = searchParams.get("preview") === "true";
    const excludeCustom = preview || searchParams.get("excludeCustom") === "true";
    const refresh = preview || searchParams.get("refresh") === "true";
    const includeCandidates = searchParams.get("includeCandidates") === "true";
    const includeExcludedModelIds = searchParams.get("includeExcludedModelIds") === "true";
    if (includeExcludedModelIds) {
      const authError = await requireManagementAuth(request, {
        alwaysRequireAuth: true,
        requiredAccessTokenScope: "admin",
      });
      if (authError) return authError;
    }
    const chatOnly =
      searchParams.get("chatOnly") === "true" ||
      request.headers.get("x-omniroute-model-surface")?.toLowerCase() === "chat";

    const connection = await getCachedProviderConnectionById(id);
    const connectionProvider =
      typeof connection?.provider === "string" && connection.provider.trim().length > 0
        ? canonicalKimiProvider(connection.provider)
        : null;
    const noAuthProviderId = resolveNoAuthProviderId(id, connectionProvider);
    if (preview && !supportsModelDiscoveryPreview(connectionProvider ?? "")) {
      return errorResponse(400, "Model discovery preview is available for compatible nodes only");
    }

    // No-auth providers may persist a connection row solely for fingerprints
    // and account-proxy metadata. That row must not turn public model discovery
    // into an API-key flow that expects a token.
    if (noAuthProviderId) {
      return buildNoAuthModelsResponse(
        noAuthProviderId,
        typeof connection?.id === "string" ? connection.id : id,
        excludeHidden,
        chatOnly
      );
    }

    if (!connection) {
      if (resolveProviderId(id) === "dothoosh") {
        return await buildDotHooshPublicModelsResponse(refresh, excludeHidden);
      }
      return NextResponse.json({ error: "Connection not found" }, { status: 404 });
    }

    if (await isConnectionUnavailableToAuxiliaryActivity(id))
      return errorResponse(409, "Model discovery deferred for managed connection");

    // #6148 — short-circuit when a stored credential is encrypted but no longer
    // decrypts (STORAGE_ENCRYPTION_KEY changed/unset). Otherwise the null key is
    // coerced to "", an empty-Bearer probe is sent, and the operator sees a
    // misleading "Auth failed: 401" instead of the real cause.
    const staleEncryptionResponse = buildStaleEncryptionKeyResponse(connection);
    if (staleEncryptionResponse) return staleEncryptionResponse;

    // A connection imported under the Infomaniak alias (imk) keeps that id; discovery is keyed by
    // the canonical one. Stored rows stay unchanged.
    const provider =
      connectionProvider && resolveProviderId(connectionProvider) === "infomaniak"
        ? "infomaniak"
        : connectionProvider;
    const codexFence = provider === "codex" ? captureCodexConnectionFence(connection, id) : null;
    if (!provider) {
      return NextResponse.json({ error: "Invalid connection provider" }, { status: 400 });
    }
    if (provider === "rosebud") {
      const denied = await requireRosebudAccess(request, id);
      if (denied) return denied;
      const remote = requireRosebudLocalPeer(request);
      if (remote) return remote;
      return NextResponse.json(
        projectRosebudCatalog(await discoverRosebud(id), { chatOnly, excludeHidden })
      );
    }
    // A connection pointed at another server is not bound by the vendor's shutdown dates.
    const ownBaseUrl = asRecord(connection.providerSpecificData).baseUrl;
    const usesCuratedModelsOnly = providerUsesCuratedModelsOnly(provider);
    const hasOwnServer = usesOwnServer(provider, connection.providerSpecificData);
    const isDotHoosh = provider === "dothoosh" && !hasOwnServer;
    if (provider === "chatgpt") return buildChatGptModelsResponse(connection, excludeHidden);

    // Same proxy as the chat calls of this connection (connection → provider → global → direct).
    const { proxyConfig: proxy, blocked } = await resolveGuardedProxyConfig(id, provider);
    const proxyBlocked = blocked && !goesDirectWithoutProxy();

    // #6247 — user-added custom models live in key_value namespace
    // `customModels`. Merge them with explicit custom metadata taking precedence
    // over discovered metadata for the same id.
    let customModelsForProvider: Array<Record<string, unknown> & { id: string; name?: string }> =
      [];
    if (!excludeCustom) {
      try {
        const custom = await getCustomModels(provider);
        if (Array.isArray(custom)) {
          // #18018 keeps operator rows on curated providers; rows a discovery sync
          // imported are stale there and stay out (#8451).
          customModelsForProvider = custom.flatMap((model) =>
            model &&
            typeof model === "object" &&
            typeof model.id === "string" &&
            !(
              (usesCuratedModelsOnly || isDotHoosh || provider === "qwenwork-enterprise") &&
              isDiscoveryImportedCustomSource(model.source)
            )
              ? [model]
              : []
          );
        }
      } catch {
        // DB unavailable — proceed without custom models.
      }
    }

    const mergeCustomModels = (models: any[]) => {
      if (customModelsForProvider.length === 0) return models;
      const base = (Array.isArray(models) ? models : []).flatMap((model) => {
        if (!model || typeof model !== "object" || typeof model.id !== "string") return [];
        return [model as Record<string, unknown> & { id: string }];
      });
      const customRows = customModelsForProvider.map((model) => ({
        ...model,
        name: model.name || model.id,
        owned_by: provider,
      }));
      return mergeModelsWithCustomPrecedence(base, customRows);
    };

    const buildResponse = (payload: any, statusConfig?: ResponseInit) => {
      if (payload.models && Array.isArray(payload.models)) {
        payload.models = mergeCustomModels(payload.models);
        payload.models = filterModelsForRoute(provider, payload.models, chatOnly, ownBaseUrl);
      }
      if (excludeHidden && payload.models && Array.isArray(payload.models)) {
        payload.models = payload.models.filter(
          (m: any) => m.visibility !== "hide" && !getModelIsHidden(provider, m.id)
        );
      }
      // The single place where a discovery response gets its public shape: the
      // internal reason is dropped and the response is flagged as degraded only
      // when the payload really is a degraded discovery.
      const publicPayload = applyDiscoveryDegradation(payload);
      // Keep the outcome of this discovery: the response carrying it is gone on
      // the next read. The outcome is read from the public payload, so it
      // carries the same reason the caller sees.
      if (!preview) recordDiscoveryOutcome(publicPayload);
      return NextResponse.json(publicPayload, statusConfig);
    };

    const connectionId = typeof connection.id === "string" ? connection.id : id;
    const apiKey = typeof connection.apiKey === "string" ? connection.apiKey : "";
    const accessToken = typeof connection.accessToken === "string" ? connection.accessToken : "";
    if (provider === "fal-ai" && isFalNativeEnabled()) {
      const falProxy = await resolveProxyForConnection(connectionId, undefined, "fal-ai");
      const client = new FalClient(apiKey || accessToken, (url, init) =>
        runWithProxyContext(falProxy.proxy, () => fetch(url, init))
      );
      const query = new URLSearchParams();
      for (const field of ["q", "category", "cursor", "limit"]) {
        const value = searchParams.get(field);
        if (value !== null) query.set(field, value);
      }
      const page = await client.discover(query, request.signal);
      const models = (
        page.models as Array<{
          endpoint_id: string;
          metadata?: { display_name?: string; category?: string };
        }>
      ).map((model) => ({
        id: model.endpoint_id,
        name: model.metadata?.display_name || model.endpoint_id,
        category: model.metadata?.category ?? null,
        execution_path: "/v1/fal/run",
        verification: "discovered",
        capabilitySource: "fal-catalog",
      }));
      // Do not label a catalog-only entry as chat-compatible or schema-validated.
      return buildResponse({
        provider,
        connectionId,
        models,
        source: "api",
        next_cursor: page.next_cursor,
        has_more: page.has_more,
      });
    }
    const codexDiscoveryMode =
      provider === "codex" ? getCodexDiscoveryMode(connection.providerSpecificData) : "off";
    const autoFetchModels =
      provider === "codex"
        ? codexDiscoveryMode !== "off"
        : isAutoFetchModelsEnabled(connection.providerSpecificData);
    const cachedDiscoveryModels = usesCuratedModelsOnly
      ? []
      : filterModelsForRoute(
          provider,
          await getCachedDiscoveredModels(provider, connectionId),
          chatOnly,
          ownBaseUrl
        );

    // Check for synced models from ANY connection of this provider.
    // When sync has been performed (even on a different connection),
    // use the synced list as the authoritative source instead of static models.
    // Arena has no remote list, so refreshing it means reading the registry again: the
    // synced copy would only return the previous import.
    const readsRegistry =
      usesCuratedModelsOnly || isDotHoosh || (refresh && provider === "lmarena");
    let providerSyncedModels: ReturnType<typeof toDiscoveryCatalogModel>[] | null = null;
    try {
      // Hengpan's model access depends on the key, so another connection's
      // synced catalog cannot be used as this connection's fallback.
      const allSynced =
        readsRegistry || provider === "hengpan" ? [] : await getSyncedAvailableModels(provider);
      const selectableSynced = filterModelsForRoute(provider, allSynced, chatOnly, ownBaseUrl);
      if (selectableSynced.length > 0) {
        providerSyncedModels = selectableSynced.map((model) => toDiscoveryCatalogModel(model));
      }
    } catch {
      // DB unavailable — fall through to static catalog
    }

    const registryCatalogModels = providerSyncedModels ?? (getModelsByProviderId(provider) || []);
    const specialtyCatalogModels = providerSyncedModels
      ? []
      : getStaticModelsForProvider(provider) || [];

    const toLocalCatalogModels = () => {
      const localCatalog = mergeLocalCatalogModels(registryCatalogModels, specialtyCatalogModels);
      return localCatalog.map((model) =>
        toDiscoveryCatalogModel(model, registryCatalogModels.length > 0 ? provider : undefined)
      );
    };

    const buildCachedDiscoveryResponse = (
      warning?: string,
      extraPayload: Record<string, unknown> = {}
    ) =>
      buildResponse({
        provider,
        connectionId,
        models: cachedDiscoveryModels,
        source: "cache",
        ...(warning ? { warning } : {}),
        ...extraPayload,
      });

    const buildLocalCatalogResponse = (
      warning?: string,
      intentional = false,
      extraPayload: Record<string, unknown> = {}
    ) => {
      const localModels = toLocalCatalogModels();
      if (localModels.length === 0) return null;
      return buildResponse({
        provider,
        connectionId,
        models: localModels,
        source: "local_catalog",
        // #5460/#5465 — flag catalogs that are the provider's ONLY discovery
        // source (no remote /models endpoint). model-sync imports these instead
        // of treating them as a degraded remote-fetch failure (502).
        ...(intentional ? { intentional: true } : {}),
        ...(warning ? { warning } : {}),
        ...extraPayload,
      });
    };

    const buildDiscoveryFallbackResponse = ({
      cacheWarning = "API unavailable — using cached catalog",
      localWarning = "API unavailable — using local catalog",
      localIntentional = false,
      failure,
      extraPayload = {},
    }: {
      cacheWarning?: string;
      localWarning?: string;
      localIntentional?: boolean;
      failure?: DiscoveryFailure;
      extraPayload?: Record<string, unknown>;
    } = {}) => {
      // The reason of the fallback (closed vocabulary) rides next to any
      // diagnostics the caller already publishes.
      const payload = { ...extraPayload, ...(failure ? { failure } : {}) };
      if (cachedDiscoveryModels.length > 0) {
        return buildCachedDiscoveryResponse(cacheWarning, payload);
      }
      return buildLocalCatalogResponse(localWarning, localIntentional, payload);
    };

    const buildDiscoveryErrorFallbackResponse = (
      error: unknown,
      warnings?: {
        cacheWarning?: string;
        localWarning?: string;
      }
    ) => {
      // The reason of the observed failure travels with the fallback, so every
      // caller of this assistant reports why the catalog fell back.
      const failure = toDiscoveryFailure(error);
      // #6267 — a models-endpoint redirect (307/308) is not a fixable-config
      // error. safeOutboundFetch throws REDIRECT_BLOCKED which
      // getSafeOutboundFetchErrorStatus maps to 503, but unlike the other 503
      // Redirect blocks degrade to the local/cached catalog; invalid URLs remain hard errors.
      if (error instanceof SafeOutboundFetchError && error.code === "REDIRECT_BLOCKED") {
        return buildDiscoveryFallbackResponse({ ...warnings, failure });
      }
      const status = getSafeOutboundFetchErrorStatus(error);
      if (status === 503 || status === 504) return null;
      return buildDiscoveryFallbackResponse({ ...warnings, failure });
    };

    if (provider === "adobe-firefly") {
      const discovery = await getAdobeModels(apiKey, accessToken, connection.providerSpecificData);
      return buildResponse({ provider, connectionId, ...discovery });
    }

    const maybeReturnCachedDiscovery = () => {
      if (!refresh && cachedDiscoveryModels.length > 0) {
        return buildCachedDiscoveryResponse();
      }
      return null;
    };

    const maybeReturnAutoFetchDisabled = () => {
      if (refresh || autoFetchModels) return null;
      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: "Auto-fetch disabled — using cached catalog",
        localWarning: "Auto-fetch disabled — using local catalog",
        // The operator turned the discovery off: the local catalog is the
        // expected source here, so this is not a degraded discovery.
        localIntentional: true,
      });
      if (fallback) return fallback;
      return buildResponse({
        provider,
        connectionId,
        models: [],
        source: "local_catalog",
        intentional: true,
        warning: "Auto-fetch disabled — no cached models available",
      });
    };

    const buildApiDiscoveryResponse = async (
      models: any[],
      warning?: string,
      extraPayload: Record<string, unknown> = {},
      reconciliation: DiscoveryReconciliationRecorder | null = null,
      paginationComplete = true
    ) => {
      if (preview) {
        return buildResponse({
          provider,
          connectionId,
          ...prepareModelDiscoveryPreview(provider, models, connection.providerSpecificData),
          source: "api",
        });
      }
      const discoveredModels = await persistNonEmptyDiscoveredModels(
        provider,
        connectionId,
        models,
        ownBaseUrl
      );
      const diagnosticPayload = discoveryReconciliationPayload(
        paginationComplete ? reconciliation : null,
        discoveredModels.length
      );
      if (discoveredModels.length > 0) {
        // #6976 — merge curated embedding/rerank specialty entries (e.g.
        // OpenRouter's embeddingRegistry catalog) into the live-discovery
        // response; the live /v1/models endpoint only lists chat models, and
        // the specialty catalog otherwise only reached local_catalog fallback.
        // #19337 — keep the raw live cards (and every model the upstream listed)
        // but carry the normalized capability fields so imports keep endpoints,
        // provenance, vision and token limits.
        const mergedModels = mergeSpecialtyCatalogIntoLiveModels(
          enrichLiveModelsWithDiscoveredCapabilities(models, discoveredModels),
          provider
        );
        return buildResponse({
          provider,
          connectionId,
          models: mergedModels,
          source: "api",
          ...(warning ? { warning } : {}),
          ...extraPayload,
          ...diagnosticPayload,
        });
      }

      // #19143: the upstream answered but offered no usable model. Nothing was written,
      // and the degraded answer makes model-sync stop before it imports or cleans up.
      const failure: DiscoveryFailure = { code: "EMPTY_CATALOG" };
      return (
        buildDiscoveryFallbackResponse({
          cacheWarning: "No remote models discovered, using cached catalog",
          localWarning: "No remote models discovered, using local catalog",
          extraPayload: diagnosticPayload,
          failure,
        }) ??
        buildResponse({
          provider,
          connectionId,
          models: [],
          source: "local_catalog",
          warning: "No remote models discovered",
          ...diagnosticPayload,
          failure,
        })
      );
    };

    // The assigned proxy is off or dead: never call the provider without it.
    if (proxyBlocked) {
      return (
        maybeReturnCachedDiscovery() ??
        maybeReturnAutoFetchDisabled() ??
        buildDiscoveryFallbackResponse({
          cacheWarning: "Assigned proxy unavailable — using cached catalog",
          localWarning: "Assigned proxy unavailable — using local catalog",
          failure: { code: "NETWORK_ERROR" },
        }) ??
        errorResponse(503, "The assigned proxy is unavailable")
      );
    }

    if (isQwenworkProvider(provider)) {
      const catalog = await getQwenworkCatalog(
        provider,
        {
          accessToken,
          connectionId,
          email: typeof connection.email === "string" ? connection.email : undefined,
          providerSpecificData: connection.providerSpecificData as Record<string, unknown>,
        },
        { signal: request.signal, force: refresh, proxy }
      ).catch(() => null);
      if (!catalog) return errorResponse(502, "QwenWork model discovery failed.");
      const models = catalog.configs.map((model) => ({
        id: model.key,
        name: model.display_name || model.key,
        context_length: model.max_input_tokens,
        max_output_tokens: model.max_output_tokens,
        supportsReasoning: model.is_reasoning,
      }));
      return catalog.source === "api" && models.length > 0
        ? buildApiDiscoveryResponse(models)
        : buildResponse({ provider, connectionId, models, source: catalog.source });
    }

    if (isDotHoosh) {
      return (
        maybeReturnCachedDiscovery() ??
        maybeReturnAutoFetchDisabled() ??
        (await buildDotHooshConnectionModelsResponse({
          apiKey,
          connectionId,
          cached: cachedDiscoveryModels,
          signal: request.signal,
          respond: buildResponse,
          persistAndRespond: buildApiDiscoveryResponse,
        }))
      );
    }

    if (provider === "reka" && !hasOwnServer) {
      // reka has no remote model-discovery endpoint — the local catalog is the
      // intended source, not a degraded fallback (#5460).
      const localCatalog = buildLocalCatalogResponse(undefined, true);
      if (localCatalog) return localCatalog;
    }

    if (provider === "lmarena") {
      // Direct-chat allowlist is the intended source — no arena.ai HTML scrape
      // (avoids CF bot burn and thrashy initialModels rows).
      const localCatalog = buildLocalCatalogResponse(undefined, true);
      if (localCatalog) return localCatalog;
    }

    // PromptQL playground: live catalog via GraphQL FetchLlmConfigs (Bearer JWT).
    if (provider === "promptql" || provider === "pql") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = (apiKey || accessToken || "").replace(/^Bearer\s+/i, "").trim();
      const seedModels = PROMPTQL_FALLBACK_MODELS.map((m) => ({
        id: m.id,
        name: m.name,
      }));
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No JWT configured — using cached catalog",
          localWarning: "No JWT configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: seedModels,
          source: "local_catalog",
          intentional: true,
          warning: "No PromptQL Bearer JWT — using seed model list",
        });
      }

      try {
        const graphqlEndpoint =
          (typeof connection.providerSpecificData?.graphqlEndpoint === "string" &&
            connection.providerSpecificData.graphqlEndpoint) ||
          process.env.PROMPTQL_GRAPHQL_ENDPOINT ||
          "https://data.prompt.ql.app/promptql/playground-v2-hge/v1/graphql";
        const discovered = await discoverPromptQlModels({
          token,
          graphqlEndpoint,
        });
        const models = discovered.map((m) => ({ id: m.id, name: m.name }));
        return buildApiDiscoveryResponse(models);
      } catch (error) {
        console.log("Error fetching models from promptql", {
          error: error instanceof Error ? error.message : String(error),
        });
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "PromptQL FetchLlmConfigs failed — using cached catalog",
          localWarning: "PromptQL FetchLlmConfigs failed — using seed catalog",
          failure: toDiscoveryFailure(error),
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: seedModels,
          source: "local_catalog",
          intentional: true,
          warning: "API unavailable — using seed PromptQL model list",
        });
      }
    }

    // #7600 follow-up: notion-web live catalog via cookie-auth getAvailableModels.
    // Needs spaceId (from cookie or getSpaces); falls back to seeded local catalog.
    if (provider === "notion-web") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = apiKey || accessToken;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: NOTION_WEB_FALLBACK_MODELS,
          source: "local_catalog",
          intentional: true,
          warning: "No token_v2 cookie — using seed Notion AI model list",
        });
      }

      try {
        const discovery = await discoverNotionWebModels({
          token,
          fetchImpl: (url, init) =>
            safeOutboundFetch(url, {
              ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
              guard: getProviderOutboundGuard(),
              proxyConfig: proxy,
              ...init,
            }),
        });
        // Pass through plan-lock warnings (e.g. Fable 5 requires Business/Enterprise).
        return buildApiDiscoveryResponse(discovery.models, discovery.warning);
      } catch (error) {
        console.log("Error fetching models from notion-web", {
          error: error instanceof Error ? error.message : String(error),
        });
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Notion getAvailableModels failed — using cached catalog",
          localWarning: "Notion getAvailableModels failed — using seed catalog",
          failure: toDiscoveryFailure(error),
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: NOTION_WEB_FALLBACK_MODELS,
          source: "local_catalog",
          intentional: true,
          warning: "API unavailable — using seed Notion AI model list",
        });
      }
    }

    // MaxAI: live catalog + per-model context windows from the signed
    // /models/get_config (the call the web app makes on load). Falls back to the
    // curated static registry catalog on any auth/transport/shape failure.
    if (provider === "maxai") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      try {
        const discovery = await discoverMaxaiModels({
          providerSpecificData: connection.providerSpecificData as
            Record<string, unknown> | null | undefined,
          accessToken: apiKey || accessToken,
          fetchImpl: (url, init) =>
            safeOutboundFetch(url, {
              ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
              guard: getProviderOutboundGuard(),
              proxyConfig: proxy,
              ...init,
            }),
        });
        return buildApiDiscoveryResponse(discovery.models, discovery.warning);
      } catch (error) {
        console.log("Error fetching models from maxai", {
          error: error instanceof Error ? error.message : String(error),
        });
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "MaxAI models/get_config failed — using cached catalog",
          localWarning: "MaxAI models/get_config failed — using curated catalog",
          failure: toDiscoveryFailure(error),
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: MAXAI_REGISTRY_MODELS,
          source: "local_catalog",
          intentional: true,
          warning: "MaxAI catalog unavailable — using curated model list",
        });
      }
    }

    const codebuddyIntlResponse = await maybeHandleCodeBuddyIntlModelDiscovery({
      provider,
      connectionId,
      apiKey,
      accessToken,
      proxy,
      refresh,
      maybeReturnCachedDiscovery,
      maybeReturnAutoFetchDisabled,
      buildDiscoveryFallbackResponse,
      buildResponse,
      buildApiDiscoveryResponse,
    });
    if (codebuddyIntlResponse) return codebuddyIntlResponse;

    const webDiscoveryArgs = {
      provider,
      connectionId,
      apiKey,
      accessToken,
      providerSpecificData: connection.providerSpecificData,
      proxy,
      maybeReturnCachedDiscovery,
      maybeReturnAutoFetchDisabled,
      buildDiscoveryFallbackResponse,
      buildResponse,
      buildApiDiscoveryResponse,
    };
    const conolResponse = await maybeHandleConolOrSyntxModelDiscovery(webDiscoveryArgs);
    if (conolResponse) return conolResponse;

    const twinmindResponse = await maybeHandleTwinmindModelDiscovery({
      ...webDiscoveryArgs,
      refreshToken: (connection as { refreshToken?: unknown }).refreshToken,
    });
    if (twinmindResponse) return twinmindResponse;

    const devinDesktopResponse = await maybeHandleDevinDesktopModelDiscovery(webDiscoveryArgs);
    if (devinDesktopResponse) return devinDesktopResponse;

    const museCodeResponse = hasOwnServer
      ? null
      : await maybeHandleMuseCodeModelDiscovery(webDiscoveryArgs);
    if (museCodeResponse) return museCodeResponse;

    if (provider === "bedrock") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = apiKey || accessToken;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      try {
        const discovery = await discoverBedrockNativeModels({
          apiKey: token,
          providerSpecificData: connection.providerSpecificData,
          fetcher: (url, init) =>
            safeOutboundFetch(url, {
              ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
              guard: getProviderOutboundGuard(),
              proxyConfig: proxy,
              ...init,
            }),
        });
        const models = discovery.models.map((model) => ({
          id: model.id,
          name: model.name || model.id,
          owned_by: model.provider || "bedrock",
          source: model.source,
          ...(model.supportsStreaming !== undefined
            ? { supportsStreaming: model.supportsStreaming }
            : {}),
          ...(model.supportsVision !== undefined ? { supportsVision: model.supportsVision } : {}),
          ...(typeof model.inputTokenLimit === "number"
            ? { inputTokenLimit: model.inputTokenLimit }
            : {}),
          ...(typeof model.outputTokenLimit === "number"
            ? { outputTokenLimit: model.outputTokenLimit }
            : {}),
        }));
        return buildApiDiscoveryResponse(models, discovery.warnings[0]);
      } catch (error) {
        const status = isBedrockNativeApiError(error)
          ? error.status
          : getSafeOutboundFetchErrorStatus(error);
        if (status === 401 || status === 403) {
          const fallback = buildDiscoveryFallbackResponse({
            cacheWarning: `Auth failed (${status}) — using cached catalog`,
            localWarning: `Auth failed (${status}) — using local catalog`,
            failure: { status },
          });
          if (fallback) return fallback;
          return NextResponse.json({ error: `Auth failed: ${status}` }, { status });
        }
        if (status === 400) {
          return NextResponse.json(
            { error: "Invalid Bedrock region or models request" },
            { status }
          );
        }
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Bedrock models API unavailable — using cached catalog",
          localWarning: "Bedrock models API unavailable — using local catalog",
          failure: status ? { status } : {},
        });
        if (fallback) return fallback;
        if (status) {
          return NextResponse.json({ error: `Bedrock models API failed: ${status}` }, { status });
        }
        throw error;
      }
    }

    if (
      hasOwnServer ||
      isOpenAICompatibleProvider(provider) ||
      isLocalOpenAIStyleProvider(provider) ||
      isNamedOpenAIStyleProvider(provider)
    ) {
      // Custom JSON API nodes expose no /models catalog: model IDs are configured by hand.
      if (isCustomJsonProviderData(connection.providerSpecificData)) {
        return buildResponse({
          provider,
          connectionId,
          models: [],
          source: "local_catalog",
          warning: "Custom JSON endpoints use manually configured model IDs",
        });
      }
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const registryEntry =
        isLocalOpenAIStyleProvider(provider) || isNamedOpenAIStyleProvider(provider)
          ? getRegistryEntry(provider)
          : null;
      const customBaseUrl = getProviderBaseUrl(connection.providerSpecificData, provider);
      const byteplusBaseUrl =
        provider === "byteplus" && !customBaseUrl
          ? getByteplusBaseUrl(asRecord(connection.providerSpecificData).endpointMode)
          : null;
      const baseUrl =
        customBaseUrl ||
        byteplusBaseUrl ||
        (typeof registryEntry?.baseUrl === "string" ? registryEntry.baseUrl : null);
      if (!baseUrl) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Base URL unavailable — using cached catalog",
          localWarning: "Base URL unavailable — using local catalog",
          failure: { code: "NO_ENDPOINT" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error: isOpenAICompatibleProvider(provider)
              ? "No base URL configured for OpenAI compatible provider"
              : isLocalOpenAIStyleProvider(provider)
                ? "No base URL configured for local provider"
                : "No base URL configured for provider",
          },
          { status: 400 }
        );
      }

      // The discovery request carries the connection's Bearer key; refuse plain http.
      if (provider === "infomaniak" && !isHttpsBaseUrl(baseUrl)) {
        return NextResponse.json(
          { error: sanitizeErrorMessage(INFOMANIAK_HTTPS_REQUIRED_MESSAGE) },
          { status: 400 }
        );
      }

      let base = baseUrl.replace(/\/$/, "");
      if (base.endsWith("/chat/completions")) {
        base = base.slice(0, -17);
      } else if (base.endsWith("/completions")) {
        base = base.slice(0, -12);
      } else if (hasOwnServer && /[^:/]\/(?:chat|responses)$/.test(base)) {
        // Chat accepts these endings too. A server may itself be named "chat": keep that.
        base = base.slice(0, base.lastIndexOf("/"));
      }

      // Strip trailing /v1 unconditionally so the next step re-adds it exactly once.
      // Without this, baseUrls that embed /v1 (e.g. "https://api.airforce/v1/chat/completions")
      // become "…/v1" after stripping "/chat/completions", and then appending "/v1/models"
      // produces "…/v1/v1/models" — a 308 redirect that blocked model fetch (#5899).
      // Guard against a literal "scheme://v1" authority so we never strip the host itself.
      if (base.endsWith("/v1") && !base.endsWith("://v1")) {
        base = base.slice(0, -3);
      }

      // T39: Try multiple endpoint formats
      const endpoints = byteplusBaseUrl
        ? [`${byteplusBaseUrl}/models`]
        : [`${base}/v1/models`, `${base}/models`, `${baseUrl.replace(/\/$/, "")}/models`];

      // #8347: opt-in `client_version` query param on the model-LIST request only (never on
      // any inference URL, and never on this path by default) — see discoveryClientVersion.ts.
      const discoveryClientVersionOptions = getDiscoveryClientVersionOptions(
        connection.providerSpecificData
      );

      const modelsPath = isOpenAICompatibleProvider(provider)
        ? getConfiguredModelsPath(connection.providerSpecificData)
        : null;
      const modelsEndpoints = modelsPath
        ? [`${baseUrl.replace(/\/+$/, "")}${modelsPath}`]
        : endpoints;
      const uniqueEndpoints = [...new Set(modelsEndpoints)].map((endpoint) =>
        buildProviderModelsUrl(endpoint, discoveryClientVersionOptions)
      );
      let models = null;
      let lastErrorStatus = null;
      const token = apiKey || accessToken;
      const listHeaders = isNamedOpenAIStyleProvider(provider)
        ? buildNamedOpenAiStyleHeaders(provider, token)
        : buildOptionalBearerHeaders(token);
      if (hasOwnServer) {
        applyConnectionCustomHeaders(listHeaders, connection.providerSpecificData);
      }

      for (const modelsUrl of uniqueEndpoints) {
        try {
          const response = await safeOutboundFetch(modelsUrl, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsProbe,
            // #6939: model-list discovery for local/OpenAI-compatible providers (e.g. LM
            // Studio on a LAN host) must use the same guard tier as the test-connection path
            // (getProviderValidationGuard — respects the local-first default) rather than the
            // stricter outbound guard, which never allows LAN hosts by default.
            guard: getProviderValidationGuard(),
            proxyConfig: proxy,
            method: "GET",
            headers: listHeaders,
          });

          if (response.ok) {
            const data = await response.json();
            models = isNamedOpenAIStyleProvider(provider)
              ? normalizeOpenAiLikeModelsResponse(data, provider)
              : data.data || data.models || [];
            if (provider === "ollama-local")
              models = await enrichOllamaModels(models, baseUrl, proxy, token);
            break; // Success!
          }

          if (response.status === 401 || response.status === 403) {
            lastErrorStatus = response.status;
            throw new Error("auth_failed");
          }
        } catch (err: unknown) {
          if (err instanceof Error && err.message === "auth_failed") break; // Don't try other endpoints if auth failed
          if (err instanceof SyntaxError) continue;
          // Non-Safe errors must not abort catalogue sync — probe the next endpoint.
          if (!(err instanceof SafeOutboundFetchError)) continue;

          if (err.code === "REDIRECT_BLOCKED") {
            continue; // Try next endpoint
          }

          const status = getSafeOutboundFetchErrorStatus(err);
          if (status) {
            throw err;
          }
        }
      }

      // If all endpoints failed (but not because of auth), fallback to local catalog
      if (!models) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning:
            lastErrorStatus === 401 || lastErrorStatus === 403
              ? `Auth failed (${lastErrorStatus}) — using cached catalog`
              : "API unavailable — using cached catalog",
          localWarning:
            lastErrorStatus === 401 || lastErrorStatus === 403
              ? `Auth failed (${lastErrorStatus}) — using local catalog`
              : "API unavailable — using local catalog",
          failure: lastErrorStatus ? { status: lastErrorStatus } : {},
        });
        if (fallback) return fallback;

        if (lastErrorStatus === 401 || lastErrorStatus === 403) {
          return NextResponse.json(
            { error: `Auth failed: ${lastErrorStatus}` },
            { status: lastErrorStatus }
          );
        }

        console.warn(`[models] All endpoints failed for ${provider}, using local catalog`);
        models = toLocalCatalogModels();
        return buildResponse({
          provider,
          connectionId,
          models,
          source: "local_catalog",
          warning: "API unavailable — using local catalog",
          failure: lastErrorStatus ? { status: lastErrorStatus } : {},
        });
      }
      return buildApiDiscoveryResponse(models);
    }

    if (provider === "datarobot") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const configuredBaseUrl =
        getProviderBaseUrl(connection.providerSpecificData) || DATAROBOT_DEFAULT_BASE_URL;

      if (isDataRobotDeploymentUrl(configuredBaseUrl)) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Deployment URL does not expose catalog — using cached catalog",
          localWarning: "Deployment URL does not expose catalog — using local catalog",
          failure: { code: "NO_ENDPOINT" },
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: toLocalCatalogModels(),
          source: "local_catalog",
          warning: "Deployment URL does not expose catalog — using local catalog",
          failure: { code: "NO_ENDPOINT" },
        });
      }

      const catalogUrl = buildDataRobotCatalogUrl(configuredBaseUrl);
      if (!catalogUrl) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Invalid DataRobot base URL — using cached catalog",
          localWarning: "Invalid DataRobot base URL — using local catalog",
          failure: { code: "NO_ENDPOINT" },
        });
        if (fallback) return fallback;
        return NextResponse.json({ error: "Invalid DataRobot base URL" }, { status: 400 });
      }

      let catalog: Awaited<ReturnType<typeof fetchDataRobotCatalogModels>>;
      try {
        catalog = await fetchDataRobotCatalogModels(catalogUrl, (pageUrl) =>
          safeOutboundFetch(pageUrl, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: proxy,
            method: "GET",
            headers: buildOptionalBearerHeaders(token),
          })
        );
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error, {
          cacheWarning: "DataRobot catalog unavailable — using cached catalog",
          localWarning: "DataRobot catalog unavailable — using local catalog",
        });
        if (fallback) return fallback;
        throw error;
      }

      if (catalog.failedStatus) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: `Catalog probe failed (${catalog.failedStatus}) — using cached catalog`,
          localWarning: `Catalog probe failed (${catalog.failedStatus}) — using local catalog`,
          failure: { status: catalog.failedStatus },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${catalog.failedStatus}` },
          { status: catalog.failedStatus }
        );
      }

      return buildApiDiscoveryResponse(
        catalog.models.map((model) => ({
          ...model,
          owned_by: "datarobot",
        }))
      );
    }

    if (provider === "azure-ai") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const rawBaseUrl =
        getProviderBaseUrl(connection.providerSpecificData) || AZURE_AI_DEFAULT_BASE_URL;
      const baseUrl = normalizeAzureOpenAIBaseUrl(rawBaseUrl);
      const apiVersion = encodeURIComponent(
        getAzureOpenAIApiVersion(connection.providerSpecificData) || "2024-12-01-preview"
      );

      const discoveryUrls = [
        buildAzureAiModelsUrl(rawBaseUrl),
        `${baseUrl}/deployments`,
        `${baseUrl}/openai/deployments?api-version=${apiVersion}`,
        `${baseUrl}/openai/models?api-version=${apiVersion}`,
      ];

      let lastStatus = 0;
      for (const modelsUrl of discoveryUrls) {
        let response: Response;
        try {
          response = await safeOutboundFetch(modelsUrl, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: proxy,
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "api-key": token,
            },
          });
        } catch (error) {
          const fallback = buildDiscoveryErrorFallbackResponse(error, {
            cacheWarning: "Azure AI models API unavailable — using cached catalog",
            localWarning: "Azure AI models API unavailable — using local catalog",
          });
          if (fallback) return fallback;
          throw error;
        }

        if (response.ok) {
          const normalized = normalizeAzureModelsResponse(await response.json(), "azure-ai");
          if (normalized.length > 0) {
            return buildApiDiscoveryResponse(normalized);
          }
        }

        lastStatus = response.status;
        if (response.status === 401 || response.status === 403) break;
      }

      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: `Azure AI models probe failed (${lastStatus || "empty"}) — using cached catalog`,
        localWarning: `Azure AI models probe failed (${lastStatus || "empty"}) — using local catalog`,
        // A 200 probe that yielded no usable model is an empty catalog, not a
        // transport failure.
        failure:
          lastStatus === 200 ? { code: "EMPTY_CATALOG" } : lastStatus ? { status: lastStatus } : {},
      });
      if (fallback) return fallback;
      return NextResponse.json(
        { error: `Failed to fetch models: ${lastStatus || "unknown"}` },
        { status: lastStatus || 502 }
      );
    }

    if (provider === "azure-openai") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const rawBaseUrl = getProviderBaseUrl(connection.providerSpecificData);
      if (!rawBaseUrl) {
        return NextResponse.json(
          { error: "No Azure OpenAI resource endpoint configured" },
          { status: 400 }
        );
      }

      const baseUrl = normalizeAzureOpenAIBaseUrl(rawBaseUrl);
      const apiVersion = encodeURIComponent(
        getAzureOpenAIApiVersion(connection.providerSpecificData)
      );
      const discoveryUrls = [
        `${baseUrl}/openai/deployments?api-version=${apiVersion}`,
        `${baseUrl}/openai/models?api-version=${apiVersion}`,
      ];

      let lastStatus = 0;
      for (const modelsUrl of discoveryUrls) {
        let response: Response;
        try {
          response = await safeOutboundFetch(modelsUrl, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: proxy,
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "api-key": token,
            },
          });
        } catch (error) {
          const fallback = buildDiscoveryErrorFallbackResponse(error, {
            cacheWarning: "Azure OpenAI models API unavailable — using cached catalog",
            localWarning: "Azure OpenAI models API unavailable — using local catalog",
          });
          if (fallback) return fallback;
          throw error;
        }

        if (response.ok) {
          return buildApiDiscoveryResponse(
            normalizeOpenAiLikeModelsResponse(await response.json(), "azure-openai")
          );
        }

        lastStatus = response.status;
        if (response.status === 401 || response.status === 403) break;
      }

      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: `Azure OpenAI models probe failed (${lastStatus}) — using cached catalog`,
        localWarning: `Azure OpenAI models probe failed (${lastStatus}) — using local catalog`,
        failure:
          lastStatus === 200 ? { code: "EMPTY_CATALOG" } : lastStatus ? { status: lastStatus } : {},
      });
      if (fallback) return fallback;
      return NextResponse.json(
        { error: `Failed to fetch models: ${lastStatus || "unknown"}` },
        { status: lastStatus || 502 }
      );
    }

    if (provider === "watsonx") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const baseUrl =
        getProviderBaseUrl(connection.providerSpecificData) || WATSONX_DEFAULT_BASE_URL;

      let response: Response;
      try {
        response = await safeOutboundFetch(buildWatsonxModelsUrl(baseUrl), {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          method: "GET",
          headers: buildOptionalBearerHeaders(token),
        });
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error, {
          cacheWarning: "watsonx models API unavailable — using cached catalog",
          localWarning: "watsonx models API unavailable — using local catalog",
        });
        if (fallback) return fallback;
        throw error;
      }

      if (!response.ok) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: `Models probe failed (${response.status}) — using cached catalog`,
          localWarning: `Models probe failed (${response.status}) — using local catalog`,
          failure: { status: response.status },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response.status}` },
          { status: response.status }
        );
      }

      return buildApiDiscoveryResponse(
        normalizeOpenAiLikeModelsResponse(await response.json(), "watsonx")
      );
    }

    if (provider === "oci") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const psd = asRecord(connection.providerSpecificData);
      const baseUrl = getProviderBaseUrl(psd) || OCI_DEFAULT_BASE_URL;
      const projectId =
        connection.projectId || toNonEmptyString(psd.projectId) || toNonEmptyString(psd.project);

      let response: Response;
      try {
        response = await safeOutboundFetch(buildOciModelsUrl(baseUrl), {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          method: "GET",
          headers: {
            ...buildOptionalBearerHeaders(token),
            ...(projectId ? { "OpenAI-Project": projectId } : {}),
          },
        });
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error, {
          cacheWarning: "OCI models API unavailable — using cached catalog",
          localWarning: "OCI models API unavailable — using local catalog",
        });
        if (fallback) return fallback;
        throw error;
      }

      if (!response.ok) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: `Models probe failed (${response.status}) — using cached catalog`,
          localWarning: `Models probe failed (${response.status}) — using local catalog`,
          failure: { status: response.status },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response.status}` },
          { status: response.status }
        );
      }

      return buildApiDiscoveryResponse(
        normalizeOpenAiLikeModelsResponse(await response.json(), "oci")
      );
    }

    if (provider === "sap") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = accessToken || apiKey;
      if (!token) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "No token configured — using cached catalog",
          localWarning: "No token configured — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          {
            error:
              "No API key configured for this provider. Please add an API key in the provider settings.",
          },
          { status: 400 }
        );
      }

      const psd = asRecord(connection.providerSpecificData);
      const baseUrl = getProviderBaseUrl(psd) || SAP_DEFAULT_BASE_URL;
      const resourceGroup = getSapResourceGroup(psd);

      let response: Response;
      try {
        response = await safeOutboundFetch(buildSapModelsUrl(baseUrl), {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          method: "GET",
          headers: {
            ...buildOptionalBearerHeaders(token),
            "AI-Resource-Group": resourceGroup,
          },
        });
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error, {
          cacheWarning: "SAP models API unavailable — using cached catalog",
          localWarning: "SAP models API unavailable — using local catalog",
        });
        if (fallback) return fallback;
        throw error;
      }

      if (!response.ok) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: `Models probe failed (${response.status}) — using cached catalog`,
          localWarning: `Models probe failed (${response.status}) — using local catalog`,
          failure: { status: response.status },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response.status}` },
          { status: response.status }
        );
      }

      return buildApiDiscoveryResponse(normalizeSapModelsResponse(await response.json()));
    }

    if (provider === "claude") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;
      const disabledResponse = maybeReturnAutoFetchDisabled();
      if (disabledResponse) return disabledResponse;
      try {
        const models = await fetchClaudeDiscoveryModels({
          accessToken,
          apiKey,
          providerSpecificData: connection.providerSpecificData,
          fetchImpl: (url, init) =>
            safeOutboundFetch(url, {
              ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
              guard: getProviderOutboundGuard(),
              proxyConfig: proxy,
              ...init,
            }),
        });
        return await buildApiDiscoveryResponse(models);
      } catch (error) {
        const detail =
          error instanceof Error &&
          /^Claude model discovery failed \(HTTP \d{3}\)$/.test(error.message)
            ? ` (${error.message})`
            : "";
        const fallback = buildDiscoveryErrorFallbackResponse(error, {
          cacheWarning: `Claude API unavailable${detail} — using cached catalog`,
          localWarning: `Claude API unavailable${detail} — using local catalog`,
        });
        if (fallback) return fallback;
        throw error;
      }
    }

    if (provider === "cursor" || provider === "cursor-api") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const warnings: string[] = [];
      const machineId =
        typeof connection?.providerSpecificData === "object" &&
        connection.providerSpecificData &&
        typeof (connection.providerSpecificData as { machineId?: unknown }).machineId === "string"
          ? (connection.providerSpecificData as { machineId: string }).machineId
          : null;

      let token = "";
      try {
        // cursor-api stores a crsr_ user key that api2.cursor.sh only accepts
        // after exchange; IDE/OAuth connections already hold a session token.
        token = await resolveCursorBearerToken({ apiKey, accessToken });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        warnings.push(`no usable Cursor session token (${sanitizeErrorMessage(message)})`);
      }

      if (token) {
        try {
          const cursorProxy = await resolveProxyForConnection(connectionId, undefined, provider);
          const models = await fetchCursorAvailableModels({
            accessToken: token,
            machineId,
            fetchImpl: (url, init) =>
              safeOutboundFetch(url, {
                ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
                guard: getProviderOutboundGuard(),
                proxyConfig: cursorProxy.proxy,
                ...init,
              }),
          });
          return buildApiDiscoveryResponse(models);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          console.log("[models] Cursor AvailableModels failed:", message);
          warnings.push(`AvailableModels unavailable (${sanitizeErrorMessage(message)})`);
        }
      }

      // The host's cursor-agent login is a different account than an API-key
      // connection, so only IDE/OAuth connections may borrow its catalog.
      if (provider === "cursor") {
        // Hard Rules #15 + #17 (audit #15159 S-01): fetchCursorAgentModels() -> runCursorAgent()
        // -> spawn() at src/lib/providerModels/cursorAgent.ts:17. The `{id}` segment is a
        // CONNECTION id, so this cannot be classified by path pattern in routeGuard.ts without
        // also locking remote model discovery for every non-Cursor provider. Gate the spawn
        // itself on the trusted peer-locality header stamped by the authz pipeline from the real
        // TCP peer (never the spoofable Host header), mirroring cursorAgentImage.ts. Fail closed:
        // an absent/unrecognized locality skips the spawn and serves the cached/local catalog, or an
        // explicit 403 when neither exists — it never falls through to executing a child process.
        if (
          request.headers.get(AUTHZ_HEADER_PEER_LOCALITY) !== "loopback" ||
          isModelSyncLocalSpawnDenied(request)
        ) {
          warnings.push(
            "cursor-agent model discovery requires a local request; using cached catalog"
          );
          const localFallback = buildDiscoveryFallbackResponse({
            cacheWarning: `${warnings.join("; ")} — using cached catalog`,
            localWarning: `${warnings.join("; ")} — using local catalog`,
            // Local CLI discovery is not permitted for this request.
            failure: { code: "LOCALITY_REFUSED" },
          });
          if (localFallback) return localFallback;
          return errorResponse(403, "cursor-agent model discovery requires a local request");
        }

        try {
          const models = ensureCursorAutoCatalogEntry(await fetchCursorAgentModels());
          return buildApiDiscoveryResponse(models);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          console.log("[models] cursor-agent fetch failed:", message);
          warnings.push(`cursor-agent unavailable (${sanitizeErrorMessage(message)})`);
        }
      }

      const detail = warnings.join("; ");
      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: `${detail} — using cached catalog`,
        localWarning: `${detail} — using local catalog`,
        // Without a session token nothing was attempted; with one, the attempt
        // failed for a reason the upstream did not spell out.
        failure: token ? {} : { code: "NO_CREDENTIAL" },
      });
      if (fallback) return fallback;
      return NextResponse.json(
        { error: `Failed to fetch Cursor models: ${detail}` },
        { status: 502 }
      );
    }

    if (provider === "inner-ai") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      try {
        const { token: innerAiToken, credEmail: innerAiEmail } = parseInnerAiCredential(apiKey);

        // Decode device_id from JWT payload
        let innerAiDeviceId = "";
        try {
          const parts = innerAiToken.split(".");
          if (parts.length >= 2) {
            const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
            const payload = JSON.parse(Buffer.from(b64, "base64").toString("utf8"));
            innerAiDeviceId = String(
              payload?.device_id ??
                payload?.deviceId ??
                payload?.["device-id"] ??
                payload?.did ??
                ""
            ).trim();
          }
        } catch {
          /* ignore */
        }

        const innerAiHeaders: Record<string, string> = {
          Cookie: `token=${innerAiToken}`,
          "USER-TOKEN": innerAiToken,
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
          Origin: "https://app.innerai.com",
          Referer: "https://app.innerai.com/",
        };
        if (innerAiEmail) innerAiHeaders["USER-EMAIL"] = innerAiEmail;
        if (innerAiDeviceId) innerAiHeaders["DEVICE-ID"] = innerAiDeviceId;

        const modelsResp = await safeOutboundFetch(
          "https://platformapi.innerai.com/api/v1/ai_models",
          // The guard is an option, not a third positional argument; passing it
          // separately left this request running under the default "none".
          { headers: innerAiHeaders, guard: getProviderOutboundGuard() }
        );
        if (modelsResp.ok === false) {
          throw new Error(`Inner.ai models API returned HTTP ${modelsResp.status}`);
        }

        const modelsBody = await modelsResp.json().catch(() => null);
        const rawModels: Array<Record<string, unknown>> = Array.isArray(modelsBody?.ai_models)
          ? modelsBody.ai_models
          : Array.isArray(modelsBody)
            ? modelsBody
            : [];

        // Filter: enabled, available, text/chat category only.
        // Use ai_model_categories[].unique_identifier === "text" when available;
        // fall back to llm_model name heuristic for models without categories.
        const nonTextPattern =
          /image|video|audio|img|vid|sound|music|voice|tts|stt|track|clip|avatar|cartoon|flux|stable.diff|recraft|ideogram|leonardo|magnific|bria|seedream|luma|kling|pika|veo|wan-|heygen|did-|vidu|pixverse|sora-|gen-[0-9]|playground|gemini-fal|gamma|lyria|clothes|whisper/i;
        const textModels = rawModels.filter((m) => {
          if (m.enable === false || m.unavailable_api) return false;
          if (typeof m.llm_model !== "string") return false;
          const cats = Array.isArray(m.ai_model_categories) ? m.ai_model_categories : null;
          if (cats && cats.length > 0) {
            return cats.some(
              (c: Record<string, unknown>) =>
                String(c.unique_identifier ?? c.name ?? "").toLowerCase() === "text"
            );
          }
          // No categories field — fall back to name heuristic
          return !nonTextPattern.test(m.llm_model as string);
        });

        const models = textModels.map((m) => ({
          id: String(m.llm_model),
          name: String(m.name || m.llm_model),
        }));

        return buildApiDiscoveryResponse(models);
      } catch (err) {
        const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: `Inner.ai models unavailable (${message}) — using cached catalog`,
          localWarning: `Inner.ai models unavailable (${message}) — using local catalog`,
          failure: toDiscoveryFailure(err),
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch Inner.ai models: ${message}` },
          { status: 502 }
        );
      }
    }

    if (provider === "glm" || provider === "glm-cn" || provider === "glmt") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const token = apiKey || accessToken;
      const glmProviderSpecificData = {
        ...asRecord(connection.providerSpecificData),
        ...(provider === "glm-cn" ? { apiRegion: "china" } : {}),
      };
      const discoveredTargets = [
        {
          transport: "openai" as const,
          url: buildGlmModelsUrl(glmProviderSpecificData, "openai"),
        },
        {
          transport: "anthropic" as const,
          url: buildGlmModelsUrl(glmProviderSpecificData, "anthropic"),
        },
      ];
      const discoveryTargets = discoveredTargets.filter(
        (target, index, all) => all.findIndex((other) => other.url === target.url) === index
      );

      let response: Response | null = null;
      try {
        for (const target of discoveryTargets) {
          response = await safeOutboundFetch(target.url, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: proxy,
            method: "GET",
            headers:
              target.transport === "openai"
                ? token
                  ? buildGlmCodingHeaders(token, false)
                  : { "Content-Type": "application/json", Accept: "application/json" }
                : {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    ...(token ? { "x-api-key": token } : {}),
                    "anthropic-version": "2023-06-01",
                  },
          });
          if (response.ok) break;
          if (response.status === 401 || response.status === 403) break;
        }
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error);
        if (fallback) return fallback;
        throw error;
      }

      if (!response?.ok) {
        if (response?.status === 401 || response?.status === 403) {
          return NextResponse.json(
            { error: `Failed to fetch models: ${response.status}` },
            { status: response.status }
          );
        }
        const fallback = buildDiscoveryFallbackResponse({
          failure: response?.status ? { status: response.status } : {},
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response?.status || 502}` },
          { status: response?.status || 502 }
        );
      }

      const data = await response.json();
      const models = data.data || data.models || [];

      return buildApiDiscoveryResponse(models);
    }

    if (provider === "antigravity" || provider === "agy") {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const staticModels = getStaticModelsForProvider(provider) || [];

      if (!accessToken) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "OAuth token unavailable — using cached catalog",
          localWarning: "OAuth token unavailable — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: staticModels,
          source: "local_catalog",
          warning: "OAuth token unavailable — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
      }

      const antigravityDiscovery = await fetchAntigravityDiscoveryModelsCached(
        accessToken,
        connectionId,
        proxy,
        connection.providerSpecificData,
        provider
      );
      if (antigravityDiscovery.models.length > 0) {
        return buildApiDiscoveryResponse(antigravityDiscovery.models);
      }

      const fallback = buildDiscoveryFallbackResponse({
        failure: antigravityDiscovery.failure,
      });
      if (fallback) return fallback;

      return buildResponse({
        provider,
        connectionId,
        models: staticModels,
        source: "local_catalog",
        ...(usesCuratedModelsOnly ? {} : { warning: "API unavailable — using local catalog" }),
        ...(antigravityDiscovery.failure ? { failure: antigravityDiscovery.failure } : {}),
      });
    }

    if (provider === "github") {
      // #3120/#3121 — GitHub Copilot's catalog is per-account and dynamic. The
      // registry static list never refreshes and advertises non-entitled models
      // (e.g. gemini previews) that fail upstream when tested. Discover the live
      // catalog from api.githubcopilot.com/models with the Copilot bearer +
      // Copilot chat headers; fall back to the static registry catalog when the
      // live fetch is unavailable (offline/unauthed/error) so import never breaks.
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const psd = asRecord(connection.providerSpecificData);
      // Catalog discovery must present the RAW GitHub OAuth token (gho_...), not
      // the exchanged short-lived Copilot token. The full entitled model catalog
      // (incl. grok-4.x and mai-code) is only unlocked when the
      // `copilot-integration-id: copilot-developer-cli` header rides on a raw
      // GitHub Bearer; the exchanged copilot_internal/v2/token bearer is minted
      // WITHOUT the developer-cli identity and unlocks only the narrower default
      // set, so grok/mai silently vanish. api.githubcopilot.com accepts the raw
      // token directly as Bearer. (Chat/inference in the executor may still use
      // the exchanged token; only DISCOVERY needs the raw token.) This mirrors the
      // Copilot CLI + Hermes "de-gate model discovery" fix. Exchanged token stays
      // as a fallback for connections that only captured that.
      const copilotToken = resolveCopilotDiscoveryToken({
        accessToken,
        copilotToken: psd.copilotToken,
      });

      const discovery = await fetchGitHubCopilotModels({
        token: copilotToken,
        fetchImpl: (url, init) =>
          safeOutboundFetch(url as string, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: proxy,
            ...(init as Record<string, unknown>),
          }),
        fallbackModels: toLocalCatalogModels(),
      });

      if (discovery.source === "api") {
        return buildApiDiscoveryResponse(discovery.models);
      }

      // Live discovery unavailable — preserve cached/static catalog behavior.
      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: "Copilot models API unavailable — using cached catalog",
        localWarning: "Copilot models API unavailable — using local catalog",
        // One reason: the safe diagnostics stay published as `discoveryFailure`,
        // and the closed-vocabulary cause is derived from them.
        ...(discovery.failure
          ? {
              failure: fromCopilotDiscoveryFailure(discovery.failure),
              extraPayload: { discoveryFailure: discovery.failure },
            }
          : {}),
      });
      if (fallback) return fallback;
      return buildResponse({
        provider,
        connectionId,
        models: discovery.models,
        source: "local_catalog",
        warning: "Copilot models API unavailable — using local catalog",
        ...(discovery.failure
          ? {
              failure: fromCopilotDiscoveryFailure(discovery.failure),
              discoveryFailure: discovery.failure,
            }
          : {}),
      });
    }

    if (provider === "ghe-copilot") {
      // GHE Copilot exposes a per-enterprise chat model catalog at
      // <copilotApiUrl>/models (endpoints.api from the token endpoint) — NOT the
      // proxy host, which only serves NES/autocomplete models. The IDs are
      // enterprise-specific (no static allowlist applies), so discover them live
      // from copilotApiUrl with the Copilot bearer token.
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      const psd = asRecord(connection.providerSpecificData);
      const copilotToken = resolveCopilotDiscoveryToken({
        accessToken,
        copilotToken: psd.copilotToken,
      });
      // endpoints.api serves the real chat model catalog; endpoints.proxy only
      // has NES/autocomplete models. Prefer the api host, fall back to proxy for
      // legacy connections that predate copilotApiUrl capture.
      const copilotApiUrl =
        toNonEmptyString(psd.copilotApiUrl) || toNonEmptyString(psd.copilotProxyUrl) || null;

      const gheDiscovery = await fetchGheCopilotModels({
        apiUrl: copilotApiUrl,
        token: copilotToken,
        fetchImpl: (url, init) => fetch(url as string, init as RequestInit),
      });

      if (gheDiscovery.models.length > 0) {
        return buildApiDiscoveryResponse(gheDiscovery.models);
      }

      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: "GHE Copilot models API unavailable — using cached catalog",
        localWarning: "GHE Copilot models API unavailable — using local catalog",
        failure: gheDiscovery.failure,
      });
      if (fallback) return fallback;
      return buildResponse({
        provider,
        connectionId,
        models: [],
        source: "local_catalog",
        warning: "GHE Copilot models API unavailable — using local catalog",
        ...(gheDiscovery.failure ? { failure: gheDiscovery.failure } : {}),
      });
    }

    if (provider === "kiro") {
      // Kiro's catalog is per-account / per-tier (free vs Pro vs Power) and, for
      // IAM Identity Center orgs, an admin-curated approved list. The static
      // registry catalog can't reflect that. Discover the live list from the
      // CodeWhisperer ListAvailableModels API with the stored OAuth token
      // (works for Builder ID / social AND IAM Identity Center accounts); fall
      // back to the static registry catalog when the token is missing/expired or
      // the upstream is unavailable so import never breaks.
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      if (!accessToken) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "OAuth token unavailable — using cached catalog",
          localWarning: "OAuth token unavailable — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return buildResponse({
          provider,
          connectionId,
          models: toLocalCatalogModels(),
          source: "local_catalog",
          warning: "OAuth token unavailable — using local catalog",
          failure: { code: "NO_CREDENTIAL" },
        });
      }

      // Kiro filters the catalog by egress region, like inference. Resolve the proxy the
      // same way inference does (connection → provider → global), so the list matches the
      // models this connection can call. The provider-level `proxy` above skips a proxy set
      // on the connection itself.
      const kiroProxy = await resolveProxyForConnection(connectionId, undefined, provider);
      const discovery = await fetchKiroAvailableModels({
        accessToken,
        connectionId,
        // An explicit refresh (the model sync, the reactive resync) reads Kiro, not the cache.
        forceRefresh: refresh,
        // One cached catalog per egress: toggling the proxy must not serve the other list.
        egressKey: JSON.stringify(kiroProxy.proxy ?? null),
        providerSpecificData: connection.providerSpecificData,
        fetchImpl: (url, init) =>
          safeOutboundFetch(url as string, {
            ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
            guard: getProviderOutboundGuard(),
            proxyConfig: kiroProxy.proxy,
            ...(init as Record<string, unknown>),
          }),
        fallbackModels: toLocalCatalogModels(),
      });

      if (discovery.source === "api" && discovery.models.length > 0) {
        return buildApiDiscoveryResponse(discovery.models);
      }

      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: "Kiro models API unavailable — using cached catalog",
        localWarning: "Kiro models API unavailable — using local catalog",
        failure: discovery.failure,
      });
      if (fallback) return fallback;
      return buildResponse({
        provider,
        connectionId,
        models: discovery.models,
        source: "local_catalog",
        warning: "Kiro models API unavailable — using local catalog",
        ...(discovery.failure ? { failure: discovery.failure } : {}),
      });
    }

    const vertexResponse = await maybeHandleVertexModelDiscovery({
      provider,
      connectionId,
      connection,
      apiKey,
      accessToken,
      proxy,
      cachedDiscoveryModels,
      maybeReturnCachedDiscovery,
      maybeReturnAutoFetchDisabled,
      buildDiscoveryFallbackResponse,
      buildDiscoveryErrorFallbackResponse,
      buildResponse,
      buildApiDiscoveryResponse,
    });
    if (vertexResponse) return vertexResponse;

    if (isAnthropicCompatibleProvider(provider)) {
      // CC providers never support models listing — this check must precede
      // the cached-discovery / auto-fetch fallbacks, which would otherwise
      // return a misleading 200 "no models" for a CC node (#10828 ordering).
      if (isClaudeCodeCompatibleProvider(provider)) {
        return NextResponse.json(
          { error: `Provider ${provider} does not support models listing` },
          { status: 400 }
        );
      }

      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;

      const autoFetchDisabledResponse = maybeReturnAutoFetchDisabled();
      if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

      let baseUrl = getProviderBaseUrl(connection.providerSpecificData);
      if (!baseUrl) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Base URL unavailable — using cached catalog",
          localWarning: "Base URL unavailable — using local catalog",
          failure: { code: "NO_ENDPOINT" },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: "No base URL configured for Anthropic compatible provider" },
          { status: 400 }
        );
      }

      baseUrl = baseUrl.replace(/\/$/, "");
      if (baseUrl.endsWith("/messages")) {
        baseUrl = baseUrl.slice(0, -9);
      }

      // Use modelsPath from provider node if available, otherwise default to /models
      const psd = asRecord(connection.providerSpecificData);
      const modelsPath = getConfiguredModelsPath(psd) || "/models";
      const url = `${baseUrl}${modelsPath}`;
      const token = accessToken || apiKey;
      let response: Response;
      try {
        response = await safeOutboundFetch(url, {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          method: "GET",
          headers: applyConnectionCustomHeaders(
            {
              "Content-Type": "application/json",
              ...(apiKey ? { "x-api-key": apiKey } : {}),
              "anthropic-version": "2023-06-01",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            psd
          ),
        });
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error);
        if (fallback) return fallback;
        throw error;
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.log("Error fetching models from provider", { provider, errorText });
        const fallback = buildDiscoveryFallbackResponse({
          failure: { status: response.status },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response.status}` },
          { status: response.status }
        );
      }

      const data = await response.json();
      const models = data.data || data.models || [];

      return buildApiDiscoveryResponse(models);
    }

    // Zed Hosted needs a two-step auth the generic discovery path cannot express:
    // `cloud.zed.dev/models` rejects the account access token and requires an LLM
    // token minted by POST /client/llm_tokens (authorized with Zed's own
    // `<userId> <accessToken>` scheme). The registry `modelsUrl` otherwise falls
    // through to deriveConfigFromRegistryModelsUrl(), which hardcodes
    // `Bearer <token>` and always 401s with "Invalid Authorization header".
    // ProviderModelsConfigEntry.buildHeaders is synchronous, so the token
    // exchange cannot be expressed there — hence a dedicated branch that reuses
    // the executor's own resolveZedModels().
    if (provider === "zed-hosted") {
      const zedToken = accessToken || apiKey;
      if (!zedToken) {
        const fallback = buildDiscoveryFallbackResponse({
          failure: { code: "NO_CREDENTIAL" },
        });
        if (fallback) return fallback;
        return NextResponse.json({ error: "Zed connection has no access token" }, { status: 400 });
      }
      let providerSpecificData: Record<string, unknown> = {};
      const rawPsd = (connection as { providerSpecificData?: unknown }).providerSpecificData;
      if (typeof rawPsd === "string") {
        try {
          providerSpecificData = JSON.parse(rawPsd) as Record<string, unknown>;
        } catch {
          providerSpecificData = {};
        }
      } else if (rawPsd && typeof rawPsd === "object") {
        providerSpecificData = rawPsd as Record<string, unknown>;
      }

      try {
        const catalog = await resolveZedModels({
          accessToken: zedToken,
          providerSpecificData,
        } as Parameters<typeof resolveZedModels>[0]);
        const zedModels = (catalog?.models ?? []).map((model) => ({
          id: model.id,
          name: model.name,
          context_length: model.contextLength,
          max_output_tokens: model.maxOutputTokens,
          supports_tools: model.supportsTools,
          supports_images: model.supportsImages,
        }));
        return buildApiDiscoveryResponse(zedModels);
      } catch (error) {
        console.log("Error fetching models from provider", {
          provider,
          errorText: error instanceof Error ? error.message : String(error),
        });
        const fallback = buildDiscoveryFallbackResponse({
          failure: toDiscoveryFailure(error),
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${sanitizeErrorMessage(error)}` },
          { status: 502 }
        );
      }
    }

    const xaiOauthLiveConfig = provider === "xai-oauth" ? getXaiOauthLiveModelsConfig() : undefined;
    if (isTokenPlanCatalogProvider(provider, connection.providerSpecificData)) {
      const cachedResponse = maybeReturnCachedDiscovery();
      if (cachedResponse) return cachedResponse;
      const disabledResponse = maybeReturnAutoFetchDisabled();
      if (disabledResponse) return disabledResponse;

      let liveModels: Array<{ id: string; name: string }>;
      let catalogScope: "connection" | "product";
      try {
        const catalogRequest = buildTokenPlanCatalogRequest(
          provider,
          connection.providerSpecificData,
          apiKey
        );
        catalogScope = catalogRequest.scope;
        const response = await safeOutboundFetch(catalogRequest.url, {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          ...catalogRequest.init,
          guard: "public-only",
          allowRedirect: false,
          proxyConfig: proxy,
        });
        if (!response.ok) {
          throw Object.assign(new Error("Token Plan catalog request failed"), {
            status: response.status,
          });
        }
        liveModels = parseTokenPlanCatalog(await response.json(), catalogScope);
      } catch (error) {
        const fallback = buildDiscoveryFallbackResponse({
          cacheWarning: "Token Plan live catalog unavailable — using cached catalog",
          localWarning: "Token Plan live catalog unavailable — using local catalog",
          failure: toDiscoveryFailure(error),
        });
        if (fallback) return fallback;
        return errorResponse(502, "Token Plan live catalog unavailable. Please try again later.");
      }
      return buildApiDiscoveryResponse(liveModels, undefined, {
        catalogMode: "live_token_plan_catalog",
        catalogScope,
      });
    }

    const config =
      xaiOauthLiveConfig ??
      (provider in PROVIDER_MODELS_CONFIG
        ? PROVIDER_MODELS_CONFIG[provider as keyof typeof PROVIDER_MODELS_CONFIG]
        : deriveConfigFromRegistryModelsUrl(provider));
    if (provider === "codex") {
      const staticCodexCatalog = mergeLocalCatalogModels(
        getModelsByProviderId("codex") || [],
        getStaticModelsForProvider("codex") || []
      );
      const reconcileCodexCatalog = createCodexCatalogReconciler(
        staticCodexCatalog,
        codexDiscoveryMode,
        connection.providerSpecificData
      );
      const cachedAstra = cachedDiscoveryModels.some((model) => isAstraSlug(model.id));
      const staleAstra =
        cachedAstra &&
        !isSyncedAtFresh(
          typeof connection.syncedModelsAt === "string" ? connection.syncedModelsAt : null
        );
      const currentCache = staleAstra
        ? cachedDiscoveryModels.filter((model) => !isAstraSlug(model.id))
        : cachedDiscoveryModels;
      // Only the retired ids leave, from the rows stored now: discovery waits for the upstream, and
      // a refresh that stored a newer catalog in that time must keep it. Stale Astra evidence is
      // hidden from the answer, not retired, so the cleanup does not look at it.
      const dropRetiredStoredModels = async (catalog: ReturnType<typeof reconcileCodexCatalog>) => {
        const retained = new Set(
          selectRetainedCodexModels(currentCache, catalog).map((model) => model.id)
        );
        const retiredIds = currentCache.map((model) => model.id).filter((id) => !retained.has(id));
        if (retiredIds.length === 0) return;
        await runWithCodexConnectionFence(codexFence, () =>
          removeSyncedAvailableModelsForConnection(provider, connectionId, retiredIds)
        );
      };

      if (!refresh && cachedDiscoveryModels.length > 0) {
        const catalog = reconcileCodexCatalog(currentCache);
        await dropRetiredStoredModels(catalog);
        return buildResponse({
          provider,
          connectionId,
          models: catalog.activeModels,
          source: "cache",
          warning: catalog.warning,
          discovery: {
            mode: codexDiscoveryMode,
            ...(staleAstra ? { astra: { reason: "stale-discovery" } } : {}),
          },
          ...(includeCandidates ? { candidateModels: catalog.candidateModels } : {}),
          // The catalog is the provider's own; the client version filtered it.
          failure: { code: "CLIENT_TOO_OLD" },
        });
      }

      if (!refresh && !autoFetchModels) {
        return buildResponse({
          provider,
          connectionId,
          ...buildCodexLocalFallbackCatalog(staticCodexCatalog, includeCandidates),
          source: "local_catalog",
          // The operator turned the discovery off: the local catalog is the
          // expected source here, so this is not a degraded discovery.
          intentional: true,
          warning: "Auto-fetch disabled — using local catalog",
        });
      }

      const liveDiscovery = await fetchCodexDiscoveryModels({
        accessToken: accessToken || null,
        providerSpecificData: connection.providerSpecificData,
        fetchImpl: createCodexDiscoveryFetch(proxy, getProviderOutboundGuard()),
      });
      const githubCatalogDiscovery = await fetchCodexGithubCatalogModels({
        fetchImpl: createCodexDiscoveryFetch(proxy, "public-only"),
      });
      if (codexFence && !isCodexConnectionFenceCurrent(codexFence)) {
        return errorResponse(
          409,
          "Codex connection changed during model discovery; retry with current credentials."
        );
      }
      const liveModels = liveDiscovery.models;
      const githubCatalogModels = githubCatalogDiscovery.models;
      if (liveModels && liveModels.length > 0) {
        const enrichedLiveModels =
          githubCatalogModels && githubCatalogModels.length > 0
            ? enrichCodexModelsFromGithubCatalog(liveModels, githubCatalogModels)
            : liveModels;
        const liveCatalog = reconcileCodexCatalog(enrichedLiveModels);
        const clientVersionSource = getCodexClientVersionSource();
        // #16714: a degraded (refresh-failed) discovery must not shrink the stored catalog.
        const keepStored = shouldKeepStoredCodexCatalog(
          clientVersionSource,
          liveCatalog.activeModels,
          cachedDiscoveryModels
        );
        // Preserve the degraded catalog guard for other models. A fresh answer for
        // Astra invalidates any older capability snapshot, even on version lookup failure.
        const offered = liveCatalog.activeModels.find((model) => model.id === GPT_6_3_ASTRA);
        const preserved = keepStored
          ? [
              ...cachedDiscoveryModels.filter((model) => !isAstraSlug(model.id)),
              ...liveCatalog.activeModels.filter((model) => isAstraSlug(model.id)),
            ]
          : liveCatalog.activeModels;
        const catalog = keepStored ? reconcileCodexCatalog(preserved) : liveCatalog;
        if (keepStored)
          catalog.candidateModels.push(
            ...liveCatalog.candidateModels.filter((model) => isAstraSlug(model.id))
          );
        const retired = keepStored
          ? []
          : codexRetirementSuggestions(
              cachedDiscoveryModels,
              catalog.activeModels,
              liveModels,
              connection.providerSpecificData,
              connection.defaultModel
            );
        const reason =
          liveCatalog.candidateModels.find((model) => model.id === GPT_6_3_ASTRA)
            ?.compatibilityReason ??
          (!offered && cachedAstra
            ? "missing-model"
            : !offered && githubCatalogModels.some((model) => model.id === GPT_6_3_ASTRA)
              ? "rollout-unconfirmed"
              : undefined);
        const astraAnswered =
          cachedAstra || liveCatalog.activeModels.some((model) => isAstraSlug(model.id));
        if (keepStored && !astraAnswered) {
          await dropRetiredStoredModels(catalog);
        } else {
          await runWithCodexConnectionFence(codexFence, () =>
            persistDiscoveredModels(
              provider,
              connectionId,
              selectRetainedCodexModels(preserved, catalog)
            )
          );
        }
        return buildResponse({
          provider,
          connectionId,
          models: catalog.activeModels,
          source: "api",
          warning:
            [
              catalog.warning,
              ...retired.map(
                ({ prior, replacement }) =>
                  prior +
                  " is no longer listed for this account." +
                  (replacement ? " You can select " + replacement + "." : "")
              ),
            ]
              .filter(Boolean)
              .join(" ") || undefined,
          discovery: {
            mode: codexDiscoveryMode,
            ...(retired.length ? { retired } : {}),
            ...(reason ? { astra: { reason } } : {}),
            // Model-sync must not import this answer: `models` omits the version-gated stored rows.
            ...(keepStored ? { storedCatalogKept: true } : {}),
            clientVersion: {
              version: getCodexClientVersion(),
              source: clientVersionSource,
              ...(clientVersionSource === "fallback"
                ? {
                    degraded:
                      "the last version refresh failed, so models gated behind a newer client may be missing",
                  }
                : {}),
            },
          },
          ...(includeCandidates ? { candidateModels: catalog.candidateModels } : {}),
        });
      }

      // The fallback catalog stands in for the live one: the live failure is the
      // reason, and the public catalog failure is the fallback reason.
      const codexFallbackFailure = liveDiscovery.failure ?? githubCatalogDiscovery.failure;
      // One fallback chain covers both an empty catalog and a failed call:
      // cached account view, then the public manifest, then the local catalog.
      // An empty answer may be transient, so it never clears the cached catalog;
      // the warning says which situation it was and which fallback answered.
      // The live helper tells them apart: a recognised empty list carries
      // EMPTY_CATALOG, every other failure carries another (or no) code.
      const liveEmpty = liveModels.length === 0 && liveDiscovery.failure?.code === "EMPTY_CATALOG";
      const liveFailed = liveModels.length === 0 && !liveEmpty;
      const hasGithubCatalog = Boolean(githubCatalogModels && githubCatalogModels.length > 0);
      const fallbackSource: "github_catalog" | "cache" | "local_catalog" =
        cachedDiscoveryModels.length > 0
          ? "cache"
          : hasGithubCatalog
            ? "github_catalog"
            : "local_catalog";
      const liveFailureWarning: Record<typeof fallbackSource, string> = {
        cache: "Codex live catalog unavailable — using cached catalog",
        github_catalog: "Codex live catalog unavailable — using GitHub model catalog",
        local_catalog: "Codex live and GitHub catalogs unavailable — using local catalog",
      };
      // An empty catalog still falls back, and still says so: model-sync's
      // isDegraded* gates key off `source` plus a non-empty `warning`, so a
      // silent fallback would let the public manifest persist as the account's
      // synced catalog (spec 3.7). The wording separates two situations that
      // used to share one string: "upstream did not answer" versus "upstream
      // answered with nothing to discover".
      const emptyCatalogWarning: Record<typeof fallbackSource, string> = {
        cache: "Codex returned no models — using the cached catalog",
        github_catalog: "Codex returned no models — using the public catalog",
        local_catalog: "Codex returned no models — using the local catalog",
      };
      const fallbackWarning = liveFailed
        ? liveFailureWarning[fallbackSource]
        : liveEmpty
          ? emptyCatalogWarning[fallbackSource]
          : undefined;

      if (fallbackSource === "cache") {
        const catalog = reconcileCodexCatalog(currentCache, "live", fallbackWarning);
        await dropRetiredStoredModels(catalog);
        return buildResponse({
          provider,
          connectionId,
          models: catalog.activeModels,
          source: "cache",
          warning: catalog.warning,
          ...(staleAstra ? { discovery: { astra: { reason: "stale-discovery" } } } : {}),
          ...(codexFallbackFailure ? { failure: codexFallbackFailure } : {}),
        });
      }

      if (fallbackSource === "github_catalog" && githubCatalogModels) {
        const catalog = reconcileCodexCatalog(githubCatalogModels, "github", fallbackWarning);
        return buildResponse({
          provider,
          connectionId,
          models: catalog.activeModels,
          source: "github_catalog",
          warning: catalog.warning,
          discovery: { mode: codexDiscoveryMode },
          ...(includeCandidates ? { candidateModels: catalog.candidateModels } : {}),
          ...(codexFallbackFailure ? { failure: codexFallbackFailure } : {}),
        });
      }

      return buildResponse({
        provider,
        connectionId,
        ...buildCodexLocalFallbackCatalog(staticCodexCatalog, includeCandidates),
        source: "local_catalog",
        intentional: true,
        warning: fallbackWarning,
      });
    }

    const localCatalog = mergeLocalCatalogModels(registryCatalogModels, specialtyCatalogModels);
    // Providers with no discovery config (web-cookie providers such as gemini-web or
    // claude-web) have no upstream model list: the registry is their only source of
    // NEW models. Returning just the previously synced list made a sync re-import
    // that same list forever, so models added to the registry later never reached
    // the connection's catalog. Put the current registry first and keep any synced
    // extras behind it.
    const noDiscoveryCatalog =
      !config && providerSyncedModels
        ? mergeLocalCatalogModels(
            (getModelsByProviderId(provider) || []).map((model) =>
              toDiscoveryCatalogModel(model, provider)
            ),
            providerSyncedModels
          )
        : null;
    if (!config && (noDiscoveryCatalog?.length || localCatalog.length > 0)) {
      return buildResponse({
        provider,
        connectionId,
        models: noDiscoveryCatalog?.length ? noDiscoveryCatalog : toLocalCatalogModels(),
        source: "local_catalog",
        // #5460/#5465 — providers with no discovery config (embedding/rerank/
        // web-cookie providers like voyage-ai, jina-ai, t3-web) are
        // intentionally local-catalog-only; model-sync imports rather than 502s.
        // `google-ai-ultra-hermes` also has no list endpoint, but its catalog IS the
        // import: reporting it as "no listing" told the dialog nothing landed.
        ...(provider === "google-ai-ultra-hermes" ? {} : { intentional: true }),
        warning: "Model discovery is not configured for this provider — using local catalog",
      });
    }
    if (!config) {
      return NextResponse.json(
        { error: `Provider ${provider} does not support models listing` },
        { status: 400 }
      );
    }

    const cachedOrDisabledResponse = maybeReturnCachedDiscovery() || maybeReturnAutoFetchDisabled();
    if (cachedOrDisabledResponse) return cachedOrDisabledResponse;

    // Get auth token
    const token = accessToken || apiKey;
    if (!token) {
      const fallback = buildDiscoveryFallbackResponse({
        cacheWarning: "No token configured — using cached catalog",
        localWarning: "No token configured — using local catalog",
        failure: { code: "NO_CREDENTIAL" },
      });
      if (fallback) return fallback;
      return NextResponse.json(
        {
          error:
            "No API key configured for this provider. Please add an API key in the provider settings.",
        },
        { status: 400 }
      );
    }

    if (provider === "cline") {
      const clineDiscovery = await resolveClineModels((input, init) =>
        safeOutboundFetch(String(input), {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsPagination,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          ...init,
        })
      );
      return clineDiscovery.failure
        ? buildDiscoveryFallbackResponse({ failure: clineDiscovery.failure }) ||
            errorResponse(502, "Cline catalog unavailable")
        : buildApiDiscoveryResponse(clineDiscovery.models);
    }

    // Build request URL
    let url = config.url;
    if (
      provider === "alibaba" ||
      provider === "alibaba-cn" ||
      provider === "qwen-cloud" ||
      provider === "qwen-cloud-token-plan"
    ) {
      url = resolveAlibabaProviderModelsUrl(
        provider,
        connection.providerSpecificData,
        config.url.replace(/\/models\/?$/, "")
      );
    }
    // VibeProxy: honor a user-configured custom base URL for the built-in
    // `openai` provider (e.g. an OpenAI-compatible gateway / proxy). Without
    // this, model discovery always hit the hardcoded api.openai.com and ignored
    // the configured endpoint — returning the wrong catalog (or failing auth)
    // for gateway users, and preventing instant access to gateway-served models.
    // Falls back to config.url (api.openai.com) when no custom base URL is set.
    if (provider === "openai") {
      const customBaseUrl = getProviderBaseUrl(connection.providerSpecificData);
      if (customBaseUrl) {
        let base = customBaseUrl.replace(/\/$/, "");
        if (base.endsWith("/chat/completions")) {
          base = base.slice(0, -"/chat/completions".length);
        } else if (base.endsWith("/completions")) {
          base = base.slice(0, -"/completions".length);
        }
        // Strip a trailing /v1 unconditionally (same #5899 double-prefix guard as the
        // discovery path above): a customBaseUrl like ".../v1/chat/completions" would
        // otherwise leave base as ".../v1" and produce ".../v1/v1/models" below.
        if (base.endsWith("/v1") && !base.endsWith("://v1")) {
          base = base.slice(0, -"/v1".length);
        }
        url = `${base}/v1/models`;
      }
    }
    // OpenRouter is pinned by PROVIDER_MODELS_CONFIG to the *global* catalog
    // (https://openrouter.ai/api/v1/models), so it never consulted the
    // per-connection base-URL override. A connection pointed at a different
    // OpenRouter region — e.g. the EU in-region endpoint
    // (https://eu.openrouter.ai/api/v1) — therefore kept importing the global
    // catalog and advertised models that endpoint cannot serve. Those ids then
    // 404 at inference time even though the per-connection model list, and the
    // auto-sync that maintains it, look healthy. Mirrors the `openai` override
    // handling above (#5899). addModelsSuffix() reuses the shared normalization:
    // it drops a trailing chat/responses/messages path, appends /models, and
    // leaves an already-/models URL untouched.
    if (provider === "openrouter" || provider === "kimi" || provider === "moonshot") {
      const customBaseUrl = getProviderBaseUrl(connection.providerSpecificData);
      if (customBaseUrl) {
        url = addModelsSuffix(customBaseUrl) || url;
      }
    }
    if (provider === "cloudflare-ai") {
      const pData = asRecord(connection.providerSpecificData);
      const accountId =
        (typeof pData.accountId === "string" && pData.accountId) ||
        process.env.CLOUDFLARE_ACCOUNT_ID;
      if (!accountId) {
        return NextResponse.json(
          { error: "Cloudflare Workers AI requires an Account ID in provider settings." },
          { status: 400 }
        );
      }
      url = url.replace("{accountId}", accountId);
    }
    const paginationBaseUrl = url;
    if (config.authQuery) {
      url += `${url.includes("?") ? "&" : "?"}${config.authQuery}=${token}`;
    }

    // Build headers
    const headerContext = { ...connection, accessToken, apiKey };
    const headers = assembleProviderModelsHeaders(config, token, headerContext);

    // Make request (with pagination for providers that use nextPageToken, e.g. Gemini)
    const fetchOptions: any = {
      method: config.method,
      headers,
    };

    if (config.body && config.method === "POST") {
      fetchOptions.body = JSON.stringify(config.body);
    }

    const reconciliation = config.reconcilesUpstreamRows
      ? createDiscoveryReconciliation(includeExcludedModelIds && !excludeHidden)
      : null;
    let allModels: any[] = [];
    // A remaining URL means an advertised page was not fetched.
    let pageUrl: string | null = url;
    let pageCount = 0;
    const MAX_PAGES = 20; // Safety limit
    const seenTokens = new Set<string>();
    const seenPageUrls = new Set<string>([url]);

    while (pageUrl && pageCount < MAX_PAGES) {
      pageCount++;
      let response: Response;
      try {
        response = await safeOutboundFetch(pageUrl, {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsPagination,
          guard: getProviderOutboundGuard(),
          proxyConfig: proxy,
          // Ollama Cloud /v1/models returns 301 redirects (#1381)
          ...(provider === "ollama-cloud" ? { allowRedirect: true } : {}),
          ...fetchOptions,
        });
      } catch (error) {
        const fallback = buildDiscoveryErrorFallbackResponse(error);
        if (fallback) return fallback;
        throw error;
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.log("Error fetching models from provider", { provider, errorText });
        const fallback = buildDiscoveryFallbackResponse({
          failure: { status: response.status },
        });
        if (fallback) return fallback;
        return NextResponse.json(
          { error: `Failed to fetch models: ${response.status}` },
          { status: response.status }
        );
      }

      const data = await response.json();
      let pageModels = config.parseResponse(data, reconciliation ?? undefined);
      if (getProviderConnectionFamilyIds("alibaba").includes(provider)) {
        const { parseAlibabaModelStudioModelsForConnection } =
          await import("./discovery/providerModelsConfig.ts");
        pageModels = parseAlibabaModelStudioModelsForConnection(
          data,
          connection.providerSpecificData as Record<string, unknown> | null | undefined
        );
      }
      allModels = allModels.concat(pageModels);

      if (config.nextPageUrl) {
        const nextUrl = config.nextPageUrl(data, pageUrl);
        pageUrl = nextUrl;
        if (!nextUrl || seenPageUrls.has(nextUrl)) break;
        seenPageUrls.add(nextUrl);
        continue;
      }

      const nextPageToken = data.nextPageToken;
      if (!nextPageToken) {
        pageUrl = null;
        break;
      }
      if (seenTokens.has(nextPageToken)) {
        console.warn(`[models] ${provider}: duplicate nextPageToken detected, stopping pagination`);
        break;
      }
      seenTokens.add(nextPageToken);
      pageUrl = `${paginationBaseUrl}${paginationBaseUrl.includes("?") ? "&" : "?"}pageToken=${encodeURIComponent(nextPageToken)}`;
      if (config.authQuery) {
        pageUrl += `&${config.authQuery}=${token}`;
      }
    }

    if (config.nextPageUrl && pageCount > 1) {
      // Page-numbered listings can shift while being walked; keep the first row per id.
      const seenIds = new Set<unknown>();
      allModels = allModels.filter((model) => {
        if (seenIds.has(model?.id)) return false;
        seenIds.add(model?.id);
        return true;
      });
    }

    if (pageCount > 1) {
      console.log(
        `[models] ${provider}: fetched ${allModels.length} models across ${pageCount} pages`
      );
    }
    if (provider === "ollama-cloud") {
      // #22994: /api/tags carries no window; /api/show does (<arch>.context_length).
      const showBase = paginationBaseUrl.replace(/\/api\/tags(?:\?.*)?$/, "");
      allModels = await enrichOllamaModels(allModels, showBase, proxy, token, "cloud");
    }

    if (getProviderConnectionFamilyIds("alibaba").includes(provider)) {
      const { shouldUseLiveAlibabaFreeModelDiscovery } =
        await import("@omniroute/open-sse/services/alibabaFreeTier.ts");
      const { scheduleAlibabaFreeTierProbeRefresh } =
        await import("@omniroute/open-sse/services/alibabaFreeTierDiscovery.ts");
      const { scheduleAlibabaFreeTierQuotaRefresh, hasAlibabaConsoleFreeTierAuth } =
        await import("@omniroute/open-sse/services/alibabaFreeTierQuotaFetcher.ts");
      const { resolveAlibabaProviderBaseUrl } =
        await import("@/shared/constants/alibabaProviderRegions.ts");
      const providerSpecificData = connection.providerSpecificData as Record<
        string,
        unknown
      > | null;
      if (shouldUseLiveAlibabaFreeModelDiscovery(providerSpecificData)) {
        if (hasAlibabaConsoleFreeTierAuth(providerSpecificData)) {
          scheduleAlibabaFreeTierQuotaRefresh(provider, {
            id: connectionId,
            providerSpecificData,
          });
        } else {
          const baseUrl = resolveAlibabaProviderBaseUrl(
            provider,
            providerSpecificData,
            paginationBaseUrl.replace(/\/models$/, "")
          );
          scheduleAlibabaFreeTierProbeRefresh(
            provider,
            {
              id: connectionId,
              apiKey: token,
              providerSpecificData,
            },
            allModels,
            `${baseUrl.replace(/\/$/, "")}/chat/completions`
          );
        }
      }
    }

    return buildApiDiscoveryResponse(allModels, undefined, {}, reconciliation, !pageUrl);
  } catch (error) {
    if (error instanceof StaleCodexOperationError) {
      return errorResponse(409, error.message);
    }
    if (error instanceof SafeOutboundFetchError && error.code === "URL_GUARD_BLOCKED") {
      return NextResponse.json({ error: sanitizeErrorMessage(error.message) }, { status: 400 });
    }

    const status = getSafeOutboundFetchErrorStatus(error);
    if (status) {
      const message = error instanceof Error ? error.message : "Failed to fetch models";
      // Timeout messages embed the request URL, which can carry a `?key=` credential.
      return NextResponse.json({ error: sanitizeErrorMessage(message) }, { status });
    }
    // #4843 — dead host / DNS / TLS failure with no cached or local catalog to
    // degrade to is an upstream outage, not an OmniRoute bug: answer 502.
    if (error instanceof SafeOutboundFetchError && error.code === "NETWORK_ERROR") {
      return NextResponse.json(
        {
          error: `Failed to fetch models: ${sanitizeErrorMessage(error.message) || "upstream unreachable"}`,
          code: "UPSTREAM_UNREACHABLE",
        },
        { status: 502 }
      );
    }
    console.log("Error fetching provider models:", error);
    return NextResponse.json({ error: "Failed to fetch models" }, { status: 500 });
  }
}
