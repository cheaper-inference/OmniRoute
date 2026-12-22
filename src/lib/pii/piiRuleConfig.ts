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
/** How long a list missing a timed out rule is kept; a slow rule is costly to retry. */
const TIMED_OUT_RETRY_MS = 30_000;

let compiled: {
  source: object;
  signature: string;
  value: PiiRuleConfig;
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
  const report = timedOut.length > 0 && compiled?.signature !== signature;
  const expiresAt = timedOut.length > 0 ? Date.now() + TIMED_OUT_RETRY_MS : Infinity;
  compiled = { source: settings, signature, value, expiresAt };
  if (report) {
    console.warn(
      `[PII] Custom rules timed out while compiling and will be retried: ${JSON.stringify(timedOut)}`
    );
  }
  return value;
}
