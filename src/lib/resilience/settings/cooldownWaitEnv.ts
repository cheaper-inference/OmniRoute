/**
 * Environment defaults for the two in-request cooldown waits. An env value only replaces a
 * built-in default: a value saved in Settings → Resilience still wins. An unset or
 * non-numeric value keeps the default, and every number is held to the same limits as a
 * saved one, so the budget is never smaller than one wait.
 */
import type { ComboCooldownWaitSettings, WaitForCooldownSettings } from "./types";
import {
  normalizeComboCooldownWaitSettings,
  normalizeWaitForCooldownSettings,
  parseFeatureFlagBoolean,
  toInteger,
} from "./normalize";

export function applyWaitForCooldownEnv(builtIn: WaitForCooldownSettings): WaitForCooldownSettings {
  const maxWaitMs = toInteger(process.env.WAIT_FOR_COOLDOWN_MAX_WAIT_MS, builtIn.maxRetryWaitMs);
  const limits = normalizeWaitForCooldownSettings(
    {
      // Stored in whole seconds: round up, so a sub-second value is not read as "off".
      maxRetryWaitSec: Math.ceil(maxWaitMs / 1000),
      maxRetries: process.env.WAIT_FOR_COOLDOWN_MAX_ATTEMPTS,
      budgetMs: process.env.WAIT_FOR_COOLDOWN_BUDGET_MS,
    },
    builtIn
  );
  return {
    ...limits,
    enabled: parseFeatureFlagBoolean(process.env.WAIT_FOR_COOLDOWN_ENABLED ?? "", builtIn.enabled),
  };
}

export function applyComboCooldownWaitEnv(
  builtIn: ComboCooldownWaitSettings
): ComboCooldownWaitSettings {
  const limits = normalizeComboCooldownWaitSettings(
    {
      maxWaitMs: process.env.COMBO_COOLDOWN_WAIT_MAX_WAIT_MS,
      maxAttempts: process.env.COMBO_COOLDOWN_WAIT_MAX_ATTEMPTS,
      budgetMs: process.env.COMBO_COOLDOWN_WAIT_BUDGET_MS,
    },
    builtIn
  );
  return {
    ...limits,
    enabled: parseFeatureFlagBoolean(
      process.env.COMBO_COOLDOWN_WAIT_ENABLED ?? "",
      builtIn.enabled
    ),
  };
}

/**
 * The flat settings keys an install reads until Wait for Cooldown is saved for the first
 * time: 3 attempts of up to 30 s, or the env values.
 */
export function resolveUnsavedRetrySettings(): {
  requestRetry: number;
  maxRetryIntervalSec: number;
} {
  const { maxRetries, maxRetryWaitSec } = applyWaitForCooldownEnv({
    enabled: true,
    maxRetries: 3,
    maxRetryWaitSec: 30,
    maxRetryWaitMs: 30_000,
    budgetMs: 300_000,
  });
  return { requestRetry: maxRetries, maxRetryIntervalSec: maxRetryWaitSec };
}
