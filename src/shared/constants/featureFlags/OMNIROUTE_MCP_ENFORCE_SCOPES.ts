import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_MCP_ENFORCE_SCOPES",
  label: "MCP Enforce Scopes",
  description: "Enforce scope restrictions on MCP tool access",
  descriptionI18nKey: "featureFlagOmnirouteMcpEnforceScopesDescription",
  category: "runtime",
  // Ships off: the gate rejects a caller that sends no scopes at all, so turning it on
  // is an operator decision (.env.example has shipped `=false` since the gate landed).
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
