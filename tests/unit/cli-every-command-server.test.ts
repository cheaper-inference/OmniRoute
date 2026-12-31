import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import type { Command } from "commander";
import { CliRunner } from "../helpers/cliRunner.ts";

// Runs every command with --base-url and --api-key, then with --context, then with an unknown
// context, and checks where each request went. A new command that builds the address itself fails
// here. So does one that sends nothing: give it arguments in ARGS, or name it in NO_SERVER.

const OTHER_TEST = "covered by cli-connection-options.test.ts";

/** Commands that this test does not run, and why. A name covers its subcommands. */
const NO_SERVER: Record<string, string> = {
  "api tags": "prints a fixed list",
  "auth export": "reads the local database",
  autostart: "registers the local server with the system",
  backup: "copies the local database",
  "cloud devin auth": "always ends in 'Unknown OAuth provider'",
  "cloud jules auth": "always ends in 'Unknown OAuth provider'",
  "completion <shell>": "prints a script",
  "completion bash": "prints a script",
  "completion fish": "prints a script",
  "completion install": "writes a script",
  "completion zsh": "prints a script",
  config: `edits local files; ${OTHER_TEST}`,
  connect: "names its own server",
  contexts: "edits the saved contexts",
  dashboard: `opens the browser; ${OTHER_TEST}`,
  "deploy k8s": "prints manifests and commands",
  doctor: "checks this machine",
  env: "changes only this process",
  "fcc-claude": `starts a tool; ${OTHER_TEST}`,
  fork: "manages local worktrees; launch and chat pass the address to Claude Code",
  gateway: "manages the local gateway",
  "keys list": "reads the local database",
  "keys remove": "edits the local database",
  launch: `starts a tool; ${OTHER_TEST}`,
  "launch-codex": `starts a tool; ${OTHER_TEST}`,
  "login antigravity": "waits for Google first",
  "oauth providers": "prints a fixed list",
  open: `opens the browser; ${OTHER_TEST}`,
  packs: "manages local files",
  plugin: "manages local packages",
  provider: "prints a fixed help text",
  "providers available": "prints the catalog",
  "providers list": "reads the local database",
  "providers rotate": "edits the local database",
  "providers test": "reads the local database",
  "providers test-all": "reads the local database",
  "providers validate": "reads the local database",
  redis: "manages a local container",
  repair: "repairs this installation",
  repl: `needs a terminal; ${OTHER_TEST}`,
  restart: "restarts the local server",
  restore: "restores the local database",
  review: "reads a local patch or asks GitHub through gh",
  run: `starts a tool; ${OTHER_TEST}`,
  runtime: "manages the dependencies of this installation",
  serve: "starts the local server",
  setup: "edits the local database",
  "setup-gemini": `only writes the address; ${OTHER_TEST}`,
  "setup-omp": `only writes the address; ${OTHER_TEST}`,
  "setup-qwen": `only writes the address; ${OTHER_TEST}`,
  status: "checks this machine",
  stop: "stops the local server",
  "sync remote":
    "needs a configured storage first; covered by sync-remote-portable-export.test.mjs",
  "tokens scopes": "prints a fixed list",
  tray: "controls the local tray",
  uninstall: "removes this installation",
  update: "updates this installation",
  "usage agy": "runs the local agy",
  "webhooks events": "prints a fixed list",
};

const cli = new CliRunner();
const input = path.join(cli.home, "input.json");
const output = path.join(cli.home, "output.json");
const database = path.join(cli.home, "backup.sqlite");
fs.writeFileSync(database, Buffer.concat([Buffer.from("SQLite format 3\0"), Buffer.alloc(4096)]));

/** Arguments for the commands that refuse the generated ones. */
const ARGS: Record<string, string[]> = {
  chat: ["hi"],
  "cloud codex task create": ["--prompt", "hi"],
  "cloud devin task create": ["--prompt", "hi"],
  "cloud jules task create": ["--prompt", "hi"],
  "combo create": ["x", "--models", "p/m"],
  "compression engine set": ["caveman"],
  configure: ["claude"],
  "eval suites create": ["--file", input],
  "keys add": ["openai-compatible-x", "sk-x"],
  "keys policy set": ["x", "--rate-limit", "1"],
  "memory add": ["--content", "x"],
  "models add": ["x", "y"],
  "models edit": ["x", "x", "--name", "x"],
  "models test-add": ["x", "--provider", "x", "--connection", "x", "--allow-inference"],
  "nodes add": ["--provider", "x", "--endpoint", "https://node.example"],
  "nodes validate": ["--provider", "x", "--endpoint", "https://node.example"],
  "oauth start": ["--provider", "cursor"],
  "providers add": ["openai", "--name", "x", "--credential", "sk-x"],
  "providers auth": ["cursor"],
  "providers edit": ["x", "--name", "y"],
  "resilience profile set": ["balanced"],
  "skills install": ["--from-url", "https://skill.example/x"],
  "skills skillssh install": ["owner/repo/skill"],
  stream: ["hi"],
  "sync bundle": [output, "--token", "sync-token"],
  "sync import": [database],
  test: ["x"],
  "translator translate": ["--from", "openai", "--to", "anthropic", "--file", input],
};

/** Commands that sign in with a credential of their own. */
const OWN_CREDENTIAL: Record<string, string> = { "sync bundle": "Bearer sync-token" };

/** They ask /v1, which takes an API key. The contexts of this test only have an access token. */
const API_KEY_ONLY = ["files content", "files upload", "setup-claude", "setup-codex"];

const TOOL_RESULT = { recommendedCombo: { id: "x", name: "x" }, alternatives: [] };

/** One reply that lets every command go on to its last request. */
const REPLY = {
  id: "x",
  status: "completed",
  success: true,
  output_file_id: "f",
  error_file_id: "f",
  data: [{ id: "x" }],
  items: [],
  connection: { id: "x" },
  connections: [{ id: "x", provider: "openai" }],
  combos: [{ id: "x", name: "x" }],
  models: [{ id: "x", provider: "x", name: "x" }],
  keys: [{ id: "x", name: "x" }],
  budgets: {},
  node: { id: "x" },
  nodes: [{ id: "x", name: "x", prefix: "x" }],
  lockedIdentifiers: [],
  skills: [{ id: "x", name: "x" }],
  execution: { id: "x", status: "success" },
  breakers: [{ name: "x", state: "CLOSED" }],
  window: { now: 0 },
  meta: { degraded: [] },
  result: { content: [{ type: "text", text: JSON.stringify(TOOL_RESULT) }] },
};

const { createProgram } = await import("../../bin/cli/program.mjs");
const { confirmsServerChange } = await import("../../bin/cli/connection.mjs");
const program: Command = createProgram();
const commands = commandsOf(program);
const names = commands.map(({ name }) => name);
const asking = commands.filter(({ name }) => !coveredBy(name, Object.keys(NO_SERVER)));

test.after(() => cli.close());

/** Every command that does something, with its full name. */
function commandsOf(parent: Command, path: string[] = []): { name: string; command: Command }[] {
  return parent.commands.flatMap((command) => {
    const words = [...path, command.name()];
    const runs = "_actionHandler" in command && command._actionHandler;
    return [...(runs ? [{ name: words.join(" "), command }] : []), ...commandsOf(command, words)];
  });
}

function coveredBy(name: string, groups: string[]) {
  return groups.some((group) => name === group || name.startsWith(`${group} `));
}

function valueFor(name: string) {
  if (/^(json|body|data)$/i.test(name)) return "{}";
  if (/file|path|input|jsonl/i.test(name)) return input;
  if (/url|endpoint|host/i.test(name)) return "https://other.example";
  if (/limit|count|ms|port|weight|days|max|min|amount/i.test(name)) return "1";
  return "x";
}

function argsFor(name: string, command: Command) {
  const required = command.registeredArguments.filter((argument) => argument.required);
  const mandatory = command.options.filter((o) => o.mandatory && o.defaultValue === undefined);
  const generated = [
    ...required.map((argument) => argument.argChoices?.[0] ?? valueFor(argument.name())),
    ...mandatory.flatMap((o) => [o.long ?? "", o.argChoices?.[0] ?? valueFor(o.attributeName())]),
  ];
  const has = (option: string) => command.options.some((o) => o.long === option);
  const setup = /^(setup-|configure$)/.test(name) && has("--dry-run");
  return [
    ...name.split(" "),
    ...(ARGS[name] ?? generated),
    ...(has("--yes") ? ["--yes"] : []),
    ...(setup ? ["--dry-run"] : []),
  ];
}

type Run = Awaited<ReturnType<typeof cli.run>>;
type Problem = (run: Run, name: string, args: string[]) => string | false;
type How = {
  env?: Record<string, string>;
  before?: string[];
  after?: string[];
  respond?: () => unknown;
};

/** Runs every command that asks the server, with those options around it, and lists the problems. */
async function sweep(how: How, problem: Problem) {
  const { env, before = [], after = [], respond = () => REPLY } = how;
  const problems: string[] = [];
  for (const { name, command } of asking) {
    cli.saveContexts();
    const file = { name: "x", kind: "allow", cases: [], provider: "openai", apiKey: "sk-x" };
    fs.writeFileSync(input, JSON.stringify(file));
    const args = [...before, ...argsFor(name, command), ...after];
    const run = await cli.run(program, args, { env, respond, timeoutMs: 1000 });
    const found = problem(run, name, args);
    if (found) problems.push(`${name}: ${found}`);
  }
  return problems;
}

/** Every request goes to `origin` with that credential, and a change there is announced once. */
function asksOnly(origin: string, authorization: string): Problem {
  return (run, name) => {
    const isToken = authorization.endsWith("-token");
    const sent = isToken && API_KEY_ONLY.includes(name) ? null : authorization;
    const expected = `${origin} ${OWN_CREDENTIAL[name] ?? sent}`;
    const seen = new Set(run.requests.map((r) => `${r.origin} ${r.authorization}`));
    if (seen.size === 0) return `no request ${run.error} ${run.stderr}`.trim();
    if ([...seen].join() !== expected) return `asked ${[...seen].join(", ")}`;
    const notices = run.stderr.split(`Server: ${origin}\n`).length - 1;
    return changes(run) && notices !== 1 && `said ${notices} times which server it changes`;
  };
}

/** Requests that change something. Asking a model is a POST too, but changes nothing. */
function changes(run: Run) {
  const asksAModel = /\/v1\/(chat|responses)\b/;
  return run.requests.some(({ method, path }) => method !== "GET" && !asksAModel.test(path));
}

/** The same, when the server answers well: the command also gets to the end of its work. */
function finishes(problem: Problem): Problem {
  return (run, name, args) => {
    const found = problem(run, name, args);
    if (found || name === "health watch") return found; // It never ends by itself.
    if (run.error) return run.error;
    const confirmed = args.includes("--yes") && !args.includes("--dry-run");
    return confirmed && !changes(run) && "changed nothing";
  };
}

test("the lists of this file name commands that exist", () => {
  const lists = [NO_SERVER, ARGS, OWN_CREDENTIAL].flatMap((list) => Object.keys(list));
  const listed = [...lists, ...API_KEY_ONLY];
  const missing = listed.filter((group) => !names.some((name) => coveredBy(name, [group])));
  assert.deepEqual(missing, []);
});

test("a question about this machine does not come with the address of a server", () => {
  const wrong = commands
    .filter(({ name }) => coveredBy(name, Object.keys(NO_SERVER)))
    .filter(({ command }) => confirmsServerChange(command));
  assert.deepEqual(
    wrong.map(({ name }) => name),
    []
  );
});

test("--base-url and --api-key reach every command, over --context and the environment", async () => {
  const typed = ["--base-url", "https://typed.example", "--api-key", "typed-key"];
  const how = {
    env: { OMNIROUTE_BASE_URL: "https://env.example", OMNIROUTE_API_KEY: "env-key" },
    before: [...typed, "--context", "prod"],
  };
  const right = asksOnly("https://typed.example", "Bearer typed-key");
  assert.deepEqual(await sweep(how, finishes(right)), []);
});

const toProd = asksOnly("https://prod.example", "Bearer prod-token");

test("--context reaches every command, over the environment", async () => {
  const how = { env: { OMNIROUTE_BASE_URL: "https://env.example" }, after: ["--context", "prod"] };
  assert.deepEqual(await sweep(how, finishes(toProd)), []);
});

test("--api-key wins over the credential of the chosen context", async () => {
  const how = { before: ["--context", "prod", "--api-key", "typed-key"] };
  assert.deepEqual(await sweep(how, asksOnly("https://prod.example", "Bearer typed-key")), []);
});

test("the context in use reaches every command", async () => {
  const right = asksOnly("https://active.example", "Bearer active-token");
  assert.deepEqual(await sweep({}, finishes(right)), []);
});

const FAILURES = {
  "answers 403": () => Response.json({ error: "no" }, { status: 403 }),
  "answers 500": () => Response.json({ error: "no" }, { status: 500 }),
  "is down": () => {
    throw new TypeError("fetch failed");
  },
};
for (const [failure, respond] of Object.entries(FAILURES)) {
  test(`no command turns to another server when the chosen one ${failure}`, async () => {
    assert.deepEqual(await sweep({ after: ["--context", "prod"], respond }, toProd), []);
  });
}

test("no command asks another server when OMNIROUTE_CONTEXT names an unknown context", async () => {
  const problems = await sweep({ env: { OMNIROUTE_CONTEXT: "missing" } }, (run) => {
    if (run.requests.length) return `asked ${run.requests[0].origin}`;
    const said = [run.error, run.stderr, run.stdout].join(" ").trim();
    return !/No such context: missing/.test(said) && `said "${said}"`;
  });
  assert.deepEqual(problems, []);
});
