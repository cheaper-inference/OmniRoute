/**
 * Image Generation Provider Registry
 *
 * Defines providers that support the /v1/images/generations endpoint.
 * Each provider has its own request format and endpoint.
 */

import { renameMergedProviderPrefix } from "./mergedProviders.ts";
import { resolveRegisteredFeatureFlag } from "@/shared/utils/featureFlagResolverBridge.ts";
import { hasUnsafeModelIdSyntax } from "../utils/modelIdSafety.ts";
import { getModelsByProviderId } from "./providerModels.ts";
import {
  type ImageModelEntry,
  type ImageProviderConfig,
  type ImageModelAliasEntry,
  type ImageCatalogModelEntry,
  XAI_IMAGE_CONFIG,
  XAI_API_KEY_IMAGE_PROVIDER,
  XAI_SUBSCRIPTION_IMAGE_PROVIDERS,
  IMAGE_MODEL_ALIASES,
  IMAGE_PROVIDERS,
} from "./imageRegistryData.ts";

export {
  type ImageModelEntry,
  type ImageProviderConfig,
  type ImageModelAliasEntry,
  type ImageCatalogModelEntry,
  XAI_IMAGE_CONFIG,
  XAI_API_KEY_IMAGE_PROVIDER,
  XAI_SUBSCRIPTION_IMAGE_PROVIDERS,
  IMAGE_PROVIDERS,
};

export function isGrokSubscriptionImagesEnabled(): boolean {
  try {
    return resolveRegisteredFeatureFlag("GROK_SUBSCRIPTION_IMAGES_ENABLED");
  } catch (error: unknown) {
    console.error(
      "[imageRegistry] Failed to resolve GROK_SUBSCRIPTION_IMAGES_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    const envValue = process.env.GROK_SUBSCRIPTION_IMAGES_ENABLED;
    return envValue === "true" || envValue === "1" || envValue === "yes";
  }
}

function visibleImageProviders(): Record<string, ImageProviderConfig> {
  if (!isGrokSubscriptionImagesEnabled()) return IMAGE_PROVIDERS;
  return { ...IMAGE_PROVIDERS, ...XAI_SUBSCRIPTION_IMAGE_PROVIDERS };
}

type ResolvedImageModelAlias = { provider: string; model: string };

/** Resolve an exact image-model alias without applying provider-prefix fallbacks. */
function resolveImageModelAlias(modelStr: string): ResolvedImageModelAlias | null {
  const alias = IMAGE_MODEL_ALIASES[modelStr];
  return alias ? { provider: alias.provider, model: alias.model } : null;
}

// A bare alias may only rewrite a provider-prefixed model when it stays on the
// SAME provider (e.g. `antigravity/gemini-3.1-flash-image-preview` →
// antigravity's callable `gemini-3.1-flash-image`). A cross-provider bare alias
// must NOT override an explicit prefix — #9982 removed the unconditional bare
// fallback because `fal-ai/flux-2-max` was being hijacked to black-forest-labs
// by the bare `flux-2-max` alias.
/** Resolve a bare alias only when it remains on the explicitly selected provider. */
function resolveSameProviderBareAlias(
  providerId: string,
  model: string
): ResolvedImageModelAlias | null {
  const aliased = resolveImageModelAlias(model);
  return aliased && aliased.provider === providerId ? aliased : null;
}

/** Find a provider model by callable id or catalog id. */
function findImageModelConfig(providerId: string, modelId: string): ImageModelEntry | null {
  const provider = visibleImageProviders()[providerId];
  if (!provider) return null;
  return (
    provider.models.find((model) => model.id === modelId || model.catalogId === modelId) || null
  );
}

/** Convert an image catalog id to the provider's callable model id. */
function resolveImageProviderModelId(providerId: string, modelId: string): string {
  // Fal owns both the OmniRoute provider label and some native endpoint owners.
  // Retained native registry IDs must survive removal of the outer selection prefix.
  if (providerId === "fal-ai") {
    const native = findImageModelConfig(providerId, `fal-ai/${modelId}`);
    if (native) return native.id;
  }
  return findImageModelConfig(providerId, modelId)?.id || modelId;
}

// Kept out of getImageModelEntry() (which sits at the complexity-ratchet cap) — an
// alias can override imageRequired directly, else it falls back to its target
// model's own flag. Consumers coerce the result with Boolean(), so no `?? false`.
/** Resolve whether an alias target requires an image input. */
function resolveAliasImageRequired(
  alias: ImageModelAliasEntry,
  modelConfig: ImageModelEntry | null
): boolean | undefined {
  return alias.imageRequired ?? modelConfig?.imageRequired;
}

/**
 * Get image provider config by ID
 */
export function getImageProvider(providerId: string): ImageProviderConfig | null {
  const providers = visibleImageProviders();
  if (providers[providerId]) return providers[providerId];
  if (!providerId) return null;
  for (const config of Object.values(providers)) {
    if (config.alias === providerId) return config;
  }
  return null;
}

/**
 * Parse image model string (format: "provider/model")
 * Returns { provider, model }
 */
export type ImageModelResolveOptions = {
  /** Bare ids that this provider also serves resolve to it. Prefixed ids are unchanged. */
  preferProvider?: string;
};

/** A bare id served by `preferProvider`, or null when that provider does not list it. */
function resolvePreferredBareImageModel(
  modelStr: string,
  preferProvider: string | undefined
): { provider: string; model: string } | null {
  if (!preferProvider) return null;
  const providers = visibleImageProviders();
  const config =
    providers[preferProvider] ??
    Object.values(providers).find((entry) => entry.alias === preferProvider);
  if (!config || config.authHeader === "cookie") return null;
  const modelConfig = config.models.find(
    (model) => model.id === modelStr || model.catalogId === modelStr
  );
  if (!modelConfig && !config.routingAliases?.includes(modelStr)) return null;
  return { provider: config.id, model: modelConfig?.id || modelStr };
}

export function parseImageModel(
  modelStr: string | null | undefined,
  options?: ImageModelResolveOptions
): {
  provider: string | null;
  model: string | null;
} {
  if (!modelStr || hasUnsafeModelIdSyntax(modelStr)) return { provider: null, model: null };

  modelStr = renameMergedProviderPrefix(modelStr);
  const directAlias = resolveImageModelAlias(modelStr);
  if (directAlias) {
    return directAlias;
  }

  // Try each provider prefix
  for (const [providerId, config] of Object.entries(visibleImageProviders())) {
    if (modelStr.startsWith(providerId + "/")) {
      const model = modelStr.slice(providerId.length + 1);
      const aliased =
        resolveImageModelAlias(`${providerId}/${model}`) ||
        resolveSameProviderBareAlias(providerId, model);
      return (
        aliased || { provider: providerId, model: resolveImageProviderModelId(providerId, model) }
      );
    }
    // Check alias if available
    if (config.alias && modelStr.startsWith(config.alias + "/")) {
      const model = modelStr.slice(config.alias.length + 1);
      const aliased =
        resolveImageModelAlias(`${providerId}/${model}`) ||
        resolveSameProviderBareAlias(providerId, model);
      return (
        aliased || { provider: providerId, model: resolveImageProviderModelId(providerId, model) }
      );
    }
  }

  // No provider prefix — an explicit preference wins over the first scan hit.
  // Prefixed ids already returned above, so `openai/gpt-image-2` stays on OpenAI.
  const preferred = resolvePreferredBareImageModel(modelStr, options?.preferProvider);
  if (preferred) return preferred;

  // Try to find the model in every provider, excluding cookie-auth (web) bridges
  for (const [providerId, config] of Object.entries(visibleImageProviders())) {
    const modelConfig = config.models.find(
      (model) =>
        !model.requireProviderPrefix && (model.id === modelStr || model.catalogId === modelStr)
    );
    if (
      config.authHeader !== "cookie" &&
      (config.routingAliases?.includes(modelStr) || modelConfig)
    ) {
      return { provider: providerId, model: modelConfig?.id || modelStr };
    }
  }

  return { provider: null, model: modelStr };
}

/**
 * Get all image models as a flat list
 */
function imageProviderCatalogEntries(
  providerId: string,
  config: ImageProviderConfig
): ImageCatalogModelEntry[] {
  return config.models.map((model) => ({
    id: `${providerId}/${model.catalogId || model.id}`,
    name: model.name,
    provider: providerId,
    supportedSizes: model.supportedSizes || config.supportedSizes,
    inputModalities: model.inputModalities || ["text"],
    description: model.description || undefined,
    mediaCapabilities: model.mediaCapabilities,
  }));
}

function imageAliasCatalogEntry(
  alias: string,
  target: ImageModelAliasEntry
): ImageCatalogModelEntry | null {
  if (!target.listInCatalog) return null;

  const providerConfig = visibleImageProviders()[target.provider];
  const modelConfig = findImageModelConfig(target.provider, target.model);
  return {
    id: alias,
    name: target.name || modelConfig?.name || alias,
    provider: target.provider,
    supportedSizes: providerConfig?.supportedSizes || [],
    inputModalities: target.inputModalities || modelConfig?.inputModalities || ["text"],
    description: target.description || modelConfig?.description || undefined,
  };
}

export function getAllImageModels(): ImageCatalogModelEntry[] {
  const providerModels = Object.entries(visibleImageProviders()).flatMap(([providerId, config]) =>
    imageProviderCatalogEntries(providerId, config)
  );
  const aliasModels = Object.entries(IMAGE_MODEL_ALIASES).flatMap(([alias, target]) => {
    const entry = imageAliasCatalogEntry(alias, target);
    return entry ? [entry] : [];
  });
  return [...providerModels, ...aliasModels];
}

export function getImageModelAliases() {
  return IMAGE_MODEL_ALIASES;
}

/**
 * #6457 — precise provider+modelId membership check against the image registry.
 * Unlike getImageModelEntry() (which also resolves bare aliases and unprefixed
 * ids by scanning every provider), this only answers "is `modelId` registered
 * as an image model under this exact `providerId`?" — used by the chat catalog
 * builder to keep upstream-discovered models (e.g. HuggingFace's live
 * `/v1/models`, which returns image/diffusion models with no modality field)
 * out of the chat listing when they are already known image-only models.
 */
export function isRegisteredImageModel(providerId: string, modelId: string): boolean {
  return Boolean(findImageModelConfig(providerId, modelId));
}

/** Whether the provider's image model also answers text on the chat endpoint. */
export function isChatCapableImageModel(providerId: string, modelId: string): boolean {
  return findImageModelConfig(providerId, modelId)?.chatCapable === true;
}

export function getImageModelEntry(modelStr: string | null | undefined): {
  provider: string;
  model: string;
  inputModalities: string[];
  imageRequired?: boolean;
  editOnly?: boolean;
  description?: string;
} | null {
  if (!modelStr) return null;

  const alias = IMAGE_MODEL_ALIASES[modelStr];
  if (alias) {
    const modelConfig = findImageModelConfig(alias.provider, alias.model);
    return {
      provider: alias.provider,
      model: alias.model,
      inputModalities: alias.inputModalities || modelConfig?.inputModalities || ["text"],
      imageRequired: resolveAliasImageRequired(alias, modelConfig),
      editOnly: modelConfig?.editOnly,
      description: alias.description || modelConfig?.description || undefined,
    };
  }

  const { provider, model } = parseImageModel(modelStr);
  if (!provider || !model) return null;

  const modelConfig = findImageModelConfig(provider, model);
  if (!modelConfig) return null;

  return {
    provider,
    model,
    inputModalities: modelConfig.inputModalities || ["text"],
    imageRequired: modelConfig.imageRequired,
    editOnly: modelConfig.editOnly,
    description: modelConfig.description || undefined,
  };
}

/**
 * Image-registry model whose provider/model pair the chat catalog does not also list, so
 * /v1/chat/completions cannot serve it (#6457). Dual-purpose models (e.g. Codex GPT-5.5)
 * are in both and stay chat-capable — unless every chat-catalog model of the provider is
 * an image model: Leonardo and Ideogram have no chat API, and their chat rows exist only
 * so the provider page lists the models. OpenRouter's chat list names only `auto`, so its
 * image models that also answer text say so with `chatCapable`.
 */
export function isImageOnlyModel(modelStr: string): boolean {
  const entry = getImageModelEntry(modelStr);
  if (!entry || isChatCapableImageModel(entry.provider, entry.model)) return false;
  const chatModels = getModelsByProviderId(entry.provider);
  if (!chatModels.some((model) => model.id === entry.model)) return true;
  const imageModelIds = new Set(
    (getImageProvider(entry.provider)?.models ?? []).map((model) => model.id)
  );
  return chatModels.every((model) => imageModelIds.has(model.id));
}

/** Image input is mandatory only for edit-only models (`["image"]`, no `"text"`). Dual-modality models also accept pure t2i. */
export function modalitiesRequireImageInput(inputModalities: unknown): boolean {
  const list = Array.isArray(inputModalities) ? inputModalities : ["text"];
  return list.includes("image") && !list.includes("text");
}
