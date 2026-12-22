/** The app's side of the Emissary engine (`EmissaryHost`). */
import { parseModel } from "@omniroute/open-sse/services/model.ts";
import type { EmissaryHost } from "@omniroute/open-sse/services/emissary/host.ts";
import type {
  EmissaryFactsLookup,
  EmissaryModelFacts,
} from "@omniroute/open-sse/services/emissary/routerConfig.ts";
import { resolveProviderAlias } from "@omniroute/open-sse/services/providerAlias.ts";

import { isNoLog } from "@/lib/compliance/noLog";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { isFlatRateProvider } from "@/lib/usage/flatRateProviders";
import { NOAUTH_PROVIDERS, resolveProviderId } from "@/shared/constants/providers";
import { WEB_COOKIE_PROVIDERS } from "@/shared/constants/providers/web-cookie";
import { isSubscriptionAuthType } from "@/shared/utils/autoDisableBanned";

/** Web sessions, except the two that don't make counts up, plus adapters without them. */
const NO_COUNT_PROVIDERS: ReadonlySet<string> = new Set([
  ...Object.keys(WEB_COOKIE_PROVIDERS).filter((id) => id !== "syntx" && id !== "chatgpt-web-codex"),
  "kiro",
  "amazon-q",
  "gitlab",
  "gitlab-duo",
  "nlpcloud",
  "replicate",
  "oneminai",
  "auggie",
  "devin",
  "devin-cli",
  "devin-cli-agentic",
  "cloudflare-playground",
  "duckduckgo-web",
]);

export function providerReportsUsage(provider: string): boolean {
  // The second lookup covers aliases only the provider catalog knows, such as `nw`.
  const id = resolveProviderId(resolveProviderAlias(provider) ?? provider);
  return !NO_COUNT_PROVIDERS.has(id);
}

async function lookupPrice(modelStr: string): Promise<EmissaryModelFacts["price"]> {
  const parsed = parseModel(modelStr);
  const provider = parsed.provider || parsed.providerAlias;
  if (!provider || !parsed.model) return null;
  if (isFlatRateProvider(provider) || Object.hasOwn(NOAUTH_PROVIDERS, provider)) return null;
  const { getPricingForModel } = await import("@/lib/db/settings/pricing");
  const row = await getPricingForModel(provider, parsed.model);
  const price = {
    input: Number(row?.input),
    output: Number(row?.output),
    cacheRead: Number(row?.cached),
    cacheWrite: Number(row?.cache_creation),
  };
  return Object.values(price).every(Number.isFinite) ? price : null;
}

export const lookupModelFacts: EmissaryFactsLookup = async (modelStr) => {
  const facts: EmissaryModelFacts = { price: null, contextWindow: null, supportsVision: null };
  try {
    facts.price = await lookupPrice(modelStr);
    const capabilities = getResolvedModelCapabilities(modelStr);
    facts.contextWindow = capabilities.contextWindow;
    facts.supportsVision = capabilities.supportsVision;
  } catch {
    // Unknown facts are omitted.
  }
  return facts;
};

/** What getModelInfo would hand chatCore. Lazy: only needed when usage is turned off. */
async function lookupModelFormats(modelStr: string, provider: string) {
  const [{ getModelInfo }, { comboModelAddress }] = await Promise.all([
    import("@/sse/services/model"),
    import("@/sse/handlers/chat/comboPreflightModelInfo"),
  ]);
  // Dispatch's address: a node's raw vendor/model is qualified with the node.
  const info = (await getModelInfo(comboModelAddress(modelStr, provider))) as {
    apiFormat?: unknown;
    targetFormat?: unknown;
  };
  return {
    ...(typeof info.apiFormat === "string" ? { apiFormat: info.apiFormat } : {}),
    ...(typeof info.targetFormat === "string" ? { targetFormat: info.targetFormat } : {}),
  };
}

export const emissaryHost: EmissaryHost = {
  modelFacts: lookupModelFacts,
  reportsUsage: providerReportsUsage,
  isSubscriptionAuth: isSubscriptionAuthType,
  isNoLog,
  modelFormats: lookupModelFormats,
};
