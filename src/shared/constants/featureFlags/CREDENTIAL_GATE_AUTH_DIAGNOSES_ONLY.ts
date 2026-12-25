import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CREDENTIAL_GATE_AUTH_DIAGNOSES_ONLY",
  label: "Credential Gate: Auth Diagnoses Only",
  description:
    "Narrow the combo credential gate so a cached failed credential probe blocks a connection only when its diagnosis proves bad credentials (upstream_auth_error, auth_missing, token_expired, token_refresh_failed, reauth_required, account_deactivated, auth_required). Transport failures remain inconclusive and do not block dispatch. When enabled (default), other inconclusive failures (timeouts, unsupported probes and untyped scheduler errors) are also treated as unknown, allowing traffic. Set to false to restore the strict legacy gate where other cached probe errors block the connection for the cache TTL (5 minutes).",
  descriptionI18nKey: "featureFlagCredentialGateAuthDiagnosesOnlyDescription",
  category: "health",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
