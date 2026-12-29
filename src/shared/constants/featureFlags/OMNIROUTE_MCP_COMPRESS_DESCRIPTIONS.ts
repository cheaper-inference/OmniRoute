import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS",
  envOnly: true,
  label: "MCP Compress Descriptions",
  description: "Compress MCP tool descriptions to reduce token usage",
  descriptionI18nKey: "featureFlagOmnirouteMcpCompressDescriptionsDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
