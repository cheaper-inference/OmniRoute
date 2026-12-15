import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { writePrivateFileAtomic } from "../private-file.mjs";
import { t } from "../i18n.mjs";
import { withClaudeProfileLock } from "../utils/claudeProfileLock.mjs";
import { gatewayUrl, log, MediaError } from "./protocol.ts";

export const skill = `---
name: omni-media
description: Attach original MP3 or MP4 files to this question through OmniRoute.
argument-hint: '"file.mp3" ["file.mp4"] -- question'
disable-model-invocation: true
---
[[omni-media:v1]]
$ARGUMENTS
`;

const hints = "CLAUDE_CODE_GATEWAY_HINT_HEADERS";
const helper = fileURLToPath(new URL("./hook.mjs", import.meta.url));
const settingsSchema = z.looseObject({
  env: z.looseObject({
    ANTHROPIC_BASE_URL: z.string(),
    ANTHROPIC_MODEL: z.string().min(1),
    [hints]: z.string().optional(),
  }),
  hooks: z.looseObject({ UserPromptExpansion: z.array(z.unknown()).optional() }).optional(),
});
const ownerSchema = z.strictObject({
  version: z.literal(1),
  oldHint: z.string().optional(),
  hadHooks: z.boolean(),
  hadEvent: z.boolean(),
  createdSkills: z.boolean(),
  node: z.string(),
  helper: z.string(),
  binding: z.string(),
});
const optionsSchema = z.object({
  claudeHome: z.string().min(1),
  profile: z.string().regex(/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,127}$/),
  action: z.enum(["enable", "status", "remove"]),
  dryRun: z.boolean().optional(),
});
type Options = z.input<typeof optionsSchema> & { verify?: () => Promise<boolean> };
export function binding(url: string, model: string) {
  return createHash("sha256")
    .update(JSON.stringify([gatewayUrl(url), model]))
    .digest("hex");
}

export function registration(hash: string, command = process.execPath, path = helper) {
  return {
    matcher: "^omni-media$",
    hooks: [{ type: "command", command, args: [path, hash], timeout: 120, onFailure: "block" }],
  };
}

function guard(ok: boolean) {
  if (!ok) throw new MediaError("native_media_client_incompatible");
}
function read(file: string) {
  const stat = lstatSync(file);
  guard(stat.isFile() && stat.size <= 2 ** 21);
  return new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(file));
}
function partial(path: string) {
  return lstatSync(path, { throwIfNoEntry: false }) !== undefined;
}
function write(file: string, content: string) {
  writeFileSync(file, content, { encoding: "utf8", flag: "wx", mode: 0o600 });
}

function profileState(options: Options) {
  const { claudeHome, profile, action, dryRun } = optionsSchema.parse(options);
  const root = resolve(claudeHome, "profiles");
  const dir = join(root, profile);
  const settingsPath = join(dir, "settings.json");
  const owner = join(dir, ".omni-media.json");
  const skills = join(dir, "skills");
  const command = join(skills, "omni-media");
  const source = join(command, "SKILL.md");
  const lock = join(dir, ".omni-media.lock");
  for (const path of [root, dir]) guard(lstatSync(path).isDirectory());
  if (partial(skills)) guard(lstatSync(skills).isDirectory());
  guard(!partial(lock));
  const raw = read(settingsPath);
  const settings = settingsSchema.parse(JSON.parse(raw));
  const hash = binding(settings.env.ANTHROPIC_BASE_URL, settings.env.ANTHROPIC_MODEL);
  const events = settings.hooks?.UserPromptExpansion ?? [];
  const existing = partial(owner) ? ownerSchema.parse(JSON.parse(read(owner))) : null;
  const current = existing ?? {
    version: 1,
    oldHint: settings.env[hints],
    hadHooks: Boolean(settings.hooks),
    hadEvent: Boolean(settings.hooks?.UserPromptExpansion),
    createdSkills: !partial(skills),
    node: process.execPath,
    helper,
    binding: hash,
  };
  const managed = registration(current.binding, current.node, current.helper);

  return {
    dir,
    raw,
    settings,
    settingsPath,
    owner,
    skills,
    source,
    command,
    events,
    existing,
    current,
    hash,
    managed,
    action,
    dryRun,
  };
}
type State = ReturnType<typeof profileState>;
function checkInstallation(state: State) {
  const { events, managed, existing, command, source, action, settings, hash, dir } = state;
  const matching = events.filter((item) => isDeepStrictEqual(item, managed));
  if (existing) {
    guard(lstatSync(command).isDirectory() && read(source) === skill && matching.length === 1);
    if (action !== "remove") {
      guard(
        settings.env[hints] === "1" &&
          hash === existing.binding &&
          existing.helper === helper &&
          existsSync(helper) &&
          existsSync(existing.node)
      );
    }
  } else {
    guard(
      !partial(command) && matching.length === 0 && !partial(join(dir, "commands", "omni-media.md"))
    );
  }
}
function save(state: State) {
  writePrivateFileAtomic(state.settingsPath, JSON.stringify(state.settings, null, 2) + "\n");
}
function install(state: State) {
  const { settings, events, managed, current, owner, command, source, skills } = state;
  settings.env[hints] = "1";
  settings.hooks = { ...settings.hooks, UserPromptExpansion: [...events, managed] };
  const rollback: (() => void)[] = [];
  try {
    write(owner, JSON.stringify(current) + "\n");
    rollback.push(() => unlinkSync(owner));
    if (current.createdSkills) {
      mkdirSync(skills, { mode: 0o700 });
      rollback.push(() => rmdirSync(skills));
    }
    mkdirSync(command, { mode: 0o700 });
    rollback.push(() => rmdirSync(command));
    write(source, skill);
    rollback.push(() => unlinkSync(source));
    save(state);
  } catch (error) {
    for (const undo of rollback.reverse()) undo();
    throw error;
  }
  return "enabled";
}
function uninstall(state: State) {
  const { settings, events, managed, current, owner, command, source, skills, settingsPath, raw } =
    state;
  const rest = events.filter((item) => !isDeepStrictEqual(item, managed));
  if (settings.hooks) {
    if (rest.length || current.hadEvent) settings.hooks.UserPromptExpansion = rest;
    else delete settings.hooks.UserPromptExpansion;
    if (!current.hadHooks && !Object.keys(settings.hooks).length) delete settings.hooks;
  }
  if (settings.env[hints] === "1") {
    if (current.oldHint === undefined) delete settings.env[hints];
    else settings.env[hints] = current.oldHint;
  }
  guard(read(source) === skill && isDeepStrictEqual(JSON.parse(read(owner)), current));
  save(state);
  try {
    unlinkSync(source);
    unlinkSync(owner);
  } catch (error) {
    if (!partial(source)) write(source, skill);
    writePrivateFileAtomic(settingsPath, raw);
    throw error;
  }
  if (!readdirSync(command).length) rmdirSync(command);
  if (current.createdSkills && !readdirSync(skills).length) rmdirSync(skills);
  return "disabled";
}

export async function manageMediaProfile(options: Options) {
  const state = profileState(options);
  checkInstallation(state);
  const { action, dryRun, existing, settingsPath, raw, dir } = state;
  if (action === "status" || dryRun) return existing ? "enabled" : "disabled";
  if (action === "enable") {
    log("INFO", "checking_client");
    guard((await options.verify?.()) === true);
  } else if (!existing) return "disabled";
  const result = withClaudeProfileLock(dir, () => {
    guard(read(settingsPath) === raw);
    guard(
      existing ? isDeepStrictEqual(JSON.parse(read(state.owner)), existing) : !partial(state.owner)
    );
    guard(!partial(state.skills) || lstatSync(state.skills).isDirectory());
    checkInstallation(state);
    if (action === "remove") return uninstall(state);
    if (existing) return "enabled";
    return install(state);
  });
  if (!result) throw new MediaError("native_media_client_incompatible");
  return result;
}

export async function runMediaSetup(options: Options) {
  const parsed = optionsSchema.safeParse(options);
  if (!parsed.success) {
    log("WARNING", "invalid_arguments");
    process.stderr.write(t("media.usage") + "\n");
    return 2;
  }
  try {
    const status = await manageMediaProfile({ ...parsed.data, verify: options.verify });
    log("INFO", status);
    process.stdout.write(
      (options.dryRun ? t("media.preview") + " " : "") + t("media." + status) + "\n"
    );
    return 0;
  } catch {
    log("ERROR", "native_media_client_incompatible");
    process.stderr.write(t("media.native_media_client_incompatible") + "\n");
    return 1;
  }
}
