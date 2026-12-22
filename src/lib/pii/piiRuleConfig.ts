/**
 * Resolves the stored PII settings into what the sanitizers run: the set of
 * enabled built-in types and the compiled, gate-checked custom rules.
 *
 * Fail-safe default: if the settings cannot be read, every built-in type stays
 * enabled and no custom rule runs — exactly the behaviour before per-type
 * selection existed.
 */

import { getPiiSettings, type PiiSettings } from "@/lib/db/piiSettings";
import { compilePiiCustomRules, type CompiledPiiRule } from "@/shared/utils/piiCustomPatterns";

export interface PiiRuleConfig {
  /** null = all built-in types. */
  enabledTypes: ReadonlySet<string> | null;
  customRules: CompiledPiiRule[];
}

const DEFAULT_CONFIG: PiiRuleConfig = { enabledTypes: null, customRules: [] };
/**
 * How long a list missing a timed out rule is kept. A paused host recovers by the first retry; a
 * rule that really is slow costs time on every retry, so the delay doubles up to the maximum.
 */
const FIRST_RETRY_MS = 30_000;
const MAX_RETRY_MS = 3_600_000;

let compiled: {
  source: object;
  signature: string;
  value: PiiRuleConfig;
  retryMs: number;
  expiresAt: number;
} | null = null;

export function getPiiRuleConfig(): PiiRuleConfig {
  let settings;
  try {
    settings = getPiiSettings();
  } catch {
    return DEFAULT_CONFIG;
  }
  // getPiiSettings hands back the same object until its short cache refreshes;
  // after a refresh the regexes are only recompiled when the content changed.
  const fresh = compiled && Date.now() < compiled.expiresAt ? compiled : null;
  if (fresh && fresh.source === settings) return fresh.value;
  const signature = JSON.stringify(settings);
  if (fresh && fresh.signature === signature) {
    fresh.source = settings;
    return fresh.value;
  }
  return compileConfig(settings, signature);
}

function compileConfig(settings: PiiSettings, signature: string): PiiRuleConfig {
  const timedOut: string[] = [];
  const value: PiiRuleConfig = {
    enabledTypes: settings.enabledTypes ? new Set(settings.enabledTypes) : null,
    customRules: compilePiiCustomRules(settings.customPatterns, (name) => timedOut.push(name)),
  };
  // A retry of the same settings was already reported.
  const previous = compiled?.signature === signature ? compiled : null;
  const retryMs = previous ? Math.min(previous.retryMs * 2, MAX_RETRY_MS) : FIRST_RETRY_MS;
  const expiresAt = timedOut.length > 0 ? Date.now() + retryMs : Infinity;
  compiled = { source: settings, signature, value, retryMs, expiresAt };
  if (timedOut.length > 0 && !previous) {
    console.warn(
      `[PII] Custom rules timed out while compiling and will be retried: ${JSON.stringify(timedOut)}`
    );
  }
  return value;
}
