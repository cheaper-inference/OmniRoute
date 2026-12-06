// The Microsoft Store edition disables these HTTP entry points. Embedded-service bootstrap
// uses the same edition flag to skip the corresponding non-HTTP startup path.
const BLOCKED_MUTATION_PREFIXES = [
  "/api/settings/mitm",
  "/api/cli-tools/antigravity-mitm",
  "/api/tools/agent-bridge",
  "/api/tools/traffic-inspector",
  "/api/tunnels/cloudflared",
  "/api/tunnels/tailscale/install",
  "/api/services",
  "/api/version-manager/install",
  "/api/version-manager/start",
  "/api/version-manager/restart",
];

// These status endpoints can spawn `npm view` on a cache miss.
const BLOCKED_ALL_METHODS = new Set([
  "/api/services/9router/status",
  "/api/services/bifrost/status",
  "/api/services/dario/status",
  "/api/services/llmlingua/status",
  "/api/services/mux/status",
  "/api/services/openwa/status",
]);

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function isStoreEditionBlocked(path: string, method: string): boolean {
  const normalizedPath = path.replace(/\/$/, "");
  if (BLOCKED_ALL_METHODS.has(normalizedPath)) return true;
  if (SAFE_METHODS.has(method.toUpperCase())) return false;
  return BLOCKED_MUTATION_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
}
