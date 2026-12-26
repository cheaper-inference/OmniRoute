import type { RuleId } from "./types";
import {
  isAbsolutePathLike,
  isRootedBackslashPath,
  isWithinRoot,
  normalizeLexicalPath,
  segmentsOf,
} from "./path";
import { analyzeShellCommand } from "./shellAst.ts";

/**
 * Lexical path policy for tool arguments.
 *
 * Nothing here stats, realpaths or resolves a symlink: a target that passes is a lexical decision
 * about a client-declared scope, never proof that the executing client can reach that file.
 */

const sensitiveDirs = new Set([
  ".ssh",
  ".aws",
  ".azure",
  ".gnupg",
  ".kube",
  ".docker",
  ".password-store",
  ".omniroute",
  "keyrings",
  "keychain",
]);

// Permitted only as an exact basename; `.env.example.secret` is not a template.
const envTemplates = new Set([".env.example", ".env.sample", ".env.template", ".env.dist"]);

// Matched against a lower-cased basename, so no pattern carries the `i` flag.
const sensitiveFilePatterns = [
  /^\.env(?:\.[^.]+)*$/, // `.env`, `.env.local`; templates are checked first
  /^id_(?:rsa|dsa|ecdsa|ed25519)$/,
  /\.(?:pem|p12|pfx|key|keystore|jks)(?:\.(?:bak|backup|old|orig))?$/,
  /^(?:credentials|secrets?)\.(?:json|ya?ml|toml|ini)$/,
  /^\.git-credentials$/,
  /^credentials$/,
  /^\.netrc$/,
  /^\.pgpass$/,
  /^\.npmrc$/,
  /^\.pypirc$/,
];

// A credential directory that only matters at a known second segment.
const sensitiveNestedDirs: ReadonlyArray<readonly [string, string]> = [
  [".git", "hooks"],
  [".config", "gcloud"],
  [".config", "gh"],
];

const databaseSidecar = /^(?:storage\.sqlite|omniroute\.db)(?:-(?:wal|shm|journal))?$/;

export function basenameOf(value: string): string {
  const segments = segmentsOf(value);
  return segments.length > 0 ? segments[segments.length - 1] : "";
}

function isSensitive(target: string): boolean {
  const segments = segmentsOf(target).map((segment) => segment.toLowerCase());
  if (segments.some((segment) => sensitiveDirs.has(segment))) return true;
  for (let index = 0; index < segments.length - 1; index++) {
    const head = segments[index];
    const next = segments[index + 1];
    if (sensitiveNestedDirs.some(([first, second]) => head === first && next === second))
      return true;
  }
  const name = basenameOf(target).toLowerCase();
  if (databaseSidecar.test(name)) return true;
  if (envTemplates.has(name)) return false;
  return sensitiveFilePatterns.some((pattern) => pattern.test(name));
}

/**
 * At most two percent-decoding layers, with the literal form still checked afterwards. A target
 * that needs a third layer to reveal traversal is refused rather than guessed at.
 */
function decodeForInspection(raw: string): { value: string; malformed: boolean } {
  let current = raw;
  // Percent layers stack: each pass unwraps one. Six is far past any real client encoding, so a
  // value still encoded after that is refused rather than normalised into something benign.
  for (let pass = 0; pass < 6; pass++) {
    if (!/%[0-9A-Fa-f]{2}/.test(current)) break;
    try {
      const next = decodeURIComponent(current);
      if (next === current) break;
      current = next;
    } catch {
      return { value: raw, malformed: true };
    }
  }
  return { value: current, malformed: false };
}

const unresolvedTraversalEncoding = /%(?:2e|2f|5c)/i;

export function evaluatePathTarget(target: string, root: string | null): readonly RuleId[] {
  if (typeof target !== "string" || target.length === 0) return [];
  if (target.includes("\0")) return ["PATH_TRAVERSAL"];

  const decoded = decodeForInspection(target);
  if (decoded.malformed) return ["PATH_TRAVERSAL"];
  const value = decoded.value;
  if (value.includes("\0")) return ["PATH_TRAVERSAL"];
  if (unresolvedTraversalEncoding.test(value)) return ["PATH_TRAVERSAL"];

  return evaluateDecodedPath(value, root);
}

function evaluateDecodedPath(value: string, root: string | null): readonly RuleId[] {
  const rules = new Set<RuleId>();
  if (isSensitive(value)) rules.add("SENSITIVE_FILE_ACCESS");

  const rawSegments = value.replace(/\\/g, "/").split("/");
  // A component that resolves to a parent after Win32 trims its trailing spaces still is one.
  const hasParent = rawSegments.some((part) => part.replace(/ /g, "") === "..");

  if (isAbsolutePathLike(value) || isRootedBackslashPath(value)) {
    if (!root) {
      rules.add("OUTSIDE_WORKSPACE");
    } else if (!isWithinRoot(value, root)) {
      rules.add(hasParent ? "PATH_TRAVERSAL" : "OUTSIDE_WORKSPACE");
    }
  } else if (value === "~" || value.startsWith("~/") || value.startsWith("~\\")) {
    // A home expansion is only meaningful on the executing client; it cannot be anchored here.
    rules.add("OUTSIDE_WORKSPACE");
  } else if (hasParent) {
    if (!root) rules.add("PATH_TRAVERSAL");
    else if (!isWithinRoot(`${root}/${value}`, root)) rules.add("PATH_TRAVERSAL");
  }

  return [...rules];
}

const pathKeys = new Set([
  "path",
  "paths",
  "file",
  "files",
  "file_path",
  "filepath",
  "filename",
  "source",
  "source_path",
  "sourcepath",
  "destination",
  "destination_path",
  "destinationpath",
  "target_path",
  "targetpath",
  "dir",
  "directory",
  "cwd",
  "workdir",
  "working_directory",
  "workingdirectory",
]);

// Keys whose value is a list of paths, so a bare string element is a target on its own.
const pathListKeys = new Set(["paths", "files", "entries", "targets"]);

const MAX_VISITED_NODES = 20_000;
const MAX_JSON_DEPTH = 32;

/**
 * Path-bearing values in a tool's arguments, wherever the caller nested them. Key names decide this,
 * not the tool's name, so renaming a tool does not exempt a recognizable path field. Opaque text is
 * not searched: prose that mentions a path is not a target. Exceeding a bound reports itself instead
 * of returning a partial list.
 */
export function collectToolTargets(input: unknown): { targets: string[]; exceeded: boolean } {
  const targets: string[] = [];
  let visited = 0;
  let exceeded = false;
  const walk = (value: unknown, depth: number): void => {
    if (exceeded) return;
    if (depth > MAX_JSON_DEPTH) {
      exceeded = true;
      return;
    }
    if (++visited > MAX_VISITED_NODES) {
      exceeded = true;
      return;
    }
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      for (const item of value) {
        walk(item, depth + 1);
        if (exceeded) break;
      }
      return;
    }
    walkObject(value as Record<string, unknown>, depth);
  };
  const addTarget = (value: string, depth: number) => {
    walk(value, depth);
    if (!exceeded) targets.push(value);
  };
  const walkList = (items: unknown[], depth: number) => {
    for (const element of items) {
      if (typeof element === "string") addTarget(element, depth);
      else walk(element, depth);
      if (exceeded) break;
    }
  };
  const walkObject = (value: Record<string, unknown>, depth: number) => {
    for (const key in value) {
      if (exceeded) break;
      if (!Object.hasOwn(value, key)) continue;
      const item = value[key];
      const name = key.toLowerCase();
      if (typeof item === "string" && pathKeys.has(name)) addTarget(item, depth + 1);
      else if (Array.isArray(item) && (pathKeys.has(name) || pathListKeys.has(name))) {
        walkList(item, depth + 1);
      } else walk(item, depth + 1);
    }
  };
  walk(input, 0);
  return exceeded ? { targets: [], exceeded: true } : { targets, exceeded: false };
}

/**
 * Verbs the guard treats as commands when they sit in command position. This is the single list:
 * the guardrail builds its join gate from it, so `cp`/`mv` cannot drift out of the argv path while
 * the string path still catches them.
 */
/** Files whose modification persists a login shell or an SSH login. Shared with the argv cp/mv check. */
export const persistenceTargets = /(?:\.bashrc|\.zshrc|\.profile|authorized_keys)/i;

export const commandVerbs = [
  "curl",
  "wget",
  "nc",
  "ncat",
  "netcat",
  "fetch",
  "crontab",
  "systemctl",
  "at",
  "atq",
  "atrm",
  "sh",
  "bash",
  "zsh",
  "dash",
  "chmod",
  "chown",
  "dd",
  "mount",
  "umount",
  "iptables",
  "nft",
  "su",
] as const;

const commandRules: ReadonlyArray<{ rule: RuleId; pattern: RegExp }> = [
  {
    rule: "SHELL_REVERSE_OR_RAW_SOCKET",
    pattern:
      /\/dev\/(?:tcp|udp)\/|\b(?:nc|ncat|netcat)\b[^\n]*\s(?:-[a-z]*e|--(?:sh-)?exec)\b|\bbash\s+-i\b[^\n]*(?:>&|>|\|)/i,
  },
  {
    rule: "SHELL_CREDENTIAL_EXFIL",
    pattern:
      /(?:\.ssh\/|\.aws\/|\.gnupg\/|id_rsa|\.netrc|process\.env)[^\n]*(?:curl|wget|nc|fetch|https?:\/\/)|(?:curl|wget|nc|fetch)[^\n]*(?:\.ssh\/|\.aws\/|\.gnupg\/|id_rsa|\.netrc|process\.env)/i,
  },

  {
    rule: "SHELL_PERSISTENCE_TAMPER",
    pattern: new RegExp(
      String.raw`\.git\/hooks\/|\bcrontab\s+(?:-(?!l\b)[a-z]|(?!-)[^\s]|-(?=\s|$))|(?:>>?|\bcp\b|\bmv\b)[^\n]*${persistenceTargets.source}`,
      "i"
    ),
  },
];

const sensitivePathNames = /(?:^|\/)etc\/(?:shadow|passwd|sudoers)$/;
const rootPath = /(?:^|\/)root(?:\/|$)/;

/**
 * A sensitive target is judged on the normalised path token, so `/etc//shadow`, `/etc/../etc/shadow`
 * and `/ETC/SHADOW` all reach the same decision as `/etc/shadow`.
 */
export function hasSensitiveTarget(command: string): boolean {
  const parts = command.split(/([\s'"`=@<>|&;()]+)/);
  let cursor = 0;
  for (let index = 0; index < parts.length; index += 2) {
    const raw = parts[index];
    const start = cursor;
    cursor += raw.length + (parts[index + 1] ?? "").length;
    if (!raw) continue;
    // A bare certificate-looking word is a file only inside a quoted call argument. The quote must
    // close and the call must return before anything else: `open('client.key')`, `open('client.key',
    // 'r')`. `'ok'.key)`, `obj.key` and `'ok'.key // 'note'` never close a quote first, so they stay code.
    // The quote check walks forward from here with an index rather than a slice: slicing the rest of
    // the command per token made this pass quadratic, and it runs on the request path.
    const quotedArgument = closesAsQuotedArgument(command, start + raw.length);
    if (!/[\/\\]/.test(raw) && /\.(?:pem|p12|pfx|key|keystore|jks)$/i.test(raw) && !quotedArgument)
      continue;
    if (/^~root(?:\/|$)/.test(raw)) return true;
    if (hasSensitivePathToken(raw)) return true;
  }
  return false;
}

/** One token, judged with the same sensitive surface the path branch uses. */
export function hasSensitivePathToken(raw: string, root: string | null = null): boolean {
  const normalized = normalizeLexicalPath(raw).toLowerCase();
  if (sensitivePathNames.test(normalized)) return true;
  // A declared workspace is what makes `OUTSIDE_WORKSPACE` decidable; without one only the name rules
  // apply, which is what every caller got before this parameter existed.
  const judged = evaluatePathTarget(raw, root);
  if (judged.includes("SENSITIVE_FILE_ACCESS")) return true;
  if (root !== null && judged.includes("OUTSIDE_WORKSPACE")) return true;
  // `/root` counts anywhere it appears as a segment; a bare `root` is a user name far more often
  // (`crontab -l -u root`), and `../root/...` is a real path to the same directory.
  return normalized !== "root" && rootPath.test(normalized);
}

/**
 * Whether the text after a bare word closes a quoted call argument and returns. Scanned linearly: the
 * regular expression this replaces nested an alternation inside a star, so a caller could hand the
 * guard a command it would never finish judging.
 */
// Wide enough for a real call argument and its closing paren, narrow enough that the walk cannot reach
// the end of a 64 KB command: at 64 characters a bare `client.key` whose call closes further away was
// read as code, and the lexical pass cost 9.2 s before the window existed.
const QUOTED_ARGUMENT_WINDOW = 512;

function closesAsQuotedArgument(text: string, from: number): boolean {
  // A call argument that does not close within this window is not one: the caller is code, and the
  // command is judged. Without the window every token scanned to the end of the line, which made the
  // pass cost the square of its input.
  const cursor = { at: from, end: Math.min(text.length, from + QUOTED_ARGUMENT_WINDOW) };
  const rest = text;
  skipSpaces(rest, cursor);
  if (isWordChar(rest[cursor.at])) {
    skipWord(rest, cursor);
    skipSpaces(rest, cursor);
  }
  const quote = rest[cursor.at];
  if (quote !== "'" && quote !== '"') return false;
  cursor.at++;
  return closesQuoteChain(rest, cursor, quote);
}

function isWordChar(ch: string | undefined): boolean {
  return ch !== undefined && /[A-Za-z0-9_.-]/.test(ch);
}

function skipWord(text: string, cursor: { at: number }): void {
  while (isWordChar(text[cursor.at])) cursor.at++;
}

function skipSpaces(text: string, cursor: { at: number }): void {
  while (cursor.at < text.length && /\s/.test(text[cursor.at])) cursor.at++;
}

/**
 * The star in the expression this replaces accepted two things: a run of spaces or commas, and a
 * quoted word (`'ok'`). Anything else ends the argument, so the closing `)` has to arrive as part of
 * one of those.
 */
function closesQuoteChain(
  text: string,
  cursor: { at: number; end?: number },
  quote: string
): boolean {
  const limit = cursor.end ?? text.length;
  while (cursor.at < limit) {
    if (text[cursor.at] === ")") return true;
    if (/[\s,]/.test(text[cursor.at])) {
      while (cursor.at < limit && /[\s,]/.test(text[cursor.at])) cursor.at++;
      continue;
    }
    if (text[cursor.at] !== quote && text[cursor.at] !== '"' && text[cursor.at] !== "'")
      return false;
    cursor.at++;
    skipWord(text, cursor);
    if (text[cursor.at] !== '"' && text[cursor.at] !== "'") return false;
    cursor.at++;
  }
  return false;
}

function matchedCommandRules(command: string): RuleId[] {
  const rules = commandRules.filter(({ pattern }) => pattern.test(command)).map(({ rule }) => rule);
  if (hasSensitiveTarget(command) && !rules.includes("SHELL_SENSITIVE_TARGET")) {
    rules.push("SHELL_SENSITIVE_TARGET");
  }
  return rules;
}

/**
 * The bounded deobfuscated view: backslash-newline joining, escaped letters, empty quotes and quote
 * splits. It only ever removes characters, so it cannot invent a token the original did not have.
 */
function deobfuscate(command: string): string {
  return command
    .replace(/\\\r?\n/g, "")
    .replace(/\\([A-Za-z])/g, "$1")
    .replace(/''|""/g, "")
    .replace(/["']/g, "");
}

/**
 * A target that names a credential only after being read as part of a flag or a longer word. The
 * guard cannot tell `-T.env` (an option and a file) from `-Axcredentials.json` (an option and a
 * value that merely looks like a file), so it does not pretend to: both are reported as ambiguous
 * and the mode decides what that costs. A URL is not a target.
 */
const AMBIGUOUS_FRAGMENT =
  /(?:\.env\b|id_(?:rsa|ed25519|ecdsa|dsa)\b(?!\.pub$)|credentials(?:\.[a-z0-9]+)?\b)/i;

/** Documented examples are not secrets, but only when the name ends there: `.env.example.secret` is not one. */
const TEMPLATE_SUFFIXES = [".env.example", ".env.sample", ".env.template", ".env.dist"];

export function isAmbiguousTarget(token: string): boolean {
  if (token.includes("://")) return false;
  const lower = token.toLowerCase();
  if (TEMPLATE_SUFFIXES.some((suffix) => lower.endsWith(suffix))) return false;
  return AMBIGUOUS_FRAGMENT.test(token);
}

/**
 * The structural pass over a command line: parse it, then judge the arguments of every simple
 * command it contains, including the ones hidden in `$(...)`. A line the parser cannot model is
 * reported as unanalysable rather than split into plausible-looking words.
 */
/** Judge already-split words: a NUL is unanalysable, a sensitive name is caught, an ambiguous one is flagged. */
export function judgeTokens(
  tokens: readonly string[],
  into: Set<RuleId>,
  root: string | null = null
): void {
  for (const token of tokens) {
    if (token.includes("\0")) {
      into.add("UNANALYSABLE_COMMAND");
      continue;
    }
    if (hasSensitivePathToken(token, root)) {
      into.add("SHELL_SENSITIVE_TARGET");
      continue;
    }
    if (isAmbiguousTarget(token)) into.add("AMBIGUOUS_TARGET");
  }
}

export async function evaluateCommandStructure(
  command: string,
  root: string | null = null
): Promise<readonly RuleId[]> {
  if (typeof command !== "string" || command.length === 0) return [];
  const rules = new Set<RuleId>();
  const analysis = await analyzeShellCommand(command);
  if (analysis.kind === "unanalysable") return ["UNANALYSABLE_COMMAND"];
  for (const simple of analysis.commands) {
    // The same predicate the lexical pass uses, so a system path or a `/root` segment is judged
    // identically whether it arrived as a `path` argument or inside a command line.
    judgeTokens([...simple.argv, ...simple.redirections], rules, root);
  }
  return [...rules];
}

/** Both views of one command line: the known-dangerous patterns, and the parsed argv targets. */
export async function evaluateCommandDeep(
  command: string,
  root: string | null = null
): Promise<readonly RuleId[]> {
  const [structural, lexical] = await Promise.all([
    evaluateCommandStructure(command, root),
    Promise.resolve(evaluateCommandText(command)),
  ]);
  return [...new Set([...structural, ...lexical])];
}

/**
 * Lexical command matching, never a shell interpreter and never an execution. A match is a
 * heuristic: indirect script execution and fetched commands can hide behavior these rules cannot see.
 */
// The lexical pass walks the whole line once per token, so its cost grows with the square of the
// input. A command past this size is refused rather than judged: the parser has the same bound, and a
// client that sends a quarter megabyte of shell is not a client this check can speak for.
const MAX_LEXICAL_COMMAND_CHARS = 64 * 1024;

export function evaluateCommandText(command: string): readonly RuleId[] {
  if (typeof command !== "string" || command.length === 0) return [];
  if (command.length > MAX_LEXICAL_COMMAND_CHARS) return ["UNANALYSABLE_COMMAND"];
  const direct = matchedCommandRules(command);
  if (direct.length > 0) return direct;
  const expanded = deobfuscate(command);
  if (expanded === command) return [];
  // Quote presence alone is not obfuscation; only a pattern the expansion newly exposes is.
  return matchedCommandRules(expanded).length > 0 ? ["SHELL_OBFUSCATED_EXEC"] : [];
}

/**
 * Filesystem targets of a recognized patch grammar: every `Add`/`Update`/`Delete` header and every
 * `Move to` destination in Codex's patch format, or both sides of a unified-diff header pair.
 * `/dev/null` is a sentinel, never a client file, and patch body lines are content, not targets.
 * Unrecognized grammar and a truncated supported patch report themselves instead of being guessed at.
 */
type PatchTargets = { targets: string[]; unsupported: boolean; malformed: boolean };

function malformedPatch(): PatchTargets {
  return { targets: [], unsupported: false, malformed: true };
}

function codexPatchTargets(patch: string): PatchTargets {
  if (!/^\*\*\* End Patch[ \t]*$/m.test(patch)) return malformedPatch();
  const targets: string[] = [];
  for (const line of patch.split("\n")) {
    const target = /^\*\*\* (?:Add File:|Update File:|Delete File:|Move to:)[ \t]*(.+)$/.exec(line);
    if (target) targets.push(target[1].trim());
  }
  return targets.length ? { targets, unsupported: false, malformed: false } : malformedPatch();
}

type HunkRemainder = { old: number; next: number };

function consumeHunkLine(line: string, remaining: HunkRemainder): boolean {
  switch (line[0]) {
    case " ":
      remaining.old--;
      remaining.next--;
      break;
    case "-":
      remaining.old--;
      break;
    case "+":
      remaining.next--;
      break;
    default:
      return line === "\\ No newline at end of file";
  }
  return remaining.old >= 0 && remaining.next >= 0;
}

function readHunkHeader(line: string): HunkRemainder | null {
  const match = /^@@ -[0-9]+(?:,([0-9]+))? \+[0-9]+(?:,([0-9]+))? @@(?: |$)/.exec(line);
  if (!match) return null;
  const old = Number(match[1] ?? 1);
  const next = Number(match[2] ?? 1);
  return Number.isSafeInteger(old) && Number.isSafeInteger(next) ? { old, next } : null;
}

function unifiedHeaderTarget(line: string): string | null {
  const header = /^(?:---|\+\+\+)[ \t]+(.+)$/.exec(line);
  if (!header) return null;
  const value = header[1].trim().replace(/^[ab]\//, "");
  return value === "/dev/null" ? null : value;
}

function unifiedPatchTargets(patch: string): PatchTargets {
  const targets: string[] = [];
  let remaining = { old: 0, next: 0 };
  for (const line of patch.split("\n")) {
    if (remaining.old || remaining.next) {
      if (!consumeHunkLine(line, remaining)) return malformedPatch();
      continue;
    }
    if (line.startsWith("@@ ")) {
      const hunk = readHunkHeader(line);
      if (!hunk) return malformedPatch();
      remaining = hunk;
      continue;
    }
    const target = unifiedHeaderTarget(line);
    if (target !== null) targets.push(target);
  }
  if (remaining.old || remaining.next) return malformedPatch();
  return { targets, unsupported: targets.length === 0, malformed: false };
}

export function collectPatchTargets(patch: string): PatchTargets {
  if (typeof patch !== "string" || patch.length === 0) {
    return { targets: [], unsupported: true, malformed: false };
  }
  return /^\*\*\* Begin Patch[ \t]*$/m.test(patch)
    ? codexPatchTargets(patch)
    : unifiedPatchTargets(patch);
}
