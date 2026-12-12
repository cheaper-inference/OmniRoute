import { MEGABRAIN_CONFIG } from "../constants/oauth";
import { kilocode } from "./kilocode";

/**
 * Tags the sign-in page link so MegaBrain can tell that the account came from OmniRoute:
 * the dashboard opens links with rel="noreferrer", so no referrer reaches the site.
 * A URL that does not parse is returned unchanged.
 */
export function withOmniRouteSource(url: string | undefined): string | undefined {
  if (!url) return url;
  try {
    const tagged = new URL(url);
    if (!tagged.searchParams.has("utm_source")) {
      tagged.searchParams.set("utm_source", "omniroute");
    }
    return tagged.toString();
  } catch {
    return url;
  }
}

/**
 * MegaBrain signs in with Kilo's device auth flow (its gateway is built on Kilo's):
 * POST {apiBaseUrl}/api/device-auth/codes, then poll /codes/{code} until it answers
 * 200 with a long-lived token. Only the host differs, so kilocode's handlers are reused.
 */
export const megabrain = {
  ...kilocode,
  config: MEGABRAIN_CONFIG,
  requestDeviceCode: async (config) => {
    const device = await kilocode.requestDeviceCode(config);
    return {
      ...device,
      verification_uri: withOmniRouteSource(device.verification_uri),
      verification_uri_complete: withOmniRouteSource(device.verification_uri_complete),
    };
  },
};
