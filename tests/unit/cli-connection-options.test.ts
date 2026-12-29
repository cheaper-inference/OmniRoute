import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { PassThrough } from "node:stream";
import { setTimeout as sleep } from "node:timers/promises";
import { stripVTControlCharacters } from "node:util";
import type { Command } from "commander";
import { CliRunner, CONTEXTS } from "../helpers/cliRunner.ts";

// --base-url, --context and --api-key choose the server and the credential of a command. Most
// commands ignored them and went to the active context, or to this machine, without a word.

const cli = new CliRunner();
const { createProgram } = await import("../../bin/cli/program.mjs");
const { apiFetch, buildHeaders, getBaseUrl, isServerUp } = await import("../../bin/cli/api.mjs");
const { t: text } = await import("../../bin/cli/i18n.mjs");

test.beforeEach(() => cli.saveContexts());
test.after(() => cli.close());

type RunOptions = Parameters<typeof cli.run>[2];
const omniroute = (args: string[], options?: RunOptions) => cli.run(createProgram(), args, options);

const down = () => new Response("{}", { status: 503 });

/** Saves one more context, and can put it in use. */
function saveContext(name: string, context: object, currentContext = "active") {
  cli.saveContexts({
    ...CONTEXTS,
    currentContext,
    contexts: { ...CONTEXTS.contexts, [name]: context },
  });
}
/** What `omniroute connect` saves, plus an API key. */
const KEYED = { baseUrl: "https://keyed.example", accessToken: "keyed-token", apiKey: "keyed-key" };
/** A port of this machine that leads to another server. */
const TUNNEL = { baseUrl: "http://localhost:30128", accessToken: "tunnel-token" };

/** The server and the credential of every request, without repeats. */
async function target(args: string[], options?: RunOptions) {
  const run = await omniroute(args, options);
  const seen = new Set(run.requests.map((r) => `${r.origin} ${r.authorization}`));
  assert.ok(seen.size > 0, `no request: ${args.join(" ")} ${run.error} ${run.stderr}`);
  return [...seen].join(", ");
}

test("a typed option chooses the server, before or after the command", async () => {
  assert.equal(await target(["nodes", "list"]), "https://active.example Bearer active-token");

  for (const typed of [["--context", "prod"], ["--context=prod"]]) {
    assert.equal(
      await target([...typed, "nodes", "list"]),
      "https://prod.example Bearer prod-token"
    );
    assert.equal(
      await target(["nodes", "list", ...typed]),
      "https://prod.example Bearer prod-token"
    );
  }

  const typed = ["--base-url", "https://typed.example/", "--api-key", "typed-key"];
  assert.equal(await target([...typed, "nodes", "list"]), "https://typed.example Bearer typed-key");
  assert.equal(await target(["nodes", "list", ...typed]), "https://typed.example Bearer typed-key");

  // All but the first had a filter by key that did nothing.
  for (const command of [
    ["nodes", "list"],
    ["logs"],
    ["skills", "list"],
    ["usage", "utilization"],
  ]) {
    const { requests } = await omniroute([...command, "--api-key", "typed-key"]);
    const [{ origin, authorization, path: asked }] = requests;
    assert.equal(`${origin} ${authorization}`, "https://active.example Bearer typed-key");
    assert.doesNotMatch(asked, /typed-key/, command.join(" "));
  }
});

test("a typed option wins over the environment", async () => {
  const env = {
    OMNIROUTE_BASE_URL: "https://env.example",
    OMNIROUTE_CONTEXT: "active",
    OMNIROUTE_API_KEY: "env-key",
  };
  // The program copies the environment into its options. `nodes list` passes none of them on, `api`
  // the address and the key, `nodes add --endpoint` the context and the key, `mcp call` all three.
  for (const command of [
    ["nodes", "list"],
    ["api", "api-keys", "get-api-keys"],
    ["nodes", "add", "--provider", "p", "--endpoint", "https://node.example"],
    ["mcp", "call", "x"],
  ]) {
    const name = command.join(" ");
    const context = ["--context", "prod", ...command];
    const address = ["--base-url", "https://typed.example", "--api-key", "typed-key", ...command];
    assert.equal(await target(command, { env }), "https://env.example Bearer env-key", name);
    assert.equal(await target(context, { env }), "https://prod.example Bearer prod-token", name);
    assert.equal(await target(address, { env }), "https://typed.example Bearer typed-key", name);
  }
});

test("an option typed without a value stops the command before any request", async () => {
  // In a script, --context "$TARGET" with an empty variable changed the server in use.
  const remove = ["nodes", "remove", "n1", "--yes"];
  for (const option of ["--base-url", "--context", "--api-key"]) {
    for (const args of [
      [option, "", ...remove],
      [...remove, option, ""],
      [...remove, `${option}=`],
      [...remove, option, " \r"],
      // Without quotes, the next option becomes the value.
      ["nodes", "remove", "n1", option, "--yes"],
    ]) {
      const run = await omniroute(args);
      assert.deepEqual(run.requests, [], args.join(" "));
      assert.match(run.error, new RegExp(`^${option} needs a value`), args.join(" "));
    }
  }
  const node = ["nodes", "add", "--provider", "p", "--endpoint", "https://node.example"];
  for (const [option, args] of [
    ["--api-key", ["cost", "--api-key", ""]],
    ["--base-url", [...node, "--base-url", " "]],
  ] as const) {
    const run = await omniroute([...args]);
    assert.deepEqual(run.requests, [], args.join(" "));
    assert.match(run.error, new RegExp(`^${option} needs a value`), args.join(" "));
  }
  const key = await omniroute(["nodes", "list", "--api-key", "first-line\nsecond-line"]);
  assert.deepEqual(key.requests, []);
  assert.match(key.error, /^--api-key needs a value/, "it must not show the key");
});

test("an address without http:// stops the command before any request", async () => {
  // `health` said that the server was not running, and the setup commands wrote the address down.
  for (const command of [
    ["health"],
    ["setup-codex", "--dry-run"],
    ["run", "claude", "--dry-run"],
  ]) {
    for (const url of ["typed.example:20128", "user:secret@typed.example"]) {
      const run = await omniroute([...command, "--base-url", url]);
      assert.deepEqual(run.requests, [], command[0]);
      assert.equal(run.error, "--base-url must start with http:// or https://.", command[0]);
    }
  }
  const upper = await omniroute(["nodes", "list", "--base-url", "HTTPS://typed.example"]);
  assert.equal(upper.requests[0]?.origin, "https://typed.example", upper.error);
});

test("spaces and line ends around a typed value do not count", async () => {
  // $(cat url.txt) keeps the \r of a file written on Windows.
  const typed = ["--base-url", " https://typed.example\r", "--api-key", "typed-key\r"];
  saveContext("prod", { ...CONTEXTS.contexts.prod, apiKey: "prod-key" });
  for (const command of [
    ["nodes", "list"],
    ["mcp", "call", "x"],
    ["setup-codex", "--dry-run"],
  ]) {
    const name = command.join(" ");
    assert.equal(await target([...typed, ...command]), "https://typed.example Bearer typed-key");
    assert.equal(
      await target([...command, ...typed]),
      "https://typed.example Bearer typed-key",
      name
    );
    assert.equal(
      await target([...command, "--context", "prod\r"]),
      `https://prod.example Bearer ${name.startsWith("setup-codex") ? "prod-key" : "prod-token"}`,
      name
    );
  }
  const launch = await omniroute(["launch", "claude", "--dry-run", "--context", " prod\r"]);
  assert.deepEqual([...new Set(launch.requests.map((r) => r.origin))], ["https://prod.example"]);
  const filter = await omniroute(["cost", "--api-key", " laptop\r"]);
  assert.match(filter.requests[0].path, /[?&]apiKeyIds=laptop$/);
});

test("the address of the server works with and without /v1", async () => {
  for (const [command, path] of [
    [["nodes", "list"], "/api/provider-nodes"],
    [["logs"], "/api/cli-tools/logs?follow=false"],
  ] as const) {
    for (const url of ["https://typed.example/v1", "https://typed.example/v1/"]) {
      for (const run of [
        await omniroute([...command, "--base-url", url]),
        await omniroute([...command], { env: { OMNIROUTE_BASE_URL: url } }),
      ]) {
        const [request] = run.requests;
        assert.equal(`${request.origin}${request.path}`, `https://typed.example${path}`);
      }
    }
  }
});

test("a typed key wins over the context's credential, even when the environment has the same key", async () => {
  const env = { OMNIROUTE_API_KEY: "same-key" };
  assert.equal(
    await target(["nodes", "list", "--api-key", "same-key"], { env }),
    "https://active.example Bearer same-key"
  );
  assert.equal(
    await target(["nodes", "list"], { env }),
    "https://active.example Bearer active-token"
  );
});

test("a typed --base-url never receives the credential of another server", async () => {
  assert.equal(
    await target(["nodes", "list", "--base-url", "https://typed.example"]),
    "https://typed.example null"
  );
  assert.equal(
    await target(["nodes", "list", "--base-url", "https://typed.example", "--context", "prod"]),
    "https://typed.example null"
  );
  // The address of the context itself is not another server.
  assert.equal(
    await target(["nodes", "list", "--base-url", "https://prod.example", "--context", "prod"]),
    "https://prod.example Bearer prod-token"
  );
});

test("a typed key goes only to the chosen server and stays out of the environment", async () => {
  const program = createProgram();
  let inherited: string | undefined = "not read";
  program.command("probe").action(async (_options, command) => {
    inherited = process.env.OMNIROUTE_API_KEY;
    for (const options of [{}, command.optsWithGlobals()]) {
      await apiFetch("/here", options);
      await apiFetch("https://elsewhere.example/there", options);
    }
  });
  const run = await cli.run(program, ["probe", "--context", "prod", "--api-key", "typed-key"]);
  const once = [
    "https://prod.example/here Bearer typed-key",
    "https://elsewhere.example/there null",
  ];
  assert.deepEqual(
    run.requests.map((r) => `${r.origin}${r.path} ${r.authorization}`),
    [...once, ...once]
  );
  assert.equal(inherited, undefined, "the programs a command starts would inherit the key");
});

test("what was typed for one command does not reach the next one", async () => {
  await omniroute([
    "nodes",
    "list",
    "--base-url",
    "https://typed.example",
    "--api-key",
    "typed-key",
  ]);
  assert.equal(await target(["nodes", "list"]), "https://active.example Bearer active-token");
});

test("an address or a context passed by the code still wins", async () => {
  await omniroute([
    "nodes",
    "list",
    "--base-url",
    "https://typed.example",
    "--api-key",
    "typed-key",
  ]);
  assert.equal(getBaseUrl({ baseUrl: "https://code.example/" }), "https://code.example");
  assert.equal(getBaseUrl({ context: "prod" }), "https://prod.example");
  assert.equal(getBaseUrl(), "https://typed.example");
  const headers = await buildHeaders({ baseUrl: "https://code.example", apiKey: "code-key" });
  assert.equal(headers.get("authorization"), "Bearer code-key");

  await omniroute(["nodes", "list", "--context", "keyed"]);
  assert.equal(getBaseUrl({ context: "prod" }), "https://prod.example");
  const ofContext = await buildHeaders({ context: "prod" });
  assert.equal(ofContext.get("authorization"), "Bearer prod-token");
});

test("an unknown context stops the command before any request", async () => {
  const commands = [
    ["nodes", "list"],
    ["health"],
    ["keys", "remove", "openai", "--yes"],
    ["combo", "delete", "x", "--yes"],
    ["files", "delete", "f1", "--yes"],
    ["models"],
    ["setup-codex", "--dry-run"],
    ["setup-aider", "--dry-run", "--model", "m"],
    ["run", "claude", "--dry-run"],
    ["configure", "claude", "--yes"],
  ];
  for (const command of commands) {
    for (const [how, run] of [
      ["before", await omniroute(["--context", "prodd", ...command])],
      ["after", await omniroute([...command, "--context", "prodd"])],
      ["environment", await omniroute(command, { env: { OMNIROUTE_CONTEXT: "prodd" } })],
    ] as const) {
      const name = `${command.join(" ")} (${how})`;
      assert.deepEqual(run.requests, [], name);
      const said = run.error + run.stderr;
      assert.match(said, /No such context: prodd/, name);
      assert.equal(said.includes("(from OMNIROUTE_CONTEXT)"), how === "environment", name);
    }
  }
  // --remote names the server, so the command does not need the context.
  const remote = ["setup-codex", "--dry-run", "--remote", "https://remote.example"];
  assert.equal(
    await target(remote, { env: { OMNIROUTE_CONTEXT: "prodd" } }),
    "https://remote.example null"
  );
});

test("a server probe reports an unknown context instead of a server that is down", async () => {
  await assert.rejects(isServerUp({ context: "prodd" }), /No such context: prodd/);
});

test("a stale OMNIROUTE_CONTEXT does not get in the way of the commands that fix it", async () => {
  const env = { OMNIROUTE_CONTEXT: "removed" };
  for (const args of [
    ["contexts", "list"],
    ["contexts", "current"],
    ["contexts", "use", "prod"],
    ["contexts", "add", "removed", "--url", "https://new.example"],
  ]) {
    const run = await omniroute(args, { env });
    assert.equal(run.error, "", args.join(" "));
    assert.ok(!run.exitCode, args.join(" "));
  }
  assert.equal(cli.savedContexts().removed.baseUrl, "https://new.example");
});

test("a stale OMNIROUTE_CONTEXT does not matter when something else chooses the server", async () => {
  const env = { OMNIROUTE_CONTEXT: "gone" };
  const typed = ["nodes", "list", "--base-url", "https://typed.example"];
  assert.equal(await target(typed, { env }), "https://typed.example null");
  const both = { ...env, OMNIROUTE_BASE_URL: "https://env.example" };
  for (const command of [
    ["nodes", "list"],
    ["run", "claude"],
    ["configure", "claude", "--yes"],
  ]) {
    const asked = await target(command, { env: both, respond: down });
    assert.equal(asked, "https://env.example null", command.join(" "));
  }
  const setup = await omniroute(["setup", "opencode", "--non-interactive"], { env: both });
  assert.doesNotMatch(setup.error + setup.stderr, /No such context/);
  // `launch` does not read OMNIROUTE_BASE_URL.
  assert.match((await omniroute(["launch"], { env: both })).error, /No such context: gone/);
});

test("the context in use may be missing from the file, and default always exists", async () => {
  cli.saveContexts({ ...CONTEXTS, currentContext: "removed" });
  assert.equal(await target(["nodes", "list"]), "http://localhost:20128 null");
  assert.match((await omniroute(["contexts", "current"])).stdout, /removed/);
  cli.saveContexts({ baseUrl: "https://legacy.example" });
  assert.equal(
    await target(["nodes", "list", "--context", "default"]),
    "https://legacy.example null"
  );
});

test("a command that changes another server says which one, once", async () => {
  const remove = ["nodes", "remove", "n1", "--context", "prod"];
  const server = "Server: https://prod.example\n";
  const refused = await omniroute(remove, { input: "n\n" });
  assert.equal(refused.stderr, server, "it must come with the question");
  assert.match(refused.stdout, /Remove node n1\?/);
  assert.equal(refused.requests.length, 0);

  const accepted = await omniroute(remove, { input: "y\n" });
  assert.equal(accepted.stderr, server);
  assert.equal(accepted.requests.length, 1);

  const written = await omniroute(["tags", "add", "blue", "--context", "prod"]);
  assert.equal(written.stderr, server);
  const typed = await omniroute([
    ...["--base-url", "https://user:secret@typed.example/base/"],
    ...["tags", "remove", "blue", "--yes"],
  ]);
  assert.match(typed.stderr, /^Server: https:\/\/typed\.example\/base\n/);

  const program = createProgram();
  program.command("probe").action(async () => {
    await apiFetch("/x", { method: "POST", baseUrl: "https://code.example" });
  });
  program.command("probe-url").action(() => apiFetch("https://url.example/x", { method: "POST" }));
  assert.equal((await cli.run(program, ["probe"])).stderr, "Server: https://code.example\n");
  assert.equal((await cli.run(program, ["probe-url"])).stderr, "Server: https://url.example\n");

  for (const [why, args] of [
    ["it only reads", ["nodes", "list", "--context", "prod"]],
    ["asking a model changes nothing", ["chat", "hi", "--context", "prod"]],
    ["asking a model changes nothing", ["stream", "hi", "--responses-api", "--context", "prod"]],
    [
      "asking a model changes nothing",
      ["api", "chat", "post-api-v1-chat-completions", "--body", "{}", "--context", "prod"],
    ],
    ["it refuses another server", ["keys", "remove", "openai", "--yes", "--context", "prod"]],
    [
      "it refuses another server",
      ["providers", "rotate", "x", "--new-key", "k", "--yes", "--context", "prod"],
    ],
    ["it is the server of this machine", [...remove, "--yes", "--context", "default"]],
    ["--quiet", [...remove, "--yes", "--quiet"]],
    ["it changes this machine", ["contexts", "remove", "active", "--yes", "--context", "prod"]],
    ["it changes this machine", ["setup-cline", "--model", "m", "--yes", "--dry-run"]],
  ] as const) {
    assert.doesNotMatch((await omniroute([...args])).stderr, /Server:/, why);
    cli.saveContexts();
  }
});

test("an option the command uses for something else stays with the command", async () => {
  const filters: [string[], RegExp][] = [
    [["memory", "search", "x"], /[?&]apiKeyId=other-key/],
    [["memory", "list"], /[?&]apiKeyId=other-key/],
    [["usage", "logs"], /[?&]apiKey=other-key/],
    [["cost"], /[?&]apiKeyIds=other-key/],
  ];
  for (const [command, filter] of filters) {
    const name = command.join(" ");
    const after = await omniroute([...command, "--api-key", "other-key"]);
    assert.match(after.requests[0].path, filter, name);
    assert.equal(after.requests[0].authorization, "Bearer active-token", name);

    // Typed before the command it is the credential, as in every other command.
    const both = await omniroute(["--api-key=typed-key", ...command, "--api-key", "other-key"]);
    assert.match(both.requests[0].path, filter, name);
    assert.equal(both.requests[0].authorization, "Bearer typed-key", name);

    const before = await omniroute(["--api-key", "typed-key", ...command]);
    assert.doesNotMatch(before.requests[0].path, /typed-key/, name);
    assert.equal(before.requests[0].authorization, "Bearer typed-key", name);

    // A filter goes in the address of the request, and servers write addresses to their logs.
    for (const secret of ["sk-machine-id-crc", "oma_live_token"]) {
      const key = await omniroute([...command, "--api-key", secret]);
      assert.deepEqual(key.requests, [], name);
      assert.match(key.error, new RegExp(`^After "${name.replace(" x", "")}", --api-key takes`));
      assert.doesNotMatch(key.error, new RegExp(secret));
    }
  }
});

test("a filter of the command does not become the credential or the server", async () => {
  // Most plugins pass every option on to apiFetch().
  const program = createProgram();
  program
    .command("probe")
    .option("--api-key <name>")
    .option("--base-url <url>")
    .action((_options, command) => apiFetch("/x", command.optsWithGlobals()));
  const own = ["probe", "--api-key", "laptop", "--base-url", "https://node.example"];
  const run = await cli.run(program, own);
  assert.equal(run.requests[0].origin, "https://active.example");
  assert.equal(run.requests[0].authorization, "Bearer active-token");
  const env = { OMNIROUTE_BASE_URL: "https://env.example", OMNIROUTE_API_KEY: "env-key" };
  const set = await cli.run(program, own, { env });
  assert.equal(set.requests[0].origin, "https://env.example");
  assert.equal(set.requests[0].authorization, "Bearer env-key");
});

test("the option is found next to the command however both are written", async () => {
  const nodeUrl = "https://node.example/?a=b";
  for (const args of [
    ["provider-nodes", "add", "--provider", "p", "--base-url", nodeUrl],
    ["--quiet", "nodes", "add", "--provider", "p", "--base-url", nodeUrl],
    ["nodes", "add", "--provider", "p", `--base-url=${nodeUrl}`],
  ]) {
    const { requests, error } = await omniroute(args);
    assert.equal(requests[0]?.origin, "https://active.example", `${args.join(" ")} ${error}`);
    assert.equal((requests[0].body as { baseUrl: string }).baseUrl, nodeUrl);
  }
  // After -- it is text.
  const search = ["--api-key", "typed-key", "memory", "search", "--", "--api-key=laptop"];
  const { requests } = await omniroute(search);
  assert.equal(new URL(requests[0].path, requests[0].origin).searchParams.get("apiKeyId"), null);
  assert.equal(requests[0].authorization, "Bearer typed-key");
});

test("login antigravity sends the credential to the chosen server", async () => {
  // Its action is replaced, because it waits for Google.
  const program: Command = createProgram();
  const [login] = program.commands.find((command) => command.name() === "login")!.commands;
  let chosen = "";
  login.action(() => void (chosen = getBaseUrl()));
  await cli.run(program, ["login", "antigravity", "--context", "prod"]);
  assert.equal(chosen, "https://prod.example");
});

test("nodes add --base-url is the node's address, not the server's", async () => {
  const node = ["nodes", "add", "--provider", "p", "--base-url", "https://node.example"];
  const added = await omniroute([...node, "--context", "prod"]);
  assert.equal(added.requests[0].origin, "https://prod.example");
  assert.equal((added.requests[0].body as { baseUrl: string }).baseUrl, "https://node.example");

  const elsewhere = await omniroute(["--base-url", "https://typed.example", ...node]);
  assert.equal(elsewhere.requests[0].origin, "https://typed.example");
  assert.equal((elsewhere.requests[0].body as { baseUrl: string }).baseUrl, "https://node.example");

  const endpoint = ["--endpoint", "https://endpoint.example"];
  const both = await omniroute(["--base-url", "https://typed.example", ...node, ...endpoint]);
  assert.equal(both.requests[0].origin, "https://typed.example");

  // With --endpoint for the node, --base-url can only be the server.
  const validate = ["nodes", "validate", "--provider", "p", ...endpoint, "--context", "prod"];
  const server = await omniroute([...validate, "--base-url", "https://typed.example"]);
  assert.equal(server.requests[0].origin, "https://typed.example");

  const between = await omniroute(["nodes", "--context", "prod", ...node.slice(1)]);
  assert.equal(between.requests[0]?.origin, "https://prod.example", between.stderr);
  assert.equal((between.requests[0].body as { baseUrl: string }).baseUrl, "https://node.example");

  for (const command of [
    ["nodes", "update", "n1"],
    ["nodes", "validate", "--provider", "p"],
  ]) {
    const { requests } = await omniroute([...command, "--base-url", "https://node.example"]);
    assert.equal(requests[0].origin, "https://active.example", command.join(" "));
  }
});

test("deploy k8s provision --context names a kubeconfig context", async () => {
  const plan = ["deploy", "k8s", "--target", "vps", "provision", "--server", "10.0.0.1"];
  const run = await omniroute([...plan, "--context", "my-cluster"]);
  assert.equal(run.error, "");
  assert.match(run.stdout, /my-cluster/);

  // The context of the server is not the cluster's.
  for (const other of [
    await omniroute(["--context", "prod", ...plan]),
    await omniroute(plan, { env: { OMNIROUTE_CONTEXT: "prod" } }),
  ]) {
    assert.match(other.stdout, /omniroute-vps/);
    assert.doesNotMatch(other.stdout, /\bprod\b/);
  }
});

test("contexts add saves the key that was typed, and only that one", async () => {
  const env = { OMNIROUTE_API_KEY: "env-key" };
  for (const group of [["contexts"], ["config", "contexts"]]) {
    const add = (name: string) => [...group, "add", name, "--url", "https://new.example"];
    cli.saveContexts();
    await omniroute([...add("after"), "--api-key", "sk-typed"], { env });
    await omniroute(["--api-key", "typed-key", ...add("before")], { env });
    await omniroute(add("without"), { env });
    const saved = cli.savedContexts();
    assert.equal(saved.after.apiKey, "sk-typed");
    assert.equal(saved.before.apiKey, "typed-key");
    assert.equal(saved.without.apiKey, null);
  }
});

test("a command with its own --remote receives what was typed", async () => {
  // They resolve the server themselves; before this, the typed options never got there.
  const commands = [
    ["setup-codex", "--dry-run"],
    ["setup-claude", "--dry-run"],
    ["setup-crush", "--dry-run"],
    ["fcc-claude", "--test", "hi"],
    ["launch-codex"],
    ["launch"],
    ["run", "claude"],
  ];
  // These only ask whether the server is up, which needs no credential.
  const probes = ["launch-codex", "launch", "run claude"];
  // These ask /v1/models, which takes no access token.
  const catalogs = ["setup-codex --dry-run", "setup-claude --dry-run"];
  for (const command of commands) {
    const name = command.join(" ");
    const env = { OMNIROUTE_BASE_URL: "https://env.example" };
    const how = { env, respond: down };
    assert.equal(
      await target([...command, "--context", "prod"], how),
      `https://prod.example ${[...probes, ...catalogs].includes(name) ? null : "Bearer prod-token"}`,
      name
    );
    const url = ["--base-url", "https://typed.example", "--api-key", "typed-key"];
    assert.equal(
      await target([...command, ...url], how),
      `https://typed.example ${probes.includes(name) ? null : "Bearer typed-key"}`,
      name
    );
    const remote = await omniroute([...command, "--remote", "https://remote.example", ...url], {
      respond: down,
    });
    assert.deepEqual(
      [...new Set(remote.requests.map((r) => r.origin))],
      ["https://remote.example"],
      name
    );
  }
});

test("launch goes to the context in use or to a named one, even a tunnel on this machine", async () => {
  saveContext("tunnel", TUNNEL);
  for (const command of [
    ["launch"],
    ["launch", "--start"],
    ["launch", "codex", "--dry-run", "--json"],
    ["launch-codex"],
    ["run", "claude"],
  ]) {
    const name = command.join(" ");
    const server = async (typed: string[], env = {}) => {
      const run = await omniroute([...command, ...typed], { env, respond: down });
      return [...new Set(run.requests.map((request) => request.origin))].join();
    };
    assert.equal(await server([]), "https://active.example", name);
    for (const [context, origin] of [
      ["prod", "https://prod.example"],
      ["tunnel", "http://localhost:30128"],
    ]) {
      assert.equal(await server(["--context", context]), origin, name);
      assert.equal(await server([], { OMNIROUTE_CONTEXT: context }), origin, name);
    }
  }
  // --port is a port of this machine, unless a context is typed too.
  for (const command of [
    ["launch", "--start"],
    ["launch", "codex", "--dry-run", "--json"],
  ]) {
    const port = [...command, "--port", "3000"];
    const env = { OMNIROUTE_CONTEXT: "tunnel" };
    const here = await omniroute(port, { env, respond: down });
    assert.equal(here.requests[0].origin, "http://127.0.0.1:3000");
    const prod = await omniroute([...port, "--context", "prod"], { env, respond: down });
    assert.equal(prod.requests[0].origin, "https://prod.example");
  }
});

test("fcc-claude --check-updates asks the chosen server for its version", async () => {
  const check = async (...typed: string[]) => {
    const respond = ({ origin }: { origin: string }) => ({ version: origin, tag_name: "v1" });
    const run = await omniroute(["fcc-claude", "--check-updates", ...typed], { respond });
    return run.stdout.match(/OmniRoute running: (.*)/)?.[1];
  };
  assert.equal(await check("--context", "prod"), "https://prod.example");
  // The answer is kept for an hour, but only for the server that gave it.
  assert.equal(await check("--base-url", "https://typed.example"), "https://typed.example");
  assert.equal(await check("--base-url", "https://typed.example"), "https://typed.example");
});

test("a setup command that asks nothing from the server writes the chosen address", async () => {
  for (const command of ["setup-omp", "setup-qwen", "setup-gemini"]) {
    const args = [command, "--dry-run", "--yes", "--model", "p/m"];
    assert.match(
      (await omniroute([...args, "--context", "prod"])).stdout,
      /https:\/\/prod\.example/
    );
    const typed = await omniroute([...args, "--base-url", "https://typed.example"]);
    assert.match(typed.stdout, /https:\/\/typed\.example/, command);
  }
});

test("setup-codex and setup-claude follow the context in use, and --port on this machine", async () => {
  const respond = () => ({ data: [] });
  for (const command of ["setup-codex", "setup-claude"]) {
    const args = [command, "--dry-run"];
    // /v1/models takes the context's API key and not its access token.
    saveContext("keyed", KEYED, "keyed");
    assert.equal(await target(args, { respond }), "https://keyed.example Bearer keyed-key");
    saveContext("keyed", KEYED);
    assert.equal(await target(args, { respond }), "https://active.example null");
    assert.equal(
      await target(args, { env: { OMNIROUTE_CONTEXT: "keyed" }, respond }),
      "https://keyed.example Bearer keyed-key"
    );
    const { requests } = await omniroute([...args, "--remote", "https://remote.example/v1/"], {
      respond,
    });
    assert.deepEqual(
      requests.map((request) => request.origin + request.path),
      ["https://remote.example/v1/models"],
      command
    );
    const port = [...args, "--port", "3000"];
    assert.equal(await target(port, { respond }), "http://localhost:3000 null");
    assert.equal(
      await target([...port, "--context", "keyed"], { respond }),
      "https://keyed.example Bearer keyed-key"
    );
    // The saved address wins over PORT, as in the other commands.
    cli.saveContexts({ ...CONTEXTS, currentContext: "default" });
    const env = { PORT: "3000" };
    assert.equal(await target(args, { env, respond }), "http://localhost:20128 null");
    saveContext("tunnel", TUNNEL, "tunnel");
    assert.equal(await target(args, { respond }), "http://localhost:30128 null");
  }
});

test("setup-claude looks for the programs of a model only when the server is on this machine", async () => {
  // "zc" is ZCode, a program that the server runs. PATH is empty, so it is not found here.
  const respond = () => ({ data: [{ id: "zc/x", output_modalities: ["text"] }] });
  saveContext("tunnel", TUNNEL);
  for (const [typed, skipped] of [
    [["--context", "tunnel"], "0"],
    [["--remote", TUNNEL.baseUrl], "0"],
    [["--context", "default"], "1"],
    [["--port", "3000"], "1"],
    [["--port", "3000", "--remote", TUNNEL.baseUrl], "0"],
    [["--port", "3000", "--context", "tunnel"], "0"],
  ] as const) {
    const args = ["setup-claude", "--dry-run", ...typed];
    const { stdout } = await omniroute(args, { env: { PATH: "" }, respond });
    assert.equal(stdout.match(/\((\d+) skipped\)/)?.[1], skipped, typed.join(" "));
  }
});

test("open and dashboard show the address of the chosen server", async () => {
  const env = { OMNIROUTE_BASE_URL: "https://env.example" };
  for (const command of [
    ["open", "combos", "--url"],
    ["dashboard", "--url"],
  ]) {
    const name = command.join(" ");
    const prod = await omniroute([...command, "--context", "prod"], { env });
    assert.match(prod.stdout, /^https:\/\/prod\.example/, name);
    const typed = await omniroute([...command, "--base-url", "https://typed.example"], { env });
    assert.match(typed.stdout, /^https:\/\/typed\.example/, name);
  }
});

test("config set points the tool at the chosen server, with a key of that server", async () => {
  saveContext("keyed", KEYED);
  const file = path.join(cli.home, ".config", "opencode", "opencode.json");
  const write = async (command: string[], ...typed: string[]) => {
    fs.rmSync(file, { force: true });
    // The other two win over OMNIROUTE_CONTEXT, so its name does not have to exist.
    const env = {
      OMNIROUTE_BASE_URL: "https://env.example",
      OMNIROUTE_API_KEY: "env-key",
      OMNIROUTE_CONTEXT: "gone",
    };
    const args = [...command, "--yes", "--allow-container-write", ...typed];
    const run = await omniroute(args, { env, respond: () => ({ data: [] }) });
    assert.ok(fs.existsSync(file), `${run.error} ${run.stderr} ${run.stdout}`);
    const { baseURL, apiKey } = JSON.parse(fs.readFileSync(file, "utf8")).provider.omniroute
      .options;
    return [baseURL, apiKey, run.stderr.trim()];
  };
  for (const command of [
    ["config", "set", "opencode"],
    ["config", "opencode"],
  ]) {
    assert.deepEqual(await write(command), [
      "https://env.example/v1",
      "env-key",
      "Server: https://env.example",
    ]);
    // The tool asks /v1, which takes the context's API key and not its access token.
    assert.deepEqual(await write(command, "--context", "keyed"), [
      "https://keyed.example/v1",
      "keyed-key",
      "Server: https://keyed.example",
    ]);
    const typed = ["--base-url", "https://typed.example", "--api-key", "typed-key"];
    assert.deepEqual(await write(command, "--context", "keyed", ...typed), [
      "https://typed.example/v1",
      "typed-key",
      "Server: https://typed.example",
    ]);
    const local = await write(command, "--context", "default");
    assert.deepEqual(local, ["http://localhost:20128/v1", "env-key", ""]);
  }
});

test("setup-codex says when Codex will go on asking another server", async () => {
  const codexHome = path.join(cli.home, ".codex");
  const setup = async (...typed: string[]) => {
    const args = ["setup-codex", "--allow-container-write", ...typed];
    const run = await omniroute(args, { respond: () => ({ data: [{ id: "zai/glm-5.2" }] }) });
    return stripVTControlCharacters(run.stdout).match(/Codex will not ask .*/)?.[0];
  };
  const provider = (baseUrl: string) => `[model_providers.omniroute]\nbase_url = "${baseUrl}"\n`;
  // The first run writes the address into the profile. No run changes it afterwards.
  assert.equal(await setup("--context", "default"), undefined);
  assert.equal(await setup("--base-url", "http://127.0.0.1:20128"), undefined);
  assert.match(
    String(await setup("--base-url", TUNNEL.baseUrl)),
    /will not ask http:\/\/localhost:30128\./
  );
  const profile = path.join(codexHome, "zai-glm-5-2.config.toml");
  assert.match(fs.readFileSync(profile, "utf8"), /base_url = "http:\/\/localhost:20128\/v1"/);
  assert.equal(
    await setup(),
    `Codex will not ask https://active.example. This command does not change the base_url that these files already have: ${profile}`
  );
  fs.rmSync(codexHome, { recursive: true });

  fs.mkdirSync(codexHome);
  const config = path.join(codexHome, "config.toml");
  for (const [address, warns] of [
    ["http://localhost:20128/v1", true],
    ["https://ACTIVE.example/v1/", false],
    ["not an address", true],
  ] as const) {
    fs.writeFileSync(config, provider(address));
    assert.equal((await setup())?.endsWith(`: ${config}`) ?? false, warns, address);
  }
  fs.rmSync(codexHome, { recursive: true });
});

test("files upload sends the file, and batches submit uploads it the same way", async () => {
  const jsonl = path.join(cli.home, "requests.jsonl");
  fs.writeFileSync(jsonl, '{"custom_id":"1"}\n');
  for (const command of [
    ["files", "upload", jsonl, "--purpose", "batch"],
    ["batches", "submit", "--jsonl", jsonl],
  ]) {
    const run = await omniroute([...command, "--context", "prod"], {
      respond: () => ({ id: "f1" }),
    });
    const [upload] = run.requests;
    assert.equal(
      `${upload.method} ${upload.origin}${upload.path}`,
      "POST https://prod.example/v1/files"
    );
    assert.match(String(upload.contentType), /^multipart\/form-data; boundary=/);
    assert.match(String(upload.body), /filename="requests\.jsonl"/);
    assert.match(String(upload.body), /\{"custom_id":"1"\}/);
  }

  // /v1/files takes the context's API key and not its access token.
  saveContext("keyed", KEYED);
  for (const command of [
    ["files", "upload", jsonl, "--purpose", "batch"],
    ["files", "content", "f1"],
  ]) {
    assert.equal(
      await target([...command, "--context", "keyed"]),
      "https://keyed.example Bearer keyed-key"
    );
    assert.equal(await target([...command, "--context", "prod"]), "https://prod.example null");
  }
});

test("streams and file transfers are sent once, without a time limit", async () => {
  const file = path.join(cli.home, "body.json");
  fs.writeFileSync(file, "{}");
  const transfers = [
    { command: ["a2a", "tasks", "stream", "t1"], path: "/api/a2a/tasks/t1?stream=true" },
    { command: ["files", "upload", file, "--purpose", "batch"], path: "/v1/files" },
    { command: ["files", "content", "f1"], path: "/v1/files/f1/content" },
    { command: ["batches", "output", "b1"], path: "/v1/files/f1/content" },
    { command: ["batches", "errors", "b1"], path: "/v1/files/f1/content" },
    {
      command: ["translator", "stream", "--from", "openai", "--to", "gemini", "--file", file],
      path: "/api/translator/transform-stream",
    },
  ];
  const batch = { status: "completed", output_file_id: "f1", error_file_id: "f1" };
  for (const { command, path } of transfers) {
    const respond = (request: { path: string }) => (request.path === path ? down() : batch);
    const { requests } = await omniroute(command, { respond });
    const sent = requests.filter((request) => request.path === path);
    assert.deepEqual(
      sent.map((request) => request.limited),
      [false],
      command.join(" ")
    );
  }
  assert.equal((await omniroute(["nodes", "list"])).requests[0].limited, true);
});

test("the terminal screens open on the chosen server, signed in", async () => {
  const opened: { baseUrl?: string; apiKey?: string }[] = [];
  Object.assign(globalThis, { openScreen: (options: object) => void opened.push(options) });
  const screens = registerHooks({
    load(url, context, nextLoad) {
      if (!url.includes("/bin/cli/tui/")) return nextLoad(url, context);
      const names = [
        "runRepl",
        "startInteractiveTui",
        "startEvalWatchTui",
        "startProvidersTestTui",
      ];
      const source = names
        .map((name) => `export const ${name} = globalThis.openScreen;`)
        .join("\n");
      return { format: "module", source, shortCircuit: true };
    },
  });
  const isTTY = process.stdout.isTTY;
  process.stdout.isTTY = true;
  saveContext("keyed", KEYED);
  try {
    for (const command of [
      ["repl"],
      ["dashboard", "--tui"],
      ["eval", "run", "suite", "--watch"],
      ["test", "--all-providers"],
    ]) {
      const name = command.join(" ");
      const env = { OMNIROUTE_BASE_URL: "https://env.example", OMNIROUTE_API_KEY: "env-key" };
      const respond = () => ({
        id: "x",
        connections: [{ id: "c", provider: "p", authType: "apikey" }],
      });
      const url = ["--base-url", "https://typed.example", "--api-key", "typed-key"];
      for (const [typed, baseUrl, apiKey] of [
        // The REPL asks /v1, which does not take the access token.
        [
          ["--context", "keyed"],
          "https://keyed.example",
          name === "repl" ? "keyed-key" : "keyed-token",
        ],
        [url, "https://typed.example", "typed-key"],
        [[], "https://env.example", "env-key"],
      ] as const) {
        const run = await omniroute([...command, ...typed], { env, respond });
        const screen = opened.pop();
        assert.ok(screen, `${name}: ${run.error} ${run.stderr}`);
        assert.deepEqual([screen.baseUrl, screen.apiKey], [baseUrl, apiKey], name);
        // Before the screen, whose drawing the lines would break.
        const waiting = name.startsWith("eval run") ? `${text("eval.run.waiting")}\n` : "";
        const changes = ["eval run suite --watch", "test --all-providers"].includes(name);
        assert.equal(run.stderr, changes ? `${waiting}Server: ${baseUrl}\n` : "", name);
      }
    }
    for (const [typed, baseUrl, apiKey] of [
      [[], "http://localhost:3000", null],
      [["--api-key", "typed-key"], "http://localhost:3000", "typed-key"],
      [["--context", "prod"], "https://prod.example", "prod-token"],
    ] as const) {
      await omniroute(["dashboard", "--tui", "--port", "3000", ...typed]);
      const screen = opened.pop();
      assert.deepEqual([screen?.baseUrl, screen?.apiKey], [baseUrl, apiKey], typed.join(" "));
    }
  } finally {
    process.stdout.isTTY = isTTY;
    screens.deregister();
  }
});

test("the REPL sends /v1 the API key of the context, not its access token", async (t) => {
  saveContext("keyed", KEYED, "keyed");
  await omniroute(["nodes", "list"]); // Forgets what another test typed.
  // The test above leaves a stand-in under the plain name.
  const { runRepl } = await import("../../bin/cli/tui/Repl.jsx?screen");
  const ignore = () => {};
  const keyboard = { isTTY: true, setRawMode: ignore, ref: ignore, unref: ignore };
  const stdin = Object.assign(new PassThrough(), keyboard);
  const stdout = Object.assign(new PassThrough().resume(), { columns: 80, rows: 30 });
  const real = { stdin: process.stdin, stdout: process.stdout };
  const use = (streams: object) => {
    for (const [name, value] of Object.entries(streams)) {
      Object.defineProperty(process, name, { value, configurable: true });
    }
  };
  t.after(() => use(real));
  use({ stdin, stdout });
  const sent = Promise.withResolvers<string | null>();
  // Replaced after the import: ink loads its layout engine through fetch.
  t.mock.method(globalThis, "fetch", async (input: string, init: RequestInit) => {
    sent.resolve(new Request(input, init).headers.get("authorization"));
    return Response.json({ choices: [] });
  });
  const closed = runRepl({ baseUrl: KEYED.baseUrl, apiKey: null });
  const type = async (text: string) => {
    for (const key of [text, "\r"]) {
      await sleep(100);
      stdin.write(key);
    }
  };
  await type("hi");
  assert.equal(await sent.promise, "Bearer keyed-key");
  await type("/exit");
  await closed;
});
