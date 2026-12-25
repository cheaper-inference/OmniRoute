import { setTimeout as sleep } from "node:timers/promises";
import { getCliToken, CLI_TOKEN_HEADER } from "./utils/cliToken.mjs";
import {
  contextCredentialForRequest,
  resolveActiveContext,
  resolveActiveContextAsync,
} from "./contexts.mjs";

export { isContextOrigin } from "./contexts.mjs";

export const RETRY_DEFAULTS = Object.freeze({
  maxAttempts: 3,
  baseMs: 500,
  maxMs: 8000,
  jitter: true,
  retryableStatuses: [408, 425, 429, 502, 503, 504],
  retryableErrorCodes: [
    "ECONNRESET",
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ENOTFOUND",
    "EAI_AGAIN",
    "EPIPE",
  ],
});

const NON_RETRYABLE_ON_MUTATION = new Set([409, 422, 429]);
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function getBaseUrl(opts = {}) {
  if (opts.baseUrl) return stripTrailingSlash(opts.baseUrl);
  const envUrl = process.env.OMNIROUTE_BASE_URL;
  if (envUrl) return stripTrailingSlash(envUrl);

  // Resolve from the active context (canonical store + legacy profile fallback).
  // This is what makes "remote mode" work: `omniroute contexts use <remote>`
  // routes every command at the remote server's baseUrl.
  try {
    const ctx = resolveActiveContext(opts.context ?? process.env.OMNIROUTE_CONTEXT);
    if (ctx?.baseUrl) return stripTrailingSlash(ctx.baseUrl);
  } catch {
    // Config read failures are not fatal — fall through to default.
  }

  const port = process.env.PORT || "20128";
  return `http://localhost:${port}`;
}

function stripTrailingSlash(value) {
  // On Windows, `set PORT=3000 && omniroute ...` leaves a space after the port.
  const s = String(value).trim();
  let end = s.length;
  while (end > 0 && s.charCodeAt(end - 1) === 47) end--;
  return end === s.length ? s : s.slice(0, end);
}

function resolveUrl(path, opts) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${getBaseUrl(opts)}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The machine-derived token is valid only for the local loopback server. */
export function isLoopbackUrl(value) {
  try {
    const hostname = new URL(value).hostname.replace(/^\[|\]$/g, "").toLowerCase();
    if (hostname === "localhost" || hostname === "::1") return true;
    if (/^127(?:\.[0-9]{1,3}){3}$/.test(hostname)) return true;
    if (/^::ffff:(?:127\.|7f[0-9a-f]{2}:)/i.test(hostname)) return true;
    return false;
  } catch {
    return false;
  }
}

function parsePort(value, fallback) {
  const port = parseInt(value, 10);
  return port > 0 && port <= 65535 ? String(port) : fallback;
}

/** The ports this machine's server can be on, from the same variables as `omniroute serve`. */
export function localServerPorts() {
  const { PORT, DASHBOARD_PORT, API_PORT } = process.env;
  const port = parsePort(PORT, "20128");
  return [...new Set([port, parsePort(DASHBOARD_PORT, port), parsePort(API_PORT, port)])];
}

/** This machine's server, even when the environment or the current context names another one. */
export function localServerUrl() {
  try {
    if (isLocalServer()) return serverAddress();
  } catch {
    // A target that cannot be read does not change where this machine's server is.
  }
  return `http://localhost:${localServerPorts()[0]}`;
}

/** Takes out the credentials that a URL in the text can carry. A password can have any character. */
function withoutCredentials(text) {
  const [scheme] = /^.*?https?:\/\//i.exec(text) ?? [""];
  return scheme + text.slice(Math.max(scheme.length, text.lastIndexOf("@") + 1));
}

/** The target's address, for messages. */
export function serverAddress(opts = {}) {
  return withoutCredentials(getBaseUrl(opts));
}

/**
 * False only when nothing accepts the connection: a server that fails, takes too long or breaks the
 * connection is on. Even an old Windows, which takes about 2 seconds, refuses before the timeout.
 * It sends no key, because a key that a request cannot carry says nothing about the server.
 */
export async function isServerRunning(opts = {}) {
  // The origin leaves out a password, which fetch() does not accept in a URL.
  const { origin } = new URL(getBaseUrl(opts));
  const signal = AbortSignal.timeout(3000);
  try {
    await fetch(`${origin}/api/health`, { signal, redirect: "manual" });
    return true;
  } catch ({ code, cause }) {
    // A name such as localhost has one error for each of its addresses. ECONNRESET comes from a
    // program that accepted the connection and broke it.
    const errors = cause?.errors ?? [cause];
    const refused = errors.every((e) => e?.syscall === "connect" && e.code !== "ECONNRESET");
    // Bun gives no cause, only a code. In older versions it was ConnectionRefused.
    const refusedInBun = code === "ECONNREFUSED" || code === "ConnectionRefused";
    // fetch() never calls a "bad port", such as 6000.
    return !refused && !refusedInBun && cause?.message !== "bad port";
  }
}

/**
 * True when the command targets the server of this machine. Only then may it continue on this
 * machine's database. A loopback address on any other port can be a tunnel to another server, so
 * it is not local.
 */
export function isLocalServer(opts = {}) {
  const baseUrl = getBaseUrl(opts);
  if (!isLoopbackUrl(baseUrl)) return false;
  const { port, protocol } = new URL(baseUrl);
  return localServerPorts().includes(port || (protocol === "https:" ? "443" : "80"));
}

export async function buildHeaders(opts) {
  const headers = new Headers(opts.headers || {});
  if (!headers.has("accept")) headers.set("accept", "application/json");
  if (opts.body && !headers.has("content-type") && typeof opts.body !== "string") {
    headers.set("content-type", "application/json");
  }
  // Auth precedence: explicit key → active-context credential → ambient env key.
  //
  // The active context's scoped token MUST win over the ambient OMNIROUTE_API_KEY:
  // `omniroute connect <remote>` saves the context's token, but users keep
  // OMNIROUTE_API_KEY in their shell. The global `--api-key` option is bound to
  // that env var (.env("OMNIROUTE_API_KEY")), so commands that spread
  // `optsWithGlobals()` into apiFetch carry opts.apiKey === the env value. If that
  // echoed value outranked the context, every remote management command would send
  // the local inference key and fail with "Invalid management token" — defeating
  // remote mode. So an opts.apiKey that merely mirrors the ambient env var is
  // treated as ambient (a fallback), NOT as an explicit override; only a DISTINCT
  // key — a real `--api-key <x>` flag or a command-supplied token like
  // `connect --key` — counts as explicit and wins. Within a context the scoped
  // accessToken wins over the legacy apiKey.
  //
  // A context credential belongs to the server it was issued by, so it is only
  // attached when the request goes to that context's own origin. A --base-url,
  // OMNIROUTE_BASE_URL or absolute URL that points somewhere else (including
  // `connect` probing a new server) falls through to the explicit/ambient key.
  const destinationUrl = opts.destinationUrl ?? getBaseUrl(opts);
  const ambientKey = process.env.OMNIROUTE_API_KEY || null;
  const explicitKey = opts.apiKey && opts.apiKey !== ambientKey ? opts.apiKey : null;
  let auth = explicitKey;
  if (!auth) {
    try {
      const ctx = await resolveActiveContextAsync(opts.context ?? process.env.OMNIROUTE_CONTEXT);
      auth = contextCredentialForRequest(ctx, destinationUrl) || null;
    } catch {
      // No context credential available — fall through to the ambient fallback.
    }
  }
  if (!auth) auth = opts.apiKey || ambientKey || null;
  if (auth && !headers.has("authorization")) {
    setCredential(headers, "authorization", `Bearer ${auth}`, "the API key");
  }
  // Inject the machine-derived credential only for an explicit local loopback
  // destination. Remote contexts and absolute remote URLs use scoped access
  // tokens and must never receive this machine-bound local credential.
  if (!isLoopbackUrl(destinationUrl)) {
    headers.delete(CLI_TOKEN_HEADER);
  } else {
    const cliToken = opts.cliToken ?? process.env.OMNIROUTE_CLI_TOKEN ?? (await getCliToken());
    if (cliToken && !headers.has(CLI_TOKEN_HEADER)) {
      setCredential(headers, CLI_TOKEN_HEADER, cliToken, "OMNIROUTE_CLI_TOKEN");
    }
  }
  if (opts.idempotencyKey && !headers.has("idempotency-key")) {
    headers.set("idempotency-key", opts.idempotencyKey);
  }
  return headers;
}

/** The error of Headers.set() shows the value, so a credential needs one of its own. */
function setCredential(headers, header, value, name) {
  try {
    headers.set(header, value);
  } catch {
    throw new Error(`${name} has a line break or another character that cannot be sent`);
  }
}

function serializeBody(body, headers) {
  if (body == null) return undefined;
  if (typeof body === "string") return body;
  if (body instanceof Buffer) return body;
  if (body instanceof URLSearchParams) return body;
  if (typeof body.pipe === "function") return body; // stream
  if (headers.get("content-type")?.includes("application/json")) return JSON.stringify(body);
  return JSON.stringify(body);
}

export function computeBackoff(attempt, retryAfterHeader, defaults = RETRY_DEFAULTS) {
  if (retryAfterHeader != null) {
    const secs = Number.parseFloat(String(retryAfterHeader));
    if (Number.isFinite(secs) && secs >= 0) {
      return Math.min(secs * 1000, defaults.maxMs);
    }
  }
  const exp = Math.min(defaults.baseMs * 2 ** (attempt - 1), defaults.maxMs);
  if (!defaults.jitter) return exp;
  const jitter = exp * 0.25 * (Math.random() * 2 - 1);
  return Math.max(0, exp + jitter);
}

export function shouldRetryStatus(status, method, opts = {}) {
  if (opts.retry === false) return false;
  const list = opts.retryableStatuses || RETRY_DEFAULTS.retryableStatuses;
  if (!list.includes(status)) return false;
  if (MUTATING_METHODS.has(method) && NON_RETRYABLE_ON_MUTATION.has(status)) {
    return status === 429 ? Boolean(opts.retryMutationsOn429) : false;
  }
  return true;
}

export function shouldRetryError(err, opts = {}) {
  if (opts.retry === false) return false;
  const codes = opts.retryableErrorCodes || RETRY_DEFAULTS.retryableErrorCodes;
  if (err?.code && codes.includes(err.code)) return true;
  if (err?.name === "AbortError" || /timeout|abort/i.test(err?.message || "")) return true;
  return false;
}

/**
 * True when a non-2xx status means "this server does not serve this route"
 * rather than "your request was wrong".
 *
 * Commands that keep a local SQLite fallback must not treat these as fatal:
 * a CLI newer (or older) than the server it is talking to will hit routes that
 * simply are not mounted, and aborting there strands the user with an
 * unactionable `HTTP 404` even though the local path would have worked.
 * Genuine client errors (400/401/403/409/422 …) stay fatal — retrying them
 * locally would paper over a real problem.
 */
export function isRouteUnavailableStatus(status) {
  return status === 404 || status === 405 || status === 501;
}

export function statusToExitCode(status) {
  if (status >= 200 && status < 300) return 0;
  if (status === 408) return 124;
  if (status === 401 || status === 403) return 4;
  if (status === 429) return 5;
  if (status === 400 || status === 404 || status === 422) return 2;
  if (status >= 500) return 1;
  return 1;
}

export class ApiError extends Error {
  constructor(message, { status, code, exitCode } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.exitCode = exitCode ?? (status != null ? statusToExitCode(status) : 1);
  }
}

async function readResponseBody(res) {
  const ct = res.headers.get("content-type") || "";
  try {
    if (ct.includes("application/json")) return await res.json();
    return await res.text();
  } catch {
    return null;
  }
}

/** Its code tells a timeout from a request that the caller stopped, which has the same name. */
function timeoutReason() {
  const error = new Error("This operation was aborted");
  return Object.assign(error, { name: "AbortError", code: "ETIMEDOUT" });
}

// `signal` (opts.signal) lets a caller cancel the request; it combines with the
// per-attempt timeout when both are set.
function fetchOnce(url, init, timeoutMs, signal) {
  if (!timeoutMs) return fetch(url, signal ? { ...init, signal } : init);
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(timeoutReason()), timeoutMs);
  const merged = { ...init, signal: signal ? AbortSignal.any([signal, ac.signal]) : ac.signal };
  return fetch(url, merged).finally(() => clearTimeout(t));
}

export async function apiFetch(path, opts = {}) {
  const method = String(opts.method || "GET").toUpperCase();
  const url = resolveUrl(path, opts);
  const headers = await buildHeaders({ ...opts, destinationUrl: url });
  const body = serializeBody(opts.body, headers);
  // Undici preserves custom headers across cross-origin redirects. A local server
  // redirect must never turn the loopback machine credential into an outbound
  // secret, so fail redirects whenever this header is present.
  const redirect = headers.has(CLI_TOKEN_HEADER) ? "error" : opts.redirect;
  const timeout =
    opts.timeout ?? (Number.parseInt(process.env.OMNIROUTE_HTTP_TIMEOUT_MS || "", 10) || 30000);
  const maxAttempts = opts.retry === false ? 1 : (opts.retryMax ?? RETRY_DEFAULTS.maxAttempts);
  const verbose = opts.verbose ?? process.env.OMNIROUTE_VERBOSE === "1";

  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetchOnce(url, { method, headers, body, redirect }, timeout, opts.signal);
      if (res.ok) return enrichResponse(res, opts);
      if (attempt < maxAttempts && shouldRetryStatus(res.status, method, opts)) {
        const delay = computeBackoff(attempt, res.headers.get("retry-after"));
        if (verbose) {
          process.stderr.write(
            `[retry ${attempt}/${maxAttempts - 1}] ${method} ${url} → HTTP ${res.status}; wait ${Math.round(delay)}ms\n`
          );
        }
        await sleep(delay);
        continue;
      }
      return enrichResponse(res, opts);
    } catch (err) {
      lastErr = err;
      // A caller that aborted its own signal wants the request stopped, not retried.
      if (attempt < maxAttempts && !opts.signal?.aborted && shouldRetryError(err, opts)) {
        const delay = computeBackoff(attempt, null);
        if (verbose) {
          process.stderr.write(
            `[retry ${attempt}/${maxAttempts - 1}] ${method} ${url} → ${err.code || err.message}; wait ${Math.round(delay)}ms\n`
          );
        }
        await sleep(delay);
        continue;
      }
      throw normalizeNetworkError(err);
    }
  }
  throw normalizeNetworkError(lastErr);
}

function enrichResponse(res, opts) {
  res.exitCode = statusToExitCode(res.status);
  res.json = res.json.bind(res);
  res.text = res.text.bind(res);
  if (!res.ok && !opts.acceptNotOk) {
    res.assertOk = async () => {
      const payload = await readResponseBody(res);
      const message = extractErrorMessage(payload, res.status);
      throw new ApiError(message, { status: res.status });
    };
  } else {
    res.assertOk = async () => res;
  }
  return res;
}

function extractErrorMessage(payload, status) {
  if (payload && typeof payload === "object") {
    if (typeof payload.error === "string") return payload.error;
    if (payload.error?.message) return String(payload.error.message);
    if (payload.message) return String(payload.message);
  }
  if (typeof payload === "string" && payload.length < 200) return payload;
  return `HTTP ${status}`;
}

function normalizeNetworkError(err) {
  if (err instanceof ApiError) return err;
  const code = err?.code;
  const exitCode = code === "ETIMEDOUT" ? 124 : 1;
  // fetch() only says "fetch failed". The reason is in the cause, which has one error for each
  // address of a name such as localhost.
  const cause = err?.cause?.errors?.at(-1) ?? err?.cause;
  const message = [err?.message || "network error", cause?.message].filter(Boolean).join(": ");
  return new ApiError(withoutCredentials(message), { code, exitCode });
}

export async function isServerUp(opts = {}) {
  try {
    const res = await apiFetch("/api/health", {
      ...opts,
      retry: false,
      timeout: opts.timeout ?? 1500,
      acceptNotOk: true,
    });
    return res.ok || res.status < 500;
  } catch {
    return false;
  }
}
