import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { isProviderSite } from "@omniroute/open-sse/config/providerSites.ts";
import { normalizeOpenAIChatUrl } from "@omniroute/open-sse/executors/default/urlNormalizers.ts";
import { normalizeBaseUrl } from "@omniroute/open-sse/utils/urlSanitize.ts";
import { isAlibabaRegionalProvider } from "@/shared/constants/alibabaProviderRegions";

/** Executors that send the chat to `providerSpecificData.baseUrl`. The others have a fixed address. */
const EXECUTORS_USING_SAVED_ADDRESS = new Set(["default", "inf-code"]);

/** Listed as "default" in the registry, but their own executor keeps a fixed address. */
const FIXED_ADDRESS_PROVIDERS = new Set(["oneminai"]);

/** Validators that only know the provider's own server. */
const PROVIDER_SERVER_VALIDATORS = new Set([
  "aihorde",
  "aimlapi",
  "akashml",
  "byteplus",
  "bytez",
  "cloudgpu",
  "dothoosh",
  "huggingface",
  "kie",
  "longcat",
  "martllm",
  "moondream",
  "voight",
]);

type ProviderSpecificData = { baseUrl?: unknown } | null | undefined;

/**
 * The connection's own chat endpoint, or null when its requests go to the provider. The key of
 * such a connection is the one of that server, so that server is asked whether it is valid.
 */
function savedChatUrl(provider: string, data: ProviderSpecificData): string | null {
  const address = data?.baseUrl;
  if (typeof address !== "string" || address.trim() === "") return null;
  const entry = getRegistryEntry(provider);
  if (entry?.format !== "openai" || FIXED_ADDRESS_PROVIDERS.has(provider)) return null;
  if (!EXECUTORS_USING_SAVED_ADDRESS.has(entry.executor ?? "default")) return null;
  return isProviderSite(provider, address) ? null : normalizeOpenAIChatUrl(address);
}

/** Whether the chat of this connection goes to a server that is not the provider's. */
export function usesOwnServer(provider: string, data: ProviderSpecificData): boolean {
  return !isAlibabaRegionalProvider(provider) && savedChatUrl(provider, data) !== null;
}

const SAVED_ENDPOINT = /\/(?:chat(?:\/completions)?|responses|messages|embeddings|rerank)$/;

/**
 * Where the connection's own server serves `endpoint`, next to its chat endpoint. Null when the
 * requests of the connection go to the provider.
 */
export function ownServerEndpoint(
  provider: string,
  data: ProviderSpecificData,
  endpoint: "embeddings" | "rerank"
): string | null {
  if (!usesOwnServer(provider, data)) return null;
  const saved = normalizeBaseUrl(data?.baseUrl as string);
  const base = SAVED_ENDPOINT.test(saved) ? saved : normalizeOpenAIChatUrl(saved);
  return `${base.replace(SAVED_ENDPOINT, "")}/${endpoint}`;
}

/** Whether the provider's dedicated validator can check the key of this connection. */
export function canUseProviderValidator(provider: string, data: ProviderSpecificData): boolean {
  return !PROVIDER_SERVER_VALIDATORS.has(provider) || savedChatUrl(provider, data) === null;
}

/** Where the generic probe asks about a key: the connection's own server, or the provider's. */
export function keyCheckTarget(provider: string, data: ProviderSpecificData, baseUrl: string) {
  if (isAlibabaRegionalProvider(provider)) return { baseUrl, modelsUrl: "" };
  const ownChatUrl = savedChatUrl(provider, data);
  if (ownChatUrl) return { baseUrl: ownChatUrl, modelsUrl: "" };
  const entry = getRegistryEntry(provider);
  return { baseUrl, modelsUrl: entry?.testKeyModelsUrl || entry?.modelsUrl };
}
