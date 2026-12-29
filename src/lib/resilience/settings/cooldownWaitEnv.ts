/**
 * Environment defaults for the two in-request cooldown waits. An env value only replaces a
 * built-in default: a value saved in Settings → Resilience still wins. An unset or
 * non-numeric value keeps the default, and every number is held to the same limits as a
 * saved one, so the budget is never smaller than one wait.
 */
import type {
  ComboCooldownWaitSettings,
  ResilienceSettings,
  WaitForCooldownSettings,
} from "./types";
import {
  asRecord,
  normalizeComboCooldownWaitSettings,
  normalizeWaitForCooldownSettings,
  parseFeatureFlagBoolean,
  toInteger,
  WAIT_FOR_COOLDOWN_MAX_BUDGET_MS,
} from "./normalize";

/** The defaults when no env value is set. settings.ts says why each number was chosen. */
export const BUILT_IN_WAIT_FOR_COOLDOWN: WaitForCooldownSettings = {
  enabled: true,
  maxRetries: 5,
  maxRetryWaitSec: 90,
  maxRetryWaitMs: 90_000,
  budgetMs: 300_000,
};
export const BUILT_IN_COMBO_COOLDOWN_WAIT: ComboCooldownWaitSettings = {
  enabled: true,
  maxWaitMs: 90_000,
  maxAttempts: 5,
  budgetMs: 300_000,
};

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
 * The total wait while no budget is saved, before it is raised to one wait. The caller raises
 * it, because that wait is the one in use: 30 s on a new install, not the built-in 90 s.
 */
export function resolveUnsavedBudgets(): { waitForCooldown: number; comboCooldownWait: number } {
  return {
    waitForCooldown: toInteger(
      process.env.WAIT_FOR_COOLDOWN_BUDGET_MS,
      BUILT_IN_WAIT_FOR_COOLDOWN.budgetMs,
      { max: WAIT_FOR_COOLDOWN_MAX_BUDGET_MS }
    ),
    comboCooldownWait: toInteger(
      process.env.COMBO_COOLDOWN_WAIT_BUDGET_MS,
      BUILT_IN_COMBO_COOLDOWN_WAIT.budgetMs,
      { max: BUILT_IN_COMBO_COOLDOWN_WAIT.budgetMs }
    ),
  };
}

function sectionDefaultsForSave<T extends { budgetMs: number }>(
  defaults: T,
  builtIn: T,
  card: { inUse: T; merged: T; stored: unknown }
): T {
  const saved = asRecord(card.stored);
  // A card always sends the total it shows. Not saved and not changed, nobody chose it.
  const budgetUntouched = !("budgetMs" in saved) && card.merged.budgetMs === card.inUse.budgetMs;
  const known = budgetUntouched ? { ...defaults, budgetMs: card.merged.budgetMs } : defaults;
  // Leave out each default that only the env made equal to a value the operator has saved.
  return Object.fromEntries(
    Object.entries(known).filter(
      ([key, value]) => !(key in saved) || value === builtIn[key as keyof T]
    )
  ) as T;
}

/**
 * The defaults a save of Settings → Resilience compares with: it does not store a value that
 * equals its default. Here that default can come from the env, so a value that is already
 * saved keeps its place; dropped, it would be lost the day the env var is removed.
 * `inUse` holds the settings before the save, `merged` the ones being saved.
 */
export function cooldownWaitDefaultsForSave(
  defaults: ResilienceSettings,
  inUse: ResilienceSettings,
  merged: ResilienceSettings,
  stored: Record<string, unknown>
): ResilienceSettings {
  const budgets = resolveUnsavedBudgets();
  return {
    ...defaults,
    waitForCooldown: sectionDefaultsForSave(
      {
        ...defaults.waitForCooldown,
        budgetMs: Math.max(budgets.waitForCooldown, merged.waitForCooldown.maxRetryWaitMs),
      },
      BUILT_IN_WAIT_FOR_COOLDOWN,
      {
        inUse: inUse.waitForCooldown,
        merged: merged.waitForCooldown,
        stored: stored.waitForCooldown,
      }
    ),
    comboCooldownWait: sectionDefaultsForSave(
      {
        ...defaults.comboCooldownWait,
        budgetMs: Math.max(budgets.comboCooldownWait, merged.comboCooldownWait.maxWaitMs),
      },
      BUILT_IN_COMBO_COOLDOWN_WAIT,
      {
        inUse: inUse.comboCooldownWait,
        merged: merged.comboCooldownWait,
        stored: stored.comboCooldownWait,
      }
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
