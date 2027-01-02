/**
 * chatCore wire target-format resolver (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Pure resolution of the provider alias + the upstream target format used to translate the request.
 * Model/custom overrides win first. A declared connection-level alternate protocol wins next. A
 * Responses-shaped inbound request otherwise keeps the Responses wire format, except for custom
 * OpenAI-compatible connections explicitly configured for Chat.
 * AgentRouter defaults Responses-only models to Responses, otherwise inheriting the inbound
 * protocol when no explicit connection override exists.
 * Returns both `alias` (reused by the handler when stripping the `alias/` prefix off the upstream
 * model id) and `targetFormat`.
 */

import { customAlibabaProviderBaseUrl } from "../../executors/default/alternateUrl.ts";
import { detectAzureUrlFormat } from "../../config/azureAi.ts";
import { PROVIDER_ID_TO_ALIAS, getModelTargetFormat } from "../../config/providerModels.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import { resolveAlternateFormat } from "../../config/providers/alternateFormats.ts";
import { chooseDotHooshFormat } from "../../config/providers/registry/dothoosh/index.ts";
import { getTargetFormat } from "../../services/provider.ts";
import { FORMATS } from "../../translator/formats.ts";

const AGENTROUTER_RESPONSES_MODELS = new Set(["gpt-6-astra", "gpt-6.1-sol", "gpt-5.6-sol"]);

/** Whether a request to this provider may keep the protocol of its client. */
function mayFollowClient(provider: string, sourceFormat: string): boolean {
  if (getRegistryEntry(provider)?.followsClientProtocol) return true;
  return (
    sourceFormat === FORMATS.CLAUDE &&
    /^(1|true|yes|on)$/i.test((process.env.CLAUDE_CLIENT_ANTHROPIC_ENDPOINT || "").trim())
  );
}

/**
 * For every client when the registry entry says `followsClientProtocol`, and otherwise
 * opt-in (CLAUDE_CLIENT_ANTHROPIC_ENDPOINT): a Claude-format client reaches a provider through the
 * provider's declared Anthropic alternate, so the OpenAI hub does not drop Claude-only fields.
 * Returns the connection data with `targetFormat: "claude"`, which the existing alternate
 * handling turns into the right body format, URL and auth header together. Returns the input
 * unchanged when neither applies, the connection already chose a protocol or has its own base URL,
 * a model-level format applies, or the provider declares no alternate for the client's protocol.
 */
export function applyClientProtocolAlternate<T>(opts: {
  provider: string;
  resolvedModel: string;
  sourceFormat?: string;
  customModelTargetFormat: string | undefined;
  providerSpecificData: T;
}): T | (Record<string, unknown> & { targetFormat: string }) {
  const { provider, resolvedModel, sourceFormat, customModelTargetFormat, providerSpecificData } =
    opts;
  if (!sourceFormat || customModelTargetFormat || !mayFollowClient(provider, sourceFormat)) {
    return providerSpecificData;
  }
  const existing = (providerSpecificData ?? {}) as { targetFormat?: unknown };
  const isSet = (value: unknown) => typeof value === "string" && value !== "";
  // A connection with its own address keeps its format: that server may not speak the other one.
  // The form of some providers saves one of their own presets there, which is not such an address.
  if (isSet(existing.targetFormat) || customAlibabaProviderBaseUrl(provider, existing)) {
    return providerSpecificData;
  }
  const alias = PROVIDER_ID_TO_ALIAS[provider] || provider;
  if (getModelTargetFormat(alias, resolvedModel)) return providerSpecificData;
  const candidate = { ...existing, targetFormat: sourceFormat };
  return resolveAlternateFormat(getRegistryEntry(provider), candidate)
    ? candidate
    : providerSpecificData;
}

/**
 * `resolveChatCoreTargetFormat` for a connection. With CLAUDE_CLIENT_ANTHROPIC_ENDPOINT on, a Claude
 * client first gets the provider's Anthropic alternate (`applyClientProtocolAlternate`). The returned
 * `credentials` are the ones the executors must read, so body format, URL and auth header switch
 * together; they are the input object when nothing changes.
 */
export function resolveConnectionTargetFormat<
  C extends { providerSpecificData?: unknown } | null | undefined,
>(
  credentials: C,
  opts: Omit<TargetFormatOptions, "providerSpecificData">
): ChatCoreTargetFormat & { credentials: C } {
  const providerSpecificData = credentials
    ? applyClientProtocolAlternate({
        ...opts,
        providerSpecificData: credentials.providerSpecificData,
      })
    : undefined;
  return {
    ...resolveChatCoreTargetFormat({ ...opts, providerSpecificData }),
    credentials:
      providerSpecificData === credentials?.providerSpecificData
        ? credentials
        : { ...credentials, providerSpecificData },
  };
}

type TargetFormatOptions = {
  provider: string;
  resolvedModel: string;
  apiFormat: string | undefined;
  sourceFormat?: string;
  isResponsesRequest?: boolean;
  customModelTargetFormat: string | undefined;
  providerSpecificData: unknown;
  supportedFormats?: readonly string[];
  nativeXaiResponsesPassthrough?: boolean;
  nativeOpenAICompatibleResponsesPassthrough?: boolean;
};

export function isPublicOpenAIConnection(providerSpecificData: unknown): boolean {
  const connection = providerSpecificData as Record<string, unknown> | null | undefined;
  return !connection?.targetFormat && !connection?.apiType && !connection?.baseUrl;
}

function preferOpenAIResponses(opts: TargetFormatOptions): boolean {
  if (opts.provider !== "openai" || !opts.isResponsesRequest) return false;
  if (
    opts.sourceFormat !== FORMATS.OPENAI_RESPONSES ||
    opts.apiFormat ||
    opts.customModelTargetFormat
  )
    return false;
  return (
    isPublicOpenAIConnection(opts.providerSpecificData) &&
    getRegistryEntry("openai")?.models?.some(
      (model) => model.id === opts.resolvedModel && model.supportsResponses
    ) === true
  );
}

export function resolveChatCoreTargetFormat(opts: TargetFormatOptions): ChatCoreTargetFormat {
  const configured = resolveConfiguredTargetFormat(opts);
  if (configured.targetFormat !== FORMATS.OPENAI || !preferOpenAIResponses(opts)) {
    return configured;
  }
  return { ...configured, targetFormat: FORMATS.OPENAI_RESPONSES, automaticOpenAIResponses: true };
}

// Classic Azure endpoints (*.openai.azure.com and *.cognitiveservices.azure.com without /v1)
// only serve /openai/deployments/<model>/chat/completions, never /responses (#25084).
function resolveClassicAzureFallbackTargetFormat(
  provider: string,
  targetFormat: string,
  providerSpecificData: unknown
): string {
  if (provider !== "azure-ai" || targetFormat !== FORMATS.OPENAI_RESPONSES) {
    return targetFormat;
  }
  const azureBaseUrl =
    providerSpecificData && typeof providerSpecificData === "object"
      ? (providerSpecificData as { baseUrl?: unknown }).baseUrl
      : null;
  return typeof azureBaseUrl === "string" && detectAzureUrlFormat(azureBaseUrl) === "classic"
    ? FORMATS.OPENAI
    : targetFormat;
}

/**
 * Azure AI Foundry (#25084): the model family picks Responses only when nobody chose a protocol. One
 * saved for the model, or `apiType: "chat"` on the connection, wins.
 */
function resolveModelTargetFormat(alias: string, opts: TargetFormatOptions): string | null {
  const connection = opts.providerSpecificData as { apiType?: unknown } | null | undefined;
  const chosen = Boolean(opts.customModelTargetFormat) || connection?.apiType === "chat";
  if (opts.provider === "azure-ai" && chosen) return null;
  return getModelTargetFormat(alias, opts.resolvedModel);
}

function resolveConfiguredTargetFormat(opts: TargetFormatOptions) {
  const {
    provider,
    resolvedModel,
    apiFormat,
    sourceFormat,
    customModelTargetFormat,
    providerSpecificData,
    nativeXaiResponsesPassthrough = false,
    nativeOpenAICompatibleResponsesPassthrough = false,
  } = opts;
  const alias = PROVIDER_ID_TO_ALIAS[provider] || provider;
  const modelTargetFormat = resolveModelTargetFormat(alias, opts);
  const explicitConnectionTargetFormat = (
    providerSpecificData as { targetFormat?: unknown } | null | undefined
  )?.targetFormat;
  if (provider === "dothoosh") {
    return {
      alias,
      targetFormat: chooseDotHooshFormat(
        resolvedModel,
        opts.supportedFormats,
        sourceFormat,
        explicitConnectionTargetFormat
      ),
    };
  }
  const inferredAgentRouterTargetFormat =
    provider === "agentrouter" &&
    !(typeof explicitConnectionTargetFormat === "string" && explicitConnectionTargetFormat)
      ? AGENTROUTER_RESPONSES_MODELS.has(resolvedModel)
        ? FORMATS.OPENAI_RESPONSES
        : sourceFormat === FORMATS.OPENAI_RESPONSES ||
            sourceFormat === FORMATS.OPENAI ||
            sourceFormat === FORMATS.CLAUDE
          ? sourceFormat
          : undefined
      : undefined;
  const providerTargetFormat = getTargetFormat(provider, providerSpecificData);
  const declaredConnectionAlternate = resolveAlternateFormat(
    getRegistryEntry(provider),
    providerSpecificData
  );
  const customOpenAICompatible = provider.startsWith("openai-compatible-");
  // #8994: model-level targetFormat overrides (from registry or custom-model DB override)
  // take precedence over apiFormat="responses" — otherwise Vertex Claude models with
  // targetFormat="claude" get wrongly routed to OpenAI Responses format.
  // #9161: a custom OpenAI-compatible Chat connection must likewise keep its configured
  // outbound protocol when a Responses-shaped client (for example Codex) calls /responses.
  // Registry-declared connection alternates are equally explicit: a DeepSeek connection set to
  // Anthropic must stay on /anthropic/v1/messages even when the caller speaks Responses.
  let targetFormat =
    modelTargetFormat ||
    customModelTargetFormat ||
    declaredConnectionAlternate?.format ||
    (apiFormat === "responses" && !customOpenAICompatible
      ? FORMATS.OPENAI_RESPONSES
      : inferredAgentRouterTargetFormat || providerTargetFormat);
  if (nativeXaiResponsesPassthrough || nativeOpenAICompatibleResponsesPassthrough) {
    targetFormat = FORMATS.OPENAI_RESPONSES;
  }
  if (targetFormat === FORMATS.OPENAI_RESPONSE) targetFormat = FORMATS.OPENAI_RESPONSES;
  targetFormat = resolveClassicAzureFallbackTargetFormat(
    provider,
    targetFormat,
    providerSpecificData
  );
  // Kimi Code speaks Responses only when the connection saved that choice; the executor reads the
  // same answer, so the translator and the executor cannot disagree.
  if (
    (provider === "kimi-coding" || provider === "kimi-coding-apikey") &&
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    declaredConnectionAlternate?.format !== FORMATS.OPENAI_RESPONSES
  ) {
    targetFormat = providerTargetFormat;
  }
  return { alias, targetFormat };
}

export type ChatCoreTargetFormat = ReturnType<typeof resolveConfiguredTargetFormat> & {
  automaticOpenAIResponses?: boolean;
};
