/** The app's side of the Emissary engine (`EmissaryHost`). */
import { parseModel } from "@omniroute/open-sse/services/model.ts";
import type { EmissaryHost } from "@omniroute/open-sse/services/emissary/host.ts";
import type {
  EmissaryFactsLookup,
  EmissaryModelFacts,
} from "@omniroute/open-sse/services/emissary/routerConfig.ts";

import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { isFlatRateProvider } from "@/lib/usage/flatRateProviders";
import { NOAUTH_PROVIDERS } from "@/shared/constants/providers";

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

export const emissaryHost: EmissaryHost = { modelFacts: lookupModelFacts };
