import fs from "node:fs";
import path from "node:path";
import { parse as parseToml, stringify as stringifyToml } from "smol-toml";
import { printError, printInfo, printSuccess, printWarning } from "../io.mjs";
import { t } from "../i18n.mjs";
import { assertHostConfigTarget, CONTAINER_WRITE_EXIT_CODE } from "../utils/config-home-guard.mjs";

/**
 * `omniroute config disconnect <tool>` and `omniroute config reconnect <tool>`.
 *
 * Both work with OmniRoute stopped: they never call the gateway. They read and write the
 * client's own config files and reuse the backups the dashboard keeps in
 * <DATA_DIR>/backups/<tool>/ (src/shared/services/backupService.ts).
 *
 * - disconnect removes the settings the dashboard's Reset removes. When a backup from before
 *   OmniRoute exists, it puts back the values those settings had there instead.
 * - reconnect copies the same settings back from the newest backup taken while connected.
 *
 * Only those settings change; everything else in the files stays as it is. Before writing,
 * the current files are backed up unless they match the newest backup of the same kind
 * (connected or not), so repeated disconnect/reconnect cycles do not push older backups out of
 * the rotation. The main file is written last, so a failure part way leaves the client in its
 * previous state and running the command again completes it.
 */

const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

function hasPath(doc, keys) {
  let current = doc;
  for (const key of keys) {
    if (!isRecord(current) || !Object.hasOwn(current, key)) return false;
    current = current[key];
  }
  return true;
}

function getPath(doc, keys) {
  let current = doc;
  for (const key of keys) {
    if (!isRecord(current) || !Object.hasOwn(current, key)) return undefined;
    current = current[key];
  }
  return current;
}

function setPath(doc, keys, value) {
  let current = doc;
  for (const key of keys.slice(0, -1)) {
    if (!isRecord(current[key])) current[key] = {};
    current = current[key];
  }
  current[keys.at(-1)] = structuredClone(value);
}

/** Deletes the value and any parent table the deletion left empty. */
function deletePath(doc, keys) {
  if (!hasPath(doc, keys)) return;
  const parents = [doc];
  for (const key of keys.slice(0, -1)) parents.push(parents.at(-1)[key]);
  delete parents.at(-1)[keys.at(-1)];
  for (let index = keys.length - 2; index >= 0; index -= 1) {
    const child = parents[index][keys[index]];
    if (!isRecord(child) || Object.keys(child).length > 0) break;
    delete parents[index][keys[index]];
  }
}

/** Gives each path in `target` the value it has in `source`, deleting the ones `source` lacks. */
function copyPaths(target, source, paths) {
  for (const keys of paths) {
    if (source && hasPath(source, keys)) setPath(target, keys, getPath(source, keys));
    else deletePath(target, keys);
  }
}

const FORMATS = {
  json: {
    parse: (content) => {
      const doc = content.trim() ? JSON.parse(content) : {};
      if (!isRecord(doc)) throw new Error("expected a JSON object");
      return doc;
    },
    stringify: (doc) => JSON.stringify(doc, null, 2),
  },
  toml: { parse: (content) => parseToml(content), stringify: (doc) => stringifyToml(doc) },
};

async function loadCliConfigPaths(toolId) {
  const { getCliConfigPaths } = await import("../../../src/shared/services/cliRuntime.ts");
  return getCliConfigPaths(toolId);
}

async function claudeProfile() {
  const { CLAUDE_GATEWAY_ENV_KEYS } =
    await import("../../../src/shared/constants/claudeGatewayEnv.ts");
  const { isClaudeSettingsConnectedToOmniRoute, loadClaudeGatewayContext } =
    await import("../../../src/shared/services/claudeGatewayUrls.ts");
  const paths = CLAUDE_GATEWAY_ENV_KEYS.map((key) => ["env", key]);
  const { settings } = await loadCliConfigPaths("claude");
  // Read once: the same answer for the current file and for every backup.
  const gateway = loadClaudeGatewayContext();
  return {
    id: "claude",
    label: "Claude Code",
    files: [{ name: "settings", path: settings, format: "json" }],
    // Same test as the dashboard card (claude-settings route, `hasOmniRoute`): a base URL that
    // points at OmniRoute, not any base URL. A backup holding the user's own provider URL is
    // then the baseline disconnect restores, not a connected state (#22815).
    isConnected: (docs) => isClaudeSettingsConnectedToOmniRoute(docs.settings, gateway),
    disconnectPaths: () => ({ settings: paths }),
    reconnectPaths: () => ({ settings: paths }),
  };
}

// Settings the dashboard writes into ~/.codex/config.toml for OmniRoute
// (src/app/api/cli-tools/codex-settings/route.ts and codexNativeImagesConfig.ts).
const CODEX_RECONNECT_PATHS = Object.freeze([
  ["model_provider"],
  ["model"],
  ["model_context_window"],
  ["model_reasoning_effort"],
  ["model_catalog_json"],
  ["openai_base_url"],
  ["model_providers", "omniroute"],
  ["notice", "model_migrations"],
  ["shell_environment_policy", "set", "OPENAI_BASE_URL"],
  ["shell_environment_policy", "set", "OPENAI_API_KEY"],
]);
const CODEX_SHELL_ENV_PATHS = CODEX_RECONNECT_PATHS.slice(-2);

// Mirrors of small helpers from src/lib/cliTools/codexModelCatalogWriter.ts and the
// codex-settings route. Importing those modules would load the catalog builders, which this
// offline command does not need.
const CODEX_CATALOG_FILENAME = "omniroute-models.json";
const CODEX_DESKTOP_KEY = "OMNIROUTE_API_KEY";
const toTomlPath = (filePath) => filePath.replace(/\\/g, "/");
const trimUrl = (url) => (typeof url === "string" ? url.trim().replace(/\/+$/, "") : null);

async function codexProfile() {
  const { config, auth } = await loadCliConfigPaths("codex");
  const codexDir = path.dirname(config);
  const omnirouteProvider = (doc) => getPath(doc, ["model_providers", "omniroute"]);
  // Desktop mode registers only [model_providers.omniroute] and keeps its key out of auth.json.
  const isDesktop = (doc) => {
    const provider = omnirouteProvider(doc);
    return (
      isRecord(provider) &&
      provider.env_key === CODEX_DESKTOP_KEY &&
      typeof provider.base_url === "string" &&
      provider.model_catalog_url === `${provider.base_url}/models?catalog=codex`
    );
  };
  const usesOmniRouteCatalog = (doc) =>
    typeof doc.model_catalog_json === "string" &&
    toTomlPath(doc.model_catalog_json) === toTomlPath(path.join(codexDir, CODEX_CATALOG_FILENAME));
  return {
    id: "codex",
    label: "Codex",
    // Desktop mode reads its key from OMNIROUTE_API_KEY; auth.json keeps the user's own key.
    gatewayKeyInAuth: (config) => !isDesktop(config),
    files: [
      // Holds the gateway key in OmniRoute's provider entry.
      { name: "config", path: config, format: "toml", mode: 0o600 },
      { name: "auth", path: auth, format: "json", optional: true, mode: 0o600 },
    ],
    // The same settings the dashboard's Reset looks for (removeOmniRouteConfig).
    isConnected: (docs) =>
      docs.config?.model_provider === "omniroute" || isRecord(omnirouteProvider(docs.config)),
    disconnectPaths: (docs) => {
      const doc = docs.config;
      const desktop = isDesktop(doc);
      const paths = [["model_providers", "omniroute"], ...CODEX_SHELL_ENV_PATHS];
      if (doc.model_provider === "omniroute") {
        paths.push(["model_provider"]);
        if (!desktop) paths.push(["model"], ["model_context_window"]);
      }
      const rootUrl = trimUrl(doc.openai_base_url);
      if (!desktop && rootUrl !== null && rootUrl === trimUrl(omnirouteProvider(doc)?.base_url)) {
        paths.push(["openai_base_url"]);
      }
      if (usesOmniRouteCatalog(doc)) paths.push(["model_catalog_json"]);
      // The CLI mode keeps OmniRoute's key in auth.json as OPENAI_API_KEY; Reset removes it.
      return { config: paths, auth: desktop ? [] : [["OPENAI_API_KEY"]] };
    },
    reconnectPaths: (snapshot) => ({
      config: CODEX_RECONNECT_PATHS,
      auth: isDesktop(snapshot.config) ? [] : [["OPENAI_API_KEY"]],
    }),
    // auth.json also holds ChatGPT sign-in tokens: only OPENAI_API_KEY is ever copied back,
    // from the newest backup that has one.
    authSnapshotMatches: (doc) => nonEmptyString(doc?.OPENAI_API_KEY),
  };
}

export const CONNECTION_TOOLS = Object.freeze({ claude: claudeProfile, codex: codexProfile });

function readFileDoc(file) {
  let raw = null;
  try {
    raw = fs.readFileSync(file.path, "utf8");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  if (raw === null) return { raw: null, doc: {} };
  try {
    return { raw, doc: FORMATS[file.format].parse(raw) };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw Object.assign(new Error(t("config.connection.unreadable", { path: file.path, reason })), {
      unreadable: true,
    });
  }
}

/** Backups of one file, newest first, each with its parsed content (unreadable ones skipped). */
async function loadFileBackups(backups, toolId, file) {
  const entries = (await backups.listBackups(toolId)).filter(
    (entry) => path.resolve(entry.originalPath) === path.resolve(file.path)
  );
  const loaded = [];
  for (const entry of entries) {
    try {
      const raw = await backups.readBackupContent(toolId, entry.id);
      loaded.push({ ...entry, raw, doc: FORMATS[file.format].parse(raw) });
    } catch {
      // A backup that no longer parses is skipped, like a corrupt one in listBackups.
    }
  }
  return loaded;
}

/**
 * The kind of a saved file: for the main file, whether it is connected to OmniRoute; for
 * auth.json, whether it holds an API key. Repeated runs compare against the newest backup
 * of the same kind only, so a state that was active more recently is never shadowed by an
 * identical older backup.
 */
function kindOf(profile, docs, file, doc) {
  if (file === profile.files[0]) return profile.isConnected({ ...docs, [file.name]: doc });
  return profile.authSnapshotMatches ? profile.authSnapshotMatches(doc) : true;
}

/**
 * Backs up the current files before they change. When any file differs from its newest
 * backup of the same kind, every file that exists is backed up together, so the files of one
 * state always have backups taken side by side (see pairedWithConnected). When none differs,
 * nothing is added and repeated cycles do not push older backups out of the rotation.
 */
async function backupState(backups, toolId, profile, docs, current, existing) {
  const files = profile.files.filter((file) => current[file.name].raw !== null);
  const stale = files.some((file) => {
    const kind = kindOf(profile, docs, file, current[file.name].doc);
    const newest = existing[file.name].find(
      (entry) => kindOf(profile, docs, file, entry.doc) === kind
    );
    return newest?.raw !== current[file.name].raw;
  });
  if (!stale) return;
  // Backups sort by a millisecond timestamp that is also part of their name. The files of one
  // state share one timestamp, at least one millisecond past every backup already there, so
  // the state saved now sorts first even after the system clock was set back, and two backups
  // of a file never share a name. Nothing waits for the clock.
  const newest = Math.max(
    0,
    ...files.map((file) => Date.parse(existing[file.name][0]?.createdAt ?? "") || 0)
  );
  const at = new Date(Math.max(Date.now(), newest + 1));
  for (const file of files) await backups.createBackup(toolId, file.path, { at });
}

/**
 * True when `accepts` holds for the main-file backup saved together with `entry`, that is,
 * with the same timestamp (backupState gives one to every file of a state). Without that
 * backup, for example after rotation removed it, nothing proves which state `entry` came
 * from, and it is not used.
 */
function pairedWith(entry, primaryEntries, accepts) {
  const at = Date.parse(entry.createdAt);
  const pair = primaryEntries.find((candidate) => Date.parse(candidate.createdAt) === at);
  return pair !== undefined && accepts(pair.doc);
}

/** Writes the other files first and the main file last; see the callers. */
function writePlan(profile, current, plan) {
  const primary = profile.files[0];
  const ordered = [...plan].sort((a, b) => Number(a.file === primary) - Number(b.file === primary));
  const changed = [];
  for (const { file, nextDoc } of ordered) {
    if (writeDoc(file, current[file.name], nextDoc)) changed.push(file.path);
  }
  return changed;
}

async function loadAllBackups(backups, toolId, profile) {
  const existing = {};
  for (const file of profile.files)
    existing[file.name] = await loadFileBackups(backups, toolId, file);
  return existing;
}

function writeDoc(file, current, nextDoc) {
  const next = FORMATS[file.format].stringify(nextDoc);
  if (current.raw !== null && next === FORMATS[file.format].stringify(current.doc)) return false;
  if (file.optional && Object.keys(nextDoc).length === 0) {
    if (current.raw === null) return false;
    fs.rmSync(file.path, { force: true });
    return true;
  }
  fs.mkdirSync(path.dirname(file.path), { recursive: true });
  // `mode` applies only when the file is created; an existing file keeps its permissions.
  fs.writeFileSync(file.path, next, file.mode ? { mode: file.mode } : undefined);
  return true;
}

function resolveToolId(rawTool) {
  const toolId = String(rawTool || "")
    .trim()
    .toLowerCase();
  return Object.hasOwn(CONNECTION_TOOLS, toolId) ? toolId : null;
}

/** Errors go to stderr under --json so stdout stays one JSON document. */
function fail(opts, message) {
  if (opts.json) console.error(message);
  else printError(message);
}

async function prepare(rawTool, opts, verb) {
  const toolId = resolveToolId(rawTool);
  if (!toolId) {
    fail(
      opts,
      t("config.connection.unknownTool", {
        tool: String(rawTool ?? ""),
        tools: Object.keys(CONNECTION_TOOLS).join(", "),
      })
    );
    return { exitCode: 2 };
  }
  const profile = await CONNECTION_TOOLS[toolId]();
  const guard = await assertHostConfigTarget(profile.files[0].path, {
    toolLabel: toolId,
    hostCommand: `omniroute config ${verb} ${toolId}`,
    allowContainerWrite: Boolean(opts.allowContainerWrite),
  });
  if (guard.warning) {
    if (opts.json) console.error(guard.warning);
    else printInfo(guard.warning);
  }
  if (!guard.ok) {
    fail(opts, guard.message);
    return { exitCode: CONTAINER_WRITE_EXIT_CODE };
  }
  // Named, not a namespace object: knip (check:dead-code) only sees exports used this way.
  const { createBackup, listBackups, readBackupContent } =
    await import("../../../src/shared/services/backupService.ts");
  const backups = { createBackup, listBackups, readBackupContent };
  const current = {};
  for (const file of profile.files) current[file.name] = readFileDoc(file);
  const docs = Object.fromEntries(
    Object.entries(current).map(([name, value]) => [name, value.doc])
  );
  return { toolId, profile, backups, current, docs };
}

function report(opts, result) {
  if (opts.json) console.log(JSON.stringify(result, null, 2));
}

/** Human-readable lines, silent under --json so the output stays one JSON document. */
function messages(opts) {
  const quiet = (print) => (message) => {
    if (!opts.json) print(message);
  };
  return {
    success: quiet(printSuccess),
    info: quiet(printInfo),
    warning: (message) => (opts.json ? console.error(message) : printWarning(message)),
  };
}

async function runConnectionCommand(verb, rawTool, opts = {}) {
  let state;
  try {
    state = await prepare(rawTool, opts, verb);
    if (state.exitCode !== undefined) return state.exitCode;
    return verb === "disconnect" ? await disconnect(state, opts) : await reconnect(state, opts);
  } catch (error) {
    if (error?.unreadable) {
      fail(opts, error.message);
      return 1;
    }
    const reason = error instanceof Error ? error.message : String(error);
    fail(opts, t("config.connection.failed", { reason }));
    return 1;
  }
}

async function disconnect({ toolId, profile, backups, current, docs }, opts) {
  const say = messages(opts);
  const files = profile.files.map((file) => file.path);
  if (!profile.isConnected(docs)) {
    say.info(t("config.disconnect.alreadyDisconnected", { tool: profile.label }));
    report(opts, { tool: toolId, changed: false, connected: false, files });
    return 0;
  }

  const paths = profile.disconnectPaths(docs);
  const existing = await loadAllBackups(backups, toolId, profile);
  const plan = [];
  let baselineFound = false;
  for (const file of profile.files) {
    const filePaths = paths[file.name] ?? [];
    if (filePaths.length === 0) continue;
    // The newest backup from before OmniRoute was connected, if the rotation still has one.
    // auth.json values are never restored from it: only removed (as the dashboard Reset does).
    const baseline =
      file.name === "auth"
        ? null
        : (existing[file.name].find(
            (entry) => !profile.isConnected({ ...docs, [file.name]: entry.doc })
          ) ?? null);
    if (baseline) baselineFound = true;
    const nextDoc = structuredClone(current[file.name].doc);
    copyPaths(nextDoc, baseline?.doc ?? null, filePaths);
    const before = FORMATS[file.format].stringify(current[file.name].doc);
    if (FORMATS[file.format].stringify(nextDoc) === before && current[file.name].raw !== null)
      continue;
    plan.push({ file, nextDoc });
  }
  await backupState(backups, toolId, profile, docs, current, existing);
  // The main file decides whether the client counts as connected, so it is written last: if
  // writing auth.json fails, the client still counts as connected and running the command
  // again finishes the job.
  const changed = writePlan(profile, current, plan);

  say.success(t("config.disconnect.done", { tool: profile.label, files: changed.join(", ") }));
  if (!baselineFound) say.info(t("config.disconnect.noBaseline"));
  say.warning(t("config.disconnect.direct", { tool: profile.label }));
  say.info(t("config.disconnect.reconnectHint", { tool: toolId }));
  report(opts, { tool: toolId, changed: true, connected: false, files: changed, baselineFound });
  return 0;
}

async function reconnect({ toolId, profile, backups, current, docs }, opts) {
  const say = messages(opts);
  const files = profile.files.map((file) => file.path);
  if (profile.isConnected(docs)) {
    say.info(t("config.reconnect.alreadyConnected", { tool: profile.label }));
    report(opts, { tool: toolId, changed: false, connected: true, files });
    return 0;
  }

  const primary = profile.files[0];
  const existing = await loadAllBackups(backups, toolId, profile);
  const primaryBackups = existing[primary.name];
  const isConnectedDoc = (doc) => profile.isConnected({ ...docs, [primary.name]: doc });
  const snapshot = primaryBackups.find((entry) => isConnectedDoc(entry.doc));
  // A connection whose gateway key lives in auth.json (Codex desktop mode keeps it elsewhere).
  const keyInAuth = (doc) => isConnectedDoc(doc) && (profile.gatewayKeyInAuth?.(doc) ?? true);
  if (!snapshot) {
    fail(opts, t("config.reconnect.noSnapshot", { tool: profile.label, toolId }));
    return 1;
  }

  const paths = profile.reconnectPaths({ ...docs, [primary.name]: snapshot.doc });
  const plan = [];
  let missingKey = false;
  for (const file of profile.files) {
    const filePaths = paths[file.name] ?? [];
    if (filePaths.length === 0) continue;
    // auth.json: only a key backed up together with a config connected through auth.json is
    // OmniRoute's. The dashboard Apply backs up auth.json before connecting, and Codex desktop
    // mode leaves auth.json alone: both copies can hold the user's own key.
    const source =
      file === primary
        ? snapshot
        : existing[file.name].find(
            (entry) =>
              profile.authSnapshotMatches?.(entry.doc) &&
              pairedWith(entry, primaryBackups, keyInAuth)
          );
    if (!source) {
      missingKey = true;
      continue;
    }
    const nextDoc = structuredClone(current[file.name].doc);
    copyPaths(nextDoc, source.doc, filePaths);
    if (
      current[file.name].raw !== null &&
      FORMATS[file.format].stringify(nextDoc) ===
        FORMATS[file.format].stringify(current[file.name].doc)
    ) {
      continue;
    }
    plan.push({ file, nextDoc });
  }
  await backupState(backups, toolId, profile, docs, current, existing);
  // Written last for the same reason as in disconnect: a failed auth.json write leaves the
  // client disconnected, so running the command again completes it.
  const changed = writePlan(profile, current, plan);

  say.success(
    t("config.reconnect.done", {
      tool: profile.label,
      createdAt: snapshot.createdAt,
      files: changed.join(", "),
    })
  );
  if (missingKey) say.warning(t("config.reconnect.missingKey", { tool: profile.label }));
  say.info(t("config.reconnect.startHint"));
  report(opts, {
    tool: toolId,
    changed: true,
    connected: true,
    files: changed,
    restoredFrom: snapshot.id,
    missingKey,
  });
  return 0;
}

export function runConfigDisconnectCommand(tool, opts = {}) {
  return runConnectionCommand("disconnect", tool, opts);
}

export function runConfigReconnectCommand(tool, opts = {}) {
  return runConnectionCommand("reconnect", tool, opts);
}
