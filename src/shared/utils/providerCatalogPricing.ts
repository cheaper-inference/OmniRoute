import { getPricingForModel as getDefaultPricingForModel } from "@/shared/constants/pricing";
import { isFreeModel } from "@/shared/utils/freeModels";

/** A published rate takes precedence over the generic entry, even when both rates are zero. */
export function resolveProviderCatalogPricing<
  T extends { inputCostPer1M: number; outputCostPer1M: number; isFree: boolean },
>(provider: string, model: string, normalized: string, readGeneric: () => T | undefined) {
  const defaultPricing = getDefaultPricingForModel(provider, model);
  if (defaultPricing) {
    const inputCostPer1M = Number(defaultPricing.input);
    const outputCostPer1M = Number(defaultPricing.output);
    if (Number.isFinite(inputCostPer1M) && Number.isFinite(outputCostPer1M)) {
      return {
        inputCostPer1M,
        outputCostPer1M,
        isFree: inputCostPer1M === 0 && outputCostPer1M === 0,
        isEstimated: false,
      };
    }
  }
  const genericHit = readGeneric();
  if (genericHit) return { ...genericHit, isEstimated: false };
  if (isFreeModel(provider, { id: normalized }))
    return { inputCostPer1M: 0, outputCostPer1M: 0, isFree: true, isEstimated: false };
  return undefined;
}
