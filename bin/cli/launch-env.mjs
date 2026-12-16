/** Environment isolation shared by every third-party CLI launcher. */

const SAFE_KEYS = new Set([
  "APPDATA",
  "CI",
  "COLORTERM",
  "ComSpec",
  "EDITOR",
  "FORCE_COLOR",
  "HOME",
  "LANG",
  "LOCALAPPDATA",
  "NO_COLOR",
  "PAGER",
  "PATHEXT",
  "PATH",
  "Path",
  "PWD",
  "SHELL",
  "SSL_CERT_DIR",
  "SSL_CERT_FILE",
  "SystemRoot",
  "TEMP",
  "TERM",
  "TERM_PROGRAM",
  "TERM_PROGRAM_VERSION",
  "TMP",
  "TMPDIR",
  "TZ",
  "USERPROFILE",
  "VISUAL",
  "WSL_DISTRO_NAME",
  "WSL_INTEROP",
  "XDG_CACHE_HOME",
  "XDG_CONFIG_HOME",
  "XDG_DATA_HOME",
  "XDG_RUNTIME_DIR",
  "NODE_EXTRA_CA_CERTS",
  // Boolean switch read by the Codex launch adapter. Not a credential.
  "OMNIROUTE_CODEX_NATIVE_IMAGES",
  // Boolean switch read by the Kimi launch adapter. Not a credential.
  "KIMI_ANTHROPIC_PROTOCOL",
]);

function safeKey(key) {
  return SAFE_KEYS.has(key) || key.startsWith("LC_");
}

/**
 * Third-party CLI binaries must not inherit OmniRoute/provider/database secrets
 * merely because the parent loaded its server `.env`. Operators can explicitly
 * opt into the historical full-shell behavior with `--inherit-env`.
 */
export function buildSafeCliLaunchEnv(source = process.env, { inheritEnv = false } = {}) {
  if (inheritEnv) return { ...source };
  return Object.fromEntries(
    Object.entries(source).filter(([key, value]) => safeKey(key) && value !== undefined)
  );
}

const PROXY_KEYS = new Set([
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "NO_PROXY",
  "http_proxy",
  "https_proxy",
  "no_proxy",
]);

/** Snapshot terminal settings before dotenv can supply values for another process. */
export function captureNativeAgyEnvironment(
  command,
  source = process.env,
  platform = process.platform
) {
  const env = {};
  if (!command) return env;
  for (const [key, value] of Object.entries(source)) {
    const name = platform === "win32" ? key.toUpperCase() : key;
    if (value !== undefined && PROXY_KEYS.has(name)) env[name] = value;
  }
  if (
    command === "usage" &&
    platform === "linux" &&
    source.DBUS_SESSION_BUS_ADDRESS !== undefined
  ) {
    env.DBUS_SESSION_BUS_ADDRESS = source.DBUS_SESSION_BUS_ADDRESS;
  }
  return env;
}
