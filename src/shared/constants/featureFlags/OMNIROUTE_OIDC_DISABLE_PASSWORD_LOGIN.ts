import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN",
  label: "Disable Password Login With OIDC",
  description:
    "When OIDC is enabled, disable password login so users can only authenticate via OIDC Single Sign-On. When disabled (default), both password login and OIDC are available.",
  descriptionI18nKey: "featureFlagOidcDisablePasswordLoginDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
