import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { identifier, list, record, roles, type Role } from "../hooks/control.ts";

const effortLevels = new Set(["low", "medium", "high", "xhigh", "max"]);
const agentPaths = Object.fromEntries(roles.map((role) => [role, `agents/omni-${role}.md`]));
const settingsPath = "omniroute-native/settings.json";
const receiptPath = "omniroute-native/receipt.json";
const outputs = new Set([...Object.values(agentPaths), settingsPath]);
type NativeRole = {
  name: Role;
  alias: string;
  route: string;
  pin: string;
  effort: string;
  behavesAs?: string;
};
type Level = "INFO" | "WARNING" | "ERROR" | "DEBUG";

function log(level: Level, message: string) {
  process.stderr.write(`${new Date().toISOString()} [${level}] ${message}\n`);
}

function json(path: string, description: string): Record<string, unknown> {
  try {
    if (lstatSync(path).size > 1_048_576) throw new Error("File is too large");
    return record(JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, "")));
  } catch {
    throw new Error(`Cannot read ${description} as JSON.`);
  }
}

function nativeRoles(report: Record<string, unknown>, verifiedAliases: boolean): NativeRole[] {
  const profile = record(report.profile);
  if (
    profile.ownerMode !== "native" ||
    !identifier(profile.profileId) ||
    !Number.isSafeInteger(profile.revision)
  ) {
    throw new Error("Use a confirmed Native Claude Code profile from the OmniRoute control tool.");
  }
  const setup = record(report.nativeSetup);
  const settings = record(profile.roles);
  const aliases = record(profile.nativeRoleAliases);
  const capabilities = record(record(report.capabilities).roles);
  const selected = roles.map((name) => {
    const alias = aliases[name];
    const role = record(settings[name]);
    const candidate = list(record(capabilities[name]).targets)
      .map(record)
      .find((target) => target.stepId === role.primaryStepId);
    const options = record(setup[name]);
    const effort = options.effort ?? role.reasoningEffort;
    const pin = list(candidate?.connectionIds)[0];
    if (
      !identifier(alias) ||
      !alias.startsWith("combo/") ||
      !identifier(candidate?.route) ||
      !identifier(pin) ||
      list(candidate?.connectionIds).length !== 1 ||
      list(role.fallbackStepIds).length
    ) {
      throw new Error(
        `The ${name} needs one ordinary alias and one authorized pinned target in the confirmed profile.`
      );
    }
    if (
      typeof effort !== "string" ||
      !effortLevels.has(effort) ||
      !list(candidate?.efforts).includes(effort)
    ) {
      throw new Error(
        `Set a supported nativeSetup.${name}.effort from the target's advertised choices.`
      );
    }
    const behavesAs = options.behavesAs;
    if (
      behavesAs !== undefined &&
      (!verifiedAliases ||
        typeof behavesAs !== "string" ||
        !/^claude-(?:opus|sonnet|haiku|fable)-[a-z0-9-]+$/.test(behavesAs) ||
        candidate.route.split("/").at(-1) !== behavesAs)
    ) {
      throw new Error(
        `The ${name} alias needs the exact Claude model ID from its target and a verified compatibility check.`
      );
    }
    if (typeof behavesAs !== "string") {
      log(
        "WARNING",
        `The ${name} alias has no verified client model mapping. Claude Code may omit effort. Check the emitted request or use a gateway effort setting.`
      );
    }
    return {
      name,
      alias,
      route: candidate.route,
      pin,
      effort,
      ...(typeof behavesAs === "string" && { behavesAs }),
    };
  });
  if (
    new Set(selected.map((role) => role.alias)).size !== roles.length ||
    new Set(selected.map((role) => role.pin)).size !== roles.length
  ) {
    throw new Error(
      "Assign distinct native aliases and authorized connections to the three roles."
    );
  }
  return selected;
}

function gatewayRoot(value: string): string {
  try {
    const url = new URL(value);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      /\/v1\/?$/.test(url.pathname)
    )
      throw new Error("Invalid root");
    return url.href.replace(/\/$/, "");
  } catch {
    throw new Error(
      "Set an HTTP(S) gateway root with no credentials, query, fragment, or /v1 suffix."
    );
  }
}

function modelMatches(model: string, pattern: unknown, exact: boolean) {
  return (
    typeof pattern === "string" && (model === pattern || (!exact && model.startsWith(pattern)))
  );
}

function settingConflicts(
  current: Record<string, unknown>,
  native: NativeRole[],
  source: string,
  pickerLoaded: boolean
): string[] {
  const issues: string[] = [];
  const env = record(current.env);
  if (
    env.CLAUDE_CODE_EFFORT_LEVEL &&
    native.some((role) => role.effort !== env.CLAUDE_CODE_EFFORT_LEVEL)
  ) {
    issues.push(`${source} sets CLAUDE_CODE_EFFORT_LEVEL and overrides independent efforts.`);
  }
  if (/^(?:1|true|yes)$/i.test(String(env.CLAUDE_CODE_SUBAGENT_MODEL_FORCE ?? ""))) {
    issues.push(`${source} forces one subagent model and overrides native role aliases.`);
  }
  if (env.ANTHROPIC_MODEL && env.ANTHROPIC_MODEL !== native[0].alias) {
    issues.push(`${source} sets ANTHROPIC_MODEL to a different main route.`);
  }
  const allowlist = current.availableModels;
  const exact = current.availableModelsMatch === "exact";
  const cap = (value: unknown) =>
    typeof value === "string" && effortLevels.has(value)
      ? [...effortLevels].indexOf(value)
      : Infinity;
  for (const role of native) {
    if (
      (Array.isArray(allowlist) &&
        !allowlist.some((pattern) => modelMatches(role.alias, pattern, exact))) ||
      list(current.deniedModels).some((pattern) => modelMatches(role.alias, pattern, exact))
    ) {
      issues.push(
        `${source} has a model allowlist or denial that can block the ${role.name} alias.`
      );
    }
    const modelSettings = record(current.modelSettings);
    const modelCap =
      record(modelSettings[role.alias]).maxEffortLevel ??
      (role.behavesAs ? record(modelSettings[role.behavesAs]).maxEffortLevel : undefined);
    if (cap(modelCap ?? current.maxEffortLevel) < cap(role.effort)) {
      issues.push(`${source} caps the ${role.name} effort below the chosen setting.`);
    }
    if (
      role.behavesAs &&
      record(current.modelOverrides)[role.behavesAs] &&
      record(current.modelOverrides)[role.behavesAs] !== role.alias
    ) {
      issues.push(`${source} maps the ${role.name} Claude model to a different wire ID.`);
    }
    const picker = list(record(current.modelPicker).options).map(record);
    if (
      pickerLoaded &&
      picker.some((row) => row.model === role.alias && row.behavesAs !== role.behavesAs)
    ) {
      issues.push(
        `${source} already maps the ${role.name} alias to a different client capability.`
      );
    }
  }
  return issues;
}

function currentConflicts(project: string, native: NativeRole[], managedPath?: string) {
  const userFolder = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
  const defaultManaged =
    process.platform === "win32"
      ? join(process.env.ProgramFiles || "C:\\Program Files", "ClaudeCode", "managed-settings.json")
      : process.platform === "darwin"
        ? "/Library/Application Support/ClaudeCode/managed-settings.json"
        : "/etc/claude-code/managed-settings.json";
  const files = [
    [join(userFolder, "settings.json"), "User settings", true],
    [join(project, ".claude", "settings.json"), "Project settings", false],
    [join(project, ".claude", "settings.local.json"), "Local project settings", false],
    [managedPath ?? defaultManaged, "Managed settings file", true],
  ] as const;
  const conflicts = settingConflicts({ env: process.env }, native, "The shell environment", false);
  for (const [path, description, pickerLoaded] of files) {
    if (existsSync(path) || (managedPath && path === managedPath)) {
      conflicts.push(
        ...settingConflicts(json(path, description), native, description, pickerLoaded)
      );
    }
  }
  return conflicts;
}

const descriptions: Record<Role, string> = {
  planner: "Plan the requested change and identify independently editable repository files.",
  executor: "Implement the assigned scope in a separate worktree and return validation evidence.",
  reviewer: "Independently review the proposed changes and validation without writing files.",
};
const instructions: Record<Role, string> = {
  planner:
    "Read the repository guidance and affected code. Plan only the requested change. Keep coupled files in one scope and name the exact files each worker can edit.",
  executor:
    "Read the repository guidance and work only in your task's approved directory and files. Run the relevant checks. Return your worktree, changed files, executed checks and blockers. Do not merge or push.",
  reviewer:
    "Read the changes and evidence from each worker's worktree. Report correctness problems and missing evidence. Check the requested scope. Return concrete findings and a verdict.",
};

function generatedFiles(native: NativeRole[], gateway: string) {
  const entries = native.map((role) => {
    const tools = role.name === "executor" ? "" : "\ntools: Read, Grep, Glob";
    const isolation = role.name === "executor" ? "\nisolation: worktree" : "";
    const turns = role.name === "executor" ? 30 : 16;
    const definition = `---\nname: omni-${role.name}\ndescription: ${descriptions[role.name]}\nmodel: ${role.alias}\neffort: ${role.effort}${tools}${isolation}\nmaxTurns: ${turns}\n---\n\n${instructions[role.name]}\n`;
    return [agentPaths[role.name], definition] as const;
  });
  const picker = native
    .filter((role) => role.behavesAs)
    .map((role) => ({
      model: role.alias,
      label: `OmniRoute ${role.name}`,
      behavesAs: role.behavesAs,
    }));
  const overlay = {
    env: { ANTHROPIC_BASE_URL: gateway, CLAUDE_CODE_GATEWAY_HINT_HEADERS: "1" },
    ...(picker.length ? { modelPicker: { options: picker } } : {}),
  };
  return new Map([...entries, [settingsPath, `${JSON.stringify(overlay, null, 2)}\n`]]);
}

function digest(value: Buffer | string) {
  return createHash("sha256").update(value).digest("hex");
}

function plainPath(root: string, name: string) {
  let path = root;
  for (const part of name.split("/")) {
    path = join(path, part);
    try {
      if (lstatSync(path).isSymbolicLink())
        throw new Error("Setup will not write through a symbolic link.");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  return path;
}

function apply(project: string, files: Map<string, string>, remove: boolean) {
  const claude = plainPath(project, ".claude");
  const receipt = plainPath(claude, receiptPath);
  const prior = existsSync(receipt) ? record(json(receipt, "OmniRoute setup receipt").files) : {};
  if (remove && !existsSync(receipt))
    throw new Error("There is no OmniRoute native setup receipt in this project.");
  const touched = new Set([...Object.keys(prior), ...files.keys()]);
  const previous = new Map<string, Buffer>();
  for (const relative of touched) {
    if (!outputs.has(relative)) throw new Error("The setup receipt contains an unexpected path.");
    const path = plainPath(claude, relative);
    if (!existsSync(path)) continue;
    if (!lstatSync(path).isFile() || lstatSync(path).size > 1_048_576) {
      throw new Error(`Setup will leave the existing ${relative} untouched.`);
    }
    const data = readFileSync(path);
    if (prior[relative] !== digest(data)) {
      throw new Error(`Setup will leave the existing or edited ${relative} untouched.`);
    }
    previous.set(relative, data);
  }
  const rollback = plainPath(claude, "omniroute-native");
  mkdirSync(rollback, { recursive: true, mode: 0o700 });
  const backup = mkdtempSync(join(rollback, "backup-"));
  const olderReceipt = existsSync(receipt) ? readFileSync(receipt) : undefined;
  for (const [relative, data] of previous) {
    const path = join(backup, relative);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data, { flag: "wx", mode: 0o600 });
  }
  if (olderReceipt)
    writeFileSync(join(backup, "receipt.json"), olderReceipt, { flag: "wx", mode: 0o600 });
  const write = (path: string, data: Buffer | string) => {
    mkdirSync(dirname(path), { recursive: true });
    const temporary = mkdtempSync(join(backup, "write-"));
    writeFileSync(join(temporary, "file"), data, { flag: "wx", mode: 0o600 });
    try {
      renameSync(join(temporary, "file"), path);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  };
  const completed = new Set<string>();
  try {
    for (const relative of touched) {
      const path = plainPath(claude, relative);
      const contents = files.get(relative);
      if (contents === undefined) rmSync(path, { force: true });
      else write(path, contents);
      completed.add(relative);
    }
    if (remove) rmSync(receipt);
    else
      write(
        receipt,
        `${JSON.stringify({ files: Object.fromEntries([...files].map(([name, data]) => [name, digest(data)])) }, null, 2)}\n`
      );
  } catch {
    for (const relative of completed) {
      const path = plainPath(claude, relative);
      const saved = previous.get(relative);
      if (saved) write(path, saved);
      else rmSync(path, { force: true });
    }
    throw new Error(
      "The native setup update failed. Backup copies are in .claude/omniroute-native."
    );
  }
  log(
    "INFO",
    `Updated ${completed.size} OmniRoute-owned files. Backups are in .claude/omniroute-native.`
  );
}

try {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      project: { type: "string", default: "." },
      profile: { type: "string" },
      gateway: { type: "string" },
      managed: { type: "string" },
      "verified-alias-capabilities": { type: "boolean" },
      debug: { type: "boolean" },
    },
  });
  const [action] = positionals;
  if (positionals.length !== 1 || !["check", "install", "remove"].includes(action)) {
    throw new Error(
      "Use check, install, or remove. Check and install require --profile and --gateway."
    );
  }
  const project = realpathSync(resolve(values.project));
  if (action === "remove") {
    apply(project, new Map(), true);
  } else {
    if (!values.profile || !values.gateway) throw new Error("Set --profile and --gateway.");
    const native = nativeRoles(
      json(resolve(values.profile), "Profile capabilities"),
      Boolean(values["verified-alias-capabilities"])
    );
    const files = generatedFiles(native, gatewayRoot(values.gateway));
    const conflicts = currentConflicts(project, native, values.managed);
    for (const conflict of conflicts) log("WARNING", conflict);
    if (conflicts.length)
      throw new Error("Review the conflicting settings before launching native roles.");
    if (values.debug)
      log(
        "DEBUG",
        "Checked the available settings files, role pins, and declared capability mappings."
      );
    log(
      "INFO",
      `Use /model ${native[0].alias} and /effort ${native[0].effort} for the main supervisor.`
    );
    if (action === "install") apply(project, files, false);
    else
      log("INFO", `Would write ${[...files.keys()].map((path) => `.claude/${path}`).join(", ")}.`);
  }
} catch (error) {
  const safeMessage =
    error instanceof Error && !(error as NodeJS.ErrnoException).code
      ? error.message
      : "Setup failed while reading arguments or updating local files.";
  log("ERROR", safeMessage);
  process.exitCode = 1;
}
