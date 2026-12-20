import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTIGRAVITY_OAUTH_PKCE_ENABLED",
  label: "Antigravity OAuth PKCE",
  description:
    "Send a PKCE (S256) code challenge in the Antigravity and agy browser sign-in, and the matching code verifier in the token request. Off by default: the sign-in sends no challenge and no verifier, exactly as before, because an earlier sign-in that combined PKCE with the openid scope stalled the Google consent screen for the desktop client. Turn it on to try PKCE with the current scopes; if the consent screen stalls, turn it off again.",
  descriptionI18nKey: "featureFlags.definitions.ANTIGRAVITY_OAUTH_PKCE_ENABLED.description",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
