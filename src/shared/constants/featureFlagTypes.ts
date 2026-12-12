// Shape of one feature-flag catalog entry: the default export of each flag file,
// ./featureFlags/<KEY>.ts. featureFlagDefinitions.ts re-exports it.
export interface FeatureFlagDefinition {
  key: string;
  label: string;
  description: string;
  descriptionI18nKey: string;
  category: "security" | "network" | "policies" | "runtime" | "cli" | "health";
  defaultValue: string;
  type: "boolean" | "enum";
  enumValues?: string[];
  requiresRestart: boolean;
  warningLevel?: "info" | "caution" | "danger";
}
