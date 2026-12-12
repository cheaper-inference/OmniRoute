import type { ConnectionRateLimitOverrides, RpdResetMode } from "@/lib/db/providers/columns";
import {
  RPD_RESET_TIME_REGEX,
  RPD_WINDOW_HOURS_MAX,
  RPD_WINDOW_HOURS_MIN,
} from "@/lib/db/providers/columns";
import { MODEL_CONCURRENCY_MAX_CAP } from "@/shared/constants/modelConcurrency";
import {
  formatModelConcurrencyInput,
  parseModelConcurrencyInput,
} from "@/lib/providers/modelConcurrency";

export interface RateLimitOverridesFormFields {
  rpm: string;
  rpd: string;
  rpdResetMode?: RpdResetMode | "";
  rpdResetTime?: string;
  rpdWindowHours?: string;
  tpm: string;
  tpd: string;
  minTime: string;
  maxWaitMs: string;
  rateLimitMaxConcurrent: string;
  modelConcurrency: string;
  newSessionMaxConcurrent?: string;
}

const NUMERIC_FIELDS = ["rpm", "rpd", "tpm", "tpd", "minTime", "maxWaitMs"] as const;
/** Same bound as the API schema (`rateLimitOverrideNumber(10_000)`). */
const NEW_SESSION_MAX_CONCURRENT_CAP = 10_000;

/**
 * Builds the `rateLimitOverrides` payload from the edit form. Per-model caps
 * (`model=cap`, one per line): blank = no caps; a malformed entry is returned
 * in `invalidModelConcurrency` (the ICU values for the localized save error)
 * so operator intent is never silently dropped on save. `existing` carries
 * over overrides the form has no field for (`executionMaxWaitMs`, set via the
 * API) so a dashboard save keeps them.
 */
export function buildRateLimitOverridesFromForm(
  form: RateLimitOverridesFormFields,
  existing?: ConnectionRateLimitOverrides | null
): {
  overrides: ConnectionRateLimitOverrides | null;
  invalidModelConcurrency?: { entry: string; max: number };
  invalidNewSessionMaxConcurrent?: { max: number };
} {
  const overrides: ConnectionRateLimitOverrides = {};
  for (const key of NUMERIC_FIELDS) {
    if (form[key].trim()) overrides[key] = Number(form[key]);
  }
  if (typeof overrides.rpd === "number" && overrides.rpd > 0) {
    if (form.rpdResetMode === "fixed") {
      overrides.rpdResetMode = "fixed";
      const trimmedTime = form.rpdResetTime?.trim() ?? "";
      overrides.rpdResetTime = RPD_RESET_TIME_REGEX.test(trimmedTime) ? trimmedTime : "00:00";
    } else if (form.rpdResetMode === "rolling") {
      overrides.rpdResetMode = "rolling";
    }
    const rawHours = form.rpdWindowHours?.trim() ?? "";
    if (rawHours) {
      const parsedHours = Number(rawHours);
      if (
        Number.isInteger(parsedHours) &&
        parsedHours >= RPD_WINDOW_HOURS_MIN &&
        parsedHours <= RPD_WINDOW_HOURS_MAX
      ) {
        overrides.rpdWindowHours = parsedHours;
      }
    }
  }
  if (form.rateLimitMaxConcurrent.trim())
    overrides.maxConcurrent = Number(form.rateLimitMaxConcurrent);
  const freshThreshold = form.newSessionMaxConcurrent?.trim();
  if (freshThreshold) {
    const value = Number(freshThreshold);
    if (!Number.isInteger(value) || value < 0 || value > NEW_SESSION_MAX_CONCURRENT_CAP)
      return {
        overrides: null,
        invalidNewSessionMaxConcurrent: { max: NEW_SESSION_MAX_CONCURRENT_CAP },
      };
    overrides.newSessionMaxConcurrent = value;
  }
  if (typeof existing?.executionMaxWaitMs === "number")
    overrides.executionMaxWaitMs = existing.executionMaxWaitMs;
  const parsed = parseModelConcurrencyInput(form.modelConcurrency);
  if (parsed.invalidEntry !== null)
    return {
      overrides: null,
      invalidModelConcurrency: { entry: parsed.invalidEntry, max: MODEL_CONCURRENCY_MAX_CAP },
    };
  if (parsed.map) overrides.modelConcurrency = parsed.map;
  return { overrides: Object.keys(overrides).length > 0 ? overrides : null };
}

/** Form value for the stored per-model caps; written back on save so API-configured caps survive edits. */
export function modelConcurrencyFormValue(
  overrides: ConnectionRateLimitOverrides | null | undefined
): string {
  return formatModelConcurrencyInput(overrides?.modelConcurrency);
}
