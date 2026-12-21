import {
  DEFAULT_ANTIGRAVITY_CLIENT_PROFILE,
  normalizeAntigravityClientProfile,
  type AntigravityClientProfile,
} from "@/shared/constants/antigravityClientProfile";
import {
  getAntigravityContentHeaders,
  getAntigravityOAuthUserAgent,
} from "./antigravityHeaders.ts";
import type { AntigravityCredentialsLike } from "./antigravityIdentity.ts";
import {
  resolveAntigravityCliVersion,
  resolveAntigravityIdeVersion,
} from "./antigravityVersion.ts";

export {
  ANTIGRAVITY_CLIENT_PROFILE_VALUES,
  DEFAULT_ANTIGRAVITY_CLIENT_PROFILE,
  normalizeAntigravityClientProfile,
  type AntigravityClientProfile,
} from "@/shared/constants/antigravityClientProfile";

type AntigravityProfileCredentials = AntigravityCredentialsLike & {
  providerSpecificData?: Record<string, unknown> | null;
};

const ABSENT_CONTENT_IDENTITY_HEADERS = [
  "x-client-name",
  "x-client-version",
  "x-machine-id",
  "x-vscode-sessionid",
  "X-Goog-Api-Client",
  "Client-Metadata",
] as const;

export function getAntigravityClientProfile(
  credentials?: AntigravityProfileCredentials | null
): AntigravityClientProfile {
  const fromProviderData =
    credentials?.providerSpecificData &&
    typeof credentials.providerSpecificData === "object" &&
    !Array.isArray(credentials.providerSpecificData)
      ? credentials.providerSpecificData.clientProfile
      : undefined;

  return normalizeAntigravityClientProfile(fromProviderData);
}

/** The connection's stored `providerSpecificData.authMethod` (the agy login kind), if any. */
export function storedAuthMethod(credentials?: AntigravityProfileCredentials | null): unknown {
  return credentials?.providerSpecificData?.authMethod;
}

/** The OAuth/refresh User-Agent for a connection: its client profile and stored auth method. */
export function getAntigravityCredentialsOAuthUserAgent(
  credentials?: AntigravityProfileCredentials | null
): string {
  return getAntigravityOAuthUserAgent(
    getAntigravityClientProfile(credentials),
    storedAuthMethod(credentials)
  );
}

export function resolveAntigravityClientVersion(
  profile: AntigravityClientProfile
): Promise<string> {
  return profile === "cli" ? resolveAntigravityCliVersion() : resolveAntigravityIdeVersion();
}

function removeHeaderCaseInsensitive(headers: Record<string, string>, name: string): void {
  const lowerName = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() === lowerName) {
      delete headers[key];
    }
  }
}

/** Set a header, dropping every other case variant of its name so the new value wins. */
function setHeaderCaseInsensitive(
  headers: Record<string, string>,
  name: string,
  value: string
): void {
  const lowerName = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key !== name && key.toLowerCase() === lowerName) {
      delete headers[key];
    }
  }
  headers[name] = value;
}

/** Apply the selected official client identity to a Cloud Code content request. */
export function applyAntigravityClientProfileHeaders(
  headers: Record<string, string>,
  credentials: AntigravityProfileCredentials | null | undefined
): AntigravityClientProfile {
  const profile = getAntigravityClientProfile(credentials);
  const identityHeaders = getAntigravityContentHeaders(
    profile,
    undefined,
    storedAuthMethod(credentials)
  );

  setHeaderCaseInsensitive(headers, "User-Agent", identityHeaders["User-Agent"]);
  for (const name of ABSENT_CONTENT_IDENTITY_HEADERS) {
    removeHeaderCaseInsensitive(headers, name);
  }
  // The Go binary behind both profiles sends no Accept header and only gzip on content
  // requests (CLI: agy 1.5.18+; IDE hub: captured live on hub 2.38.0).
  removeHeaderCaseInsensitive(headers, "Accept");
  setHeaderCaseInsensitive(headers, "Accept-Encoding", "gzip");

  // The native Go binary never sends a quota-project header on Cloud Code content requests:
  // the project travels in the request body (captured live on CLI 1.5.25 and IDE hub 2.38.0).
  removeHeaderCaseInsensitive(headers, "x-goog-user-project");

  return profile;
}
