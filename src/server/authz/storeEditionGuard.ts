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
  "/api/vnc-session",
  "/api/system/version",
  "/api/version-manager/install",
  "/api/version-manager/start",
  "/api/version-manager/restart",
];

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

function normalizeStoreEditionPath(path: string): string {
  let decodedPath = path;
  try {
    decodedPath = decodeURIComponent(path);
  } catch {
    // Keep matching the raw path when an escape is malformed.
  }

  const segments: string[] = [];
  for (const segment of decodedPath.toLowerCase().split("/")) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      segments.pop();
    } else {
      segments.push(segment);
    }
  }
  return `/${segments.join("/")}`;
}

export function isStoreEditionBlocked(path: string, method: string): boolean {
  const normalizedPath = normalizeStoreEditionPath(path);
  // Embedded service reads can invoke npm or create credentials and persist refreshed models.
  if (normalizedPath === "/api/services" || normalizedPath.startsWith("/api/services/")) {
    return true;
  }
  if (SAFE_METHODS.has(method.toUpperCase())) return false;
  return BLOCKED_MUTATION_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
}
