import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const model = "claude-opus-4-6";
const roles = ["planner", "executor", "reviewer"];
const modelAlias = (role) => `combo/cc-${role}`;
const effort = (role) => (role === "executor" ? "medium" : "high");
const setupPath = fileURLToPath(new URL("../setup/configure-native.ts", import.meta.url));

function sendResponse(response, body, content) {
  const stopReason = content[0].type === "tool_use" ? "tool_use" : "end_turn";
  const usage = {
    input_tokens: 4,
    output_tokens: 1,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
  };
  const message = {
    id: "msg_native_fixture",
    type: "message",
    role: "assistant",
    model: body.model,
    content: [],
    stop_reason: null,
    stop_sequence: null,
    usage,
  };
  if (!body.stream) {
    response.setHeader("content-type", "application/json");
    response.end(JSON.stringify({ ...message, content, stop_reason: stopReason }));
    return;
  }

  response.setHeader("content-type", "text/event-stream");
  const emit = (type, fields = {}) =>
    response.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...fields })}\n\n`);
  emit("message_start", { message });
  for (const [index, block] of content.entries()) {
    const tool = block.type === "tool_use";
    emit("content_block_start", {
      index,
      content_block: tool ? { ...block, input: {} } : { ...block, text: "" },
    });
    emit("content_block_delta", {
      index,
      delta: tool
        ? { type: "input_json_delta", partial_json: JSON.stringify(block.input) }
        : { type: "text_delta", text: block.text },
    });
    emit("content_block_stop", { index });
  }
  emit("message_delta", {
    delta: { stop_reason: stopReason, stop_sequence: null },
    usage: { output_tokens: 1 },
  });
  emit("message_stop");
  response.end();
}

function toolUse(name, input, index = 0) {
  return { type: "tool_use", id: `toolu_fixture_${index}`, name, input };
}

function nativeReply(_body, _request, first) {
  return first
    ? roles.slice(1).map((role, index) =>
        toolUse(
          "Agent",
          {
            description: "Read a local test fixture",
            prompt: "Return Ready for this local fixture. Do not edit files.",
            subagent_type: `omni-${role}`,
          },
          index
        )
      )
    : [{ type: "text", text: "Ready." }];
}

function workflowFixture() {
  let reviews = 0;
  let workers = 0;
  const finished = Promise.withResolvers();
  async function respond(body, request, first) {
    if (first)
      return [
        toolUse("Workflow", {
          name: "native-orchestrator",
          args: "Inspect the two local fixture files.",
        }),
      ];
    if (request.requestClass !== "workflow") {
      let timer;
      try {
        const deadline = new Promise((_, reject) => {
          timer = setTimeout(
            () => reject(new Error("The local workflow did not reach bounded review.")),
            8_000
          );
        });
        await Promise.race([finished.promise, deadline]);
      } finally {
        clearTimeout(timer);
      }
      return [{ type: "text", text: "Ready." }];
    }

    const role = roles.find((name) => modelAlias(name) === request.model);
    const data =
      role === "planner"
        ? {
            scopes: [
              { task: "Inspect fixture", files: ["fixture.txt"] },
              { task: "Inspect notes", files: ["notes.txt"] },
            ],
          }
        : role === "executor"
          ? {
              worktree: `evidence-${++workers}`,
              changedFiles: [],
              checks: ["Fixture read completed"],
              blockers: [],
            }
          : { verdict: ++reviews === 1 ? "changes-requested" : "pass", findings: [] };
    if (role === "reviewer" && reviews === 2) finished.resolve();
    const structured = body.tools?.find((tool) => tool.name === "StructuredOutput");
    return structured
      ? [toolUse(structured.name, data)]
      : [{ type: "text", text: JSON.stringify(data) }];
  }
  return respond;
}

function gateway(t, respond) {
  const requests = [];
  const server = createServer(async (request, response) => {
    try {
      const endpoint = request.url?.split("?")[0];
      if (endpoint === "/v1/messages/count_tokens") {
        response.setHeader("content-type", "application/json");
        response.end('{"input_tokens":4}');
        return;
      }
      if (endpoint !== "/v1/messages") {
        response.writeHead(404).end();
        return;
      }

      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.byteLength;
        if (size > 2_000_000) {
          response.writeHead(413).end();
          return;
        }
        chunks.push(chunk);
      }
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      const last = {
        model: body.model,
        effort: body.output_config?.effort,
        session: request.headers["x-claude-code-session-id"],
        prompt: request.headers["x-claude-code-prompt-id"],
        agent: request.headers["x-claude-code-agent-id"],
        parent: request.headers["x-claude-code-parent-agent-id"],
        requestClass: request.headers["x-claude-code-request-class"],
        tools: body.tools?.map((tool) => tool.name) ?? [],
      };
      const first = !requests.some((item) => item.model === modelAlias("planner"));
      requests.push(last);
      const content = await respond(body, last, first);
      sendResponse(response, body, content);
    } catch {
      if (!response.headersSent) response.writeHead(400);
      response.end();
    }
  });
  server.listen(0, "127.0.0.1");
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return { server, requests };
}

const fixtureProfile = {
  profile: {
    ownerMode: "native",
    profileId: "local-fixture",
    revision: 1,
    roles: Object.fromEntries(
      roles.map((role) => [
        role,
        {
          primaryStepId: `target-${role}`,
          fallbackStepIds: [],
          reasoningMode: "inherit",
        },
      ])
    ),
    nativeRoleAliases: Object.fromEntries(roles.map((role) => [role, modelAlias(role)])),
  },
  capabilities: {
    roles: Object.fromEntries(
      roles.map((role) => [
        role,
        {
          targets: [
            {
              stepId: `target-${role}`,
              route: modelAlias(role),
              resolvedModelId: model,
              efforts: ["medium", "high"],
              connectionIds: [`fixture-${role}`],
            },
          ],
        },
      ])
    ),
  },
  nativeSetup: Object.fromEntries(
    roles.map((role) => [role, { effort: effort(role), behavesAs: model }])
  ),
};

async function runFixture(t, runWorkflow = false) {
  assert(
    process.env.CLAUDE_CODE_TEST_BINARY,
    "Set CLAUDE_CODE_TEST_BINARY to an installed Claude Code executable."
  );
  const binary = resolve(process.env.CLAUDE_CODE_TEST_BINARY);
  const root = mkdtempSync(join(tmpdir(), "omniroute-claude-wire-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const workflow = runWorkflow ? workflowFixture() : null;
  const workerBases = [];
  let worktreeHeads;
  const { server, requests } = gateway(t, (body, request, first) => {
    if (request.requestClass === "workflow" && request.model === modelAlias("executor")) {
      workerBases.push(worktreeHeads());
    }
    return (workflow ?? nativeReply)(body, request, first);
  });
  await once(server, "listening");
  const location = `http://127.0.0.1:${server.address().port}`;
  const config = join(root, "claude");
  mkdirSync(config);
  const env = {
    PATH: process.env.PATH,
    TMPDIR: root,
    TEMP: root,
    TMP: root,
    CLAUDE_CONFIG_DIR: config,
    ANTHROPIC_AUTH_TOKEN: "synthetic-native-fixture",
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
    DISABLE_TELEMETRY: "1",
    HTTP_PROXY: "http://127.0.0.1:9",
    HTTPS_PROXY: "http://127.0.0.1:9",
    NO_PROXY: "127.0.0.1",
  };
  const project = join(root, "project");
  const upstream = join(root, "upstream");
  mkdirSync(upstream);
  const run = (command, args, cwd = project) =>
    execFileSync(command, args, { cwd, env, stdio: "pipe", timeout: 5_000 });
  const commit = (cwd, title) =>
    run(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", title],
      cwd
    );
  run("git", ["init", "-q", "-b", "main"], upstream);
  writeFileSync(join(upstream, "fixture.txt"), "Default branch route fixture.\n");
  writeFileSync(join(upstream, "notes.txt"), "Offline notes.\n");
  run("git", ["add", "fixture.txt", "notes.txt"], upstream);
  commit(upstream, "Add fixture");
  run("git", ["clone", "-q", upstream, project], root);
  run("git", ["switch", "-q", "-c", "feature"]);
  writeFileSync(join(project, "fixture.txt"), "Feature branch route fixture.\n");
  run("git", ["add", "fixture.txt"]);
  commit(project, "Update fixture on feature");
  const featureHead = run("git", ["rev-parse", "HEAD"]).toString().trim();
  const defaultHead = run("git", ["rev-parse", "origin/HEAD"]).toString().trim();
  worktreeHeads = () =>
    run("git", ["worktree", "list", "--porcelain", "-z"])
      .toString()
      .split("\0\0")
      .flatMap((record) => {
        const [worktree, ...fields] = record.split("\0");
        if (!worktree.startsWith("worktree ") || resolve(worktree.slice(9)) === project) return [];
        const head = fields.find((field) => field.startsWith("HEAD "));
        return head ? [head.slice(5)] : [];
      });
  const profile = join(root, "capabilities.json");
  const managed = join(root, "local-policy.json");
  writeFileSync(profile, JSON.stringify(fixtureProfile));
  writeFileSync(managed, "{}");
  run(process.execPath, [
    setupPath,
    "install",
    "--project",
    project,
    "--profile",
    profile,
    "--gateway",
    location,
    "--managed",
    managed,
    "--verified-alias-capabilities",
  ]);

  if (runWorkflow) {
    const folder = join(project, ".claude", "workflows");
    mkdirSync(folder);
    copyFileSync(
      new URL("../workflows/native-orchestrator.js", import.meta.url),
      join(folder, "native-orchestrator.js")
    );
  }

  const child = spawn(
    binary,
    [
      "--settings",
      join(project, ".claude", "omniroute-native", "settings.json"),
      "--model",
      modelAlias("planner"),
      "--effort",
      "high",
      "-p",
      runWorkflow
        ? "Run the saved native-orchestrator workflow on the two local fixture files."
        : "Run the local native tool fixture.",
      "--max-turns",
      "5",
      "--allowedTools",
      runWorkflow ? "Workflow" : "Agent",
      "--no-session-persistence",
    ],
    { cwd: project, env, stdio: ["ignore", "ignore", "ignore"] }
  );
  const timer = setTimeout(() => child.kill("SIGKILL"), 20_000);
  try {
    const [code] = await once(child, "close");
    assert.equal(code, 0, "The native loopback run did not complete");
  } finally {
    clearTimeout(timer);
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
  }

  return { requests, config, workerBases, featureHead, defaultHead };
}

test(
  "installed Claude Code routes a main turn and two native subagents with independent wire effort",
  { timeout: 30_000 },
  async (t) => {
    const { requests } = await runFixture(t);
    const observed = roles.map((role) =>
      requests.find((request) => request.model === modelAlias(role))
    );
    assert.deepEqual(
      observed.map((request) => request?.effort),
      roles.map(effort)
    );
    const [main, executor, reviewer] = observed;
    assert.equal(main.requestClass, "main");
    assert.match(main.session, /^[0-9a-f-]{36}$/i);
    assert.match(main.prompt, /^[0-9a-f-]{36}$/i);
    assert.notEqual(executor.agent, reviewer.agent);
    for (const agent of [executor, reviewer]) {
      assert.equal(agent.requestClass, "subagent");
      assert.equal(agent.session, main.session);
      assert.equal(agent.prompt, main.prompt);
      assert.equal(typeof agent.agent, "string");
      assert.equal(agent.parent, undefined);
    }
    assert.deepEqual(new Set(reviewer.tools), new Set(["Read", "Grep", "Glob"]));
  }
);

test(
  "installed Claude Code runs the saved workflow with one bounded correction round",
  { timeout: 30_000 },
  async (t) => {
    const { requests, config, workerBases, featureHead, defaultHead } = await runFixture(t, true);
    assert.notEqual(featureHead, defaultHead);
    assert.equal(workerBases.length, 4);
    for (const bases of workerBases) {
      assert(bases.length > 0, "Each executor request should have an isolated worktree");
      assert.deepEqual(
        new Set(bases),
        new Set([featureHead]),
        "The worker must branch from the feature checkout's HEAD."
      );
    }
    const workflowSends = requests.filter((request) => request.requestClass === "workflow");
    assert.equal(workflowSends.length, 7);
    assert.deepEqual(
      roles.map((role) =>
        workflowSends
          .filter((request) => request.model === modelAlias(role))
          .map((request) => request.effort)
      ),
      [["high"], ["medium", "medium", "medium", "medium"], ["high", "high"]]
    );
    const root = join(config, "projects");
    const records = readdirSync(root, { recursive: true }).filter((file) =>
      /^wf_.*\.json$/.test(basename(file))
    );
    assert.equal(records.length, 1);
    const run = JSON.parse(readFileSync(join(root, records[0]), "utf8"));
    assert.equal(run.workflowName, "native-orchestrator");
    assert.equal(run.status, "completed");
    assert.equal(run.result.status, "reviewed");
    assert.equal(run.result.initialReview.verdict, "changes-requested");
    assert.equal(run.result.review.verdict, "pass");
    assert.equal(run.result.scopes.length, 2);
  }
);
