import { createHash } from "node:crypto";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";
import { mapNvidiaGlm52ReasoningParams } from "./base/reasoningEffort.ts";
import { mapBasetenReasoningParams } from "./base/basetenReasoning.ts";
import { PROVIDERS } from "../config/constants.ts";
import { getByteplusBaseUrl } from "../config/byteplus.ts";
import { getAccessToken, NO_REFRESH_NEEDED } from "../services/tokenRefresh.ts";

import {
  buildClaudeCodeCompatibleHeaders,
  CLAUDE_CODE_COMPATIBLE_DEFAULT_CHAT_PATH,
  joinClaudeCodeCompatibleUrl,
} from "../services/claudeCodeCompatible.ts";
import { getGigachatAccessToken } from "../services/gigachatAuth.ts";
import { getRegistryEntry, requireCompatibleBaseUrl } from "../config/providerRegistry.ts";
import { getModelTargetFormat } from "../config/providerModels.ts";
import {
  applyClientAnthropicBeta,
  normalizeAnthropicHeaderVariants,
  maybeAppendSkillsBeta,
} from "../config/anthropicHeaders.ts";
import { isOfficialAnthropicBaseUrl } from "../utils/anthropicHost.ts";
import {
  anthropicMessagesOverride,
  resolveAnthropicMessagesUrl,
} from "../config/anthropicMessagesUrl.ts";
import { applyOpenRouterRouting } from "../services/openRouterRouting.ts";
import { errorResponse } from "../utils/error.ts";
import { preparePublicPersistentExecution } from "./codex/persistentMode.ts";
import { applyProviderRequestDefaults } from "../services/providerRequestDefaults.ts";
import { stripUnsupportedParams } from "../translator/paramSupport.ts";
import { applyToolNameLengthAliases, resolveToolNameMaxLength } from "./toolNameLengthAlias.ts";
import {
  injectReasoningContentForThinkingModel,
  shouldInjectReasoningContentPlaceholder,
} from "../utils/reasoningContentInjector.ts";
import {
  detectFormat,
  getOpenAICompatibleType,
  getTargetFormat,
  isClaudeCodeCompatible,
} from "../services/provider.ts";
import { ensureToolMessageNames } from "./kimiToolNames.ts";
import { getSapResourceGroup } from "../config/sap.ts";
import {
  normalizeBailianMessagesUrl,
  normalizeDataRobotChatUrl,
  normalizeAzureAiChatUrl,
  normalizeWatsonxChatUrl,
  normalizeOciChatUrl,
  normalizeSapChatUrl,
  normalizeOpenAIChatUrl,
  getOpenRouterConnectionPreset,
} from "./default/urlNormalizers.ts";
import {
  isPoeMessagesEligibleModel,
  resolvePoeUpstreamUrl,
} from "../config/providers/registry/poe/index.ts";
import { resolveNodeHelixChatUrl } from "../config/providers/registry/nodehelix/index.ts";
import { buildMaritalkChatUrl } from "../config/maritalk.ts";
import { LOCAL_PROVIDERS } from "@/shared/constants/providers";
import { getClaudeCodeCompatibleRequestDefaults } from "@/lib/providers/requestDefaults";
import { applyClineAuthHeaders } from "@/shared/utils/clineAuth";
import {
  normalizeHerokuChatUrl,
  normalizeDatabricksChatUrl,
  normalizeSnowflakeChatUrl,
  normalizeGigachatChatUrl,
} from "@/lib/providers/validation/urlHelpers";
import { forwardOpencodeClientHeaders } from "../utils/opencodeHeaders.ts";
import { applyOpenRouterResponseCacheHeaders } from "./default/openrouterCacheHeaders.ts";
import { floorMuseOutputTokens } from "./default/museCode.ts";
import { defaultPerplexityAgentMaxOutputTokens } from "./default/perplexityAgentDefaults.ts";
import { resolveZaiUrl, usesZaiStandardApi } from "./default/zaiFormatOverride.ts";
import { normalizePoolConfig, rejectStrictPool } from "./default/poolConfig.ts";
import { isForceStreamProvider } from "./default/forceStreamBody.ts";
import { applyStreamUsageOptions } from "./streamUsageOptions.ts";
import { acquireNvidiaConcurrencySlot } from "./default/nvidiaConcurrencyGate.ts";
import { applyNvidiaNimChatContract } from "./default/nvidiaNimChatContract.ts";
import { hoistOpenAIResponsesInstructionsToInput } from "./default/openaiResponsesInstructions.ts";
import { replaceUnsupportedImages } from "../utils/imageMimeFilter.ts";
import { applyDashScopeRequestShape } from "./default/dashscopeRequest.ts";
import { addJsonSchemaPrompt } from "../utils/jsonSchemaPrompt.ts";
import {
  AZURE_OPENAI_TOOL_CALL_ID_MAX_LENGTH,
  OPENAI_CHAT_TOOL_CALL_ID_MAX_LENGTH,
  OPENAI_TOOL_CALL_ID_MAX_LENGTH,
  normalizeOpenAIToolCallIds,
} from "./default/openaiToolCallIds.ts";
import { normalizeOpenAIBodyToolSchemas } from "../services/toolSchemaSanitizer.ts";
import { applyCustomHeaders } from "./default/customHeaders.ts";
import { applyMistralAffinity } from "./default/mistralAffinity.ts";
import { executeCustomJson } from "./customJson.ts";
import { isCustomJsonProviderData } from "../utils/customJson.ts";
import { resolveAlibabaProviderBaseUrl } from "@/shared/constants/alibabaProviderRegions";
import { xiaomiAlternateUrl, xiaomiMimoChatUrl } from "./default/xiaomiTokenPlan.ts";
import { usesCcWireImage } from "../services/ccWireImageBuiltins.ts";
import { applyRegistryBodyRepairs } from "../utils/strictChatHistory.ts";
import { isLocalStreamLifecycleError } from "@/shared/utils/circuitBreaker";
import { withWorkbuddyHeaders, sanitizeWorkbuddyBody } from "../utils/workbuddyGateway.ts";
import { buildJwtAttributionHeaders } from "./codebuddy/credentials.ts";
import {
  attachMuseCodeToolNameMap,
  sanitizeMuseCodeToolNames,
} from "./default/museCodeToolNames.ts";

const NVIDIA_TOOL_CALL_ID_PATTERN = /^[A-Za-z0-9]{9}$/;
const ZAI_GLM_53_OPENAI_MODEL_PATTERN = /^glm-5\.3(?:-flash)?$/i;
const ZAI_GLM_53_EFFORT_MODEL_PATTERN = /^(glm-5\.3(?:-flash)?)-(low|high|max)$/i;

function hasTools(body: unknown): boolean {
  if (!body || typeof body !== "object" || Array.isArray(body)) return false;
  const tools = (body as Record<string, unknown>).tools;
  return Array.isArray(tools) && tools.length > 0;
}

function applyZaiGlm53OpenAIDefaults<T>(
  provider: string,
  model: string,
  body: T,
  stream: boolean
): T {
  if (provider !== "zai" && provider !== "glm-coding-apikey") return body;
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;

  const record = body as Record<string, unknown>;
  const outboundModel = typeof record.model === "string" ? record.model : model;
  const effortMatch = outboundModel.match(ZAI_GLM_53_EFFORT_MODEL_PATTERN);
  const baseModel = effortMatch?.[1] ?? outboundModel;
  if (!ZAI_GLM_53_OPENAI_MODEL_PATTERN.test(baseModel)) return body;

  let next: Record<string, unknown> | null = null;
  const mutate = (): Record<string, unknown> => (next ??= { ...record });

  const editableForEffort = mutate();
  if (effortMatch) editableForEffort.model = baseModel;
  if (record.reasoning_effort === undefined && record.reasoning === undefined) {
    // GLM-5.3 always reasons (thinking cannot be disabled upstream), so a
    // request with no effort — Pi "off", plain API calls — maps to the floor
    // tier "low" per the declared-tier clamp convention (none/minimal → low),
    // not the vendor default "max". Explicit max stays opt-in via
    // reasoning_effort or the -max model aliases; xhigh normalizes to max in
    // the shared sanitizer via the declared tiers.
    editableForEffort.reasoning_effort = (effortMatch?.[2] ?? "low").toLowerCase();
  }

  const existingThinking =
    record.thinking && typeof record.thinking === "object" && !Array.isArray(record.thinking)
      ? (record.thinking as Record<string, unknown>)
      : null;
  const editableForThinking = mutate();
  editableForThinking.thinking = {
    ...(existingThinking || {}),
    type: "enabled",
    clear_thinking: false,
  };

  if (stream && hasTools(record) && record.tool_stream === undefined) {
    mutate().tool_stream = true;
  }

  return (next ?? body) as T;
}

function normalizeNvidiaToolCallId(id: unknown): unknown {
  if (id === null || id === undefined) return id;
  const value = String(id);
  if (NVIDIA_TOOL_CALL_ID_PATTERN.test(value)) return value;
  return createHash("sha256").update(value).digest("hex").slice(0, 9);
}

function normalizeNvidiaToolCallIds(body: unknown): void {
  if (!body || typeof body !== "object" || Array.isArray(body)) return;
  const messages = (body as Record<string, unknown>).messages;
  if (!Array.isArray(messages)) return;

  for (const message of messages) {
    if (!message || typeof message !== "object" || Array.isArray(message)) continue;
    const record = message as Record<string, unknown>;
    if (Array.isArray(record.tool_calls)) {
      for (const toolCall of record.tool_calls) {
        if (!toolCall || typeof toolCall !== "object" || Array.isArray(toolCall)) continue;
        const call = toolCall as Record<string, unknown>;
        if (call.id !== null && call.id !== undefined) {
          call.id = normalizeNvidiaToolCallId(call.id);
        }
      }
    }
    if (record.tool_call_id !== null && record.tool_call_id !== undefined) {
      record.tool_call_id = normalizeNvidiaToolCallId(record.tool_call_id);
    }
  }
}

/** Per-message reasoning fields a provider's endpoint rejects with a 4xx (see transformRequest). */
const REJECTED_MESSAGE_REASONING_FIELDS: Readonly<Record<string, readonly string[]>> = {
  mistral: ["reasoning_content"],
  cerebras: ["reasoning_content"],
  fireworks: ["reasoning"],
  // #23258: Meldport answers 400 "Unsupported Chat Completions parameter" to replayed assistant
  // `reasoning_details`; `reasoning_content` is accepted, so only the rejected field is removed.
  meldport: ["reasoning_details"],
};

/**
 * Anthropic cache-warm ping: the zero is the request, not an undersized budget to repair.
 * A missing `stream` means non-streaming in the Messages API.
 */
const isCacheWarmRequest = (body: Record<string, unknown>) =>
  body.max_tokens === 0 && body.stream !== true;

export class DefaultExecutor extends BaseExecutor {
  constructor(provider) {
    super(
      provider,
      Object.hasOwn(PROVIDERS, provider) ? PROVIDERS[provider] : { format: "openai" }
    );
    const registryEntry = getRegistryEntry(provider);
    if (registryEntry?.poolConfig) {
      this.poolConfig = normalizePoolConfig(registryEntry.poolConfig) ?? undefined;
    }
  }

  buildUrl(model, stream, urlIndex = 0, credentials: ProviderCredentials | null = null) {
    void model;
    void stream;
    void urlIndex;
    if (this.provider?.startsWith?.("openai-compatible-")) {
      const psd = credentials?.providerSpecificData;
      const baseUrl = requireCompatibleBaseUrl(this.provider, psd); // #13452
      const normalized = baseUrl.replace(/\/$/, "");
      const customPath = typeof psd?.chatPath === "string" && psd.chatPath ? psd.chatPath : null;
      if (customPath) return `${normalized}${customPath}`;
      const forceResponses = psd?._omnirouteForceResponsesUpstream === true;
      const path =
        forceResponses || getOpenAICompatibleType(this.provider, psd) === "responses"
          ? "/responses"
          : "/chat/completions";
      return `${normalized}${path}`;
    }
    if (this.provider?.startsWith?.("anthropic-compatible-")) {
      const psd = credentials?.providerSpecificData;
      const baseUrl = requireCompatibleBaseUrl(this.provider, psd); // #13452
      const customPath = typeof psd?.chatPath === "string" && psd.chatPath ? psd.chatPath : null;
      if (isClaudeCodeCompatible(this.provider)) {
        return joinClaudeCodeCompatibleUrl(
          baseUrl,
          customPath || CLAUDE_CODE_COMPATIBLE_DEFAULT_CHAT_PATH
        );
      }
      const normalized = baseUrl.replace(/\/$/, "");
      return `${normalized}${customPath || "/messages"}`;
    }
    // An alternate protocol selected on the connection carries a complete endpoint
    // URL, so it must bypass the per-provider normalizers in the switch below —
    // those assume the provider's default (OpenAI-shaped) path and would mangle it,
    // e.g. appending "/chat/completions" to an Anthropic ".../v1/messages" endpoint.
    {
      const alternate = this.resolveAlternate(credentials);
      const manualBaseUrl = credentials?.providerSpecificData?.baseUrl;
      const hasManualBaseUrl = typeof manualBaseUrl === "string" && !!manualBaseUrl;
      if (alternate?.baseUrl && !hasManualBaseUrl) {
        // Operator's manual override (#6147) keeps its own semantics and falls
        // through to the provider-specific handling below.
        const normalized = xiaomiAlternateUrl(this.provider, alternate.baseUrl, credentials);
        // A model-scoped alternate (the Gemini protocol: `{base}/{model}:generateContent`)
        // builds its own URL — chatPath/urlSuffix are constants and cannot carry the model.
        if (alternate.urlBuilder) return alternate.urlBuilder(normalized, model, stream);
        return `${normalized}${alternate.chatPath || ""}${alternate.urlSuffix || ""}`;
      }
    }
    switch (this.provider) {
      case "muse-code": {
        const baseUrl = normalizeOpenAIChatUrl(this.resolveBaseUrl(credentials));
        return baseUrl.replace(/\/(?:chat\/completions|chat)$/, "/responses");
      }
      case "perplexity-agent":
        return this.config.baseUrl;
      case "ainestra":
      case "digitalocean":
      case "mistral":
      case "openai": {
        // Mistral opts in per model; a custom model arrives as the marker, see
        // resolveExecutionCredentials.
        // #5842: responses-only models (o1-pro / gpt-5.x-pro) 404 on
        // /v1/chat/completions ("only supported in v1/responses"). Route them to
        // the native /responses endpoint — the per-model targetFormat (registry tag
        // + the -pro heuristic in getModelTargetFormat) is the single source of
        // truth, keeping the URL in lockstep with the chatCore body translation.
        // Mirrors the gh executor's targetFormat-driven routing (9router#102).
        const customBaseUrl =
          typeof credentials?.providerSpecificData?.baseUrl === "string" &&
          credentials.providerSpecificData.baseUrl.trim()
            ? (credentials.providerSpecificData.baseUrl as string)
            : null;
        const chatUrl = customBaseUrl ? normalizeOpenAIChatUrl(customBaseUrl) : this.config.baseUrl;
        if (
          credentials?.providerSpecificData?._omnirouteForceResponsesUpstream === true ||
          getModelTargetFormat(this.provider, model) === "openai-responses"
        ) {
          return (
            ((this.provider === "digitalocean" || this.provider === "ainestra") &&
              !customBaseUrl &&
              this.config.responsesBaseUrl) ||
            chatUrl.replace(/\/chat(?:\/completions)?\/?$/, "/responses")
          );
        }
        return chatUrl;
      }
      case "bailian-coding-plan": {
        const baseUrl = resolveAlibabaProviderBaseUrl(
          this.provider,
          credentials?.providerSpecificData,
          this.config.baseUrl
        );
        return normalizeBailianMessagesUrl(baseUrl);
      }
      case "alibaba":
      case "alibaba-cn":
      case "qwen-cloud":
      case "qwen-cloud-token-plan": {
        const baseUrl = resolveAlibabaProviderBaseUrl(
          this.provider,
          credentials?.providerSpecificData,
          this.config.baseUrl
        );
        return normalizeOpenAIChatUrl(baseUrl);
      }
      case "heroku": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeHerokuChatUrl(baseUrl);
      }
      case "databricks": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeDatabricksChatUrl(baseUrl);
      }
      case "datarobot": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeDataRobotChatUrl(baseUrl);
      }
      case "azure-ai": {
        const forceResponses =
          credentials?.providerSpecificData?._omnirouteForceResponsesUpstream === true;
        const apiType =
          forceResponses || credentials?.providerSpecificData?.apiType === "responses"
            ? "responses"
            : "chat";
        const baseUrl = this.resolveBaseUrl(credentials);
        const apiVersion =
          typeof credentials?.providerSpecificData?.apiVersion === "string" &&
          credentials.providerSpecificData.apiVersion.trim()
            ? credentials.providerSpecificData.apiVersion.trim()
            : "2024-12-01-preview";
        return normalizeAzureAiChatUrl(baseUrl, apiType, model, apiVersion);
      }
      case "watsonx": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeWatsonxChatUrl(baseUrl);
      }
      case "oci": {
        const forceResponses =
          credentials?.providerSpecificData?._omnirouteForceResponsesUpstream === true;
        const apiType =
          forceResponses || credentials?.providerSpecificData?.apiType === "responses"
            ? "responses"
            : "chat";
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeOciChatUrl(baseUrl, apiType);
      }
      case "sap": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeSapChatUrl(baseUrl);
      }
      case "xiaomi-mimo":
      case "xiaomi-mimo-token-plan":
        return xiaomiMimoChatUrl(this.provider, credentials, () =>
          this.resolveBaseUrl(credentials)
        );
      case "snowflake": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeSnowflakeChatUrl(baseUrl);
      }
      case "gigachat": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return normalizeGigachatChatUrl(baseUrl);
      }
      case "maritalk": {
        const baseUrl = this.resolveBaseUrl(credentials);
        return buildMaritalkChatUrl(baseUrl);
      }
      case "nodehelix":
        return resolveNodeHelixChatUrl(this.resolveBaseUrl(credentials));
      case "siliconflow":
      case "infomaniak": {
        const baseUrl = this.resolveBaseUrl(credentials);
        // The Bearer key goes to this URL, so Infomaniak never runs over plain http.
        if (this.provider === "infomaniak" && !/^https:\/\//i.test(baseUrl.trim())) {
          throw new Error("Infomaniak requires an https:// Base URL");
        }
        return normalizeOpenAIChatUrl(baseUrl);
      }
      case "ollama-local":
      case "llama-cpp":
      case "lm-studio":
      case "modal":
      case "reka":
      case "vllm":
      case "rapid-mlx":
      case "lemonade":
      case "llamafile":
      case "triton":
      case "docker-model-runner":
      case "xinference":
      case "jan":
      case "koboldcpp":
      case "gpt4all":
      case "sglang":
      case "tabbyapi":
      case "oobabooga": {
        // Prefer the catalog's local default when the connection has no URL.
        const localDefault = LOCAL_PROVIDERS[this.provider]?.localDefault;
        const baseUrl =
          credentials?.providerSpecificData?.baseUrl || localDefault || this.config.baseUrl;
        return normalizeOpenAIChatUrl(baseUrl);
      }
      case "zai":
      case "glm-coding-apikey":
        // #7364: format override extracted to zaiFormatOverride.ts (file-size ratchet).
        return resolveZaiUrl(
          credentials,
          (fallback) => this.resolveBaseUrl(credentials, fallback),
          usesZaiStandardApi(this.provider, model)
        );
      case "poe": {
        // #8969: Poe API-key surfaces — Chat Completions, Responses, and
        // Claude-only Messages. Prefer the responses marker from
        // resolveExecutionCredentials (incoming /v1/responses), then the
        // registry Claude targetFormat → messagesUrl, else chat/completions.
        // GPT models must never hit /v1/messages (Poe rejects non-Claude there).
        const psd = credentials?.providerSpecificData;
        const manualBaseUrl =
          typeof psd?.baseUrl === "string" && psd.baseUrl.trim() ? psd.baseUrl.trim() : null;
        const forceResponses = psd?._omnirouteForceResponsesUpstream === true;
        const modelTarget = getModelTargetFormat("poe", model);
        const connectionTarget =
          typeof psd?.targetFormat === "string" ? (psd.targetFormat as string) : null;
        const effectiveTarget = modelTarget || connectionTarget;

        let protocol: "chat" | "responses" | "messages" = "chat";
        if (forceResponses || effectiveTarget === "openai-responses") {
          protocol = "responses";
        } else if (effectiveTarget === "claude" && isPoeMessagesEligibleModel(model)) {
          protocol = "messages";
        }

        return resolvePoeUpstreamUrl({
          protocol,
          configuredBaseUrl: manualBaseUrl,
          responsesBaseUrl: this.config.responsesBaseUrl,
          messagesUrl: this.config.messagesUrl,
          defaultChatUrl: this.config.baseUrl,
        });
      }
      case "anthropic": {
        const entry = getRegistryEntry("anthropic");
        const stockUrl = `${this.config.baseUrl ?? ""}${entry?.urlSuffix ?? ""}`;
        return resolveAnthropicMessagesUrl(anthropicMessagesOverride(credentials), stockUrl);
      }
      case "claude":
      case "glm":
      case "glmt":
      case "kimi-coding":
        return `${this.config.baseUrl}?beta=true`;
      case "agentrouter":
        return this.usesClaudeCodeProtocol(credentials)
          ? `${this.config.baseUrl}?beta=true`
          : this.config.baseUrl;
      case "gemini":
        return `${this.config.baseUrl}/${model}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`;
      default: {
        // Honor a user-supplied custom base URL (providerSpecificData.baseUrl) for
        // OpenAI-format providers (e.g. the built-in "openai" provider pointed at a
        // proxy/gateway). Without this, a configured custom base URL was silently
        // ignored and requests always hit the hardcoded this.config.baseUrl
        // (https://api.openai.com/v1/...). Scoped to openai-format providers so
        // non-OpenAI default-branch providers keep their existing behavior.
        const customBaseUrl =
          typeof credentials?.providerSpecificData?.baseUrl === "string" &&
          credentials.providerSpecificData.baseUrl.trim()
            ? (credentials.providerSpecificData.baseUrl as string)
            : null;
        const isOpenAIFormat = !this.config.format || this.config.format === "openai";
        if (customBaseUrl && isOpenAIFormat) {
          return normalizeOpenAIChatUrl(customBaseUrl);
        }
        if (this.provider === "byteplus") {
          return `${getByteplusBaseUrl(credentials?.providerSpecificData?.endpointMode)}/chat/completions`;
        }
        const url = this.config.baseUrl ?? "";
        const entry = getRegistryEntry(this.provider);
        return entry?.urlSuffix ? `${url}${entry.urlSuffix}` : url;
      }
    }
  }

  buildHeaders(
    credentials,
    stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string | null,
    _health?: unknown,
    body?: unknown
  ) {
    const { headers, effectiveKey } = this.buildHeadersPreamble(credentials, stream);

    switch (this.provider) {
      case "gemini":
        effectiveKey
          ? (headers["x-goog-api-key"] = effectiveKey)
          : (headers["Authorization"] = `Bearer ${credentials.accessToken}`);
        break;
      case "snowflake": {
        const rawToken = effectiveKey || credentials.accessToken || "";
        const usesProgrammaticAccessToken = rawToken.startsWith("pat/");
        headers["Authorization"] =
          `Bearer ${usesProgrammaticAccessToken ? rawToken.slice(4) : rawToken}`;
        headers["X-Snowflake-Authorization-Token-Type"] = usesProgrammaticAccessToken
          ? "PROGRAMMATIC_ACCESS_TOKEN"
          : "KEYPAIR_JWT";
        break;
      }
      case "gigachat":
        headers["Authorization"] = `Bearer ${credentials.accessToken || effectiveKey}`;
        break;
      case "azure-ai":
        if (effectiveKey || credentials.accessToken) {
          headers["api-key"] = effectiveKey || credentials.accessToken;
        }
        delete headers["Authorization"];
        break;
      case "oci": {
        const bearerToken = effectiveKey || credentials.accessToken;
        if (bearerToken) {
          headers["Authorization"] = `Bearer ${bearerToken}`;
        }
        const projectId =
          credentials.projectId ||
          credentials?.providerSpecificData?.projectId ||
          credentials?.providerSpecificData?.project;
        if (projectId) {
          headers["OpenAI-Project"] = projectId;
        }
        break;
      }
      case "sap": {
        const bearerToken = effectiveKey || credentials.accessToken;
        if (bearerToken) {
          headers["Authorization"] = `Bearer ${bearerToken}`;
        }
        headers["AI-Resource-Group"] = getSapResourceGroup(credentials?.providerSpecificData);
        break;
      }
      case "reka": {
        const bearerToken = effectiveKey || credentials.accessToken;
        if (bearerToken) {
          headers["Authorization"] = `Bearer ${bearerToken}`;
          headers["X-Api-Key"] = bearerToken;
        }
        break;
      }
      case "maritalk": {
        const token = effectiveKey || credentials.accessToken;
        if (token) {
          headers["Authorization"] = `Key ${token}`;
        }
        break;
      }
      case "claude":
      case "anthropic":
        if (effectiveKey) {
          headers["x-api-key"] = effectiveKey;
          // Port of decolua/9router commit b977bf74:
          // Third-party Anthropic-compatible gateways frequently require
          // Authorization: Bearer ALONGSIDE x-api-key — without it they
          // return 401 missing_api_key on every forward. Only emit the
          // Bearer fallback for non-official upstreams; api.anthropic.com
          // (and the empty/default baseUrl that targets it) must keep the
          // x-api-key-only behavior to avoid regressing the official path.
          const baseUrl = credentials?.providerSpecificData?.baseUrl || "";
          const isOfficial = isOfficialAnthropicBaseUrl(baseUrl);
          if (!isOfficial) {
            headers["Authorization"] = `Bearer ${effectiveKey}`;
          }
        } else if (credentials.accessToken) {
          headers["Authorization"] = `Bearer ${credentials.accessToken}`;
        }
        // If neither effectiveKey nor accessToken is available, emit no
        // auth header — the handler will produce a clean "no credentials"
        // 4xx instead of forwarding garbage auth headers to the upstream.
        break;
      case "glm":
      case "glmt":
      case "kimi-coding":
      case "bailian-coding-plan":
      case "kimi-coding-apikey":
      case "zai":
      case "glm-coding-apikey":
        if (usesZaiStandardApi(this.provider, model)) {
          const token = effectiveKey || credentials.accessToken;
          if (token) headers["Authorization"] = `Bearer ${token}`;
          delete headers["Anthropic-Version"];
        } else {
          headers["x-api-key"] = effectiveKey || credentials.accessToken;
        }
        break;
      case "clinepass": // dual-auth (OAuth or BYOK) — see applyClineAuthHeaders()
      case "cline":
        // buildClinepassHeaders() (called below via isClinepass=true) is the single
        // source of truth for the OAuth-vs-BYOK decision, keyed off
        // credentials.accessToken — do not re-decide it here off credentials.authType,
        // which can diverge from the real credential shape (#11828 review).
        // OAuth token vs BYOK API key handled inside applyClineAuthHeaders
        // (keyed off credentials.accessToken); no duplicate decision needed here.
        applyClineAuthHeaders(headers, credentials, effectiveKey, clientHeaders, true);
        break;
      default:
        if (this.usesClaudeCodeProtocol(credentials)) {
          const ccRequestDefaults = getClaudeCodeCompatibleRequestDefaults(
            credentials?.providerSpecificData
          );
          const ccHeaders = buildClaudeCodeCompatibleHeaders(
            effectiveKey || credentials.accessToken || "",
            stream,
            credentials?.providerSpecificData?.ccSessionId,
            { redactThinking: ccRequestDefaults.redactThinking === true }
          );
          if (usesCcWireImage(this.provider)) {
            delete ccHeaders["Authorization"];
            ccHeaders["x-api-key"] = effectiveKey || credentials.accessToken || "";
          }
          // CC nodes are also anthropic-compatible-*, so honor operator custom
          // headers here (the early return skips the shared block below).
          applyCustomHeaders(ccHeaders, credentials.providerSpecificData?.customHeaders);
          return ccHeaders;
        }
        if (this.provider?.startsWith?.("anthropic-compatible-")) {
          if (effectiveKey) {
            headers["x-api-key"] = effectiveKey;
          } else if (credentials.accessToken) {
            headers["Authorization"] = `Bearer ${credentials.accessToken}`;
          }
          // Port of decolua/9router commit b977bf74:
          // Third-party Anthropic-compatible gateways frequently require
          // Authorization: Bearer ALONGSIDE x-api-key — without it they
          // return 401 missing_api_key on every forward. Only emit the
          // Bearer fallback for non-official upstreams; api.anthropic.com
          // (and the empty/default baseUrl that targets it) must keep the
          // x-api-key-only behavior to avoid regressing the official path.
          if (effectiveKey && !headers["Authorization"]) {
            const baseUrl = credentials?.providerSpecificData?.baseUrl || "";
            const isOfficialAnthropic = isOfficialAnthropicBaseUrl(baseUrl);
            if (!isOfficialAnthropic) {
              headers["Authorization"] = `Bearer ${effectiveKey}`;
            }
          }
          // Default the anthropic-version header only when the caller/operator
          // has not already supplied one. The lookup is case-insensitive so a
          // pre-set "Anthropic-Version" (e.g. from this.config.headers or a
          // custom header) is not clobbered with a duplicate lowercase entry.
          const hasAnthropicVersion = Object.keys(headers).some(
            (key) => key.toLowerCase() === "anthropic-version"
          );
          if (!hasAnthropicVersion) {
            headers["anthropic-version"] = "2023-06-01";
          }
        } else {
          // Use registry authHeader if available, otherwise default to bearer.
          // An alternate protocol selected on the connection carries its own auth
          // scheme (e.g. claude uses x-api-key where openai uses bearer).
          const entry = getRegistryEntry(this.provider);
          const alternate = this.resolveAlternate(credentials);
          const authHeader = alternate?.authHeader || entry?.authHeader || "bearer";
          const token = effectiveKey || credentials.accessToken || entry?.anonymousApiKey;
          if (token) {
            if (authHeader === "x-api-key") {
              headers["x-api-key"] = token;
            } else if (authHeader === "x-goog-api-key") {
              headers["x-goog-api-key"] = token;
            } else {
              headers["Authorization"] = `Bearer ${token}`;
            }
          }
        }
    }

    headers["Accept"] = stream ? "text/event-stream" : "application/json";
    if (this.provider === "mistral") {
      applyMistralAffinity(headers, clientHeaders, body, credentials?.connectionId);
    }

    // Client attribution first; operator custom headers below still win.
    if (clientHeaders) {
      forwardOpencodeClientHeaders(headers, clientHeaders, { forwardUserAgent: false });
    }
    if (this.provider === "openrouter") applyOpenRouterResponseCacheHeaders(headers, clientHeaders);
    const isCompatibleProvider =
      this.provider?.startsWith?.("openai-compatible-") ||
      this.provider?.startsWith?.("anthropic-compatible-");

    if (isCompatibleProvider) {
      applyCustomHeaders(headers, credentials.providerSpecificData?.customHeaders);
    }

    if (clientHeaders) {
      // #3974: merge the client's negotiated anthropic-beta (allowlisted) into the
      // outbound set. The registry's static ANTHROPIC_BETA_CLAUDE_OAUTH lacks
      // tool-search-tool-2025-10-19, so deferred-tool requests were rejected with
      // 400 "Tool reference not found". Allowlist-merge preserves it without
      // forwarding betas the backend rejects.
      const clientBeta = clientHeaders["anthropic-beta"] ?? clientHeaders["Anthropic-Beta"] ?? null;
      // `model` gates the client-negotiated context-1m beta on the RESOLVED target:
      // combo/fallback can route a request negotiated for a [1m] sibling onto a model
      // that does not qualify (e.g. Haiku), which Anthropic rejects (#10119).
      // `body` gates skills-2025-10-02 on presence of code_execution tool (#14200).
      applyClientAnthropicBeta(headers, clientBeta, {
        seedWhenAbsent: this.provider?.startsWith?.("anthropic-compatible-") === true,
        model,
        body,
      });
    }

    maybeAppendSkillsBeta(headers, this.provider, body, this.usesClaudeCodeProtocol(credentials));

    normalizeAnthropicHeaderVariants(headers);

    if (this.provider === "workbuddy") {
      if (credentials.accessToken) {
        for (const [name, value] of Object.entries(
          buildJwtAttributionHeaders(credentials.accessToken)
        )) {
          const exists = Object.keys(headers).some((k) => k.toLowerCase() === name.toLowerCase());
          if (!exists) headers[name] = value;
        }
      }
      withWorkbuddyHeaders(headers, body, undefined, {
        clientHeaders,
        connectionId: credentials.connectionId ?? null,
      });
    }

    return headers;
  }

  /**
   * Downgrade `response_format: { type: "json_schema" }` to `json_object` for
   * `openai-compatible-*` providers, the native `deepseek` provider AND
   * `kilocode`, injecting the JSON schema into the system prompt instead.
   * Native DeepSeek documents only `json_object` and answers `json_schema` with
   * HTTP 400 "This response_format type is unavailable now" (upstream report
   * 9router#5139) — revisit this gate if DeepSeek ever ships native
   * `json_schema`. DeepSeek / Ollama / local OpenAI-compatible
   * models often lack native Structured Output and return empty or malformed
   * content when a `json_schema` response_format is forwarded as-is (kilocode's
   * DeepSeek V4 Flash rejects it with HTTP 400 `Invalid input: response_format`,
   * verified live 2026-08-15 — same class as #9992's opencode fix). Gated so
   * providers with native Structured Output support keep the native
   * `json_schema` path. A connection whose upstream does support native
   * `json_schema` (and may reject `json_object`) opts out per connection via
   * `providerSpecificData.nativeJsonSchema: true`.
   */
  applyJsonSchemaFallback<T>(
    body: T,
    credentials?: { providerSpecificData?: Record<string, unknown> | null } | null
  ): T {
    const provider = this.provider ?? "";
    const isOpenAiCompatible = provider.startsWith("openai-compatible-");
    const isDeepSeek = provider === "deepseek";
    const isKiloCode = provider === "kilocode";
    if (!isOpenAiCompatible && !isDeepSeek && !isKiloCode) return body;
    if (!body || typeof body !== "object" || Array.isArray(body)) return body;

    const record = body as Record<string, unknown>;
    const rf = record.response_format as
      { type?: string; json_schema?: { schema?: unknown } } | undefined;
    if (!rf) return body;
    // The opt-out covers json_schema only; text/json_object keep their provider handling
    // (kilocode still has to drop a json_object it would reject).
    if (rf.type === "json_schema" && credentials?.providerSpecificData?.nativeJsonSchema === true)
      return body;

    // openai-compatible-* accept json_object natively; only json_schema needs downgrading there.
    // kilocode rejects BOTH forms, so it strips below. Non-JSON formats (text/unknown/malformed)
    // get no JSON prompt: kilocode still drops the field it rejects, others pass through.
    const { response_format: _dropped, ...rest } = record;
    if (isOpenAiCompatible && rf.type === "json_object") return body;
    if (rf.type !== "json_schema" && rf.type !== "json_object")
      return isKiloCode ? (rest as T) : body;
    // Native DeepSeek accepts `text` and `json_object` — only json_schema is
    // rewritten, and always (a schema-less json_schema 400s there too).
    if (isDeepSeek && rf.type !== "json_schema") return body;

    const schema = rf.type === "json_schema" ? rf.json_schema?.schema : undefined;
    if (rf.type === "json_schema" && !schema && !isDeepSeek) return body;

    const messages = addJsonSchemaPrompt(record.messages, schema);

    // kilocode's DeepSeek rejects ANY response_format (verified live 2026-08-15:
    // both json_schema AND json_object 400 with `param: response_format`) — strip
    // it entirely and rely on the schema prompt. openai-compatible-* providers
    // accept json_object, so keep the downgrade there.
    if (isKiloCode) return { ...rest, messages } as T;
    return { ...record, messages, response_format: { type: "json_object" } } as T;
  }

  // Some Responses-compatible upstreams (e.g. LM Studio) reject a request whose
  // `text` is an object missing `text.format` with a 400 missing_required_parameter.
  // The Responses API default for that field is { type: "text" }, so default it
  // for openai-compatible "responses" providers before forwarding upstream.
  // The type is resolved with the same anchored helper buildUrl uses, never a
  // substring match: node IDs can carry an operator-chosen suffix (a chat node
  // `openai-compatible-chat-my-responses` must stay chat).
  defaultResponsesTextFormat<T>(
    body: T,
    credentials?: { providerSpecificData?: Record<string, unknown> | null } | null
  ): T {
    if (!this.provider?.startsWith?.("openai-compatible-")) return body;
    const psd = credentials?.providerSpecificData ?? null;
    if (getOpenAICompatibleType(this.provider, psd) !== "responses") return body;
    if (!body || typeof body !== "object" || Array.isArray(body)) return body;
    const record = body as Record<string, unknown>;
    const text = record.text;
    if (!text || typeof text !== "object" || Array.isArray(text)) return body;
    const textRecord = text as Record<string, unknown>;
    if (textRecord.format !== undefined) return body;
    return { ...record, text: { ...textRecord, format: { type: "text" } } } as T;
  }

  /** Mistral Chat Completions accepts `random_seed` and rejects `seed` as extra. */
  private renameMistralSeed<T>(
    model: string,
    body: T,
    stream: boolean,
    credentials: ProviderCredentials
  ): T {
    if (this.provider !== "mistral" || !body || typeof body !== "object" || Array.isArray(body)) {
      return body;
    }
    const record = body as Record<string, unknown>;
    if (!Object.prototype.hasOwnProperty.call(record, "seed")) return body;
    const url = this.buildUrlForBody(model, body, stream, 0, credentials);
    if (!/\/chat(?:\/completions)?\/?$/.test(url)) return body;
    const { seed, ...rest } = record;
    return { ...rest, random_seed: rest.random_seed === undefined ? seed : rest.random_seed } as T;
  }

  /**
   * For compatible providers, the model name is already clean by the time
   * it reaches the executor (chatCore sets body.model = modelInfo.model,
   * which is the parsed model ID without internal routing prefixes).
   *
   * Models may legitimately contain "/" as part of their ID (e.g. "zai-org/GLM-5-FP8",
   * "org/model-name") — we must NOT strip path segments. (Fix #493)
   */
  transformRequest(model, body, stream, credentials) {
    const cleanedBody = super.transformRequest(model, body, stream, credentials);
    let withDefaults = applyProviderRequestDefaults(cleanedBody, this.config.requestDefaults);

    // ponytail: backfill missing tool message names for strict OpenAI-compatible providers.
    // Kimi K3 and some BYOK endpoints reject tool messages whose `name` field was stripped
    // during combo routing or format translation. Build a tool_call_id → function.name
    // lookup from assistant messages and restore missing names before forwarding.
    if (
      withDefaults &&
      typeof withDefaults === "object" &&
      !Array.isArray(withDefaults) &&
      Array.isArray((withDefaults as Record<string, unknown>).messages)
    ) {
      withDefaults = ensureToolMessageNames(withDefaults as Record<string, unknown>);
    }

    withDefaults = this.applyJsonSchemaFallback(withDefaults, credentials);
    withDefaults = this.defaultResponsesTextFormat(withDefaults, credentials);
    if (this.provider === "perplexity-agent") {
      withDefaults = defaultPerplexityAgentMaxOutputTokens(withDefaults);
    }
    if (this.provider === "muse-code") withDefaults = floorMuseOutputTokens(withDefaults);

    withDefaults = applyDashScopeRequestShape(this.provider, model, withDefaults);

    if (this.provider === "nvidia") normalizeNvidiaToolCallIds(withDefaults);
    if (this.provider === "openai") {
      // The cap follows the endpoint buildUrl resolves: Responses allows 64 characters, Chat Completions 40.
      const onResponses = /\/responses\/?(?:[?#]|$)/.test(
        this.buildUrl(model, stream, 0, credentials)
      );
      withDefaults = normalizeOpenAIToolCallIds(
        withDefaults,
        onResponses ? OPENAI_TOOL_CALL_ID_MAX_LENGTH : OPENAI_CHAT_TOOL_CALL_ID_MAX_LENGTH
      );
      withDefaults = hoistOpenAIResponsesInstructionsToInput(withDefaults);
    }
    if (this.provider === "openai") withDefaults = replaceUnsupportedImages(withDefaults, "openai");
    if (this.provider === "openai") withDefaults = normalizeOpenAIBodyToolSchemas(withDefaults);
    if (this.provider === "azure-openai") {
      withDefaults = normalizeOpenAIToolCallIds(withDefaults, AZURE_OPENAI_TOOL_CALL_ID_MAX_LENGTH);
    }

    // Port of decolua/9router commit d652300e:
    // Cerebras returns 400 (wrong_api_format), Mistral returns 422
    // (extra_forbidden), and NVIDIA's OpenAI-compatible wrapper returns 400
    // (Unsupported parameter) when the forwarded body carries `client_metadata`
    // (an OpenAI Codex / Claude CLI passthrough field with no equivalent on
    // these upstreams). Strip it before sending downstream. Other providers
    // (notably `openai` / `codex`) intentionally keep it.
    if (
      withDefaults &&
      typeof withDefaults === "object" &&
      !Array.isArray(withDefaults) &&
      (this.provider === "cerebras" || this.provider === "mistral" || this.provider === "nvidia") &&
      Object.prototype.hasOwnProperty.call(withDefaults, "client_metadata")
    ) {
      const withoutClientMetadata = { ...(withDefaults as Record<string, unknown>) };
      delete withoutClientMetadata.client_metadata;
      withDefaults = withoutClientMetadata;
    }
    withDefaults = this.renameMistralSeed(model, withDefaults, stream, credentials);
    // Nous Research inference gateway (portal.nousresearch.com) requires a top-level
    // `tags` array containing at least a `user=` item on raw API-key requests (#11861).
    // Without `tags`, upstream returns 400 "missing tags".
    // Without `user=...`, upstream returns 400 "missing user tag".
    if (
      this.provider === "nous-research" &&
      withDefaults &&
      typeof withDefaults === "object" &&
      !Array.isArray(withDefaults)
    ) {
      const record = withDefaults as Record<string, unknown>;
      const extraBody = record.extra_body as Record<string, unknown> | undefined;

      const rawTags = Array.isArray(record.tags)
        ? (record.tags as unknown[])
        : Array.isArray(extraBody?.tags)
          ? (extraBody.tags as unknown[])
          : [];

      const stringTags = rawTags.filter(
        (t): t is string => typeof t === "string" && t.trim().length > 0
      );

      const hasUserTag = stringTags.some((t) => t.startsWith("user="));
      if (!hasUserTag) {
        const username =
          typeof record.user === "string" && record.user.trim() ? record.user.trim() : "omniroute";
        record.tags = [...stringTags, `user=${username}`];
      } else {
        record.tags = stringTags;
      }
    }

    // The generic top-level 400/field-downgrade retry does not reach per-message fields.
    // 9router#1649: Mistral answers 422 extra_forbidden to `reasoning_content`.
    const rejectedMessageFields = REJECTED_MESSAGE_REASONING_FIELDS[this.provider];
    if (
      Array.isArray(rejectedMessageFields) &&
      withDefaults &&
      typeof withDefaults === "object" &&
      !Array.isArray(withDefaults) &&
      Array.isArray((withDefaults as Record<string, unknown>).messages)
    ) {
      const record = withDefaults as Record<string, unknown>;
      const messages = record.messages as unknown[];
      let mutated = false;
      const cleaned = messages.map((msg) => {
        if (!msg || typeof msg !== "object" || Array.isArray(msg)) return msg;
        if (!rejectedMessageFields.some((field) => Object.hasOwn(msg, field))) return msg;
        mutated = true;
        const rest = { ...(msg as Record<string, unknown>) };
        for (const field of rejectedMessageFields) delete rest[field];
        return rest;
      });
      if (mutated) {
        withDefaults = { ...record, messages: cleaned };
      }
    }

    const targetFormat = getTargetFormat(this.provider, credentials?.providerSpecificData);
    const requestFormat =
      withDefaults && typeof withDefaults === "object" && !Array.isArray(withDefaults)
        ? detectFormat(withDefaults as Record<string, unknown>)
        : "openai";

    if (typeof withDefaults === "object" && withDefaults !== null && !Array.isArray(withDefaults)) {
      if (this.provider?.startsWith?.("anthropic-compatible-")) {
        if (Object.prototype.hasOwnProperty.call(withDefaults, "stream_options")) {
          const withoutStreamOptions = { ...withDefaults } as Record<string, unknown>;
          delete withoutStreamOptions.stream_options;
          withDefaults = withoutStreamOptions;
        }
      } else if (stream && targetFormat === "openai" && requestFormat !== "openai-responses") {
        // Do not inject stream_options when the outgoing body explicitly disables streaming.
        const defaultsRecord = withDefaults as Record<string, unknown>;
        // #18007: forceStream providers must stream upstream even if the client body says false.
        const bodyDisablesStreamOptions =
          !isForceStreamProvider(this.provider) &&
          defaultsRecord.stream !== undefined &&
          defaultsRecord.stream !== true;
        if (bodyDisablesStreamOptions) {
          withDefaults = applyStreamUsageOptions(defaultsRecord, false);
        } else {
          const disableStreamOptions = credentials?.providerSpecificData?.disableStreamOptions;
          withDefaults = applyStreamUsageOptions(defaultsRecord, true, disableStreamOptions);
          if (!disableStreamOptions) {
            withDefaults = { ...(withDefaults as Record<string, unknown>), stream: true };
          }
        }
        // #18007: stream_options opt-out must not leave a client stream:false on the wire.
        if (!bodyDisablesStreamOptions && isForceStreamProvider(this.provider)) {
          withDefaults = { ...(withDefaults as Record<string, unknown>), stream: true };
        }
      } else if (!stream && Object.prototype.hasOwnProperty.call(withDefaults, "stream_options")) {
        // #3884: stream_options is only valid on streaming requests. NVIDIA NIM
        // (and the OpenAI spec) reject "Stream options can only be defined when
        // stream=True" on non-streaming calls. Strip any client-sent
        // stream_options when the outbound request is not streaming.
        const withoutStreamOptions = { ...withDefaults } as Record<string, unknown>;
        delete withoutStreamOptions.stream_options;
        withDefaults = withoutStreamOptions;
      } else if (
        (targetFormat === "openai-responses" || requestFormat === "openai-responses") &&
        Object.prototype.hasOwnProperty.call(withDefaults, "stream_options")
      ) {
        const withoutStreamOptions = { ...withDefaults } as Record<string, unknown>;
        delete withoutStreamOptions.stream_options;
        withDefaults = withoutStreamOptions;
      }

      // #1961: Map max_tokens -> max_completion_tokens for recent OpenAI models, and for Moondream,
      // which only documents the new name.
      if (targetFormat === "openai") {
        const usesNewLimitName =
          this.provider === "moondream" ||
          /^(?:openai\/)?(?:o1|o3|o4|gpt-(?:[5-9]|1\d)(?:[._-]|$))/i.test(model);
        if (usesNewLimitName && withDefaults && typeof withDefaults === "object") {
          const defaultsRecord = withDefaults as Record<string, unknown>;
          if ("max_tokens" in defaultsRecord) {
            defaultsRecord.max_completion_tokens = defaultsRecord.max_tokens;
            delete defaultsRecord.max_tokens;
          }
        }
      }

      if (this.provider === "openrouter") {
        const connectionPreset = getOpenRouterConnectionPreset(credentials?.providerSpecificData);
        if (connectionPreset && (withDefaults as Record<string, unknown>).preset === undefined) {
          withDefaults = {
            ...(withDefaults as Record<string, unknown>),
            preset: connectionPreset,
          };
        }
      }

      withDefaults = applyZaiGlm53OpenAIDefaults(this.provider, model, withDefaults, stream);
    }

    // Config-driven strip of params unsupported by the target provider/model
    // (e.g. claude-opus-4 deprecated `temperature` → Anthropic 400). Port from
    // 9router#7ae9fff6 (fixes upstream #1748). Rules live in
    // ../translator/paramSupport.ts so adding one means editing one table.
    if (typeof withDefaults === "object" && withDefaults !== null) {
      const bodyRecord = withDefaults as Record<string, unknown>;
      const outboundModel = typeof bodyRecord.model === "string" ? bodyRecord.model : model;
      withDefaults = mapNvidiaGlm52ReasoningParams(bodyRecord, this.provider, outboundModel);
      withDefaults = mapBasetenReasoningParams(withDefaults, this.provider, outboundModel);
      const outboundBody = withDefaults as Record<string, unknown>;
      stripUnsupportedParams(this.provider, outboundModel, outboundBody);
      applyNvidiaNimChatContract(this.provider, outboundModel, outboundBody);
    }

    // Apply modelIdPrefix from RegistryEntry (e.g. "accounts/fireworks/models/")
    // so registry can store short model IDs while the upstream API receives the full path.
    if (typeof withDefaults === "object" && withDefaults !== null) {
      const entry = getRegistryEntry(this.provider);
      if (entry?.modelIdPrefix) {
        const body = withDefaults as Record<string, unknown>;
        if (typeof body.model === "string") {
          // Skip prepending when the model already carries the canonical prefix OR any
          // other accepted fully-qualified prefix (e.g. Fireworks router IDs). #3133.
          const acceptedPrefixes = [entry.modelIdPrefix, ...(entry.acceptedModelIdPrefixes ?? [])];
          const alreadyQualified = acceptedPrefixes.some((prefix) =>
            (body.model as string).startsWith(prefix)
          );
          if (!alreadyQualified) {
            body.model = `${entry.modelIdPrefix}${body.model}`;
          }
        }
      }
    }

    // Reasoning models burn all of max_tokens on the thinking phase when the budget is too
    // small, leaving content empty (finish_reason: "length"); applies to all providers (#6912).
    if (typeof withDefaults === "object" && withDefaults !== null) {
      this.ensureThinkingBudget(withDefaults as Record<string, unknown>, model);
    }

    // 9router#1480: native Moonshot and DeepSeek providers 400 when a prior assistant turn lacks
    // reasoning_content (#20260). Scope to Moonshot/DeepSeek ids, or a registry entry opting in via
    // `requiresReasoningContentEcho` (e.g. `bai`'s DeepSeek resale, #13599). The field is
    // OpenAI-chat only: a Claude alternate (DeepSeek's /anthropic endpoint) carries thinking as
    // content blocks, so the placeholder stays off that wire.
    const reasoningEcho =
      targetFormat !== "claude" &&
      (this.provider === "kimi" ||
        this.provider === "moonshot" ||
        this.provider === "deepseek" ||
        !!getRegistryEntry(this.provider)?.requiresReasoningContentEcho);
    if (reasoningEcho) {
      const outboundModel =
        typeof (withDefaults as Record<string, unknown>)?.model === "string"
          ? ((withDefaults as Record<string, unknown>).model as string)
          : model;
      if (shouldInjectReasoningContentPlaceholder(reasoningEcho, this.provider, outboundModel)) {
        withDefaults = injectReasoningContentForThinkingModel(withDefaults);
      }
    }

    applyToolNameLengthAliases(
      withDefaults,
      resolveToolNameMaxLength(this.provider, credentials?.providerSpecificData)
    );

    if (this.provider === "workbuddy") {
      withDefaults = sanitizeWorkbuddyBody(withDefaults);
    }

    // Meta's Muse Code subscription gate 403s a request that declares a
    // function tool under an exact coding-agent name (read_file, bash, ...)
    // regardless of the client's identity. Rename those declarations to
    // OmniRoute-prefixed wire aliases and publish the ledger on _toolNameMap
    // so the response path restores the client's declared names.
    if (this.provider === "muse-code") {
      const aliases = sanitizeMuseCodeToolNames(withDefaults);
      if (aliases) attachMuseCodeToolNameMap(withDefaults, aliases);
    }

    return applyRegistryBodyRepairs(this.provider, withDefaults, credentials?.providerSpecificData);
  }

  // Reasoning models (ClinePass, OpenRouter, etc.) leave content empty when the reasoning
  // budget consumes all of max_tokens; bump max_tokens to a safe minimum when undersized.
  ensureThinkingBudget(body: Record<string, unknown>, model: string): Record<string, unknown> {
    if (!body) return body;

    const outboundModel = typeof body.model === "string" ? body.model : model;
    const entry = getRegistryEntry(this.provider);
    const modelEntry = entry?.models?.find((m) => m.id === outboundModel);
    if (!modelEntry?.supportsReasoning) return body;
    if (entry?.format === "claude" && isCacheWarmRequest(body)) return body;

    const extraBody = body.extra_body as Record<string, unknown> | undefined;
    const thinking = extraBody?.thinking as Record<string, unknown> | undefined;
    const effort = body.reasoning_effort;
    const reasoningEnabled =
      thinking?.type === "enabled" ||
      (typeof effort === "string" && effort !== "none" && effort !== "off") ||
      effort === true ||
      modelEntry.alwaysReasons === true;
    if (!reasoningEnabled) return body;

    const MIN_TOKENS = 4096;
    // #14888: unknown real limit (no maxOutputTokens) -> don't fabricate a 4096 ceiling.
    if (typeof modelEntry.maxOutputTokens !== "number" || modelEntry.maxOutputTokens <= 0) {
      return body;
    }
    const target = Math.min(MIN_TOKENS, modelEntry.maxOutputTokens);
    const current = body.max_tokens ?? body.max_completion_tokens;

    // #6912: keep whichever token key transformRequest already set (o1/o3/o4/gpt-5 use
    // max_completion_tokens) instead of re-introducing max_tokens alongside it.
    const tokenKey =
      body.max_completion_tokens !== undefined ? "max_completion_tokens" : "max_tokens";

    // #14888: a positive client budget is a choice. Raising it made reasoning
    // models spend the whole window on thinking and return empty content.
    // #17971: an ABSENT client cap must not become a 4096 ceiling (truncates long
    // reasoning outputs such as Codex compaction). Only repair an explicit invalid
    // value; always-reasoning models keep their declared limit as the floor (#13198).
    if (typeof current === "number" && current <= 0) {
      body[tokenKey] = target;
    } else if (current === undefined && modelEntry.alwaysReasons === true) {
      body[tokenKey] = modelEntry.maxOutputTokens;
    }
    return body;
  }

  /**
   * Refresh credentials via the centralized tokenRefresh service.
   * Delegates to getAccessToken() which handles all providers with
   * race-condition protection (deduplication via refreshPromiseCache).
   */
  async refreshCredentials(credentials, log) {
    if (this.provider === "gigachat") {
      if (!credentials.apiKey) return null;
      try {
        return await getGigachatAccessToken({
          credentials: credentials.apiKey,
        });
      } catch (error) {
        log?.error?.("TOKEN", `gigachat refresh error: ${error.message}`);
        return null;
      }
    }
    if (!credentials.refreshToken) return NO_REFRESH_NEEDED;
    try {
      return await getAccessToken(this.provider, credentials, log);
    } catch (error) {
      log?.error?.("TOKEN", `${this.provider} refresh error: ${error.message}`);
      return null;
    }
  }

  needsRefresh(credentials) {
    if (this.provider === "gigachat") {
      if (credentials.apiKey && !credentials.accessToken) return true;
      if (!credentials.expiresAt) return false;
    }
    return super.needsRefresh(credentials);
  }

  private hasUpstreamUrl({ body, credentials, model, stream }: ExecuteInput): boolean {
    if (Object.hasOwn(PROVIDERS, this.provider)) return true;
    if (this.provider.startsWith("openai-compatible-")) return true;
    if (this.provider.startsWith("anthropic-compatible-")) return true;
    const baseUrl = this.resolveBaseUrl(credentials, LOCAL_PROVIDERS[this.provider]?.localDefault);
    if (baseUrl.trim()) return true;

    // A specialized executor can supply its own endpoint, such as a deployment URL.
    return (
      this.buildUrl !== DefaultExecutor.prototype.buildUrl &&
      URL.canParse(this.buildUrlForBody(model, body, stream, 0, credentials))
    );
  }

  private async resolveOpenRouterExecuteInput(
    input: ExecuteInput
  ): Promise<{ input: ExecuteInput } | { errorResponse: Response }> {
    const body = input.body as Record<string, unknown>;
    const preset =
      body.preset === undefined
        ? getOpenRouterConnectionPreset(input.credentials?.providerSpecificData)
        : body.preset;
    const routing = await applyOpenRouterRouting(
      { ...body, model: body.model ?? input.model, ...(preset ? { preset } : {}) },
      "completion"
    );
    if ("error" in routing) {
      return { errorResponse: errorResponse(routing.status, routing.error) };
    }
    return { input: { ...input, body: routing.body } };
  }

  async execute(input: ExecuteInput) {
    const persistent = preparePublicPersistentExecution(input, this.provider);
    if (persistent.errorResponse) return { response: persistent.errorResponse };
    input = persistent.input;
    if (!this.hasUpstreamUrl(input)) {
      return { response: errorResponse(400, `No upstream URL configured for ${this.provider}`) };
    }
    if (this.provider === "openrouter") {
      const resolved = await this.resolveOpenRouterExecuteInput(input);
      if ("errorResponse" in resolved) return { response: resolved.errorResponse };
      input = resolved.input;
    }
    // Custom JSON API nodes keep their immutable openai-compatible id; the stored apiType
    // (copied from the node onto each connection) selects the business-endpoint executor.
    if (
      this.provider?.startsWith?.("openai-compatible-") &&
      isCustomJsonProviderData(input.credentials?.providerSpecificData)
    ) {
      return executeCustomJson(input, this.provider);
    }
    rejectStrictPool(input.validationDispatch, this.poolConfig);
    // #6846 Phase 1: per-connection nvidia concurrency cap — no-op for other providers.
    const releaseNvidiaSlot = await acquireNvidiaConcurrencySlot(
      this.provider,
      input.credentials?.connectionId
    );
    try {
      return await this.executeWithSessionPool(input);
    } finally {
      releaseNvidiaSlot?.();
    }
  }

  private async executeWithSessionPool(input: ExecuteInput) {
    const pool = this.getPool();
    if (!pool) return super.execute(input);

    const session = pool.acquire();
    if (session) {
      input.upstreamExtraHeaders = {
        ...session.buildHeaders(),
        ...input.upstreamExtraHeaders,
      };
    }

    let result;
    try {
      result = await super.execute(input);
    } catch (err) {
      if (session) {
        // A client abort says nothing about the session: do not cool a healthy one down.
        if (!isLocalStreamLifecycleError(err)) pool.reportCooldown(session);
        session.release();
      }
      throw err;
    }

    if (session) {
      try {
        const status = result?.response?.status;
        if (status === 429) {
          pool.reportCooldown(session);
        } else if (status >= 500) {
          pool.reportDead(session);
        } else {
          pool.reportSuccess(session);
        }
      } finally {
        session.release();
      }
    }

    return result;
  }
}

export default DefaultExecutor;
