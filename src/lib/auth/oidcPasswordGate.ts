import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

/**
 * True when dashboard password login is turned off because OIDC is the only
 * sign-in path. Same condition `/api/auth/login` and `/api/settings/require-login`
 * already enforced. Passkey sign-in uses it too, so a passkey cannot bypass the IdP.
 */
export function isOidcPasswordLoginDisabled(settings: {
  oidcEnabled?: unknown;
  oidcDisablePasswordLogin?: unknown;
}): boolean {
  return (
    settings.oidcEnabled === true &&
    (settings.oidcDisablePasswordLogin === true ||
      isFeatureFlagEnabled("OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN") ||
      process.env.OMNIROUTE_OIDC_DISABLE_PASSWORD_LOGIN === "true" ||
      process.env.OIDC_DISABLE_PASSWORD_LOGIN === "true")
  );
}
