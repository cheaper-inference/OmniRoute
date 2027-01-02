import { getCachedSettings } from "@/lib/db/readCache";
import { resolveProviderId, WEB_COOKIE_PROVIDERS } from "@/shared/constants/providers";
import {
  normalizeAutoDisableBannedScope,
  shouldAutoDisableBannedConnection,
  type AutoDisableBannedScope,
} from "@/shared/utils/autoDisableBanned";

export interface BanAutoDisablePolicy {
  /** The "auto-disable banned accounts" setting is on. */
  enabled: boolean;
  scope: AutoDisableBannedScope;
  /** The setting is on and its scope covers this connection. */
  switchOff: boolean;
}

/** Reads whether the operator wants this connection switched off when the upstream refuses it. */
export async function readBanAutoDisablePolicy(connection: {
  provider?: string | null;
  authType?: string | null;
}): Promise<BanAutoDisablePolicy> {
  const settings = await getCachedSettings();
  const enabled = Boolean(settings.autoDisableBannedAccounts);
  const scope = normalizeAutoDisableBannedScope(settings.autoDisableBannedScope);
  return {
    enabled,
    scope,
    switchOff: shouldAutoDisableBannedConnection({
      enabled,
      scope,
      authType: connection.authType,
      providerId: resolveProviderId(connection.provider || ""),
      webCookieProviderIds: WEB_COOKIE_PROVIDERS,
    }),
  };
}
