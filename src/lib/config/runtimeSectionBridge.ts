/**
 * Runtime-settings section appliers registry. runtimeSettings applies
 * sections by dynamically importing owning modules (payloadRules,
 * cacheControlSettings, usageTracking, modelsDevSync); those modules import
 * settings/readers back. Registering appliers here keeps runtimeSettings
 * one-way: owners register at init, runtimeSettings dispatches via bridge
 * with a dynamic-import fallback on first touch.
 */
export type CacheControlInvalidator = () => void;
export type UsageBufferApplier = (n: number | null) => void;
export type PayloadRulesApplier = (rules: unknown) => Promise<void> | void;
export type ModelsDevSyncApplier = (args: {
  previousSnapshot: Record<string, unknown>;
  currentSnapshot: Record<string, unknown>;
  force: boolean;
}) => Promise<void> | void;

let cacheControlFn: CacheControlInvalidator | null = null;
let usageBufferFn: UsageBufferApplier | null = null;
let payloadRulesFn: PayloadRulesApplier | null = null;
let modelsDevSyncFn: ModelsDevSyncApplier | null = null;

export function registerRuntimeSectionAppliers(fns: {
  invalidateCacheControl?: CacheControlInvalidator;
  applyUsageBuffer?: UsageBufferApplier;
  applyPayloadRules?: PayloadRulesApplier;
  applyModelsDevSync?: ModelsDevSyncApplier;
}): void {
  if (fns.invalidateCacheControl) cacheControlFn = fns.invalidateCacheControl;
  if (fns.applyUsageBuffer) usageBufferFn = fns.applyUsageBuffer;
  if (fns.applyPayloadRules) payloadRulesFn = fns.applyPayloadRules;
  if (fns.applyModelsDevSync) modelsDevSyncFn = fns.applyModelsDevSync;
}

export function getCacheControlInvalidator(): CacheControlInvalidator | null {
  return cacheControlFn;
}
export function getUsageBufferApplier(): UsageBufferApplier | null {
  return usageBufferFn;
}
export function getPayloadRulesApplier(): PayloadRulesApplier | null {
  return payloadRulesFn;
}
export function getModelsDevSyncApplier(): ModelsDevSyncApplier | null {
  return modelsDevSyncFn;
}
