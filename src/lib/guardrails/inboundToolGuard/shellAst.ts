/**
 * Shell command analysis by parsing, not by splitting.
 *
 * A command line is a program, and the questions a guard has to answer - which word is the command,
 * which words are its arguments, what a redirection points at - are questions about that program's
 * structure. Splitting on whitespace and punctuation cannot answer them: `$(...)`, ANSI-C quoting and
 * a brace expansion all change what a word means. This module therefore parses with tree-sitter-bash
 * and walks an explicit allowlist of node types, because the failure mode that matters is not
 * "missed a pattern" but "believed a command was simple when it was not".
 *
 * Nothing here executes a command, expands a variable or resolves a glob. A construct the analysis
 * does not model comes back as `unanalysable`, and the caller decides what that costs.
 */

import { join } from "node:path";
import { Parser, Language, type Node, type Tree } from "web-tree-sitter";

export type SimpleCommand = {
  /** Command word first, then its arguments, exactly as the parser reports them. */
  argv: readonly string[];
  /** Files a redirection points at, when present. */
  redirections: readonly string[];
};

export type ShellAnalysis =
  | { readonly kind: "argv"; readonly commands: readonly SimpleCommand[] }
  | { readonly kind: "unanalysable"; readonly reason: string };

/** Structures we model. Anything else means the command is not a simple command line. */
const ALLOWED_NODES = new Set([
  "program",
  "command",
  "command_name",
  "word",
  "number",
  "string",
  "string_content",
  "raw_string",
  "ansi_c_string",
  "translated_string",
  "concatenation",
  "simple_expansion",
  "expansion",
  "variable_name",
  "special_variable_name",
  "variable_assignment",
  "pipeline",
  "list",
  "redirected_statement",
  "file_redirect",
  "file_descriptor",
  "heredoc_redirect",
  "herestring_redirect",
  "declaration_command",
  "unset_command",
  "export",
  "unset",
  "command_substitution",
  "comment",
  "subshell",
  "test_command",
  "unary_expression",
  "binary_expression",
  "operator",
  "test_operator",
  "!",
  "~",
  "$",
  "$(",
  "${",
  "}",
  "`",
  "*",
  "?",
  "[",
  "]",
  ";",
  "&&",
  "||",
  "|",
  "&",
  "(",
  ")",
  '"',
  "'",
  "<",
  ">",
  ">>",
  "<<",
  "<<<",
  ">&",
  "<&",
  ">|",
  "&>",
  "&>>",
  "=",
  "\n",
]);

const MAX_COMMAND_CHARS = 64 * 1024;
const MAX_NODES = 20_000;
const MAX_SUBSTITUTION_DEPTH = 3;

/** A character the shell treats specially in ways our model cannot safely approximate. */
const PRECHECK_PATTERNS: ReadonlyArray<{ readonly pattern: RegExp; readonly reason: string }> = [
  { pattern: /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/, reason: "control character" },
  {
    pattern: /[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,
    reason: "non-ASCII whitespace",
  },
  { pattern: /\$\{[^}]*\brandom\b/i, reason: "random expansion" },
  { pattern: /=\(/, reason: "equals expansion" },
  { pattern: /\{[^}]*['"]/, reason: "brace expansion containing a quote" },
];

let parserPromise: Promise<Parser> | null = null;

async function loadParser(): Promise<Parser> {
  await Parser.init();
  // Resolve from the running server root. Next standalone sets its working directory there.
  // Use Node's runtime module loader so webpack does not import the grammar as a module.
  const runtimeModule = process.getBuiltinModule("node:module");
  if (!runtimeModule) throw new Error("Node module resolution unavailable");
  const resolveAtRuntime = runtimeModule.createRequire(join(process.cwd(), "package.json"));
  const wasmPath = resolveAtRuntime.resolve("tree-sitter-bash/tree-sitter-bash.wasm");
  const language = await Language.load(wasmPath);
  const parser = new Parser();
  parser.setLanguage(language);
  return parser;
}

function parserInstance(): Promise<Parser> {
  parserPromise ??= loadParser();
  return parserPromise;
}

function precheck(command: string): string | null {
  for (const { pattern, reason } of PRECHECK_PATTERNS) {
    if (pattern.test(command)) return reason;
  }
  return null;
}

/** Node text, quoted forms included: the guard judges the spelling, not a guessed expansion. */
function nodeText(node: Node, source: string): string {
  return source.slice(node.startIndex, node.endIndex);
}

function countNodes(node: Node): number {
  let total = 1;
  for (const child of node.children) total += countNodes(child);
  return total;
}

export type WalkState = {
  readonly source: string;
  commands: SimpleCommand[];
  reason: string | null;
  depth: number;
};

function unanalysable(reason: string): ShellAnalysis {
  return { kind: "unanalysable", reason };
}

/**
 * Read one simple command. Any node the allowlist does not name stops the walk: a `for` loop, an
 * arithmetic expansion or a process substitution is not something a path check can reason about.
 */
function walkNode(node: Node, state: WalkState): void {
  if (state.reason) return;
  if (!ALLOWED_NODES.has(node.type)) {
    state.reason = `node type not modelled: ${node.type}`;
    return;
  }
  for (const child of node.children) {
    if (node.type === "command_substitution" && child.type !== "$(" && child.type !== ")") {
      state.depth += 1;
      if (state.depth > MAX_SUBSTITUTION_DEPTH) {
        state.reason = "substitution nesting too deep";
        return;
      }
      walkNode(child, state);
      state.depth -= 1;
      continue;
    }
    walkNode(child, state);
  }
}

/**
 * Argument text with the surrounding quotes removed. A variable keeps its literal spelling, because
 * the guard cannot know what it expands to; an ANSI-C string is decoded, because `$'\x2e\x65\x6e\x76'`
 * is not a file called `$'\x2e\x65\x6e\x76'`, it is `.env`.
 */
/** UTF-8 bytes for a code point above the Unicode range, which Bash still writes out. */
function utf8Of(codePoint: number): string {
  // Bash keeps the historical UTF-8 forms: four bytes up to 0x1fffff, five up to 0x3ffffff, six above.
  if (codePoint <= 0x1fffff) {
    return String.fromCharCode(
      0xf0 | (codePoint >> 18),
      0x80 | ((codePoint >> 12) & 0x3f),
      0x80 | ((codePoint >> 6) & 0x3f),
      0x80 | (codePoint & 0x3f)
    );
  }
  if (codePoint <= 0x3ffffff) {
    return String.fromCharCode(
      0xf8 | (codePoint >> 24),
      0x80 | ((codePoint >> 18) & 0x3f),
      0x80 | ((codePoint >> 12) & 0x3f),
      0x80 | ((codePoint >> 6) & 0x3f),
      0x80 | (codePoint & 0x3f)
    );
  }
  return String.fromCharCode(
    0xfc | (codePoint >> 30),
    0x80 | ((codePoint >> 24) & 0x3f),
    0x80 | ((codePoint >> 18) & 0x3f),
    0x80 | ((codePoint >> 12) & 0x3f),
    0x80 | ((codePoint >> 6) & 0x3f),
    0x80 | (codePoint & 0x3f)
  );
}

const SIMPLE_ANSI_ESCAPE: Record<string, string> = {
  n: "\n",
  t: "\t",
  r: "\r",
  a: "\x07",
  b: "\b",
  e: "\x1b",
  v: "\x0b",
  f: "\x0c",
  "\\": "\\",
  "'": "'",
  '"': '"',
};

type DecodedEscape = { text: string; consumed: number };

function ansiHexEscape(body: string, index: number, next: string): DecodedEscape | null {
  const width = next === "x" ? 2 : next === "u" ? 4 : 8;
  const hex = body.slice(index + 2).match(new RegExp(`^[0-9a-fA-F]{1,${width}}`));
  if (!hex) return null;
  const codePoint = Number.parseInt(hex[0], 16);
  return {
    text:
      codePoint >= 0x80000000
        ? ""
        : codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : utf8Of(codePoint),
    consumed: 1 + hex[0].length,
  };
}

function ansiEscape(body: string, index: number): DecodedEscape {
  const next = body[index + 1];
  if (next === undefined) return { text: "\\", consumed: 0 };
  if (next === "x" || next === "u" || next === "U") {
    const hex = ansiHexEscape(body, index, next);
    if (hex) return hex;
  }
  const octal = body.slice(index + 1, index + 4).match(/^[0-7]{1,3}/);
  if (octal)
    return {
      text: String.fromCharCode(Number.parseInt(octal[0], 8) & 0xff),
      consumed: octal[0].length,
    };
  const control = body[index + 2];
  if (next === "c" && control !== undefined) {
    const code = control === "?" ? 0x7f : control.toUpperCase().charCodeAt(0) & 0x1f;
    return { text: String.fromCharCode(code), consumed: 2 };
  }
  return { text: SIMPLE_ANSI_ESCAPE[next] ?? next, consumed: 1 };
}

function decodeAnsiC(raw: string): string {
  const body = raw.startsWith("$'") ? raw.slice(2, -1) : raw;
  let out = "";
  for (let index = 0; index < body.length; index += 1) {
    const char = body[index];
    if (char !== "\\") {
      out += char;
      continue;
    }
    const escape = ansiEscape(body, index);
    out += escape.text;
    index += escape.consumed;
  }
  // `printf '%s' $'\x2e\c@env'` prints just `.`: a NUL ends the word for the client too.
  return out.split("\0", 1)[0];
}

/** Collect the file operand of a test expression without interpreting or executing it. */
function leafWords(node: Node, source: string): string[] {
  if (["word", "string", "raw_string", "ansi_c_string", "concatenation"].includes(node.type)) {
    return [argumentText(node, source)];
  }
  return node.children.flatMap((child) => leafWords(child, source));
}

function argumentText(node: Node, source: string): string {
  const text = nodeText(node, source);
  if (node.type === "ansi_c_string") return decodeAnsiC(text);
  // `$'\x2e'env` is one word made of two fragments; decoding only one of them loses the name.
  if (node.type === "concatenation") {
    return node.children.map((child) => argumentText(child, source)).join("");
  }
  if ((node.type === "string" || node.type === "raw_string") && text.length >= 2) {
    return text.slice(1, -1);
  }
  // Unquoted, a backslash quotes the next character rather than starting an escape sequence:
  // `$'\x2e'e\nv` is `.env` to the shell, not `.e\nv`.
  if (node.type === "word") return text.replace(/\\(.)/gs, "$1");
  return text;
}

/** Every substitution inside a command, including one nested inside a quoted argument. */
function substitutionsOf(node: Node): Node[] {
  const found: Node[] = [];
  const visit = (current: Node): void => {
    for (const child of current.children) {
      if (child.type === "command_substitution") {
        found.push(child);
        continue;
      }
      visit(child);
    }
  };
  // A redirect destination can itself be the substitution, not merely contain one.
  if (node.type === "command_substitution") found.push(node);
  else visit(node);
  return found;
}

/**
 * The file a redirection points at. More than one destination means the grammar had to guess where
 * the command's arguments end (`curl >out -T.env host` is such a case), and a guess is not something
 * a guard may rely on.
 */
function redirectDestinations(node: Node, state: WalkState): string[] {
  const destinations = node.childrenForFieldName("destination");
  if (destinations.length > 1) {
    state.reason = "ambiguous redirect destination";
    return [];
  }
  if (destinations.length === 0 && node.type === "herestring_redirect") {
    // A here-string carries its operand as a plain child, not in the destination field, and that
    // operand is fed to the command's standard input: `sh <<< $'cat /root/secrets.txt'` runs the line.
    const operand = node.namedChildren.map((child) => argumentText(child, state.source));
    // A literal operand holding a phrase is a command line being fed to the command's stdin, and
    // nothing here parses it. A substitution operand is already walked as a command of its own.
    // Only a phrase that also names a path is treated as an unparsed command: `grep foo <<< 'plain
    // words here'` is a value, not a line to run.
    const literal = node.namedChildren.some(
      (child) =>
        ["string", "raw_string", "ansi_c_string"].includes(child.type) &&
        /\s/.test(child.text) &&
        /[\/~]/.test(child.text)
    );
    if (literal) state.reason = "here-string carries a command";
    return operand;
  }
  return destinations.map((destination) => argumentText(destination, state.source));
}

function isRedirect(node: Node): boolean {
  return ["file_redirect", "heredoc_redirect", "herestring_redirect"].includes(node.type);
}

function appendRedirectToCommand(state: WalkState, index: number, destinations: string[]): void {
  if (!destinations.length) return;
  const command = state.commands[index];
  if (command)
    state.commands[index] = {
      ...command,
      redirections: [...command.redirections, ...destinations],
    };
  else state.commands.push({ argv: [], redirections: destinations });
}

function collectRedirectedStatement(node: Node, state: WalkState): void {
  const body = node.childForFieldName("body");
  // Bind the redirect to the body's own slot, not to whatever was collected last: a substitution
  // inside the body appends its own commands after the body.
  // A redirect belongs to the statement, and is attached to the first command the body produced:
  // that slot is stable even when the body or the destination adds commands of its own. Every
  // command's targets are judged, so this affects presentation, never what is inspected.
  const bodyIndex = state.commands.length;
  if (body) collectSimpleCommands(body, state);
  // Bind before collecting anything from the destination: its substitutions append commands too.
  const targetIndex = bodyIndex;
  for (const child of node.children) {
    if (!isRedirect(child)) continue;
    const destinations = redirectDestinations(child, state);
    if (state.reason) return;
    // Walk the whole redirect, not only its destination: `$(<file)` and a here-string carry no
    // destination field at all, and both still evaluate a substitution.
    for (const substitution of substitutionsOf(child)) collectSimpleCommands(substitution, state);
    appendRedirectToCommand(state, targetIndex, destinations);
  }
}

function collectCommandArguments(node: Node, state: WalkState): void {
  const argv: string[] = [];
  const redirections: string[] = [];
  // A redirect's substitutions are collected after this command takes its slot, so a leading
  // redirect cannot move the statement's target onto the substituted command.
  const redirectSubstitutions: Node[] = [];
  for (const child of node.children) {
    if (child.type === "comment") continue;
    // A redirect may sit before the command name; it is not an argument, but its target is judged.
    if (isRedirect(child)) {
      redirections.push(...redirectDestinations(child, state));
      if (state.reason) return;
      redirectSubstitutions.push(...substitutionsOf(child));
      continue;
    }
    argv.push(argumentText(child, state.source));
  }
  state.commands.push({ argv, redirections });
  for (const substitution of redirectSubstitutions) collectSimpleCommands(substitution, state);
  for (const child of node.children) {
    if (isRedirect(child)) continue;
    for (const substitution of substitutionsOf(child)) collectSimpleCommands(substitution, state);
  }
}

function collectCommandChildren(node: Node, state: WalkState): void {
  for (const child of node.children) {
    if (isRedirect(child)) {
      const destinations = redirectDestinations(child, state);
      if (state.reason) return;
      if (destinations.length > 0) state.commands.push({ argv: [], redirections: destinations });
      for (const substitution of substitutionsOf(child)) collectSimpleCommands(substitution, state);
      continue;
    }
    collectSimpleCommands(child, state);
  }
}

function collectSimpleCommands(node: Node, state: WalkState): void {
  if (state.reason) return;
  if (node.type === "redirected_statement") return collectRedirectedStatement(node, state);
  if (node.type === "test_command") {
    state.commands.push({ argv: leafWords(node, state.source), redirections: [] });
    for (const substitution of substitutionsOf(node)) collectSimpleCommands(substitution, state);
    return;
  }
  if (["command", "declaration_command", "unset_command"].includes(node.type)) {
    return collectCommandArguments(node, state);
  }
  collectCommandChildren(node, state);
}

/**
 * Analyse one command line. The result is either a list of simple commands with their arguments, or
 * the reason the line could not be modelled - never a partial argv pretending to be complete.
 */
export type ShellAnalyzerOptions = {
  /** Injected in tests; production leaves this unset and the parser loads on first use. */
  readonly parser?: Parser;
  /** Replaces the loader itself, so a test can fail the wasm load rather than only `parse()`. */
  readonly parserLoader?: () => Promise<Parser>;
};

export async function analyzeShellCommand(
  command: string,
  options: ShellAnalyzerOptions = {}
): Promise<ShellAnalysis> {
  if (typeof command !== "string" || command.trim().length === 0) {
    return { kind: "argv", commands: [] };
  }
  if (command.length > MAX_COMMAND_CHARS) return unanalysable("command too long");
  const blocked = precheck(command);
  if (blocked) return unanalysable(blocked);

  let tree: Tree | null;
  try {
    const parser = options.parser ?? (await (options.parserLoader ?? parserInstance)());
    tree = parser.parse(command);
  } catch {
    return unanalysable("parser unavailable");
  }
  if (!tree) return unanalysable("parse error");
  const root = tree.rootNode;
  if (root.hasError) return unanalysable("parse error");
  if (countNodes(root) > MAX_NODES) return unanalysable("too many nodes");

  const state: WalkState = { source: command, commands: [], reason: null, depth: 0 };
  walkNode(root, state);
  if (state.reason) return unanalysable(state.reason);
  collectSimpleCommands(root, state);
  if (state.reason) return unanalysable(state.reason);
  return { kind: "argv", commands: state.commands };
}
