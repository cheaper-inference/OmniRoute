// The Microsoft Store edition disables these HTTP entry points. Embedded-service bootstrap
// uses the same edition flag to skip the corresponding non-HTTP startup path.
const BLOCKED_MUTATION_PREFIXES = [
  "/api/settings/mitm",
  "/api/cli-tools/antigravity-mitm",
  "/api/tools/agent-bridge",
  "/api/tools/traffic-inspector",
  "/api/tunnels/cloudflared",
  "/api/tunnels/tailscale/install",
  "/api/local",
  "/api/plugins/marketplace/install",
  "/api/vnc-session",
  "/api/system/version",
  "/api/version-manager/install",
  "/api/version-manager/start",
  "/api/version-manager/restart",
];

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

// Embedded service reads can invoke npm or persist data. The CLIProxyAPI
// version check can contact GitHub even on a read.
const BLOCKED_ALL_METHOD_PREFIXES = ["/api/services", "/api/version-manager/check-update"];

function decodeStoreEditionPath(path: string): string | null {
  try {
    return decodeURIComponent(path);
  } catch {
    // A malformed escape has no decoded reading distinct from the raw path.
    return null;
  }
}

// Drop empty and "." segments and a trailing slash. Repeated slashes collapse
// because the empty segments they create are discarded. ".." is kept as-is.
function collapseStoreEditionPath(path: string, treatBackslashAsSeparator: boolean): string {
  const lowered = path.toLowerCase();
  const slashNormalized = treatBackslashAsSeparator ? lowered.split("\\").join("/") : lowered;
  const segments: string[] = [];
  for (const segment of slashNormalized.split("/")) {
    if (segment === "" || segment === ".") continue;
    segments.push(segment);
  }
  return `/${segments.join("/")}`;
}

function hasDotDotSegment(path: string): boolean {
  for (const segment of path.split("/")) {
    if (segment === "..") return true;
  }
  return false;
}

function matchesSegmentPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

function matchesBlockedPrefix(path: string, prefixes: readonly string[]): boolean {
  for (const prefix of prefixes) {
    if (matchesSegmentPrefix(path, prefix)) return true;
  }
  return false;
}

function isBlockedReading(path: string, methodIsSafe: boolean): boolean {
  if (matchesBlockedPrefix(path, BLOCKED_ALL_METHOD_PREFIXES)) return true;
  if (methodIsSafe) return false;
  return matchesBlockedPrefix(path, BLOCKED_MUTATION_PREFIXES);
}

export function isStoreEditionBlocked(path: string, method: string): boolean {
  const rawPath = collapseStoreEditionPath(path, false);
  const decodedSource = decodeStoreEditionPath(path);
  const decodedPath =
    decodedSource === null ? rawPath : collapseStoreEditionPath(decodedSource, true);
  // A legitimate path never arrives with this segment: the URL parser already resolves literals.
  if (hasDotDotSegment(decodedPath)) return true;
  const methodIsSafe = SAFE_METHODS.has(method.toUpperCase());
  return isBlockedReading(rawPath, methodIsSafe) || isBlockedReading(decodedPath, methodIsSafe);
}
