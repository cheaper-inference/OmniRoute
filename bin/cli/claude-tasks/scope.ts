import { createHash, randomUUID } from "node:crypto";
import { closeSync, fstatSync, openSync, readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { z } from "zod";

export const digest = (text: string | Buffer) => createHash("sha256").update(text).digest("hex");
const limitsSchema = z
  .object({
    minutes: z.number().int().min(1).max(1440).default(30),
    turns: z.number().int().min(0).max(50).default(6),
    unchanged: z.number().int().min(1).max(10).default(2),
    tokens: z.number().int().min(1).max(10000000).default(100000),
    strict: z.boolean().default(false),
  })
  .strict();
const short = z.string().max(512);
const proof = z.object({
  kind: z.enum(["write", "test", "review"]),
  revision: z.string(),
  ref: short,
  context: short.optional(),
  before: short.optional(),
});
const itemSchema = z.object({
  id: z.string().regex(/^R[1-9]\d?$/),
  description: short,
  original: short,
  depends: z.array(short),
  files: z.array(short).max(8),
  command: short.optional(),
  kind: z.enum(["write", "test", "review"]),
  revision: z.number().int(),
  status: z.enum(["pending", "verified", "failed", "blocked", "stale"]),
  blocker: short.optional(),
  evidence: proof.optional(),
  task: short.optional(),
  attempt: short.optional(),
});
export type Item = z.infer<typeof itemSchema>;
export const runSchema = z.object({
  schemaVersion: z.literal(1),
  id: z.string().uuid(),
  owner: short,
  launch: short,
  session: short,
  project: short,
  prompt: short,
  generation: z.number().int(),
  revision: z.number().int(),
  scope: short,
  plan: short.optional(),
  attachmentRequired: z.boolean().optional(),
  state: z.enum(["active", "paused", "cancelled", "verified", "quota", "blocked", "waiting"]),
  reason: short,
  limits: limitsSchema,
  started: z.number(),
  deadline: z.number(),
  followUps: z.number().int().nonnegative(),
  unchanged: z.number(),
  lastDecision: short.optional(),
  reservation: short.optional(),
  lastVerified: short.optional(),
  items: z.array(itemSchema).min(1).max(50),
  children: z.array(short),
  finished: z.array(short),
  readers: z
    .record(
      z.string(),
      z.object({ prompt: short, header: short.optional(), result: short.optional() })
    )
    .default({}),
  pending: z.record(
    z.string(),
    z.union([
      short,
      z.object({
        id: short,
        revision: short,
        version: z.number(),
        context: short.optional(),
        tool: short.optional(),
        expected: short.optional(),
      }),
    ])
  ),
  previous: z
    .array(z.object({ launch: short, cursor: z.number(), meterFrom: z.number() }))
    .max(32)
    .default([]),
  seen: z.array(short),
  observations: z.array(z.object({ id: short, agent: short, outcome: short, ref: short })),
  cursor: z.number(),
  meterFrom: z.number(),
  tokens: z.number(),
  receipts: z.number(),
  usageGap: z.boolean(),
  lastMeter: z.number(),
  scopeRevision: z.number(),
  denials: z.number().int().nonnegative().safe().default(0),
  activityOwner: z
    .string()
    .regex(/^[a-f0-9]{32}$/)
    .optional(),
  changes: z.array(short),
});
export type Run = z.infer<typeof runSchema>;
export type Identity = {
  owner: string;
  launch: string;
  session: string;
  project: string;
  prompt: string;
};

export function projectFile(root: string, name: string) {
  if (!name || name.includes("\0") || isAbsolute(name) || name.includes(":"))
    throw new Error("invalid_file");
  const file = resolve(root, name);
  const rel = relative(root, file);
  if (!rel || rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel))
    throw new Error("invalid_file");
  return file;
}

// Never evaluate a plan or follow it outside the workspace. Bound all file reads in the hook.
function contents(root: string, name: string, limit: number) {
  const file = projectFile(root, name);
  if (realpathSync(file) !== file || !statSync(file).isFile()) throw new Error("invalid_file");
  const fd = openSync(file, "r");
  try {
    const before = fstatSync(fd);
    if (!before.isFile() || before.size > limit) throw new Error("invalid_size");
    const bytes = readFileSync(fd);
    const after = fstatSync(fd);
    if (before.size !== bytes.length || after.mtimeMs !== before.mtimeMs)
      throw new Error("file_changed");
    return bytes;
  } finally {
    closeSync(fd);
  }
}

// Keep the version-one digest format. Write chains compare bytes across
// criterion revisions, while proofContext binds each mutation to its own item.
export function writeRevision(bytes: Buffer | string) {
  return digest(JSON.stringify([1, digest(bytes)]));
}
export function revision(root: string, item: Item) {
  try {
    if (item.kind === "write") return writeRevision(contents(root, item.files[0], 2 * 1024 * 1024));
    return digest(
      JSON.stringify([
        item.revision,
        ...item.files.map((file) => digest(contents(root, file, 2 * 1024 * 1024))),
      ])
    );
  } catch {
    // Missing, unreadable and oversized targets are never successful evidence.
    return "";
  }
}

const bullet = /^\s*(?:(?:[-*+]|\d{1,3}[.)،:-]|[۰-۹٠-٩]{1,3}[.)،:-])\s*|\[.\]\s*)/u;
const secret = /\b(?:bearer\s+\S+|sk-\S{8,}|(?:password|token|api[_-]?key)\s*[:=]\s*\S+)/gi;
function dependencies(parts: Map<string, string>, index: number) {
  const depends =
    parts
      .get("after")
      ?.split(",")
      .map((v) => v.trim()) ?? [];
  if (depends.some((id) => !/^R[1-9]\d?$/.test(id) || Number(id.slice(1)) > index))
    throw new Error("invalid_dependency");
  return depends;
}

function parseItem(
  root: string,
  line: string,
  index: number,
  commands?: Map<string, string>
): Item {
  const [text, ...options] = line.split(/\s+\|\s+/u);
  const parts = parseCriteria(options);
  const wrote = parts.get("wrote");
  const check = parts.get("check");
  const files = criteriaFiles(wrote, parts);
  if (!text.trim() || (wrote && (check || parts.has("files"))) || (check && !files.length))
    throw new Error("invalid_criterion");
  for (const file of files) projectFile(root, file);
  const depends = dependencies(parts, index);
  if (check) commands?.set("R" + (index + 1), check);
  return itemSchema.parse({
    id: "R" + (index + 1),
    description: text.trim().replace(secret, "[redacted]"),
    original: digest(line),
    depends,
    files,
    kind: wrote ? "write" : check ? "test" : "review",
    command: check ? digest(check) : undefined,
    revision: 1,
    status: "pending",
  });
}

function planText(root: string, path: string) {
  if (!path.toLowerCase().endsWith(".md")) throw new Error("invalid_plan");
  return new TextDecoder("utf-8", { fatal: true }).decode(contents(root, path, 32000));
}

function parseItems(root: string, text: string, commands?: Map<string, string>) {
  const lines = text
    .split(/\r?\n/)
    .flatMap((line) =>
      /^\s*[1۱١][.)،:-]\s+/u.test(line) && !line.includes(" | ")
        ? line.split(/\s+(?=[0-9۰-۹٠-٩]{1,2}[.)،:-]\s+)/u)
        : [line]
    )
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("#"));
  const items = lines.map((line, i) =>
    parseItem(root, line.replace(bullet, "").replace(/^\[[xX ]\]\s*/, ""), i, commands)
  );
  if (
    items
      .filter((i) => i.kind === "test")
      .some((v, i, all) => all.findIndex((other) => other.command === v.command) !== i)
  )
    throw new Error("ambiguous_check");
  if (items.reduce((count, item) => count + item.files.length, 0) > 32)
    throw new Error("too_many_files");
  validateOrder(root, items);
  return items;
}

// Reconstruct approved commands only for the current owner's context. The
// protected ledger stores digests, so a plan edit can't change the resumed task.
export function planChecks(root: string, run: Run) {
  if (!run.plan) return undefined;
  const text = planText(root, run.plan);
  const commands = new Map<string, string>();
  if (digest(text) !== run.scope) throw new Error("scope_changed");
  const items = parseItems(root, text, commands);
  if (
    items.length !== run.items.length ||
    items.some(
      (item, index) =>
        item.original !== run.items[index].original || item.command !== run.items[index].command
    )
  )
    throw new Error("scope_changed");
  return commands;
}

export function start(
  root: string,
  identity: Identity,
  args: string,
  now: number,
  cursor: number
): Run {
  const options: Record<string, number | boolean> = {};
  let text = args.trim();
  while (text.startsWith("--") && !text.startsWith("--plan ")) {
    const match = /^--(minutes|turns|tokens|unchanged)=(\d+)\s+|^--(strict)\s+/.exec(text);
    if (!match) throw new Error("invalid_limit");
    if (match[3]) options.strict = true;
    else options[match[1]] = Number(match[2]);
    text = text.slice(match[0].length);
  }
  const limits = limitsSchema.parse(options);
  const plan = text.startsWith("--plan ")
    ? text
        .slice(7)
        .trim()
        .replace(/^"([^"]+)"$/, "$1")
    : undefined;
  if (plan !== undefined) text = planText(root, plan);
  const items = parseItems(root, text);
  return runSchema.parse({
    ...identity,
    id: randomUUID(),
    schemaVersion: 1,
    generation: 1,
    revision: 0,
    scope: digest(text),
    plan,
    scopeRevision: 1,
    limits,
    items,
    started: now,
    deadline: now + limits.minutes * 60000,
    followUps: 0,
    unchanged: 0,
    state: "active",
    reason: "started",
    children: [],
    finished: [],
    pending: {},
    previous: [],
    seen: [],
    observations: [],
    cursor,
    meterFrom: now,
    tokens: 0,
    receipts: 0,
    lastMeter: 0,
    usageGap: false,
    changes: [],
  });
}

export function checkScope(run: Run, root: string) {
  if (!run.plan) return true;
  try {
    return digest(planText(root, run.plan)) === run.scope;
  } catch {
    // A deleted or replaced plan requires an explicit decision.
    return false;
  }
}

export function pathKey(root: string, file: string) {
  const path = resolve(root, file);
  return process.platform === "win32" ? path.toLowerCase() : path;
}

function orderedWrites(root: string, items: Item[]) {
  const groups = new Map<string, Item[]>();
  for (const item of items) {
    if (item.kind !== "write") continue;
    const key = pathKey(root, item.files[0]);
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return groups;
}

// A check on earlier bytes can't be a prerequisite for replacing those bytes.
// Such a plan would keep invalidating itself even after a successful edit.
function validateOrder(root: string, items: Item[]) {
  const checked = new Map<string, Set<string>>();
  for (const item of items) {
    const inputs = new Set(item.depends.flatMap((id) => Array.from(checked.get(id) ?? [])));
    if (item.kind === "write") {
      if (inputs.has(pathKey(root, item.files[0]))) throw new Error("ambiguous_writes");
    } else {
      for (const file of item.files) inputs.add(pathKey(root, file));
    }
    checked.set(item.id, inputs);
  }
  for (const group of orderedWrites(root, items).values()) {
    if (group.some((item, index) => index > 0 && !item.depends.includes(group[index - 1].id)))
      throw new Error("ambiguous_writes");
  }
}

export function proofContext(run: Run, item: Item) {
  const dependencies = item.depends.map((id) => {
    const source = run.items.find((other) => other.id === id);
    return [id, source?.revision, source?.evidence?.ref, source?.evidence?.revision];
  });
  return digest(
    JSON.stringify([
      item.id,
      item.kind,
      item.revision,
      item.original,
      item.command,
      item.files,
      dependencies,
      item.kind === "test" ? [run.scopeRevision, run.scope] : null,
    ])
  );
}

function writeChains(root: string, run: Run) {
  const intact = new Map<Item, boolean>();
  for (const group of orderedWrites(root, run.items).values()) {
    if (group.length < 2) continue;
    const tail = group.findLast((item) => item.evidence);
    if (!tail) continue;
    // Only the last mutation must still be on disk. Every preceding mutation
    // must be the exact input of its explicitly ordered successor.
    const valid =
      tail.evidence?.revision === revision(root, tail) &&
      group.every(
        (item, index) =>
          !item.evidence ||
          index === 0 ||
          (item.depends.includes(group[index - 1].id) &&
            !!group[index - 1].evidence &&
            item.evidence.before === group[index - 1].evidence?.revision)
      );
    for (const item of group) intact.set(item, valid);
  }
  return intact;
}

export function reconcile(run: Run, root: string, deferred?: ReadonlySet<string>) {
  let changed = false;
  const chains = writeChains(root, run);
  for (const item of run.items) {
    if (!item.evidence || deferred?.has(item.id)) continue;
    const current = chains.get(item) ?? item.evidence.revision === revision(root, item);
    const bound = item.evidence.context
      ? item.evidence.context === proofContext(run, item)
      : item.kind !== "test";
    if (current && bound && dependenciesMet(run, item)) continue;
    changed = true;
    if (chains.has(item)) {
      item.status = "blocked";
      item.blocker = "write_chain_changed";
    } else {
      item.status = "stale";
    }
    item.revision++;
    delete item.evidence;
  }
  if (!run.items.some((i) => i.status === "verified" && i.id === run.lastVerified))
    run.lastVerified = run.items.findLast((item) => item.status === "verified")?.id;
  return changed;
}
export function dependenciesMet(run: Run, item: Item) {
  return item.depends.every((id) => run.items.some((v) => v.id === id && v.status === "verified"));
}

export function amend(run: Run, root: string, input: string) {
  const correction = /^--amend=(R\d+) (.+)$/.exec(input);
  if (!correction || run.plan) throw new Error("invalid_correction");
  const index = run.items.findIndex((v) => v.id === correction[1]);
  if (index < 0) throw new Error("invalid_correction");
  const original = run.items[index];
  const updated = parseItem(root, correction[2], index);
  if (updated.command && run.items.some((v) => v !== original && v.command === updated.command))
    throw new Error("ambiguous_check");
  if (
    run.items.reduce((n, i) => n + i.files.length, 0) -
      original.files.length +
      updated.files.length >
    32
  )
    throw new Error("too_many_files");
  updated.original = original.original;
  updated.revision = original.revision + 1;
  validateOrder(root, run.items.with(index, updated));
  run.items[index] = updated;
  run.scopeRevision++;
  run.scope = digest(run.scope + digest(input));
}

function parseCriteria(options: string[]) {
  const parts = new Map<string, string>();
  for (const opt of options) {
    const eq = opt.indexOf("=");
    const key = opt.slice(0, eq);
    if (
      eq < 1 ||
      !["wrote", "check", "files", "after"].includes(key) ||
      parts.has(key) ||
      !opt.slice(eq + 1).trim()
    )
      throw new Error("invalid_criterion");
    parts.set(key, opt.slice(eq + 1).trim());
  }
  return parts;
}

function criteriaFiles(wrote: string | undefined, parts: Map<string, string>) {
  const files = wrote
    ? [wrote]
    : (parts
        .get("files")
        ?.split(",")
        .map((v) => v.trim()) ?? []);
  return files;
}
