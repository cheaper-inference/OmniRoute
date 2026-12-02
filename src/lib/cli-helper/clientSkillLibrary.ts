import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  ensureCliConfigWriteAllowed,
  getCodexClientConfigHome,
} from "@/shared/services/cliRuntime";
import { dump as stringifyYaml, load as parseYaml } from "js-yaml";
import { z } from "zod";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { resolveDataDir } from "@/lib/dataPaths";
import { clientInstructionsId } from "./clientInstructions";
import { readCodexSkillConfig, writeCodexSkillConfig } from "./codexSkillConfig";
import { getHermesHome } from "./config-generator/hermesHome";
import { readBoundedPrivateConfigFile } from "./privateConfigFile";

type Client = z.infer<typeof clientInstructionsId>;
type Source = Client | "shared" | "cc-switch";
const clients = clientInstructionsId.options;
const idSchema = z.string().regex(/^[a-f0-9]{64}$/);
const skillAction = z.enum(["import", "enable", "disable", "update", "uninstall"]);
type SkillAction = z.infer<typeof skillAction>;
type ClientSkillAction = Exclude<SkillAction, "import">;
export const clientSkillLibraryChange = z
  .strictObject({
    action: skillAction,
    ids: z.array(idSchema).min(1).max(50),
    client: clientInstructionsId.optional(),
  })
  .refine(({ action, client }) => !["enable", "disable"].includes(action) || !!client);

const safeName = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,99}$/;
const reservedName = /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i;
const ownerFile = ".omniroute-skill-owner";
const byteLimit = 10 * 1024 * 1024;
const sourcesSharedBy = new Set<Client>(["codex", "kimi-code"]);
const frontmatter = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

type Skill = {
  id: string;
  name: string;
  description?: string;
  source: Source;
  bundle: string;
  flat: boolean;
};
type Assignment = {
  enabled: boolean;
  canEnable: boolean;
  canDisable: boolean;
  nativeToggle?: boolean;
  reason?: string;
};

class SkillConflict extends Error {}
class SkillRecoveryError extends Error {}

function roots(): Record<Source, string> {
  const home = os.homedir();
  return {
    codex: path.join(getCodexClientConfigHome(), "skills"),
    hermes: path.resolve(getHermesHome(), "skills"),
    "kimi-code": path.resolve(
      process.env.KIMI_CODE_HOME || path.join(home, ".kimi-code"),
      "skills"
    ),
    codebuddy: path.resolve(
      process.env.CODEBUDDY_CONFIG_DIR || path.join(home, ".codebuddy"),
      "skills"
    ),
    shared: path.join(home, ".agents", "skills"),
    "cc-switch": path.join(home, ".cc-switch", "skills"),
  };
}

function libraryRoot() {
  return path.resolve(resolveDataDir(), "client-skill-library");
}

function history(root: string) {
  return path.join(root, ".omniroute-skill-history");
}

function skillId(source: Source, root: string, relative: string) {
  return createHash("sha256")
    .update(source + "\0" + root + "\0" + relative)
    .digest("hex");
}

function assertDirectoryChain(dir: string) {
  for (let cursor = dir; cursor !== path.dirname(cursor); cursor = path.dirname(cursor)) {
    const stat = fs.lstatSync(cursor, { throwIfNoEntry: false });
    if (stat && !stat.isDirectory()) throw new SkillConflict("Linked directories are read-only");
  }
}

function readSmallFile(file: string, bytes: number) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat?.isFile() || stat.size > bytes) return;
  try {
    return readBoundedPrivateConfigFile(file, bytes);
  } catch (error) {
    if (
      error instanceof RangeError ||
      error instanceof TypeError ||
      (error as NodeJS.ErrnoException).code === "ENOENT"
    )
      return;
    throw error;
  }
}

function parseSkillManifest(content: string, fallback: string) {
  const header = frontmatter.exec(content)?.[1];
  let data: unknown;
  try {
    data = header && parseYaml(header);
  } catch {
    return;
  }
  if (data != null && (typeof data !== "object" || Array.isArray(data))) return;
  const metadata = data as Record<string, unknown> | undefined;
  const name = typeof metadata?.name === "string" ? metadata.name : fallback;
  if (!safeName.test(name) || reservedName.test(name)) return;
  const description =
    typeof metadata?.description === "string" ? metadata.description.slice(0, 500) : undefined;
  return { name, description, metadata };
}

function describe(file: string, fallback: string) {
  const content = readSmallFile(file, 256 * 1024);
  if (content !== undefined) return parseSkillManifest(content, fallback);
}

function normalizeSkillManifest(content: string, name: string) {
  const data = parseSkillManifest(content, name);
  if (!data) throw new SkillConflict("Skill metadata is invalid");
  if (typeof data.metadata?.name === "string" && data.description) return content;
  const metadata = stringifyYaml({
    ...data.metadata,
    name,
    description: data.description || name,
  });
  return `---\n${metadata}---\n${content.slice(frontmatter.exec(content)?.[0].length ?? 0)}`;
}

function discover(native: ReturnType<typeof roots>): Skill[] {
  return Object.entries(native).flatMap(([source, root]) => {
    function scan(dir: string, depth: number): Skill[] {
      if (!fs.lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
      return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        if (entry.name.startsWith(".") || entry.isSymbolicLink()) return [];
        const flat =
          depth === 0 &&
          (source === "kimi-code" || source === "shared") &&
          entry.isFile() &&
          entry.name.endsWith(".md");
        const bundle = path.join(dir, entry.name);
        const file = flat ? bundle : path.join(bundle, "SKILL.md");
        if (!flat && !entry.isDirectory()) return [];
        const data = describe(file, flat ? entry.name.slice(0, -3) : entry.name);
        if (!data) return !flat && depth < 4 ? scan(bundle, depth + 1) : [];
        const id = skillId(source as Source, root, path.relative(root, bundle));
        const { name, description } = data;
        return [{ name, description, source: source as Source, id, bundle, flat }];
      });
    }
    return scan(root, 0);
  });
}

const originSchema = z.object({
  id: idSchema,
  source: z.enum([...clients, "shared", "cc-switch"]),
  name: z.string().regex(safeName),
  adopted: z.object({ relative: z.string().min(1).max(1024), fingerprint: idSchema }).optional(),
});
type Managed = z.infer<typeof originSchema> & { description?: string; bundle: string };

function readLibrary(): Managed[] {
  const root = libraryRoot();
  assertDirectoryChain(root);
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory() || !idSchema.safeParse(entry.name).success) return [];
    const dir = path.join(root, entry.name);
    const origin = originSchema.parse(
      JSON.parse(readSmallFile(path.join(dir, "origin.json"), 4096) ?? "null")
    );
    const bundle = path.join(dir, "bundle");
    assertDirectoryChain(bundle);
    const data = describe(path.join(bundle, "SKILL.md"), origin.name);
    if (!data || origin.id !== entry.name) throw new Error("Invalid stored skill");
    return [{ ...data, ...origin, bundle }];
  });
}

function treeDigest(bundle: string, compareSkill?: string) {
  const hash = createHash("sha256");
  let bytes = 0;
  let files = 0;
  function visit(dir: string) {
    for (const name of fs.readdirSync(dir).sort()) {
      if (dir === bundle && name === ownerFile) continue;
      const file = path.join(dir, name);
      const stat = fs.lstatSync(file);
      if (++files > 1024) throw new SkillConflict("Skill bundle contains too many files");
      const relative = path.relative(bundle, file);
      if (stat.isDirectory()) {
        hash.update(JSON.stringify([relative, null]));
        visit(file);
      } else if (stat.isFile()) {
        bytes += stat.size;
        if (bytes > byteLimit) throw new SkillConflict("Skill bundle exceeds 10 MB");
        const content = fs.readFileSync(file);
        const contentBytes =
          compareSkill && relative === "SKILL.md"
            ? Buffer.from(normalizeSkillManifest(content.toString("utf8"), compareSkill))
            : content;
        hash.update(JSON.stringify([relative, contentBytes.length])).update(contentBytes);
      } else throw new SkillConflict("Skill bundles with linked files are read-only");
    }
  }
  assertDirectoryChain(path.dirname(bundle));
  const root = fs.lstatSync(bundle);
  if (root.isFile()) {
    if (root.size > byteLimit) throw new SkillConflict("Skill bundle exceeds 10 MB");
    const content = fs.readFileSync(bundle);
    if (!compareSkill) return hash.update("file\0").update(content).digest("hex");
    const manifest = Buffer.from(normalizeSkillManifest(content.toString("utf8"), compareSkill));
    return hash
      .update(JSON.stringify(["SKILL.md", manifest.length]))
      .update(manifest)
      .digest("hex");
  }
  if (!root.isDirectory()) throw new SkillConflict("Linked skill files are read-only");
  visit(bundle);
  return hash.digest("hex");
}

function isOwned(bundle: string, id: string) {
  return readSmallFile(path.join(bundle, ownerFile), 160)?.startsWith(id + ":") ?? false;
}

function verifyOwned(bundle: string, id: string) {
  if (readSmallFile(path.join(bundle, ownerFile), 160) !== id + ":" + treeDigest(bundle)) {
    throw new SkillConflict("Client copy changed outside OmniRoute");
  }
}

function sameName(left: Skill | Managed, right: Skill | Managed) {
  return left.name.toLowerCase() === right.name.toLowerCase();
}

function adoptionPath(skill: Managed, client: Client, root: string) {
  const relative = skill.adopted?.relative;
  if (!relative || skill.source !== client) return;
  const dest = path.resolve(root, relative);
  if (
    path.isAbsolute(relative) ||
    relative.startsWith("..") ||
    path.relative(root, dest) !== relative ||
    skillId(client, root, relative) !== skill.id
  )
    return;
  const name = "adopted-" + skill.id;
  const legacy = path.join(history(path.dirname(root)), name);
  return {
    dest,
    backup: fs.lstatSync(legacy, { throwIfNoEntry: false })
      ? legacy
      : path.join(history(path.dirname(dest)), name),
  };
}

function adoptedAssignment(
  skill: Managed,
  client: Client,
  root: string,
  matches: Skill[]
): Assignment {
  const adoption = adoptionPath(skill, client, root);
  const current = adoption && fs.lstatSync(adoption.dest, { throwIfNoEntry: false });
  const saved = adoption && fs.lstatSync(adoption.backup, { throwIfNoEntry: false });
  if (!adoption || !!current === !!saved || matches.some(({ id }) => id !== skill.id))
    return {
      enabled: !!current,
      canEnable: false,
      canDisable: false,
      reason: "The adopted path changed or conflicts with another skill",
    };
  return { enabled: !!current, canEnable: !!saved, canDisable: !!current };
}

type CodexSkillConfig = ReturnType<typeof readCodexSkillConfig>;

function configForCodex(root: string) {
  try {
    assertDirectoryChain(path.dirname(root));
    return readCodexSkillConfig(root);
  } catch {
    return undefined;
  }
}

function skillFile(skill: Skill) {
  return {
    name: skill.name,
    file: skill.flat ? skill.bundle : path.join(skill.bundle, "SKILL.md"),
  };
}

function codexGroup(
  skill: Skill | Managed,
  discovered: Map<string, Skill[]>,
  canonical?: Map<string, string>,
  config?: CodexSkillConfig
) {
  const key = skill.name.toLowerCase();
  const shared = discovered.get("shared\0" + key)?.filter(({ flat }) => !flat) ?? [];
  const local = discovered.get("codex\0" + key) ?? [];
  if (
    !shared.length &&
    !local.some(
      (entry) =>
        config?.configured(skillFile(entry)) ||
        (path.basename(entry.bundle) === `omniroute-${skill.id}` && isOwned(entry.bundle, skill.id))
    )
  )
    return;
  const matches = (entry: Skill) =>
    (canonical?.get(entry.id) ?? entry.id) === skill.id ||
    (entry.source === "codex" && isOwned(entry.bundle, skill.id));
  const all = [...shared, ...local];
  return { own: all.filter(matches), other: all.filter((entry) => !matches(entry)), local };
}

function skillDestination(
  root: string,
  skill: Skill | Managed,
  group?: ReturnType<typeof codexGroup>,
  config?: CodexSkillConfig
) {
  const dest = path.join(root, skill.name);
  if (!group || !config) return dest;
  const alternate = path.join(root, `omniroute-${skill.id}`);
  if (
    isOwned(alternate, skill.id) ||
    group.local.some((entry) => entry.bundle === dest && !config.enabled(skillFile(entry)))
  )
    return alternate;
  return dest;
}

function assignment(
  skill: Managed | Skill,
  managed: boolean,
  client: Client,
  discovered: Map<string, Skill[]>,
  native: ReturnType<typeof roots>,
  canonical?: Map<string, string>,
  codexConfig?: CodexSkillConfig
): Assignment {
  const group =
    client === "codex" ? codexGroup(skill, discovered, canonical, codexConfig) : undefined;
  if (group && !codexConfig)
    return {
      enabled: false,
      canEnable: false,
      canDisable: false,
      nativeToggle: true,
      reason: "Codex skill settings could not be read",
    };
  if (group && codexConfig) {
    const active = (entry: Skill) => codexConfig.enabled(skillFile(entry));
    const enabled = group.own.some(active);
    if (!codexConfig.writable)
      return {
        enabled,
        canEnable: false,
        canDisable: false,
        nativeToggle: true,
        reason: "Codex skill settings use an inline format that cannot be edited here",
      };
    if (group.other.some(active) && !enabled)
      return {
        enabled,
        canEnable: false,
        canDisable: false,
        reason: "Turn off the active version in Codex first",
      };
    if (group.own.length)
      return { enabled, canEnable: !enabled, canDisable: enabled, nativeToggle: true };
  }
  const matching = (source: Source) =>
    discovered.get(source + "\0" + skill.name.toLowerCase()) ?? [];
  const dest = skillDestination(native[client], skill, group, codexConfig);
  const stat = fs.lstatSync(dest, { throwIfNoEntry: false });
  const nativeMatches =
    group && codexConfig
      ? matching(client).filter((entry) => codexConfig.enabled(skillFile(entry)))
      : matching(client);
  const shared = client === "kimi-code" ? matching("shared") : [];
  const isThisVersion = ({ id }: Skill) => (canonical?.get(id) ?? id) === skill.id;
  if (shared.length)
    return {
      enabled: shared.some(isThisVersion),
      canEnable: false,
      canDisable: false,
      reason: shared.some(isThisVersion)
        ? "Kimi Code loads this skill directly from the shared skills directory"
        : "A different version with this name is loaded from the shared skills directory",
    };
  if ("adopted" in skill && skill.adopted && skill.source === client)
    return adoptedAssignment(skill, client, native[client], nativeMatches);
  if (managed && stat?.isDirectory() && isOwned(dest, skill.id)) {
    return {
      enabled: nativeMatches.some(({ bundle }) => bundle === dest),
      canEnable: false,
      canDisable: true,
    };
  }
  if (
    client === "codex" &&
    codexConfig &&
    !codexConfig.enabled({ name: skill.name, file: path.join(dest, "SKILL.md") })
  ) {
    return {
      enabled: false,
      canEnable: false,
      canDisable: false,
      reason: "The Codex skill settings disable the destination",
    };
  }
  if (stat || nativeMatches.length)
    return {
      enabled: nativeMatches.some(isThisVersion),
      canEnable: false,
      canDisable: false,
      reason: "Existing client files are unmanaged",
    };
  if (client === "codex" && path.relative(native.shared, native.codex) === "")
    return {
      enabled: false,
      canEnable: false,
      canDisable: false,
      reason: "A client-specific copy would be installed in the shared skills directory",
    };
  return { enabled: false, canEnable: managed, canDisable: false };
}

function indexSkills(skills: Skill[]) {
  const index = new Map<string, Skill[]>();
  for (const skill of skills) {
    const key = skill.source + "\0" + skill.name.toLowerCase();
    const matches = index.get(key);
    if (matches) matches.push(skill);
    else index.set(key, [skill]);
  }
  return index;
}

function catalogSkills(local: Skill[], stored: Managed[]) {
  const known = new Set(stored.map(({ id }) => id));
  const candidates = [
    ...stored.map((skill) => ({ skill, managed: true })),
    ...local
      .filter(
        ({ id, bundle, flat }) =>
          !known.has(id) && (flat || !readSmallFile(path.join(bundle, ownerFile), 160))
      )
      .map((skill) => ({ skill, managed: false })),
  ];
  // Keep the existing managed identity. For new imports prefer the shared source.
  candidates.sort(
    (a, b) =>
      Number(b.managed) - Number(a.managed) ||
      Number(b.skill.source === "shared") - Number(a.skill.source === "shared")
  );
  const counts = new Map<string, number>();
  const canonical = new Map<string, string>();
  const copies = new Map<string, string>();
  const nameKey = (skill: Skill | Managed) => skill.name.toLowerCase();
  for (const { skill } of candidates) {
    const key = nameKey(skill);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const rows = candidates.filter(({ skill, managed }) => {
    const key = nameKey(skill);
    if (counts.get(key) === 1) return true;
    let version: string;
    try {
      version = key + "\0" + treeDigest(skill.bundle, skill.name);
    } catch (error) {
      if (error instanceof SkillConflict || (error as NodeJS.ErrnoException).code === "ENOENT")
        return true;
      throw error;
    }
    const existing = copies.get(version);
    if (!existing) copies.set(version, skill.id);
    if (managed || !existing) return true;
    canonical.set(skill.id, existing);
    return false;
  });
  return { rows, canonical };
}

export function getClientSkillLibrary() {
  const native = roots();
  const local = discover(native);
  const discovered = indexSkills(local);
  const { rows, canonical } = catalogSkills(local, readLibrary());
  const codexConfig = configForCodex(native.codex);
  return {
    items: rows.map(({ skill, managed }) => ({
      id: skill.id,
      name: skill.name,
      description: skill.description,
      managed,
      sourceClient: clientInstructionsId.safeParse(skill.source).data,
      shared: skill.source === "shared" || skill.source === "cc-switch",
      clients: Object.fromEntries(
        clients.map((client) => [
          client,
          assignment(skill, managed, client, discovered, native, canonical, codexConfig),
        ])
      ) as Record<Client, Assignment>,
    })),
  };
}

function stageBundle(skill: Skill | Managed, target: string, owner?: string) {
  if ("flat" in skill && skill.flat) {
    if (readSmallFile(skill.bundle, 256 * 1024) === undefined)
      throw new SkillConflict("Skill file changed during import");
    fs.mkdirSync(target, { mode: 0o700 });
    fs.copyFileSync(skill.bundle, path.join(target, "SKILL.md"), fs.constants.COPYFILE_EXCL);
  } else {
    treeDigest(skill.bundle);
    fs.cpSync(skill.bundle, target, {
      recursive: true,
      force: false,
      errorOnExist: true,
      filter(file) {
        if (file === path.join(skill.bundle, ownerFile)) return false;
        const stat = fs.lstatSync(file);
        if (!stat.isDirectory() && !stat.isFile())
          throw new SkillConflict("Skill bundles with linked files are read-only");
        return true;
      },
    });
  }
  const manifest = path.join(target, "SKILL.md");
  const content = readSmallFile(manifest, 256 * 1024);
  if (content === undefined) throw new SkillConflict("Skill metadata is invalid");
  const normalized = normalizeSkillManifest(content, skill.name);
  if (normalized !== content) fs.writeFileSync(manifest, normalized);
  if (!describe(manifest, skill.name))
    throw new SkillConflict("The normalized skill manifest exceeds the supported size");
  const fingerprint = treeDigest(target);
  if (owner)
    fs.writeFileSync(path.join(target, ownerFile), owner + ":" + fingerprint, { flag: "wx" });
}

type SkillWrite = {
  dest: string;
  staged?: string;
  fingerprint?: string;
  expected?: string;
  backup?: string;
  owner?: string;
  exists: boolean;
  replaced?: boolean;
  saved?: boolean;
  retainBackup?: boolean;
};

function checkTarget(target: string) {
  const writeGuard = ensureCliConfigWriteAllowed(target);
  if (writeGuard) throw new SkillConflict(writeGuard);
}

function stage(root: string, staging: string[]) {
  assertDirectoryChain(root);
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const outside = history(root);
  assertDirectoryChain(outside);
  fs.mkdirSync(outside, { recursive: true, mode: 0o700 });
  const dir = fs.mkdtempSync(path.join(outside, "staging-"));
  staging.push(dir);
  return dir;
}

function prepareWrite(dest: string, exists: boolean, next?: string, owner?: string): SkillWrite {
  const outside = history(path.dirname(dest));
  assertDirectoryChain(outside);
  fs.mkdirSync(outside, { recursive: true, mode: 0o700 });
  const backup = exists ? path.join(outside, path.basename(dest) + "-" + randomUUID()) : undefined;
  const fingerprint = next ? treeDigest(next) : undefined;
  return { dest, staged: next, fingerprint, backup, owner, exists };
}

function adopt(skill: Skill, native: ReturnType<typeof roots>, local: Skill[]) {
  const parsed = clientInstructionsId.safeParse(skill.source);
  if (!parsed.success) return;
  const source = parsed.data;
  if (
    local.some(
      (entry) =>
        entry.id !== skill.id &&
        sameName(skill, entry) &&
        (entry.source === source || (entry.source === "shared" && sourcesSharedBy.has(source)))
    ) ||
    clients.some((other) => other !== source && path.relative(native[other], native[source]) === "")
  )
    return;
  return {
    relative: path.relative(native[source], skill.bundle),
    fingerprint: treeDigest(skill.bundle),
  };
}

function prepareLibraryWrite(
  library: string,
  origin: Skill,
  stored: Managed | undefined,
  native: ReturnType<typeof roots>,
  local: Skill[],
  discovered: Map<string, Skill[]>,
  staging: string[]
) {
  if (stored && stored.name !== origin.name)
    throw new SkillConflict("The source skill was renamed");
  const dir = stage(library, staging);
  assertDirectoryChain(path.dirname(origin.bundle));
  let adopted = stored ? stored.adopted : adopt(origin, native, local);
  if (stored?.adopted) {
    const source = clientInstructionsId.parse(stored.source);
    const current = adoptionPath(stored, source, native[source]);
    const matches = discovered.get(source + "\0" + stored.name.toLowerCase()) ?? [];
    if (
      current?.dest !== origin.bundle ||
      !adoptedAssignment(stored, source, native[source], matches).canDisable
    )
      throw new SkillConflict("The adopted source has an unresolved conflict");
    adopted = { relative: stored.adopted.relative, fingerprint: treeDigest(origin.bundle) };
  }
  stageBundle(origin, path.join(dir, "bundle"));
  if (adopted && treeDigest(origin.bundle) !== adopted.fingerprint)
    throw new SkillConflict("The adopted skill changed while it was copied");
  const metadata = originSchema.safeParse({
    id: origin.id,
    source: origin.source,
    name: origin.name,
    adopted,
  });
  if (!metadata.success)
    throw new SkillConflict("The skill adoption path exceeds the supported size");
  fs.writeFileSync(path.join(dir, "origin.json"), JSON.stringify(metadata.data), {
    flag: "wx",
    mode: 0o600,
  });
  return prepareWrite(path.join(library, origin.id), !!stored, dir);
}

function prepareAdoptedWrite(
  action: Exclude<ClientSkillAction, "update">,
  adoption: ReturnType<typeof adoptionPath>,
  expected: string,
  state: Assignment
): SkillWrite | undefined {
  if (!adoption) throw new SkillConflict("The adopted skill directory has changed");
  const { dest, backup } = adoption;
  assertDirectoryChain(path.dirname(dest));
  assertDirectoryChain(path.dirname(backup));
  const saved = fs.lstatSync(backup, { throwIfNoEntry: false });
  if (action === "uninstall" && !saved) return;
  checkTarget(dest);
  checkTarget(backup);
  if (action === "disable" && state.canDisable) {
    fs.mkdirSync(path.dirname(backup), { recursive: true, mode: 0o700 });
    return { dest, backup, expected, exists: true, retainBackup: true };
  }
  if (action !== "disable" && state.canEnable) {
    if (!fs.lstatSync(path.dirname(dest), { throwIfNoEntry: false })?.isDirectory())
      throw new SkillConflict("The original skill directory is unavailable");
    if (treeDigest(backup) !== expected)
      throw new SkillConflict("The retained original skill has changed");
    return { dest, staged: backup, fingerprint: expected, exists: false };
  }
  if (action === "enable" && state.canDisable && treeDigest(dest) === expected) return;
  throw new SkillConflict(state.reason ?? "The adopted skill has changed");
}

function prepareClientCopy(
  root: string,
  dest: string,
  skill: Skill | Managed,
  id: string,
  owned: boolean,
  staging: string[]
) {
  checkTarget(dest);
  checkTarget(history(root));
  const dir = stage(root, staging);
  const bundle = path.join(dir, "bundle");
  stageBundle(skill, bundle, id);
  return prepareWrite(dest, owned, bundle, owned ? id : undefined);
}

function prepareClientWrite(
  action: ClientSkillAction,
  root: string,
  dest: string,
  stored: Managed,
  state: Assignment,
  origin: Skill | undefined,
  staging: string[]
): SkillWrite | undefined {
  const { id } = stored;
  const owned = fs.lstatSync(dest, { throwIfNoEntry: false })?.isDirectory() && isOwned(dest, id);
  if (action === "enable" && !owned && !state.canEnable)
    throw new SkillConflict(state.reason ?? "Cannot sync this client");
  if (action === "disable" && !state.canDisable)
    throw new SkillConflict(state.reason ?? "No owned client copy to disable");
  if (!owned) {
    if (action === "enable") return prepareClientCopy(root, dest, stored, id, false, staging);
    return;
  }

  assertDirectoryChain(dest);
  verifyOwned(dest, id);
  if (action === "update") return prepareClientCopy(root, dest, origin!, id, true, staging);
  if (action === "disable" || action === "uninstall") {
    checkTarget(dest);
    checkTarget(history(root));
    return prepareWrite(dest, true, undefined, id);
  }
}

function applySkillWrites(changes: SkillWrite[]) {
  for (const change of changes) {
    if (!!fs.lstatSync(change.dest, { throwIfNoEntry: false }) !== change.exists)
      throw new SkillConflict("Skill files changed. Refresh first");
    if (change.owner) verifyOwned(change.dest, change.owner);
    if (change.expected && treeDigest(change.dest) !== change.expected)
      throw new SkillConflict("The adopted skill has changed outside OmniRoute");
    if (change.backup && fs.lstatSync(change.backup, { throwIfNoEntry: false }))
      throw new SkillConflict("The skill backup already exists");
    if (change.backup) {
      fs.renameSync(change.dest, change.backup);
      change.saved = true;
    }
    if (change.staged) {
      fs.renameSync(change.staged, change.dest);
      change.replaced = true;
    }
  }
}

function verifySkillWrites(changes: SkillWrite[]) {
  for (const change of changes) {
    if (fs.existsSync(change.dest) !== !!change.staged) throw new Error("Skill readback failed");
    if (change.fingerprint && treeDigest(change.dest) !== change.fingerprint)
      throw new Error("Skill contents changed during readback");
    if (change.expected && change.backup && treeDigest(change.backup) !== change.expected)
      throw new Error("The retained original did not match the expected contents");
  }
}

function uniqueSkillWrites(changes: SkillWrite[]) {
  const destinations = new Map<string, SkillWrite>();
  for (const change of changes) {
    const key = process.platform === "win32" ? change.dest.toLowerCase() : change.dest;
    const planned = destinations.get(key);
    if (!planned) {
      destinations.set(key, change);
    } else if (
      planned.exists !== change.exists ||
      planned.fingerprint !== change.fingerprint ||
      planned.expected !== change.expected ||
      planned.owner !== change.owner ||
      planned.retainBackup !== change.retainBackup
    ) {
      throw new SkillConflict("Conflicting skill changes share a destination");
    }
  }
  return [...destinations.values()];
}

function undoSkillWrites(changes: SkillWrite[]) {
  const errors = [];
  for (const change of [...changes].reverse()) {
    try {
      if (change.replaced && change.staged) {
        if (
          treeDigest(change.dest) !== change.fingerprint ||
          fs.lstatSync(change.staged, { throwIfNoEntry: false })
        )
          throw new SkillConflict("Skill copy changed during recovery");
        fs.renameSync(change.dest, change.staged);
      }
      if (change.saved && change.backup) {
        if (fs.lstatSync(change.dest, { throwIfNoEntry: false }))
          throw new SkillConflict("Skill destination changed during recovery");
        fs.renameSync(change.backup, change.dest);
      }
    } catch (error) {
      errors.push(error);
    }
  }
  return errors;
}

function applyOne(
  action: SkillAction,
  id: string,
  client: Client | undefined,
  native: ReturnType<typeof roots>,
  local: Skill[],
  discovered: Map<string, Skill[]>,
  stored: Managed | undefined,
  canonical: Map<string, string>
) {
  const library = libraryRoot();
  const origin = local.find(
    (skill) =>
      skill.id === id && (skill.flat || !readSmallFile(path.join(skill.bundle, ownerFile), 160))
  );
  const candidate = stored ?? origin;
  if (client === "codex" && candidate && (action === "enable" || action === "disable")) {
    const config = configForCodex(native.codex);
    const state = assignment(candidate, !!stored, client, discovered, native, canonical, config);
    if (state.nativeToggle && state.reason) throw new SkillConflict(state.reason);
    if (state.nativeToggle && config) {
      const enabled = action === "enable";
      if (enabled === state.enabled) return;
      checkTarget(config.file);
      const copies = codexGroup(candidate, discovered, canonical, config)!.own;
      // Disabling excludes every equivalent path. Enabling needs only one copy.
      try {
        writeCodexSkillConfig(
          config,
          (enabled ? copies.slice(0, 1) : copies).map(skillFile),
          enabled
        );
      } catch (error) {
        throw new SkillConflict(
          "Codex skill settings could not be saved. Check config.toml and try again.",
          { cause: error }
        );
      }
      return;
    }
    if (codexGroup(candidate, discovered, canonical, config) && state.reason)
      throw new SkillConflict(state.reason);
  }
  let changes: SkillWrite[] = [];
  const staging: string[] = [];
  let recoveryIncomplete = false;
  try {
    if (action === "import" && stored) return;
    const copiesOrigin = action === "import" || action === "update";
    if (copiesOrigin && !origin) throw new SkillConflict("The source skill is unavailable");
    if (action !== "import" && !stored) throw new SkillConflict("Import the skill first");
    if (copiesOrigin && origin)
      changes.push(
        prepareLibraryWrite(library, origin, stored, native, local, discovered, staging)
      );

    if (stored && action !== "import") {
      changes.push(
        ...prepareClientWrites(
          action,
          client,
          stored,
          native,
          discovered,
          origin,
          staging,
          canonical
        )
      );
      if (action === "uninstall") changes.push(prepareWrite(path.join(library, id), true));
    }
    changes = uniqueSkillWrites(changes);
    applySkillWrites(changes);
    verifySkillWrites(changes);
  } catch (error) {
    const undoErrors = undoSkillWrites(changes);
    if (undoErrors.length) {
      recoveryIncomplete = true;
      throw new SkillRecoveryError("Skill change failed and could not be fully recovered", {
        cause: new AggregateError([error, ...undoErrors]),
      });
    }
    throw error;
  } finally {
    if (!recoveryIncomplete) {
      for (const temp of staging) fs.rmSync(temp, { recursive: true, force: true });
    }
  }
  for (const { backup, saved, retainBackup } of changes) {
    if (!backup || !saved || retainBackup) continue;
    try {
      fs.rmSync(backup, { recursive: true, force: true });
    } catch (error) {
      throw new SkillConflict("Skill change applied but rollback files could not be removed", {
        cause: error,
      });
    }
  }
}

function prepareClientWrites(
  action: ClientSkillAction,
  client: Client | undefined,
  stored: Managed,
  native: ReturnType<typeof roots>,
  discovered: Map<string, Skill[]>,
  origin: Skill | undefined,
  staging: string[],
  canonical: Map<string, string>
) {
  const targets = action === "enable" || action === "disable" ? [client!] : clients;
  const changes: SkillWrite[] = [];
  for (const selected of targets) {
    const root = native[selected];
    const config = selected === "codex" ? configForCodex(root) : undefined;
    const group =
      selected === "codex" ? codexGroup(stored, discovered, canonical, config) : undefined;
    const state = assignment(stored, true, selected, discovered, native, canonical, config);
    let change: SkillWrite | undefined;
    if (stored.adopted && stored.source === selected) {
      if (action === "update") continue;
      change = prepareAdoptedWrite(
        action,
        adoptionPath(stored, selected, root),
        stored.adopted.fingerprint,
        state
      );
    } else {
      const dest = skillDestination(root, stored, group, config);
      change = prepareClientWrite(action, root, dest, stored, state, origin, staging);
    }
    if (change) changes.push(change);
  }
  return changes;
}

export function changeClientSkillLibrary(input: z.infer<typeof clientSkillLibraryChange>) {
  const { action, ids, client } = clientSkillLibraryChange.parse(input);
  const native = roots();
  const local = discover(native);
  const discovered = indexSkills(local);
  const stored = new Map(readLibrary().map((skill) => [skill.id, skill]));
  const canonical = catalogSkills(local, [...stored.values()]).canonical;
  const uniqueIds = [...new Set(ids)];
  const selectedNames = new Map<string, number>();
  const selectedName = (id: string) =>
    (stored.get(id) ?? local.find((skill) => skill.id === id))?.name.toLowerCase();
  if (client === "codex" && action === "enable") {
    for (const id of uniqueIds) {
      const name = selectedName(id);
      if (name) selectedNames.set(name, (selectedNames.get(name) ?? 0) + 1);
    }
  }
  const results = uniqueIds.map((id) => {
    try {
      if (canonical.has(id))
        throw new SkillConflict("An identical skill is already listed. Refresh the library.");
      if ((selectedNames.get(selectedName(id) ?? "") ?? 0) > 1)
        throw new SkillConflict("Select one version of this skill for Codex.");
      applyOne(action, id, client, native, local, discovered, stored.get(id), canonical);
      return { id, ok: true };
    } catch (error) {
      return {
        id,
        ok: false,
        error:
          error instanceof SkillConflict || error instanceof SkillRecoveryError
            ? sanitizeErrorMessage(error.message)
            : "Skill change could not be verified",
      };
    }
  });
  return { ...getClientSkillLibrary(), results };
}
