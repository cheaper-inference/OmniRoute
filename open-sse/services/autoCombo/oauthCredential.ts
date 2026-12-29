import { parseTokenExpiryMs } from "../../utils/tokenExpiry.ts";
import { supportsTokenRefresh } from "../tokenRefresh.ts";
import { isPassiveCodex } from "../tokenRefresh/passiveCodex.ts";

type StoredExpiry = number | string | null;

const hasText = (value: unknown) => typeof value === "string" && value.trim().length > 0;

/** False when there is no access token, or when no expiry was stored for it. */
export function isOAuthTokenExpired(conn: {
  accessToken?: string | null;
  tokenExpiresAt?: StoredExpiry;
  expiresAt?: StoredExpiry;
}): boolean {
  if (!hasText(conn.accessToken)) return false;
  const expiryMs = parseTokenExpiryMs(conn.tokenExpiresAt) || parseTokenExpiryMs(conn.expiresAt);
  return expiryMs > 0 && expiryMs <= Date.now();
}

/** Whether this server renews the token by itself before it sends the next request. */
export function canRenewOAuthToken(conn: {
  provider: string;
  refreshToken?: string | null;
}): boolean {
  return (
    hasText(conn.refreshToken) &&
    supportsTokenRefresh(conn.provider) &&
    !isPassiveCodex(conn.provider)
  );
}
