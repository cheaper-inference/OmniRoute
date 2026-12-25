import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import {
  apiFetch,
  isLocalServer,
  isRouteUnavailableStatus,
  isServerUp,
  serverAddress,
} from "./api.mjs";

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

// Dynamic `import()` resolves its specifier as a URL, not as a filesystem path.
// On Windows an absolute path starts with a drive letter, which the ESM loader
// reads as the unsupported URL scheme `e:` and rejects. Pass a file:// URL.
const projectFileUrl = (relPath) => pathToFileURL(resolve(PROJECT_ROOT, relPath)).href;

export class ServerOfflineError extends Error {
  constructor(message = "Server is offline and operation requires HTTP runtime") {
    super(message);
    this.name = "ServerOfflineError";
    this.exitCode = 3;
  }
}

/** apiFetch(), with the server's address in the error when no answer comes. */
async function fetchFrom(path, opts) {
  try {
    return await apiFetch(path, opts);
  } catch (err) {
    throw new Error(`${serverAddress(opts)} did not answer (${err.message})`, { cause: err });
  }
}

/**
 * True when a server answers at the target, even with an error. A timeout means it is busy: a closed
 * port refuses sooner than that, even on an old Windows, which takes about 2 seconds.
 */
async function isServerRunning(opts) {
  try {
    await apiFetch("/api/health", { ...opts, retry: false, timeout: 3000 });
    return true;
  } catch (err) {
    return err.exitCode === 124;
  }
}

/**
 * Sends a request to the target. Returns its answer, or null when the command may continue on this
 * machine's database: the target is this machine's server, and it is off. A server without an
 * `optionalRoute` counts as off. Every other failure throws and names the server, which may have
 * refused the change on purpose.
 */
export async function askServer(path, { optionalRoute, ...request }, opts = {}) {
  const target = { baseUrl: opts.baseUrl, context: opts.context, apiKey: opts.apiKey };
  const local = isLocalServer(target);
  if (local && !(await isServerRunning(target))) return null;
  const res = await fetchFrom(path, { ...target, retry: false, ...request });
  if (local && optionalRoute && isRouteUnavailableStatus(res.status)) return null;
  await res.assertOk().catch((err) => {
    const reason = err.message === `HTTP ${err.status}` ? "" : ` (${err.message})`;
    throw new Error(`${serverAddress(target)} answered HTTP ${err.status}${reason}`);
  });
  return res;
}

function makeHttpContext(opts) {
  return {
    kind: "http",
    api: (path, fetchOpts = {}) => fetchFrom(path, { ...opts, ...fetchOpts }),
    server: serverAddress(opts),
  };
}

async function importDbModules() {
  const [combos, recovery] = await Promise.all([
    import(projectFileUrl("src/lib/db/combos.ts")),
    import(projectFileUrl("src/lib/db/recovery.ts")),
  ]);
  return { combos, recovery };
}

async function makeDbContext() {
  const modules = await importDbModules();
  return { kind: "db", db: modules };
}

export async function withRuntime(fn, opts = {}) {
  if (opts.preferDb === true) return withDb(fn);
  if (opts.requireServer === true) return withHttp(fn, opts);
  // Only this machine's server can be replaced by this machine's database.
  if (!isLocalServer(opts) || (await isServerRunning(opts))) return fn(makeHttpContext(opts));
  return withDb(fn);
}

export async function withHttp(fn, opts = {}) {
  const up = await isServerUp(opts);
  if (!up) throw new ServerOfflineError();
  return fn(makeHttpContext(opts));
}

export async function withDb(fn) {
  return fn(await makeDbContext());
}
