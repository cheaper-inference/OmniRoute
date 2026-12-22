/** The `router_config` sent with each route request, built from the combo and its live pool. */
import type { EmissaryRoutingConfig } from "./schema.ts";

const MAX_NAME_LENGTH = 100;

export interface EmissaryModelFacts {
  price: { input: number; output: number; cacheRead: number; cacheWrite: number } | null;
  contextWindow: number | null;
  supportsVision: boolean | null;
}

export type EmissaryFactsLookup = (modelStr: string) => Promise<EmissaryModelFacts>;

/** The value every target shares, or null when they differ or one is unknown. */
function agreed<T>(values: T[]): T | null {
  return values.every((value) => value === values[0]) ? values[0] : null;
}

/** All four prices, only when every target has the same complete, non-zero API price. */
function priceFields(
  targets: string[],
  facts: EmissaryModelFacts[],
  subscriptionModels: ReadonlySet<string>
): Record<string, number> {
  const price = facts[0].price;
  if (!price || targets.some((target) => subscriptionModels.has(target))) return {};
  const keys = ["input", "output", "cacheRead", "cacheWrite"] as const;
  const usable = keys.every(
    (key) => price[key] > 0 && facts.every((fact) => fact.price?.[key] === price[key])
  );
  if (!usable) return {};
  return {
    input_per_mtok: price.input,
    output_per_mtok: price.output,
    cache_read_per_mtok: price.cacheRead,
    cache_write_per_mtok: price.cacheWrite,
  };
}

export async function buildRouterConfig(args: {
  config: EmissaryRoutingConfig;
  comboName: string;
  enabledModels: ReadonlySet<string>;
  subscriptionModels: ReadonlySet<string>;
  forceZdr: boolean;
  facts: EmissaryFactsLookup;
}): Promise<Record<string, unknown>> {
  const { config, comboName, enabledModels, subscriptionModels, forceZdr, facts } = args;
  const targetModels = await Promise.all(
    config.models.map(async ({ label, targets, effortRouting }) => {
      const targetFacts = await Promise.all(targets.map(facts));
      const contextWindow = agreed(targetFacts.map((fact) => fact.contextWindow));
      const supportsVision = agreed(targetFacts.map((fact) => fact.supportsVision));
      return {
        name: label,
        model_id: targets[0],
        enabled: label === config.default || targets.some((target) => enabledModels.has(target)),
        effort_routing_enabled: effortRouting,
        ...priceFields(targets, targetFacts, subscriptionModels),
        ...(contextWindow === null ? {} : { context_window: contextWindow }),
        ...(supportsVision === null ? {} : { supports_vision: supportsVision }),
      };
    })
  );
  return {
    name: comboName.slice(0, MAX_NAME_LENGTH),
    router_model: config.routerModel,
    default: config.default,
    is_zdr: forceZdr || config.isZdr,
    ...(config.confidence === undefined ? {} : { confidence: config.confidence }),
    target_models: targetModels,
  };
}
