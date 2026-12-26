import type { AntigravityClientProfile } from "@/shared/constants/antigravityClientProfile";
import {
  getAntigravityIdeAppVersionOverride,
  getCachedAntigravityCliVersion,
  getCachedAntigravityIdeVersion,
} from "./antigravityVersion.ts";

// loadCodeAssist/onboardUser's `metadata` body is a protobuf-JSON-shaped
// object — ideType/pluginType are int32 enums on the wire, not strings, and
// platform is required. Values mirror the sibling 9router project's
// LOAD_CODE_ASSIST_METADATA (open-sse/config/appConstants.js).
//
// Live comparison (same Google account, same host, 2026-08-25): 9Router
// (this exact metadata shape, including a Linux platform enum) succeeded
// against loadCodeAssist/onboardUser; OmniRoute (ideType as the bare string
// "ANTIGRAVITY", no platform/pluginType) got 403 on both from the identical
// account. Sending an incomplete client identity reads to Google's backend
// as untrusted and gets rejected.
//
// NOTE: a prior version of this function carried the comment "Matches
// Antigravity-Manager quota.rs: only ideType (no platform — LINUX is
// rejected)" — the opposite conclusion, presumably true when it was
// written. Trusting the fresh live comparison over that stale claim here;
// if this regresses Linux specifically, that old note is why.
const ANTIGRAVITY_IDE_TYPE_ENUM = 9;
const ANTIGRAVITY_PLUGIN_TYPE_GEMINI_ENUM = 2;
const ANTIGRAVITY_PLATFORM_ENUM = {
  UNSPECIFIED: 0,
  DARWIN_AMD64: 1,
  DARWIN_ARM64: 2,
  LINUX_AMD64: 3,
  LINUX_ARM64: 4,
  WINDOWS_AMD64: 5,
} as const;

function resolveAntigravityPlatformEnum(): number {
  const platform = process.platform;
  const arch = process.arch;
  if (platform === "darwin") {
    return arch === "arm64"
      ? ANTIGRAVITY_PLATFORM_ENUM.DARWIN_ARM64
      : ANTIGRAVITY_PLATFORM_ENUM.DARWIN_AMD64;
  }
  if (platform === "linux") {
    return arch === "arm64"
      ? ANTIGRAVITY_PLATFORM_ENUM.LINUX_ARM64
      : ANTIGRAVITY_PLATFORM_ENUM.LINUX_AMD64;
  }
  if (platform === "win32") return ANTIGRAVITY_PLATFORM_ENUM.WINDOWS_AMD64;
  return ANTIGRAVITY_PLATFORM_ENUM.UNSPECIFIED;
}

export const ANTIGRAVITY_IDE_NODE_API_CLIENT = "google-api-nodejs-client/10.3.0";
export const ANTIGRAVITY_IDE_NODE_X_GOOG_API_CLIENT = "gl-node/22.21.1";
// Version of the IDE application, which is not the version of its backend ("hub"): the
// current pins are IDE 2.10.0 and hub 2.41.0. Only the login and onboarding User-Agent
// below reports the IDE application version.
export const ANTIGRAVITY_IDE_APP_VERSION = "2.10.0";

// Antigravity presents the native macOS desktop client fingerprint on the IDE path:
// the upstream backend expects the Mac build, so the OS/arch token is pinned to
// darwin/arm64 regardless of the host OmniRoute happens to run on (#8098). The IDE /
// CLI / IDE-Node User-Agent split (#8013) is preserved — only the platform token is fixed.
//
// The IDE does not talk to Cloud Code itself: it spawns the same Go binary as the CLI in
// hub mode (`agy --hub`), and every request carries the hub's User-Agent. Captured live from
// hub 2.41.0 on macOS arm64:
// `antigravity/hub/2.41.0 (aidev_client; os_type=darwin; arch=arm64; cl=1044351596)`.
//
// The CLI path (agy, a Go binary) has no such constraint: it reports the real host in
// Go's runtime.GOOS/GOARCH dialect, captured live from `agy 1.4.4` on Windows x64 as
// `os_type=windows; arch=amd64`. Node's own names ("win32"/"x64") are a giveaway.
const ANTIGRAVITY_OS_TYPE = "darwin";
const ANTIGRAVITY_ARCH = "arm64";

const ANTIGRAVITY_GO_OS: Record<string, string> = {
  win32: "windows",
  darwin: "darwin",
  linux: "linux",
  freebsd: "freebsd",
  openbsd: "openbsd",
  sunos: "solaris",
  aix: "aix",
};

const ANTIGRAVITY_GO_ARCH: Record<string, string> = {
  x64: "amd64",
  ia32: "386",
  arm64: "arm64",
  arm: "arm",
  ppc64: "ppc64",
  s390x: "s390x",
};

/** Map a Node `process.platform`/`process.arch` pair onto Go's GOOS/GOARCH tokens. */
export function resolveAntigravityGoPlatform(
  platform: string = process.platform,
  arch: string = process.arch
): { osType: string; arch: string } {
  return {
    osType: ANTIGRAVITY_GO_OS[platform] ?? platform,
    arch: ANTIGRAVITY_GO_ARCH[arch] ?? arch,
  };
}

// Released builds of the Go binary. The CLI and the hub use the same binary but can carry
// separate version/changelist stamps (1.5.31 CLI -> 1044443475; 2.41.0 hub -> 1044351596).
// `changelist` is Google's internal Piper changelist: not derivable from a version and not
// exposed by the public manifests. Read it from the build stamp inside the released `agy`
// binary ("changelist N with baseline N") and add a row when bumping the version floors.
// The hub version of the 1.4.4 build was not recorded.
const ANTIGRAVITY_KNOWN_BUILDS: ReadonlyArray<{
  cli?: string;
  hub?: string;
  cliChangelist?: string;
  hubChangelist?: string;
  changelist?: string;
}> = [
  { cli: "1.5.31", cliChangelist: "1044443475" },
  { hub: "2.41.0", hubChangelist: "1044351596" },
  { cli: "1.5.25", hub: "2.38.0", changelist: "1036773067" },
  { cli: "1.4.4", changelist: "1003595037" },
];

// Operator overrides for the changelist, one per product: ANTIGRAVITY_CLI_CL changes the CLI
// User-Agent only, as it always did, and ANTIGRAVITY_HUB_CL the hub one. The value goes into
// a header, so anything but digits is ignored with one warning.
const CHANGELIST_OVERRIDE_ENV = { cli: "ANTIGRAVITY_CLI_CL", hub: "ANTIGRAVITY_HUB_CL" } as const;
const rejectedChangelistOverrides = new Set<string>();

function readChangelistOverride(product: "cli" | "hub"): string | null {
  const envName = CHANGELIST_OVERRIDE_ENV[product];
  const raw = process.env[envName]?.trim();
  if (!raw) return null;
  if (/^\d{1,12}$/.test(raw)) return raw;
  if (!rejectedChangelistOverrides.has(envName)) {
    rejectedChangelistOverrides.add(envName);
    console.warn("[ANTIGRAVITY_HEADERS] Ignoring a malformed Antigravity changelist override", {
      env: envName,
      expected: "digits",
    });
  }
  return null;
}

function resolveBuildChangelist(product: "cli" | "hub", version: string): string | null {
  const override = readChangelistOverride(product);
  if (override) return override;
  const build = ANTIGRAVITY_KNOWN_BUILDS.find((candidate) => candidate[product] === version);
  if (!build) return null;
  return (
    (product === "cli" ? build.cliChangelist : build.hubChangelist) ?? build.changelist ?? null
  );
}

/**
 * Resolve the build changelist for a CLI version: explicit override, then the known builds.
 * Returns `null` when the version has no recorded changelist, so the caller omits `cl=`
 * entirely — a stale changelist paired with a newer version is a worse fingerprint than
 * no changelist at all.
 */
export function resolveAntigravityCliChangelist(version: string): string | null {
  return resolveBuildChangelist("cli", version);
}

/** The same lookup for a hub version, which is what the IDE profile advertises. */
export function resolveAntigravityHubChangelist(version: string): string | null {
  return resolveBuildChangelist("hub", version);
}

function withOptionalBearerAuth(
  headers: Record<string, string>,
  accessToken?: string | null
): Record<string, string> {
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  return headers;
}

export function antigravityIdeUserAgent(
  version = getCachedAntigravityIdeVersion(),
  changelist = resolveAntigravityHubChangelist(version)
): string {
  const clToken = changelist ? `; cl=${changelist}` : "";
  return `antigravity/hub/${version} (aidev_client; os_type=${ANTIGRAVITY_OS_TYPE}; arch=${ANTIGRAVITY_ARCH}${clToken})`;
}

// The agy binary writes `auth_method=%s` into its User-Agent next to the tokens consumer, business,
// aicode and gemini_api_key, and logs in as oauth-personal, oauth-business or gemini-api-key
// (`strings ~/.local/bin/agy`). A stored `providerSpecificData.authMethod` is the token file's
// `auth_method` text, so it can be one of the UA tokens or one of the login kinds. Only these
// values reach the User-Agent; anything else (absent, empty, "oauth", unknown) stays "consumer".
const ANTIGRAVITY_UA_AUTH_METHODS: Readonly<Record<string, string>> = {
  consumer: "consumer",
  "oauth-personal": "consumer",
  business: "business",
  "oauth-business": "business",
  aicode: "aicode",
  gemini_api_key: "gemini_api_key",
  "gemini-api-key": "gemini_api_key",
};

export function resolveAntigravityUaAuthMethod(stored?: unknown): string {
  if (typeof stored !== "string") return "consumer";
  const key = stored.trim().toLowerCase();
  // Own properties only: "constructor" or "__proto__" must not read an inherited value.
  return Object.hasOwn(ANTIGRAVITY_UA_AUTH_METHODS, key)
    ? ANTIGRAVITY_UA_AUTH_METHODS[key]
    : "consumer";
}

export function antigravityCliUserAgent(
  version = getCachedAntigravityCliVersion(),
  authMethod = "consumer",
  changelist = resolveAntigravityCliChangelist(version),
  platform = resolveAntigravityGoPlatform()
): string {
  const clToken = changelist ? `cl=${changelist}; ` : "";
  return `antigravity/cli/${version} (aidev_client; os_type=${platform.osType}; arch=${platform.arch}; ${clToken}auth_method=${authMethod})`;
}

// The login and onboarding User-Agent of the IDE profile. It names the IDE application, so
// it reports the application version (ANTIGRAVITY_IDE_CLIENT_VERSION when an operator pinned
// one) and never the hub version the content requests carry.
export function antigravityIdeNodeUserAgent(
  version = getAntigravityIdeAppVersionOverride() ?? ANTIGRAVITY_IDE_APP_VERSION
): string {
  return `antigravity/${version} ${ANTIGRAVITY_OS_TYPE}/${ANTIGRAVITY_ARCH} ${ANTIGRAVITY_IDE_NODE_API_CLIENT}`;
}

/** `storedAuthMethod` is the connection's `providerSpecificData.authMethod`; only the CLI profile sends it. */
export function getAntigravityOAuthUserAgent(
  profile: AntigravityClientProfile,
  storedAuthMethod?: unknown
): string {
  return profile === "cli"
    ? antigravityCliUserAgent(undefined, resolveAntigravityUaAuthMethod(storedAuthMethod))
    : antigravityIdeNodeUserAgent();
}

export function getAntigravityContentHeaders(
  profile: AntigravityClientProfile,
  accessToken?: string | null,
  storedAuthMethod?: unknown
): Record<string, string> {
  return withOptionalBearerAuth(
    {
      "Content-Type": "application/json",
      "Accept-Encoding": "gzip",
      "User-Agent":
        profile === "cli"
          ? antigravityCliUserAgent(undefined, resolveAntigravityUaAuthMethod(storedAuthMethod))
          : antigravityIdeUserAgent(),
    },
    accessToken
  );
}

export function getAntigravityIdeNodeHeaders(accessToken?: string | null): Record<string, string> {
  return withOptionalBearerAuth(
    {
      "Content-Type": "application/json",
      "User-Agent": antigravityIdeNodeUserAgent(),
      "X-Goog-Api-Client": ANTIGRAVITY_IDE_NODE_X_GOOG_API_CLIENT,
    },
    accessToken
  );
}

/** Native loadCodeAssist body metadata, per client profile. */
export function getAntigravityLoadCodeAssistMetadata(
  profile: AntigravityClientProfile = "ide"
): Record<string, number> | { ideType: string } {
  // The Go CLI sends the bare string form — 38 bytes, 200 OK, captured live. The numeric
  // enum shape below is what the IDE build needs; sending it from the CLI path would be
  // an identity mismatch.
  if (profile === "cli") {
    return { ideType: "ANTIGRAVITY" };
  }
  return {
    ideType: ANTIGRAVITY_IDE_TYPE_ENUM,
    platform: resolveAntigravityPlatformEnum(),
    pluginType: ANTIGRAVITY_PLUGIN_TYPE_GEMINI_ENUM,
  };
}
