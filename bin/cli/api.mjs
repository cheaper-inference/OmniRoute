import { setTimeout as sleep } from "node:timers/promises";
import {
  closeSync,
  fchmodSync,
  lstatSync,
  openSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
  writeSync,
} from "node:fs";
import { basename, dirname, extname } from "node:path";
import { getCliToken, CLI_TOKEN_HEADER } from "./utils/cliToken.mjs";
import { runningServerPorts } from "./utils/serverPorts.mjs";
import { noticeOnce, typedConnection } from "./connection.mjs";
import { t } from "./i18n.mjs";
import { longWaitDispatcher } from "./utils/longWaitDispatcher.mjs";
import { httpTimeoutFromEnv } from "./utils/timeoutMs.mjs";
import {
  contextCredentialForRequest,
  resolveActiveContext,
  resolveActiveContextAsync,
  UnknownContextError,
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
// The server, or a proxy in front of it, may have finished the write before answering these.
const AMBIGUOUS_ON_MUTATION = new Set([408, 502, 504]);
// A later 425 or 503 may follow the work: a combo answers 503 after it has tried its models.
const WRITE_REPLAY_WINDOW_MS = 30_000;
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
// Node's fetch gives up after this long without response headers, whatever timeout is set here.
const NODE_HEADERS_TIMEOUT_MS = 300_000;

/**
 * The context somebody asked for: the caller, or whoever typed --context. Commander copies
 * OMNIROUTE_CONTEXT into the options, so an equal value does not come from the caller.
 */
function callerContext(opts) {
  return opts.context && opts.context !== process.env.OMNIROUTE_CONTEXT ? opts.context : undefined;
}

/**
 * The server a request goes to. What the caller passes wins, then what was typed (--base-url, then
 * --context), then the environment, then the context in use.
 */
export function getBaseUrl(opts = {}) {
  if (opts.baseUrl) return serverRoot(opts.baseUrl);
  const typed = typedConnection();
  if (typed.baseUrl && !callerContext(opts)) return serverRoot(typed.baseUrl);
  const context = callerContext(opts) ?? typed.context;
  const envUrl = process.env.OMNIROUTE_BASE_URL;
  if (envUrl && !context) return serverRoot(envUrl);

  // Resolve from the active context (canonical store + legacy profile fallback).
  // This is what makes "remote mode" work: `omniroute contexts use <remote>`
  // routes every command at the remote server's baseUrl.
  try {
    const ctx = resolveActiveContext(context ?? process.env.OMNIROUTE_CONTEXT);
    if (ctx?.baseUrl) return serverRoot(ctx.baseUrl);
  } catch (err) {
    if (err instanceof UnknownContextError) throw err;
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

/** The address without a slash at the end and without /v1, which the settings of other tools have. */
function serverRoot(value) {
  const url = stripTrailingSlash(value);
  return url.endsWith("/v1") ? url.slice(0, -3) : url;
}

function resolveUrl(path, opts) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${getBaseUrl(opts)}${path.startsWith("/") ? path : `/${path}`}`;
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
 * machine's database, or sign in with the machine token. A loopback address on any other port can
 * be a tunnel to another server, so it is not local.
 */
export function isLocalServer(opts = {}) {
  const baseUrl = getBaseUrl(opts);
  if (!isLoopbackUrl(baseUrl)) return false;
  const { port, protocol } = new URL(baseUrl);
  const target = port || (protocol === "https:" ? "443" : "80");
  return localServerPorts().includes(target) || runningServerPorts().includes(target);
}

/** An address of this machine. isLocalServer tells if the server of this machine is there. */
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

function isJsonSerializableBody(body) {
  if (body == null || typeof body === "string") return false;
  if (body instanceof Buffer || body instanceof URLSearchParams) return false;
  if (typeof FormData !== "undefined" && body instanceof FormData) return false;
  if (typeof Blob !== "undefined" && body instanceof Blob) return false;
  if (typeof body.pipe === "function") return false;
  return true;
}

/** Says which server a command is about to change, unless it is the server of this machine. */
export function announceServer(baseUrl = getBaseUrl()) {
  if (!isLocalServer({ baseUrl })) noticeOnce(`Server: ${serverAddress({ baseUrl })}`);
}

/**
 * The key a request to `destinationUrl` carries, or null. Commands that hand the address and the
 * key to a terminal screen use it too, so that the screen signs in like any other command. With
 * `inferenceOnly`, the access token of a context, which /v1 does not take, is left out.
 */
export async function resolveCredential(opts = {}, destinationUrl = getBaseUrl(opts)) {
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
  // key — a command-supplied token like `connect --key` — counts as explicit and
  // wins. A typed --api-key is always explicit, but only for the chosen server: an
  // absolute URL to somewhere else does not get it. Within a context the scoped
  // accessToken wins over the legacy apiKey.
  //
  // A context credential belongs to the server it was issued by, so it is only
  // attached when the request goes to that context's own origin. A --base-url,
  // OMNIROUTE_BASE_URL or absolute URL that points somewhere else (including
  // `connect` probing a new server) falls through to the explicit/ambient key.
  const ambientKey = process.env.OMNIROUTE_API_KEY || null;
  const typed = typedConnection();
  if (opts.apiKey && opts.apiKey !== ambientKey && opts.apiKey !== typed.apiKey) return opts.apiKey;
  if (typed.apiKey) {
    const chosenServer = { baseUrl: getBaseUrl(opts), apiKey: typed.apiKey };
    const typedKey = contextCredentialForRequest(chosenServer, destinationUrl);
    if (typedKey) return typedKey;
  }
  try {
    const name = callerContext(opts) ?? typed.context ?? process.env.OMNIROUTE_CONTEXT;
    const { accessToken, ...ctx } = await resolveActiveContextAsync(name);
    if (!opts.inferenceOnly) ctx.accessToken = accessToken;
    const credential = contextCredentialForRequest(ctx, destinationUrl);
    if (credential) return credential;
  } catch {
    // No context credential available — fall through to the ambient fallback.
  }
  return ambientKey;
}

export async function buildHeaders(opts) {
  const headers = new Headers(opts.headers || {});
  if (!headers.has("accept")) headers.set("accept", "application/json");
  if (opts.body != null && !headers.has("content-type") && isJsonSerializableBody(opts.body)) {
    headers.set("content-type", "application/json");
  }
  const destinationUrl = opts.destinationUrl ?? getBaseUrl(opts);
  const auth = await resolveCredential(opts, destinationUrl);
  if (auth && !headers.has("authorization")) {
    setCredential(headers, "authorization", `Bearer ${auth}`, "the API key");
  }
  // Inject the machine-derived credential only for the server of this machine. Remote contexts
  // and absolute remote URLs use scoped access tokens and must never receive this machine-bound
  // local credential. A token that somebody sets goes to any address of this machine.
  if (!isLoopbackUrl(destinationUrl)) {
    headers.delete(CLI_TOKEN_HEADER);
  } else if (!headers.has(CLI_TOKEN_HEADER)) {
    let cliToken = opts.cliToken ?? process.env.OMNIROUTE_CLI_TOKEN;
    if (cliToken == null && isLocalServer({ baseUrl: destinationUrl })) {
      cliToken = await getCliToken();
    }
    if (cliToken) setCredential(headers, CLI_TOKEN_HEADER, cliToken, "OMNIROUTE_CLI_TOKEN");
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
  if (typeof FormData !== "undefined" && body instanceof FormData) return body;
  if (typeof Blob !== "undefined" && body instanceof Blob) return body;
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

/** `waitedMs` is the time from sending this try to its answer. */
export function shouldRetryStatus(status, method, opts = {}, waitedMs = 0) {
  if (opts.retry === false) return false;
  const list = opts.retryableStatuses || RETRY_DEFAULTS.retryableStatuses;
  if (!list.includes(status)) return false;
  if (MUTATING_METHODS.has(method) && NON_RETRYABLE_ON_MUTATION.has(status)) {
    return status === 429 ? Boolean(opts.retryMutationsOn429) : false;
  }
  if (!isUnsafeToReplay(method, opts)) return true;
  return !AMBIGUOUS_ON_MUTATION.has(status) && waitedMs < WRITE_REPLAY_WINDOW_MS;
}

/** `opts.replaySafe` marks a write that can be sent twice, such as a login poll. */
function isUnsafeToReplay(method, opts) {
  return MUTATING_METHODS.has(method) && !opts.replaySafe;
}

export function shouldRetryError(err, opts = {}, method = "GET") {
  if (opts.retry === false || isUnsafeToReplay(method, opts)) return false;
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
  if (!timeoutMs || timeoutMs >= NODE_HEADERS_TIMEOUT_MS) {
    init = { ...init, dispatcher: longWaitDispatcher() };
  }
  if (!timeoutMs) return fetch(url, signal ? { ...init, signal } : init);
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(timeoutReason()), timeoutMs);
  const merged = { ...init, signal: signal ? AbortSignal.any([signal, ac.signal]) : ac.signal };
  return fetch(url, merged).finally(() => clearTimeout(t));
}

export async function apiFetch(path, opts = {}) {
  const method = String(opts.method || "GET").toUpperCase();
  const url = resolveUrl(path, opts);
  // Asking a model is a POST too, but it changes nothing there.
  if (MUTATING_METHODS.has(method) && !/^(\/api)?\/v1\/(chat|responses)\b/.test(path)) {
    announceServer(url === path ? new URL(url).origin : getBaseUrl(opts));
  }
  const headers = await buildHeaders({ ...opts, destinationUrl: url });
  const body = serializeBody(opts.body, headers);
  // Undici preserves custom headers across cross-origin redirects. A local server
  // redirect must never turn the loopback machine credential into an outbound
  // secret, so fail redirects whenever this header is present.
  const redirect = headers.has(CLI_TOKEN_HEADER) ? "error" : opts.redirect;
  const timeout = opts.timeout ?? httpTimeoutFromEnv() ?? 30000;
  const maxAttempts = opts.retry === false ? 1 : (opts.retryMax ?? RETRY_DEFAULTS.maxAttempts);
  const verbose = opts.verbose ?? process.env.OMNIROUTE_VERBOSE === "1";

  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const sentAt = performance.now();
      const res = await fetchOnce(url, { method, headers, body, redirect }, timeout, opts.signal);
      if (res.ok) return enrichResponse(res, opts);
      const waitedMs = performance.now() - sentAt;
      if (attempt < maxAttempts && shouldRetryStatus(res.status, method, opts, waitedMs)) {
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
      if (attempt < maxAttempts && !opts.signal?.aborted && shouldRetryError(err, opts, method)) {
        const delay = computeBackoff(attempt, null);
        if (verbose) {
          process.stderr.write(
            `[retry ${attempt}/${maxAttempts - 1}] ${method} ${url} → ${err.code || err.message}; wait ${Math.round(delay)}ms\n`
          );
        }
        await sleep(delay);
        continue;
      }
      if (err?.name === "AbortError" && !opts.signal?.aborted) throw timeoutError(method, timeout);
      throw normalizeNetworkError(err);
    }
  }
  throw normalizeNetworkError(lastErr);
}

/** Only the per-attempt timer aborts a request that its caller did not cancel. */
function timeoutError(method, ms) {
  const key = MUTATING_METHODS.has(method) ? "common.timeoutWrite" : "common.timeout";
  return new ApiError(t(key, { ms }), { code: "ETIMEDOUT", exitCode: 124 });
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

/** Parse a `--body` CLI arg: `@path` reads JSON from disk, else literal JSON. */
export function parseJsonBodyArg(value, readFileSyncFn) {
  if (!value) return undefined;
  const raw = value.startsWith("@") ? readFileSyncFn(value.slice(1), "utf8") : value;
  return JSON.parse(raw);
}

const UPLOAD_CONTENT_TYPES = {
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".mp4": "audio/mp4",
  ".ogg": "audio/ogg",
  ".webm": "audio/webm",
  ".flac": "audio/flac",
  ".zip": "application/zip",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain",
  ".csv": "text/csv",
  ".md": "text/markdown",
};

/** Preserve the uploaded filename and derive a suitable multipart MIME type. */
export function getUploadMeta(filePath) {
  const filename = basename(String(filePath).replace(/\\/g, "/")) || "file";
  const contentType =
    UPLOAD_CONTENT_TYPES[extname(filename).toLowerCase()] || "application/octet-stream";
  return { filename, contentType };
}

/** Only forward a global --timeout when the command line explicitly supplied one. */
export function resolveRunApiTimeout(gOpts) {
  if (gOpts.timeout === undefined || gOpts.timeout === null) return undefined;
  const raw = String(gOpts.timeout).trim();
  if (!raw) return undefined;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function isJsonContentType(contentType) {
  return contentType.includes("application/json") || contentType.includes("+json");
}

function isTextualContentType(contentType) {
  if (!contentType) return true;
  return (
    contentType.startsWith("text/") ||
    contentType === "application/xml" ||
    contentType.includes("x-ndjson") ||
    (contentType.endsWith("+xml") && !contentType.startsWith("image/"))
  );
}

function isStreamingContentType(contentType) {
  return contentType.startsWith("text/event-stream");
}

/** Create/truncate an output file readable only by its owner (0600). */
function openPrivateOutFile(file) {
  const fd = openSync(file, "w", 0o600);
  try {
    // Fail closed: creation mode only applies to new files, so a pre-existing
    // file with broader permissions stays broader unless fd chmod succeeds.
    fchmodSync(fd, 0o600);
  } catch (error) {
    closeSync(fd);
    throw error;
  }
  return fd;
}

function tempOutFilePath(file) {
  return `${file}.tmp-${process.pid}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Fail before any request is sent when `--out-file` cannot be replaced safely:
 * the target already exists as a directory or a symbolic link (the
 * temp-sibling rename would fail, or replace the link itself instead of its
 * target, after the request has already run), or its parent directory does
 * not exist for the temp sibling to be created in.
 */
function assertOutFileTarget(outFile) {
  let targetStat = null;
  try {
    targetStat = lstatSync(outFile);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  if (targetStat?.isDirectory()) {
    throw new Error(`--out-file target is a directory: ${outFile}`);
  }
  if (targetStat?.isSymbolicLink()) {
    throw new Error(`--out-file target is a symbolic link: ${outFile}`);
  }
  const parent = dirname(outFile);
  let parentStat;
  try {
    parentStat = statSync(parent);
  } catch (error) {
    if (error?.code === "ENOENT") {
      throw new Error(`--out-file parent directory does not exist: ${parent}`);
    }
    throw error;
  }
  if (!parentStat.isDirectory()) {
    throw new Error(`--out-file parent is not a directory: ${parent}`);
  }
}

/** Rename a completed temp sibling into place; never leak it on failure. */
function renamePrivateTempFile(tmpFile, target) {
  try {
    renameSync(tmpFile, target);
  } catch (error) {
    try {
      unlinkSync(tmpFile);
    } catch {
      // Best-effort cleanup; the rename error is what matters.
    }
    throw error;
  }
}

/**
 * Stream a response body into a private temp sibling of `outFile`, then rename
 * it into place only after the stream completes. A mid-stream failure removes
 * the temp file and leaves any previous output untouched.
 */
async function streamToPrivateOutFile(outFile, writeChunk) {
  const tmpFile = tempOutFilePath(outFile);
  const fd = openPrivateOutFile(tmpFile);
  try {
    await writeChunk(fd);
  } catch (error) {
    closeSync(fd);
    try {
      unlinkSync(tmpFile);
    } catch {
      // Best-effort cleanup; the original stream/write error is what matters.
    }
    throw error;
  }
  closeSync(fd);
  renamePrivateTempFile(tmpFile, outFile);
}

function writeAllFd(fd, buffer) {
  let offset = 0;
  while (offset < buffer.length) {
    const written = writeSync(fd, buffer, offset, buffer.length - offset);
    if (written <= 0) throw new Error("Failed to write output file");
    offset += written;
  }
}

function writePrivateFile(file, data) {
  const tmpFile = tempOutFilePath(file);
  const fd = openPrivateOutFile(tmpFile);
  try {
    writeFileSync(fd, data);
  } catch (error) {
    closeSync(fd);
    try {
      unlinkSync(tmpFile);
    } catch {
      // Best-effort cleanup; the original write error is what matters.
    }
    throw error;
  }
  closeSync(fd);
  renamePrivateTempFile(tmpFile, file);
}

/** Write to stdout and wait for drain when the pipe/terminal applies backpressure. */
async function writeStdoutChunk(chunk) {
  if (process.stdout.write(chunk)) return;
  await new Promise((resolve, reject) => {
    const cleanup = () => {
      process.stdout.off("drain", onDrain);
      process.stdout.off("error", onError);
      process.stdout.off("close", onClose);
    };
    const onDrain = () => {
      cleanup();
      resolve();
    };
    const onError = (error) => {
      cleanup();
      reject(error);
    };
    const onClose = () => {
      cleanup();
      reject(new Error("stdout closed before output drained"));
    };
    process.stdout.once("drain", onDrain);
    process.stdout.once("error", onError);
    process.stdout.once("close", onClose);
  });
}

async function emitBinaryResponse(res, contentType, outFile, emitFn, gOpts) {
  let bytes = 0;
  const writeBody = async (fd) => {
    if (res.body && typeof res.body[Symbol.asyncIterator] === "function") {
      for await (const chunk of res.body) {
        const buffer = typeof chunk === "string" ? Buffer.from(chunk) : Buffer.from(chunk);
        bytes += buffer.length;
        if (fd !== null) writeAllFd(fd, buffer);
        else await writeStdoutChunk(buffer);
      }
    } else {
      const buffer = Buffer.from(await res.arrayBuffer());
      bytes = buffer.length;
      if (fd !== null) writeAllFd(fd, buffer);
      else await writeStdoutChunk(buffer);
    }
  };
  if (outFile) await streamToPrivateOutFile(outFile, writeBody);
  else await writeBody(null);
  if (outFile) {
    emitFn({ ok: true, saved: outFile, bytes, contentType }, gOpts);
  }
}

async function emitStreamedResponse(res, outFile, emitFn, gOpts) {
  const writeBody = async (fd) => {
    if (res.body) {
      for await (const chunk of res.body) {
        const buffer = typeof chunk === "string" ? Buffer.from(chunk) : Buffer.from(chunk);
        if (fd === null) await writeStdoutChunk(buffer);
        else writeAllFd(fd, buffer);
      }
    }
  };
  if (outFile) await streamToPrivateOutFile(outFile, writeBody);
  else await writeBody(null);
  if (outFile) {
    emitFn({ ok: true, saved: outFile, contentType: res.headers.get("content-type") || "" }, gOpts);
  }
}

/**
 * Generated-command runner shared by bin/cli/api-commands/*: fetch, decode the
 * success response (JSON, text, streamed SSE, binary, or empty 204), and emit
 * via the caller's emitter (injected to avoid an api<->output import layering
 * issue; the generator passes `emit` from output.mjs).
 */
export async function runApiCommand(url, opts, gOpts, emitFn) {
  if (opts.outFile) assertOutFileTarget(opts.outFile);
  const timeout = resolveRunApiTimeout(gOpts);
  const res = await apiFetch(url, {
    method: opts.method,
    ...(opts.body !== undefined ? { body: opts.body } : {}),
    ...(opts.headers !== undefined ? { headers: opts.headers } : {}),
    ...(timeout !== undefined ? { timeout } : {}),
    baseUrl: gOpts.baseUrl,
    apiKey: gOpts.apiKey,
  });
  if (!res.ok) {
    process.exitCode = res.exitCode || 1;
    emitFn(await res.text(), gOpts);
    return;
  }
  const contentType = res.headers.get("content-type") || "";
  const contentLength = res.headers.get("content-length");
  const outFile = opts.outFile;
  if (res.status === 204 || res.status === 205 || contentLength === "0") {
    if (outFile) {
      const fd = openPrivateOutFile(outFile);
      closeSync(fd);
      emitFn({ ok: true, saved: outFile, bytes: 0, status: res.status, contentType }, gOpts);
    } else {
      emitFn({ ok: true, status: res.status }, gOpts);
    }
    return;
  }
  if (
    opts.binary === true ||
    !(isJsonContentType(contentType) || isTextualContentType(contentType))
  ) {
    await emitBinaryResponse(res, contentType, outFile, emitFn, gOpts);
    return;
  }
  if (isStreamingContentType(contentType)) {
    await emitStreamedResponse(res, outFile, emitFn, gOpts);
    return;
  }
  const text = await res.text();
  const isAttachment = /^\s*attachment(?:\s*;|$)/i.test(
    res.headers.get("content-disposition") || ""
  );
  if (isAttachment) {
    if (outFile) {
      writePrivateFile(outFile, text);
      emitFn({ ok: true, saved: outFile, bytes: Buffer.byteLength(text), contentType }, gOpts);
    } else {
      await writeStdoutChunk(text);
    }
    return;
  }
  if (text.length === 0) {
    if (outFile) {
      const fd = openPrivateOutFile(outFile);
      closeSync(fd);
      emitFn({ ok: true, saved: outFile, bytes: 0, status: res.status, contentType }, gOpts);
    } else {
      emitFn({ ok: true, status: res.status }, gOpts);
    }
    return;
  }
  if (outFile) {
    writePrivateFile(outFile, text);
    emitFn({ ok: true, saved: outFile, bytes: Buffer.byteLength(text), contentType }, gOpts);
    return;
  }
  if (isJsonContentType(contentType) || !contentType) {
    try {
      emitFn(JSON.parse(text), gOpts);
      return;
    } catch {
      // Some successful endpoints return plain text without a JSON content-type.
    }
  }
  emitFn(text, gOpts);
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
  } catch (err) {
    if (err instanceof UnknownContextError) throw err;
    return false;
  }
}
