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
 * each file is backed up unless an identical backup already exists, so repeated
 * disconnect/reconnect cycles do not push older backups out of the rotation.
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
  const paths = CLAUDE_GATEWAY_ENV_KEYS.map((key) => ["env", key]);
  const { settings } = await loadCliConfigPaths("claude");
  return {
    id: "claude",
    label: "Claude Code",
    files: [{ name: "settings", path: settings, format: "json" }],
    // Same test as the dashboard card (claude-settings route, `hasOmniRoute`).
    isConnected: (docs) => nonEmptyString(docs.settings?.env?.ANTHROPIC_BASE_URL),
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
    files: [
      { name: "config", path: config, format: "toml" },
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

async function backupUnlessKept(backups, toolId, file, current, existing) {
  if (current.raw === null) return null;
  const same = existing.find((entry) => entry.raw === current.raw);
  if (same) return { kept: true, id: same.id };
  // Backup names and the newest-first order both come from a millisecond timestamp. Two
  // backups of one file in the same millisecond would share a name, so wait for the next one.
  const newest = existing.length > 0 ? Date.parse(existing[0].createdAt) : 0;
  while (Date.now() <= newest) await new Promise((resolve) => setTimeout(resolve, 1));
  const created = await backups.createBackup(toolId, file.path);
  return created ? { kept: false, id: path.basename(created) } : null;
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
  const changed = [];
  let baselineFound = false;
  for (const file of profile.files) {
    const filePaths = paths[file.name] ?? [];
    if (filePaths.length === 0) continue;
    const existing = await loadFileBackups(backups, toolId, file);
    // The newest backup from before OmniRoute was connected, if the rotation still has one.
    // auth.json values are never restored from it: only removed (as the dashboard Reset does).
    const baseline =
      file.name === "auth"
        ? null
        : (existing.find((entry) => !profile.isConnected({ ...docs, [file.name]: entry.doc })) ??
          null);
    if (baseline) baselineFound = true;
    const nextDoc = structuredClone(current[file.name].doc);
    copyPaths(nextDoc, baseline?.doc ?? null, filePaths);
    const before = FORMATS[file.format].stringify(current[file.name].doc);
    if (FORMATS[file.format].stringify(nextDoc) === before && current[file.name].raw !== null)
      continue;
    await backupUnlessKept(backups, toolId, file, current[file.name], existing);
    if (writeDoc(file, current[file.name], nextDoc)) changed.push(file.path);
  }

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
  const primaryBackups = await loadFileBackups(backups, toolId, primary);
  const snapshot = primaryBackups.find((entry) =>
    profile.isConnected({ ...docs, [primary.name]: entry.doc })
  );
  if (!snapshot) {
    fail(opts, t("config.reconnect.noSnapshot", { tool: profile.label, toolId }));
    return 1;
  }

  const paths = profile.reconnectPaths({ ...docs, [primary.name]: snapshot.doc });
  const changed = [];
  let missingKey = false;
  for (const file of profile.files) {
    const filePaths = paths[file.name] ?? [];
    if (filePaths.length === 0) continue;
    const existing =
      file === primary ? primaryBackups : await loadFileBackups(backups, toolId, file);
    const source =
      file === primary
        ? snapshot
        : existing.find((entry) => profile.authSnapshotMatches?.(entry.doc));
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
    await backupUnlessKept(backups, toolId, file, current[file.name], existing);
    if (writeDoc(file, current[file.name], nextDoc)) changed.push(file.path);
  }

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
