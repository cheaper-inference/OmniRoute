import { toNumberOrNull } from "./numeric.ts";
import {
  DEFAULT_RESOURCE_PRESSURE_THRESHOLDS,
  resolveResourcePressureThresholds,
  type ResourcePressureThresholds,
} from "./resourcePressurePolicy.ts";

type ThresholdVariable = readonly [
  field: Exclude<keyof ResourcePressureThresholds, "heapAbsoluteThresholdMb">,
  variable: string,
];

const RATIO_VARIABLES = [
  ["highRatio", "OMNIROUTE_PRESSURE_HIGH_RATIO"],
  ["criticalRatio", "OMNIROUTE_PRESSURE_CRITICAL_RATIO"],
  ["recoveryRatio", "OMNIROUTE_PRESSURE_RECOVERY_RATIO"],
] as const satisfies readonly ThresholdVariable[];

const PSI_VARIABLES = [
  ["highPsiAvg10", "OMNIROUTE_PRESSURE_PSI_HIGH"],
  ["criticalPsiAvg10", "OMNIROUTE_PRESSURE_PSI_CRITICAL"],
  ["recoveryPsiAvg10", "OMNIROUTE_PRESSURE_PSI_RECOVERY"],
] as const satisfies readonly ThresholdVariable[];

const SUSTAINED_VARIABLES = [
  ["sustainedSamplesHigh", "OMNIROUTE_PRESSURE_SUSTAINED_HIGH"],
  ["sustainedSamplesCritical", "OMNIROUTE_PRESSURE_SUSTAINED_CRITICAL"],
  ["sustainedSamplesRecovery", "OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY"],
] as const satisfies readonly ThresholdVariable[];

function resolveGroup(
  env: NodeJS.ProcessEnv,
  variables: readonly ThresholdVariable[],
  problems: string[],
  requireOpenRatioRange = false
): Partial<ResourcePressureThresholds> {
  const overlay: Partial<ResourcePressureThresholds> = {};
  const configuredVariables: string[] = [];
  const previousProblemCount = problems.length;
  for (const [field, variable] of variables) {
    const raw = env[variable];
    if (!raw?.trim()) continue;
    const value = toNumberOrNull(raw);
    if (value === null) {
      problems.push(`${variable} must be a finite number`);
      continue;
    }
    if (requireOpenRatioRange && (value <= 0 || value >= 1)) {
      problems.push(`${variable} must be greater than 0 and less than 1`);
      continue;
    }
    overlay[field] = value;
    configuredVariables.push(variable);
  }
  if (problems.length > previousProblemCount || configuredVariables.length === 0) return {};

  try {
    resolveResourcePressureThresholds(overlay);
    return overlay;
  } catch (error) {
    const reason = error instanceof Error ? error.message : "invalid thresholds";
    problems.push(`${configuredVariables.join(", ")} (${reason})`);
    return {};
  }
}

export function resolveResourcePressureEnv(
  env: NodeJS.ProcessEnv,
  warn: (message: string) => void
): ResourcePressureThresholds {
  const problems: string[] = [];
  const thresholds = {
    ...DEFAULT_RESOURCE_PRESSURE_THRESHOLDS,
    ...resolveGroup(env, RATIO_VARIABLES, problems, true),
    ...resolveGroup(env, PSI_VARIABLES, problems),
    ...resolveGroup(env, SUSTAINED_VARIABLES, problems),
  };
  if (problems.length > 0) {
    warn(`[resourcePressure] Using defaults for invalid threshold groups. ${problems.join(". ")}.`);
  }
  return thresholds;
}
