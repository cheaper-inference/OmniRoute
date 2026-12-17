/**
 * agyCliAcp.ts — the transport that drives a real `agy acp` process.
 *
 * A fake agy drives every case here: it is a Node script that speaks ACP over
 * stdio, so the suite exercises the real spawn, framing, handshake, permission
 * and prompt paths without an agy binary or a signed-in account on the machine.
 * Its behaviour is chosen per test through an environment variable it reads.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  AGENT_NAME,
  AgyTurnError,
  MIN_AGY_VERSION,
  agyTooOld,
  agentDefinition,
  agyProcessCount,
  agyProcessKeys,
  closestEffort,
  compareVersions,
  configModelSelection,
  configSelect,
  ensureShimDir,
  firstTurnParts,
  fitBridgeTools,
  mergePromptParts,
  processKey,
  promptHasImage,
  resetShimDir,
  selectValues,
  systemAppend,
  turnFailure,
  unadvertisedModel,
  userTurnParts,
} from "../../open-sse/services/agyCliAcp.ts";
import { AGENT_ERROR_CORES, CREDITS_CORE } from "../../open-sse/services/agyAgentText.ts";
import {
  antigravityBodyToMessages,
  type AgyMessage,
} from "../../open-sse/services/agyPromptRender.ts";

// ── Pure helpers ───────────────────────────────────────────────────────────

test("compareVersions orders dotted versions and refuses nonsense", () => {
  assert.equal(compareVersions("1.4.12", "1.4.12"), 0);
  assert.equal(compareVersions("1.4.11", "1.4.12"), -1);
  assert.equal(compareVersions("1.5.0", "1.4.12"), 1);
  assert.equal(compareVersions("2.0.0", "1.99.99"), 1);
  assert.equal(compareVersions("v1.4.12", "1.4.12"), null);
  assert.equal(compareVersions("", "1.4.12"), null);
});

test("agyTooOld refuses an old agy but accepts a development build", () => {
  assert.equal(agyTooOld(MIN_AGY_VERSION), null);
  assert.equal(agyTooOld("1.5.0"), null);
  // A dev build is newer than the ceiling it was checked against; refusing it
  // would lock an operator out of their own install.
  assert.equal(agyTooOld("1.5.0-dev"), null);
  assert.match(String(agyTooOld("1.4.11")), /older than 1\.4\.12/);
  assert.equal(agyTooOld(null), null, "no version reported is not a refusal");
  assert.equal(agyTooOld(undefined), null);
});

test("systemAppend is off unless the operator turns it on", () => {
  const saved = process.env.AGY_BRIDGE_SYSTEM_APPEND;
  try {
    delete process.env.AGY_BRIDGE_SYSTEM_APPEND;
    assert.equal(systemAppend(), false, "the 429-safe default is off");
    for (const value of ["1", "true", "on", "yes", "TRUE"]) {
      process.env.AGY_BRIDGE_SYSTEM_APPEND = value;
      assert.equal(systemAppend(), true, `${value} should enable it`);
    }
    for (const value of ["0", "false", "off", "", "nope"]) {
      process.env.AGY_BRIDGE_SYSTEM_APPEND = value;
      assert.equal(systemAppend(), false, `${value} should leave it off`);
    }
  } finally {
    if (saved === undefined) delete process.env.AGY_BRIDGE_SYSTEM_APPEND;
    else process.env.AGY_BRIDGE_SYSTEM_APPEND = saved;
  }
});

test("userTurnParts rewords the Codex identity lines a user turn can carry", () => {
  // cloakUser is scoped to the lines Antigravity refuses in a user turn, which
  // are the Codex ones; a Claude Code line in a user turn is left alone, and
  // that is what the HTTP path does too.
  const parts = userTurnParts([
    { type: "text", text: "You are Codex, an agent based on GPT-5." },
    { type: "text", text: "You are Claude Code, Anthropic's official CLI for Claude." },
  ]);
  assert.doesNotMatch(
    (parts[0] as { text: string }).text,
    /an agent based on GPT-5/,
    "the Codex line is reworded"
  );
  assert.match(
    (parts[1] as { text: string }).text,
    /Claude Code/,
    "a line outside the user-turn list is untouched"
  );
});

test("userTurnParts leaves an image part exactly as it was", () => {
  const image = { type: "image" as const, mimeType: "image/png", data: "AAAA" };
  assert.deepEqual(userTurnParts([image])[0], image, "an image is not text and is not rewritten");
});

test("mergePromptParts joins with a blank line and keeps an empty side", () => {
  const a = [{ type: "text" as const, text: "a" }];
  const b = [{ type: "text" as const, text: "b" }];
  assert.deepEqual(mergePromptParts(a, b), [
    { type: "text", text: "a" },
    { type: "text", text: "\n\n" },
    { type: "text", text: "b" },
  ]);
  assert.deepEqual(mergePromptParts([], b), b);
  assert.deepEqual(mergePromptParts(a, []), a);
});

test("promptHasImage sees an image part", () => {
  assert.equal(promptHasImage([{ type: "text", text: "x" }]), false);
  assert.equal(promptHasImage([{ type: "image", mimeType: "image/png", data: "a" }]), true);
});

test("the first turn carries the system prompt as external instructions", () => {
  const parts = firstTurnParts([{ type: "text", text: "what is this?" }], "You are a helpful bot.");
  assert.equal(parts.length, 2);
  const prefix = (parts[0] as { text: string }).text;
  assert.match(prefix, /^<external_system_instructions>\n/);
  assert.match(prefix, /\n<\/external_system_instructions>$/);
  assert.match(prefix, /You are a helpful bot\./, "the caller's prompt is preserved");
  assert.deepEqual(parts[1], { type: "text", text: "what is this?" });
});

test("the first turn does not carry a system prompt the caller did not send", () => {
  const parts = [{ type: "text" as const, text: "hi" }];
  assert.deepEqual(firstTurnParts(parts, ""), parts);
  assert.deepEqual(firstTurnParts(parts, "   \n "), parts);
});

test("the external instructions are reworded, since they go upstream", () => {
  // A client's identity line is what Antigravity answers 429 to, so the same
  // reworder runs over the wrapper. The rewrite keeps the meaning and drops the
  // phrasing Antigravity matches on, which is what the assertion pins.
  const listed = "You are Claude Code, Anthropic's official CLI for Claude.";
  const reworded = firstTurnParts([{ type: "text", text: "hi" }], listed);
  const wrapper = (reworded[0] as { text: string }).text;
  assert.match(wrapper, /^<external_system_instructions>/);
  assert.doesNotMatch(wrapper, /^You are Claude Code,/m, "the matched phrasing is gone");
  assert.match(wrapper, /Claude Code/, "the client is still identifiable to the model");
  assert.equal(
    (reworded[1] as { text: string }).text,
    "hi",
    "the wrapper is its own part, so the model still sees the turn apart"
  );
});

test("the agent definition offers no tools and inherits nothing", () => {
  const definition = agentDefinition();
  assert.match(definition, /^---\n/);
  assert.match(definition, new RegExp(`name: ${AGENT_NAME}`));
  assert.match(definition, /^tools: \[\]$/m, "agy's own tools are not offered");
  assert.match(definition, /^inheritMcp: false$/m, "the operator's MCP servers stay out");
  assert.match(definition, /^inheritCustomizations: false$/m, "their skills and plugins stay out");
  assert.match(definition, /^mainAgent: true$/m);
  assert.match(definition, /\n---\n/, "the frontmatter is closed");
});

test("fitBridgeTools leaves a small catalog untouched and fits a large one", () => {
  const small = [{ name: "read", description: "read a file", inputSchema: { type: "object" } }];
  assert.deepEqual(fitBridgeTools(small), small);

  const huge = Array.from({ length: 40 }, (_value, index) => ({
    name: `tool_${index}`,
    description: "x".repeat(4000),
    inputSchema: { type: "object", properties: {} },
  }));
  const fitted = fitBridgeTools(huge);
  assert.equal(fitted.length, huge.length, "no tool is dropped, only shortened");
});

// ── Model selection ────────────────────────────────────────────────────────

const configOptions = [
  {
    id: "model",
    type: "select",
    category: "model",
    currentValue: "gemini-3.8-flash",
    options: [
      { value: "gemini-4-argon", name: "Gemini 4 Argon" },
      { value: "gemini-3.8-flash", name: "Gemini 3.8 Flash" },
    ],
  },
  {
    id: "thought_level",
    type: "select",
    category: "thought_level",
    currentValue: "medium",
    options: [{ value: "low" }, { value: "medium" }, { value: "high" }],
  },
];

test("selectValues flattens a grouped option list", () => {
  assert.deepEqual(selectValues([{ value: "a" }, { options: [{ value: "b" }, { value: "c" }] }]), [
    { value: "a", name: undefined },
    { value: "b", name: undefined },
    { value: "c", name: undefined },
  ]);
  assert.deepEqual(selectValues(undefined), []);
  assert.deepEqual(selectValues([{ nothing: true }, 5, null]), []);
});

test("configSelect finds an option by category, then by id", () => {
  assert.equal(configSelect(configOptions, "model")?.id, "model");
  assert.equal(configSelect([{ id: "model", type: "select" }], "model")?.id, "model");
  assert.equal(configSelect(configOptions, "nope"), null);
  assert.equal(configSelect("not an array", "model"), null);
});

test("a model with an effort suffix is split into the value and the level", () => {
  const selection = configModelSelection(configOptions, "gemini-3.8-flash-high");
  assert.equal(selection?.value, "gemini-3.8-flash");
  assert.equal(selection?.effort, "high");
});

test("a plain model value takes the effort the caller asked for", () => {
  const selection = configModelSelection(configOptions, "gemini-3.8-flash", { effort: "low" });
  assert.equal(selection?.value, "gemini-3.8-flash");
  assert.equal(selection?.effort, "low");
});

test("the longest matching prefix wins, so a model name with a dash is not truncated", () => {
  const options = [
    {
      id: "model",
      type: "select",
      category: "model",
      options: [{ value: "gemini-4" }, { value: "gemini-4-argon" }],
    },
  ];
  assert.equal(configModelSelection(options, "gemini-4-argon-high")?.value, "gemini-4-argon");
});

test("an unadvertised model selects nothing, so the caller's choice is not faked", () => {
  assert.equal(configModelSelection(configOptions, "gpt-9"), null);
  assert.equal(configModelSelection([], "gemini-3.8-flash"), null);
});

test("a missing family is reported with the offered models", () => {
  const offered = unadvertisedModel(configOptions, "gemini-4-neon-high");
  assert.deepEqual(offered, ["gemini-4-argon", "gemini-3.8-flash"]);
  // A bare id is that family's entry: the advertised base stands in for it.
  assert.deepEqual(unadvertisedModel(configOptions, "gemini-4-neon"), [
    "gemini-4-argon",
    "gemini-3.8-flash",
  ]);
});

test("an advertised family is not reported, bare or suffixed", () => {
  assert.equal(unadvertisedModel(configOptions, "gemini-3.8-flash-high"), null);
  assert.equal(unadvertisedModel(configOptions, "gemini-4-argon"), null);
  assert.equal(unadvertisedModel([], "gpt-9"), null, "no model config cannot judge");
});

test("closestEffort picks the nearest advertised level", () => {
  assert.equal(closestEffort("max", ["low", "medium", "high"]), "high");
  assert.equal(closestEffort("minimal", ["low", "high"]), "low");
  assert.equal(closestEffort("medium", ["low", "medium", "high"]), "medium");
  assert.equal(closestEffort("high", []), "high", "nothing advertised keeps the request");
});

// ── Turning agy's words into an HTTP status ────────────────────────────────

test("a low credit balance is a 402, which is not retryable", () => {
  const error = turnFailure("Your AI credits balance is too low", CREDITS_CORE, "");
  assert.equal(error.status, 402);
  assert.match(error.message, /credits balance is too low/);
});

test("the quota banner is a 429", () => {
  const error = turnFailure("", AGENT_ERROR_CORES[3], "");
  assert.equal(error.status, 429);
  assert.match(error.message, /quota or rate limit/);
});

test("a refused system prompt is a 400 and says so, because waiting will not help", () => {
  const instructions = "You are Claude Code, Anthropic's official CLI for Claude.";
  const error = turnFailure(
    "code 429: Resource has been exhausted (e.g. check quota).",
    "",
    instructions
  );
  assert.equal(error.status, 400);
  assert.match(error.message, /answered 429 to this system prompt/);
  assert.ok(error.message.length > 0);
});

test("the same 429 with a clean system prompt is a 429, since it may be a real quota", () => {
  const error = turnFailure(
    "code 429: Resource has been exhausted (e.g. check quota).",
    "",
    "You are a helpful assistant."
  );
  assert.equal(error.status, 429);
  assert.match(error.message, /whatever quota is left/, "it says the ambiguity is known");
});

test("anything else agy stopped on is a 500 with agy's own words", () => {
  const error = turnFailure("agent execution terminated", AGENT_ERROR_CORES[0], "");
  assert.equal(error.status, 500);
  assert.match(error.message, /agent execution terminated/);
});

test("AgyTurnError carries the status and the no-retry flag", () => {
  const error = new AgyTurnError("boom", 409, true);
  assert.equal(error.status, 409);
  assert.equal(error.noRetry, true);
  assert.equal(error.name, "AgyTurnError");
  assert.equal(error instanceof Error, true);
});

// ── The shim on PATH ───────────────────────────────────────────────────────

test("the shim is an `nc` that runs the bridge's stdio server", async () => {
  resetShimDir();
  const dir = await ensureShimDir();
  try {
    const name = process.platform === "win32" ? "nc.cmd" : "nc";
    const file = path.join(dir, name);
    const content = fs.readFileSync(file, "utf8");
    assert.match(content, /agy-mcp-server\.mjs/, "it runs the stdio shim");
    assert.match(content, new RegExp(process.execPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    if (process.platform !== "win32") {
      const mode = fs.statSync(file).mode & 0o777;
      assert.equal(mode, 0o700, "agy runs it, and nobody else needs to");
    }
  } finally {
    resetShimDir();
  }
});

test("the shim directory is created once and reused", async () => {
  resetShimDir();
  try {
    const first = await ensureShimDir();
    const second = await ensureShimDir();
    assert.equal(first, second);
  } finally {
    resetShimDir();
  }
});

test("resetShimDir removes the directory it created", async () => {
  resetShimDir();
  const dir = await ensureShimDir();
  assert.equal(fs.existsSync(dir), true);
  resetShimDir();
  assert.equal(fs.existsSync(dir), false);
});

// ── The pool key ───────────────────────────────────────────────────────────

test("the pool key separates connections, conversations, binaries and models", () => {
  const base = { connectionId: "c1", conversationId: "v1", agyPath: "/usr/bin/agy" };
  const key = processKey(base);
  assert.equal(key.length, 64, "a sha256 hex digest, never a path");
  assert.equal(processKey(base), key, "it is stable");

  assert.notEqual(processKey({ ...base, connectionId: "c2" }), key);
  assert.notEqual(processKey({ ...base, conversationId: "v2" }), key);
  assert.notEqual(processKey({ ...base, agyPath: "/opt/agy" }), key);
  assert.notEqual(processKey({ ...base, model: "gemini-4-argon" }), key);
});

test("the pool key does not leak the identifiers it was given", () => {
  const key = processKey({
    connectionId: "secret-connection",
    conversationId: "secret-conversation",
    agyPath: "/usr/bin/agy",
  });
  assert.doesNotMatch(key, /secret/);
});

import { installFakeAgy, withTransport } from "./agy-acp-fake.ts";

test("the session is created on the first prompt, not at start-up", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run();
    const methods = log()
      .filter((entry) => entry.event === "request")
      .map((entry) => entry.method);
    assert.deepEqual(methods, ["initialize", "session/new", "session/prompt"]);
    assert.equal(
      log().filter((entry) => entry.event === "session-new").length,
      1,
      "one session serves the process"
    );
  });
});

test("terminal usage keeps numeric fields and does not invent missing ones", async () => {
  await withTransport("usage", async ({ run }) => {
    const conversationId = "usage";
    const counted = await run({ conversationId });
    assert.equal(counted.stopReason, "max_tokens");
    assert.deepEqual(counted.usage, {
      inputTokens: 7,
      outputTokens: 0,
      thoughtTokens: 3,
      totalTokens: 10,
    });
    assert.ok(!Object.hasOwn(await run({ conversationId }), "usage"));
  });
});

test("explicit effort and output limits update the retained session before the prompt", async () => {
  await withTransport("turn-config", async ({ run, log }) => {
    const request = { conversationId: "turn-config", model: "gemini-3.8-flash" };
    await run(request);
    await run({ ...request, effort: "high", maxOutputTokens: 16 });
    const entries = log().filter(
      (entry) =>
        entry.event === "prompt-parts" || (entry.event === "config" && entry.id !== "model")
    );
    assert.deepEqual(
      entries.map((entry) => (entry.event === "config" ? [entry.id, entry.value] : "prompt")),
      ["prompt", ["thought_level", "high"], ["max_output_tokens", "16"], "prompt"]
    );
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
    assert.doesNotMatch(promptsSent(log())[1], /Output limit/);
  });
});

test("omitting an override restores each model's advertised output default", async () => {
  await withTransport("turn-config", async ({ run, log }) => {
    const request = { conversationId: "output-default", model: "gemini-3.8-flash" };
    await run({ ...request, maxOutputTokens: 16 });
    const otherModel = { ...request, model: "gemini-4-argon" };
    await run({ ...otherModel, maxOutputTokens: 16 });
    await run(otherModel);
    await run(request);
    const events = log().flatMap((entry) =>
      entry.event === "prompt-parts"
        ? ["prompt"]
        : entry.event === "config" && entry.id === "max_output_tokens"
          ? [String(entry.value)]
          : []
    );
    assert.deepEqual(events, ["16", "prompt", "16", "prompt", "1024", "prompt", "512", "prompt"]);
    assert.ok(promptsSent(log()).every((prompt) => !prompt.includes("Output limit")));
  });
});

test("output limits become per-turn directives when no output control is advertised", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const conversationId = "output-directive";
    await run({ conversationId, directive: "Reply in JSON.", maxOutputTokens: 16 });
    await run({ conversationId, maxOutputTokens: 512 });
    await run({ conversationId });
    await run({ conversationId, model: "gemini-4-argon" });
    assert.deepEqual(promptsSent(log()), [
      "hi\n\nReply in JSON.\n[Output limit: keep the reply under about 16 tokens.]",
      "hi\n\n[Output limit: keep the reply under about 512 tokens.]",
      "hi",
      "hi",
    ]);
  });
});

test("a prompt round-trips through a spawned agy", async () => {
  await withTransport("happy", async ({ run }) => {
    const result = await run();
    assert.equal(result.text, "hello");
    assert.equal(result.stopReason, "end_turn");
    assert.equal(result.sessionId, "session-1");
  });
});

test("agy is started for the acp subcommand, as the bridge agent, with its own control port", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run();
    const argv = log().find((entry) => entry.event === "argv")?.argv as string[];
    assert.equal(argv[0], "acp");
    assert.deepEqual(argv.slice(1, 3), ["--agent", AGENT_NAME]);
    const portAt = argv.indexOf("--ide-mcp-port");
    assert.ok(portAt > 0, "agy dials the bridge through --ide-mcp-port");
    assert.match(String(argv[portAt + 1]), /^\d+$/);

    const env = log().find((entry) => entry.event === "env");
    assert.equal(env?.control, "set", "the shim needs the control port");
    assert.equal(env?.token, "set", "and the per-process token");
    assert.equal(env?.pathHasShim, true, "the nc shim comes first on PATH");
  });
});

test("the agent definition is written where agy looks for it", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run();
    const cwd = String(log().find((entry) => entry.event === "cwd")?.cwd || "");
    const agentFile = path.join(cwd, ".agents", "agents", AGENT_NAME, "agent.md");
    assert.equal(fs.existsSync(agentFile), true, `no agent.md under ${cwd}`);
    assert.match(fs.readFileSync(agentFile, "utf8"), /^tools: \[\]$/m);
  });
});

test("agy's own version is checked before the session starts", async () => {
  await withTransport("too-old", async ({ run }) => {
    await assert.rejects(run(), /older than 1\.4\.12/);
  });
});

test("an agy that reports no version is driven, not refused", async () => {
  await withTransport("no-version", async ({ run }) => {
    const result = await run();
    assert.equal(result.text, "hello");
  });
});

test("a session with no sessionId is a failure, not a silent empty turn", async () => {
  await withTransport("no-session", async ({ run }) => {
    await assert.rejects(run(), /session\/new returned no sessionId/);
  });
});

test("the caller's system prompt rides the first user turn by default", async () => {
  await withTransport("echo", async ({ run, log }) => {
    await run({ instructions: "You are a helpful assistant." });
    const sessionNew = log().find((entry) => entry.event === "session-new");
    assert.equal(sessionNew?.meta, null, "nothing is asked of the session by default");
    const prompt = log().find((entry) => entry.event === "prompt-parts");
    const parts = (prompt?.parts as Array<{ text: string }>) || [];
    assert.equal(parts.length, 2);
    assert.match(parts[0].text, /^<external_system_instructions>/);
    assert.match(parts[0].text, /You are a helpful assistant\./);
    assert.equal(parts[1].text, "hi");
  });
});

test("the wrapper is not repeated on a second turn of the same session", async () => {
  await withTransport("echo", async ({ run, log }) => {
    await run({ instructions: "You are a helpful assistant.", sessionId: "session-1" });
    const prompts = log().filter((entry) => entry.event === "prompt-parts");
    assert.equal(prompts.length, 1);
    const parts = (prompts[0].parts as Array<{ text: string }>) || [];
    // A resumed session already has its instructions; only the turn goes.
    assert.equal(parts.length, 1, "the instructions are not resent");
    assert.equal(parts[0].text, "hi");
  });
});

test("the session is asked to carry the system prompt only when the operator opts in", async () => {
  const saved = process.env.AGY_BRIDGE_SYSTEM_APPEND;
  process.env.AGY_BRIDGE_SYSTEM_APPEND = "1";
  try {
    await withTransport("echo", async ({ run, log }) => {
      await run({ instructions: "You are a helpful assistant." });
      const sessionNew = log().find((entry) => entry.event === "session-new");
      assert.deepEqual(
        sessionNew?.meta,
        { antigravity: { systemPrompt: { append: "You are a helpful assistant." } } },
        "agy is told to append it to its own instructions"
      );
      const prompt = log().find((entry) => entry.event === "prompt-parts");
      const parts = (prompt?.parts as Array<{ type: string }>) || [];
      assert.equal(parts.length, 1, "the system prompt is not repeated in the user turn");
    });
  } finally {
    if (saved === undefined) delete process.env.AGY_BRIDGE_SYSTEM_APPEND;
    else process.env.AGY_BRIDGE_SYSTEM_APPEND = saved;
  }
});

test("an agy that does not advertise appending gets the wrapper instead, even when opted in", async () => {
  const saved = process.env.AGY_BRIDGE_SYSTEM_APPEND;
  process.env.AGY_BRIDGE_SYSTEM_APPEND = "1";
  try {
    await withTransport("no-version", async ({ run, log }) => {
      await run({ instructions: "You are a helpful assistant." });
      const sessionNew = log().find((entry) => entry.event === "session-new");
      assert.equal(sessionNew?.meta, null, "no capability, no _meta");
      const prompt = log().find((entry) => entry.event === "prompt-parts");
      const parts = (prompt?.parts as Array<{ text: string }>) || [];
      assert.equal(parts.length, 2);
      assert.match(parts[0].text, /^<external_system_instructions>/);
    });
  } finally {
    if (saved === undefined) delete process.env.AGY_BRIDGE_SYSTEM_APPEND;
    else process.env.AGY_BRIDGE_SYSTEM_APPEND = saved;
  }
});

test("agy's failure banner becomes a 402 for a spent credit balance", async () => {
  await withTransport("banner-credits", async ({ run }) => {
    await assert.rejects(run(), (error: unknown) => {
      assert.equal(error instanceof AgyTurnError, true);
      assert.equal((error as AgyTurnError).status, 402);
      assert.match((error as AgyTurnError).message, /credits balance is too low/);
      return true;
    });
  });
});

test("agy's quota banner becomes a 429", async () => {
  await withTransport("banner-quota", async ({ run }) => {
    await assert.rejects(run(), (error: unknown) => {
      assert.equal((error as AgyTurnError).status, 429);
      return true;
    });
  });
});

test("agy's retry banners never reach the caller, and the turn goes on", async () => {
  await withTransport("retry-banner", async ({ run }) => {
    const result = await run();
    assert.equal(result.text, "ab");
  });
});

test("a client tool permission is allowed once when it names a declared tool", async () => {
  const tools = [{ name: "read_file", description: "read", inputSchema: { type: "object" } }];
  await withTransport("permission-tool", async ({ run, log }) => {
    const result = await run({
      tools,
      onToolCall: () => ({ content: [{ type: "text", text: "ok" }] }),
    });
    assert.equal(result.text, "read_file ran");
    const permission = log().find((entry) => entry.event === "permission");
    assert.deepEqual(permission?.outcome, {
      outcome: { outcome: "selected", optionId: "allow" },
    });
  });
});

test("a tool the caller never declared is refused, so agy cannot act on its own", async () => {
  const tools = [{ name: "read_file", description: "read", inputSchema: { type: "object" } }];
  await withTransport("permission-other", async ({ run, log }) => {
    await run({ tools });
    const permission = log().find((entry) => entry.event === "permission");
    assert.deepEqual(permission?.outcome, {
      outcome: { outcome: "selected", optionId: "reject" },
    });
  });
});

test("a declared tool is still refused when the caller passed no tools at all", async () => {
  await withTransport("permission-tool", async ({ run, log }) => {
    await run({ tools: [] });
    const permission = log().find((entry) => entry.event === "permission");
    assert.deepEqual(permission?.outcome, {
      outcome: { outcome: "selected", optionId: "reject" },
    });
  });
});

test("a tool declared on a later request of the conversation is allowed once", async () => {
  const tools = [{ name: "read_file", description: "read", inputSchema: { type: "object" } }];
  await withTransport("permission-tool", async ({ run, log }) => {
    await run({ conversationId: "conv-grow", tools: [] });
    await run({ conversationId: "conv-grow", tools });
    const outcomes = log()
      .filter((entry) => entry.event === "permission")
      .map((entry) => entry.outcome);
    assert.deepEqual(outcomes, [
      { outcome: { outcome: "selected", optionId: "reject" } },
      { outcome: { outcome: "selected", optionId: "allow" } },
    ]);
  });
});

test("thinking chunks are reported apart from the reply text", async () => {
  await withTransport("thinking", async ({ run }) => {
    const thinking: string[] = [];
    const result = await run({ onThinking: (chunk) => thinking.push(chunk) });
    assert.deepEqual(thinking, ["considering"]);
    assert.equal(result.thinking, "considering");
    assert.equal(result.text, "answer");
  });
});

test("text is streamed as it arrives, not only at the end", async () => {
  await withTransport("echo", async ({ run }) => {
    const chunks: string[] = [];
    await run({
      onText: (chunk) => chunks.push(chunk),
      parts: [{ type: "text", text: "streamed" }],
    });
    assert.deepEqual(chunks, ["echo:streamed"]);
  });
});

/** Wait until the fake agy has logged a request for `method`. */
async function waitForRequest(
  log: () => Array<Record<string, unknown>>,
  method: string,
  count = 1
): Promise<void> {
  const requestCount = () =>
    log().filter((entry) => entry.event === "request" && entry.method === method).length;
  const deadline = Date.now() + 20_000;
  while (requestCount() < count && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.ok(requestCount() >= count, `expected ${count} ${method} requests`);
}

function setTestEnv(t: TestContext, key: string, value: string): void {
  const saved = process.env[key];
  t.after(() => {
    if (saved === undefined) delete process.env[key];
    else process.env[key] = saved;
  });
  process.env[key] = value;
}

test("an aborted handoff never publishes the pending client action", async () => {
  const { Socket } = await import("node:net");
  const { AgyAcpProcess } = await import("../../open-sse/services/agyCliAcp.ts");
  await withTransport("slow", async ({ fake, log }) => {
    const tools = [{ name: "list" }];
    const worker = new AgyAcpProcess(
      "cancel-batch",
      {
        agyPath: fake.path,
        workDir: path.dirname(fake.path),
        tools,
      },
      () => {}
    );
    const controller = new AbortController();
    const socket = new Socket();
    try {
      const pending = worker.prompt({
        parts: [{ type: "text", text: "list" }],
        tools,
        signal: controller.signal,
      });
      await waitForRequest(log, "session/prompt");
      worker.acceptMcpCall({ name: "list", arguments: {} }, socket);
      controller.abort();
      const cancelled = await pending;
      assert.equal(cancelled.stopReason, "cancelled");
      assert.deepEqual(cancelled.toolCalls, []);
      assert.equal(socket.destroyed, true);
    } finally {
      socket.destroy();
      worker.dispose("end of cancellation test");
    }
  });
});

test("a timed-out turn cannot leak late text into the next prompt", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_TURN_TIMEOUT_MS", "120");
  await withTransport("late", async ({ run, log }) => {
    const conversationId = "late";
    await assert.rejects(
      run({ conversationId, parts: [{ type: "text", text: "A" }] }),
      /session\/prompt timed out/
    );
    process.env.AGY_BRIDGE_TURN_TIMEOUT_MS = "600";
    const second = await run({ conversationId, parts: [{ type: "text", text: "B" }] });
    assert.equal(second.text, "B");
    assert.ok(log().some((entry) => entry.method === "session/cancel"));
    const [first, next, ...extra] = log().filter((entry) => entry.event === "prompt-parts");
    assert.notEqual(first.pid, next.pid);
    assert.equal(extra.length, 0);
  });
});

test("a cancelled turn and its successor each run once on the same worker", async () => {
  await withTransport("slow-turn", async ({ run, log }) => {
    const conversationId = "cancelled";
    const controller = new AbortController();
    const pending = run({
      conversationId,
      signal: controller.signal,
      parts: [{ type: "text", text: "A" }],
    });
    await waitForRequest(log, "session/prompt");
    controller.abort();
    const cancelled = await pending;
    assert.equal(cancelled.stopReason, "cancelled");
    assert.equal(cancelled.text, "");
    assert.equal((await run({ conversationId, parts: [{ type: "text", text: "B" }] })).text, "B");
    assert.ok(log().some((entry) => entry.method === "session/cancel"));
    assert.deepEqual(promptsSent(log()), ["A", "B"]);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
  });
});

test("overlapping cold starts do not spawn past the pool limit", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_MAX_PROCS", "1");
  await withTransport("happy", async ({ run, log }) => {
    const first = run({ conversationId: "first" });
    const second = run({ conversationId: "second" });
    const [result, rejected] = await Promise.allSettled([first, second]);
    assert.equal(result.status, "fulfilled");
    assert.equal(rejected.status, "rejected");
    assert.equal(rejected.reason instanceof AgyTurnError && rejected.reason.status, 503);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
  });
});

test("pool pressure evicts an idle child and rejects when all 16 workers are busy", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_MAX_PROCS", "16");
  await withTransport("pool", async ({ run, log, fake }) => {
    const ids = Array.from({ length: 16 }, (_, index) => `pool-${index}`);
    await Promise.all(ids.map((conversationId) => run({ conversationId })));
    const release = `${fake.log}.release`;
    const slow = (conversationId: string) =>
      run({ conversationId, parts: [{ type: "text", text: "SLOW" }] });
    const key = (conversationId: string) =>
      processKey({ connectionId: "conn-test", conversationId, agyPath: fake.path });

    const [first] = await Promise.all([
      slow(ids[0]),
      (async () => {
        try {
          await waitForRequest(log, "session/prompt", 17);
          assert.equal((await run({ conversationId: "pool-16" })).text, "hello");
          assert.equal(agyProcessCount(), 16);
          assert.ok(agyProcessKeys().includes(key(ids[0])));
          assert.ok(!agyProcessKeys().includes(key(ids[1])));
          const pids = new Set(
            log()
              .filter((entry) => entry.event === "prompt-parts")
              .map(({ pid }) => Number(pid))
          );
          assert.equal(pids.size, 17);
          assert.equal(
            [...pids].filter((pid) => {
              try {
                process.kill(pid, 0);
                return true;
              } catch (error) {
                if ((error as NodeJS.ErrnoException).code !== "ESRCH") throw error;
                return false;
              }
            }).length,
            16
          );
        } finally {
          fs.writeFileSync(release, "", "utf8");
        }
      })(),
    ]);
    assert.equal(first.text, "done");
    fs.rmSync(release);

    const [busy] = await Promise.all([
      Promise.all([ids[0], ...ids.slice(2), "pool-16"].map(slow)),
      (async () => {
        try {
          await waitForRequest(log, "session/prompt", 34);
          await assert.rejects(
            run({ conversationId: "pool-17" }),
            (error: unknown) => error instanceof AgyTurnError && error.status === 503
          );
          assert.equal(agyProcessCount(), 16);
          assert.equal(log().filter((entry) => entry.event === "argv").length, 17);
        } finally {
          fs.writeFileSync(release, "", "utf8");
        }
      })(),
    ]);
    assert.deepEqual(
      busy.map(({ text }) => text),
      Array(16).fill("done")
    );
    assert.equal((await run({ conversationId: "pool-17" })).text, "hello");
    assert.equal(agyProcessCount(), 16);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 18);
  });
});

test("a divergent transcript cannot retire a worker with an active turn", async () => {
  await withTransport("pool", async ({ run, log, fake }) => {
    const conversationId = "overlapping-edit";
    const message = (role: "user" | "assistant", text: string): AgyMessage => ({
      role,
      parts: [{ type: "text", text }],
    });
    const first = message("user", "U1");
    const answer = await run({ conversationId, messages: [first] });
    const suffix = message("user", "SLOW");
    const chunks: string[] = [];
    const active = run({
      conversationId,
      messages: [first, message("assistant", answer.text), suffix],
      onText: (chunk: string) => chunks.push(chunk),
    });
    const revised = {
      conversationId,
      messages: [first, message("assistant", "edited reply"), message("user", "U2")],
    };
    const check = (async () => {
      try {
        await waitForRequest(log, "session/prompt", 2);
        await assert.rejects(run(revised), { status: 409, message: /unfinished response/ });
        assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
      } finally {
        fs.writeFileSync(`${fake.log}.release`, "", "utf8");
      }
    })();
    const [overlap, turn] = await Promise.allSettled([check, active]);
    if (overlap.status === "rejected") throw overlap.reason;
    assert.equal(turn.status, "fulfilled");
    assert.equal(turn.value.text, "done");
    assert.deepEqual(chunks, ["done"]);
    assert.equal((await run(revised)).text, "hello");
    assert.match(promptsSent(log())[2], /Assistant: edited reply/);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

test("the idle deadline does not dispose a running turn", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_IDLE_MS", "130");
  await withTransport("slow", async ({ run }) => {
    assert.equal((await run()).stopReason, "end_turn");
  });
});

test("a worker that exits during a turn is removed from the pool", async () => {
  await withTransport("exit-mid-turn", async ({ run, log }) => {
    await assert.rejects(run(), /agy exited/);
    assert.deepEqual(promptsSent(log()), ["hi"]);
    assert.equal(agyProcessCount(), 0);
  });
});

test("an already-aborted cold worker is removed after the idle deadline", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_IDLE_MS", "130");
  await withTransport("happy", async ({ run, log }) => {
    const controller = new AbortController();
    controller.abort();
    assert.equal((await run({ signal: controller.signal })).stopReason, "cancelled");
    assert.deepEqual(promptsSent(log()), []);
    await new Promise((resolve) => setTimeout(resolve, 250));
    assert.equal(agyProcessCount(), 0);
  });
});

test("a worker aborted during session setup is removed after the idle deadline", async (t) => {
  setTestEnv(t, "AGY_BRIDGE_IDLE_MS", "130");
  await withTransport("slow-setup", async ({ run, log }) => {
    const controller = new AbortController();
    const pending = run({ signal: controller.signal });
    await waitForRequest(log, "session/new");
    await new Promise((resolve) => setTimeout(resolve, 50));
    controller.abort();
    assert.equal((await pending).stopReason, "cancelled");
    assert.deepEqual(promptsSent(log()), []);
    await new Promise((resolve) => setTimeout(resolve, 250));
    assert.equal(agyProcessCount(), 0);
  });
});

test("an abort while the turn is running asks agy to cancel", async () => {
  await withTransport("slow", async ({ run, log }) => {
    const controller = new AbortController();
    const pending = run({ signal: controller.signal });
    // Abort only once agy has the prompt: aborting during the spawn is a
    // different path, covered below, and the spawn time varies by machine.
    await waitForRequest(log, "session/prompt");
    controller.abort();
    const result = await pending;
    assert.equal(result.stopReason, "cancelled");
    assert.equal(
      log().some((entry) => entry.event === "cancel"),
      true,
      "agy was told, so it keeps its conversation"
    );
  });
});

test("an abort before the prompt is sent never runs the turn", async () => {
  await withTransport("echo", async ({ run, log }) => {
    const controller = new AbortController();
    controller.abort();
    const result = await run({ signal: controller.signal });
    assert.equal(result.stopReason, "cancelled");
    assert.equal(result.text, "");
    assert.equal(
      log().some((entry) => entry.event === "request" && entry.method === "session/prompt"),
      false,
      "a cancelled request costs no upstream call"
    );
  });
});

test("an abort while the session is being set up never sends the turn", async () => {
  await withTransport("slow-session", async ({ run, log }) => {
    const controller = new AbortController();
    const pending = run({ signal: controller.signal });
    await waitForRequest(log, "session/new");
    controller.abort();
    const result = await pending;
    assert.equal(result.stopReason, "cancelled");
    assert.equal(result.text, "");
    assert.equal(
      log().some((entry) => entry.event === "request" && entry.method === "session/prompt"),
      false,
      "an abort that landed during setup costs no upstream call"
    );
  });
});

test("a second request for a conversation still being set up is refused, not interleaved", async () => {
  await withTransport("slow-session", async ({ run, log }) => {
    const first = run({ conversationId: "conv-busy" });
    await waitForRequest(log, "session/new");
    await assert.rejects(
      run({ conversationId: "conv-busy" }),
      (error: unknown) => error instanceof AgyTurnError && error.status === 409
    );
    const result = await first;
    assert.equal(result.text, "hello");
    assert.equal(
      log().filter((entry) => entry.event === "session-new").length,
      1,
      "the refused request did not open a session of its own"
    );
  });
});

test("a session agy never opens is refused after the setup deadline", async () => {
  const savedTimeout = process.env.AGY_BRIDGE_START_TIMEOUT_MS;
  process.env.AGY_BRIDGE_START_TIMEOUT_MS = "3000";
  try {
    await withTransport("hang-session", async ({ run }) => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const outcome = await Promise.race([
        run().then(
          () => "answered",
          (error: unknown) => error
        ),
        new Promise((resolve) => {
          timer = setTimeout(() => resolve("still waiting"), 15_000);
        }),
      ]);
      clearTimeout(timer);
      assert.match(String(outcome), /session\/new timed out after 3000ms/);
    });
  } finally {
    if (savedTimeout === undefined) delete process.env.AGY_BRIDGE_START_TIMEOUT_MS;
    else process.env.AGY_BRIDGE_START_TIMEOUT_MS = savedTimeout;
  }
});

test("a session is resumed instead of created when the caller continues one", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({ sessionId: "session-1" });
    const methods = log()
      .filter((entry) => entry.event === "request")
      .map((entry) => entry.method);
    assert.deepEqual(methods, ["initialize", "session/resume", "session/prompt"]);
    assert.equal(
      log().some((entry) => entry.method === "session/new"),
      false,
      "no fresh session was created"
    );
  });
});

test("a session agy no longer has is replaced, so a lost conversation is not an outage", async () => {
  await withTransport("no-resume", async ({ run, log }) => {
    const result = await run({ sessionId: "gone" });
    assert.equal(result.text, "hello");
    const methods = log()
      .filter((entry) => entry.event === "request")
      .map((entry) => entry.method);
    assert.deepEqual(methods, ["initialize", "session/resume", "session/new", "session/prompt"]);
  });
});

test("an image prompt is refused when agy cannot take one", async () => {
  await withTransport("happy", async ({ run }) => {
    await assert.rejects(
      run({ parts: [{ type: "image", mimeType: "image/png", data: "AAAA" }] }),
      (error: unknown) => {
        assert.equal((error as AgyTurnError).status, 400);
        assert.match((error as AgyTurnError).message, /image input needs an image-capable agy/);
        return true;
      }
    );
  });
});

test("an image prompt is sent when agy advertises the capability", async () => {
  await withTransport("images", async ({ run, log }) => {
    await run({ parts: [{ type: "image", mimeType: "image/png", data: "AAAA" }] });
    const prompt = log().find(
      (entry) => entry.event === "request" && entry.method === "session/prompt"
    );
    const parts = (prompt?.params as { prompt: Array<{ type: string }> }).prompt;
    assert.equal(parts[0].type, "image");
  });
});

test("an audio prompt is refused when agy cannot take one", async () => {
  await withTransport("happy", async ({ run }) => {
    await assert.rejects(
      run({ parts: [{ type: "audio", mimeType: "audio/wav", data: "AAAA" }] }),
      (error: unknown) => {
        assert.equal((error as AgyTurnError).status, 400);
        assert.match((error as AgyTurnError).message, /audio input needs an audio-capable agy/);
        return true;
      }
    );
  });
});

test("an audio prompt is sent when agy advertises the capability", async () => {
  await withTransport("audio", async ({ run, log }) => {
    await run({ parts: [{ type: "audio", mimeType: "audio/wav", data: "AAAA" }] });
    const prompt = log().find(
      (entry) => entry.event === "request" && entry.method === "session/prompt"
    );
    const parts = (prompt?.params as { prompt: Array<{ type: string }> }).prompt;
    assert.equal(parts[0].type, "audio");
  });
});

test("an inline file ACP cannot carry is refused before inference", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await assert.rejects(
      run({ parts: [{ type: "unsupported", mimeType: "application/pdf" }] }),
      (error: unknown) => {
        assert.equal((error as AgyTurnError).status, 400);
        assert.match(
          (error as AgyTurnError).message,
          /inline application\/pdf input is not supported/
        );
        return true;
      }
    );
    assert.equal(
      log().filter((entry) => entry.event === "request" && entry.method === "session/prompt")
        .length,
      0
    );
  });
});

test("a named model is selected through the session's own config", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({ model: "gemini-4-argon" });
    const config = log().find((entry) => entry.event === "config");
    assert.deepEqual(config, { event: "config", id: "model", value: "gemini-4-argon" });
  });
});

test("an effort suffix selects the model and the level", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({ model: "gemini-3.8-flash-high" });
    const configs = log().filter((entry) => entry.event === "config");
    assert.deepEqual(configs, [
      { event: "config", id: "model", value: "gemini-3.8-flash" },
      { event: "config", id: "thought_level", value: "high" },
    ]);
  });
});

test("an older agy without the config method falls back to session/set_model", async () => {
  await withTransport("no-config-method", async ({ run, log }) => {
    await run({ model: "gemini-4-argon" });
    const setModel = log().find((entry) => entry.event === "set-model");
    assert.equal(setModel?.modelId, "gemini-4-argon");
  });
});

test("the control server is closed when the pool shuts down", async () => {
  const bridge = await import("../../open-sse/services/agyMcpBridge.ts");
  const acp = await import("../../open-sse/services/agyCliAcp.ts");
  const fake = installFakeAgy();
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-work-"));
  const savedMode = process.env.AGY_FAKE_MODE;
  process.env.AGY_FAKE_MODE = "happy";
  try {
    await acp.runAgyPrompt({
      connectionId: "conn-close",
      conversationId: "conv-close",
      workDir,
      agyPath: fake.path,
      parts: [{ type: "text", text: "hi" }],
    });
    assert.notEqual(bridge.controlServerPort(), null, "the bridge was listening");

    await acp.shutdownAgyPool();
    assert.equal(bridge.controlServerPort(), null, "shutdown must not leave the port open");
    assert.equal(acp.agyProcessCount(), 0);
  } finally {
    await acp.shutdownAgyPool();
    if (savedMode === undefined) delete process.env.AGY_FAKE_MODE;
    else process.env.AGY_FAKE_MODE = savedMode;
    fs.rmSync(workDir, { recursive: true, force: true });
    fake.cleanup();
  }
});

test("the same conversation reuses its process, and a different one does not", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({ conversationId: "same" });
    await run({ conversationId: "same" });
    const starts = log().filter((entry) => entry.event === "argv").length;
    assert.equal(starts, 1, "one agy process serves both prompts");

    await run({ conversationId: "other" });
    assert.equal(
      log().filter((entry) => entry.event === "argv").length,
      2,
      "a different conversation gets its own process, so their histories cannot mix"
    );
  });
});

test("unscoped requests each get a single-use worker", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({ conversationId: undefined });
    assert.equal(agyProcessCount(), 0);
    await run({ conversationId: undefined });
    assert.equal(agyProcessCount(), 0);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

/** The prompt text agy received on each turn, in order. */
function promptsSent(
  log: Array<{ event: string; parts?: Array<{ type: string; text?: string }> }>
) {
  return log
    .filter((entry) => entry.event === "prompt-parts")
    .map((entry) =>
      (entry.parts || []).map((part) => (part.type === "text" ? part.text || "" : "")).join("")
    );
}

test("the first turn carries the history and the live turn is kept outside it", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({
      conversationId: "history",
      messages: [
        { role: "user", parts: [{ type: "text", text: "first question" }] },
        { role: "assistant", parts: [{ type: "text", text: "first answer" }] },
        { role: "user", parts: [{ type: "text", text: "second question" }] },
      ],
    });

    const [prompt] = promptsSent(log());
    assert.match(prompt, /<conversation_history>\nHuman: first question\n/);
    assert.match(prompt, /Assistant: first answer\n/);
    assert.match(prompt, /<current_turn>\nsecond question\n<\/current_turn>$/);
  });
});

test("a continued turn sends only what the session has not seen", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const first: Array<{
      role: "user" | "assistant";
      parts: Array<{ type: "text"; text: string }>;
    }> = [{ role: "user", parts: [{ type: "text", text: "first question" }] }];
    const reply = await run({ conversationId: "continued", messages: first });

    await run({
      conversationId: "continued",
      messages: [
        ...first,
        { role: "assistant", parts: [{ type: "text", text: reply.text }] },
        { role: "user", parts: [{ type: "text", text: "second question" }] },
      ],
    });

    const [firstPrompt, secondPrompt] = promptsSent(log());
    // A first turn with nothing behind it carries no wrapper.
    assert.equal(firstPrompt, "first question");
    // The session already holds the first question: resending it would show the
    // model its own transcript twice.
    assert.doesNotMatch(secondPrompt, /first question/);
    assert.equal(secondPrompt, "second question");
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
  });
});

test("continuation sends every turn inserted after the last delivered reply", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const conversationId = "external-exchange";
    const messages: AgyMessage[] = [{ role: "user", parts: [{ type: "text", text: "U1" }] }];
    const reply = await run({ conversationId, messages });
    await run({
      conversationId,
      messages: [
        ...messages,
        { role: "assistant", parts: [{ type: "text", text: reply.text }] },
        { role: "user", parts: [{ type: "text", text: "Uexternal" }] },
        { role: "assistant", parts: [{ type: "text", text: "Aexternal" }] },
        { role: "user", parts: [{ type: "text", text: "U2" }] },
      ],
    });
    assert.deepEqual(promptsSent(log()), ["U1", "Uexternal\n\nAexternal\n\nU2"]);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
  });
});

test("editing the delivered assistant reply replays the conversation on a fresh worker", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const conversationId = "edited-reply";
    await run({
      conversationId,
      messages: [{ role: "user", parts: [{ type: "text", text: "U1" }] }],
    });
    await run({
      conversationId,
      messages: [
        { role: "user", parts: [{ type: "text", text: "U1" }] },
        { role: "assistant", parts: [{ type: "text", text: "edited reply" }] },
        { role: "user", parts: [{ type: "text", text: "U2" }] },
      ],
    });
    assert.match(
      promptsSent(log())[1],
      /<conversation_history>[\s\S]*Human: U1\nAssistant: edited reply/
    );
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

test("an identical retry replays the request on a fresh worker", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const request = {
      conversationId: "retry",
      ...antigravityBodyToMessages({
        request: {
          contents: [
            { role: "user", parts: [{ text: "U0" }] },
            { role: "model", parts: [{ text: "A0" }] },
            { role: "user", parts: [{ text: "U1" }] },
          ],
        },
      }),
    };
    await run(request);
    await run(request);
    const [first, retry] = promptsSent(log());
    assert.match(first, /<conversation_history>/);
    assert.equal(retry, first);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

test("a thought-only turn cannot be replayed as a delivered assistant answer", async () => {
  await withTransport("thinking-only", async ({ run, log }) => {
    const conversationId = "thinking-continuation";
    const first = antigravityBodyToMessages({
      request: { contents: [{ parts: [{ text: "U1" }] }] },
    });
    const reply = await run({ conversationId, ...first });
    assert.equal(reply.text, "");
    assert.equal(reply.thinking, "considering");
    await run({
      conversationId,
      messages: [
        ...first.messages,
        { role: "assistant", parts: [{ type: "text", text: reply.thinking }] },
        { role: "user", parts: [{ type: "text", text: "U2" }] },
      ],
    });
    assert.match(promptsSent(log())[1], /<conversation_history>/);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

test("a tool result continues after the delivered assistant text and call", async () => {
  await withTransport("handoff", async ({ run, log }) => {
    const conversationId = "tool-continuation";
    const user = { role: "user", parts: [{ text: "read the file" }] };
    const first = await run({
      conversationId,
      tools: [{ name: "read_file" }],
      ...antigravityBodyToMessages({ request: { contents: [user] } }),
    });
    assert.equal(first.toolCalls.length, 1);
    const [call] = first.toolCalls;
    const contents = [
      user,
      {
        role: "model",
        parts: [
          { text: first.text },
          { functionCall: { id: "agy_call_0", name: call.name, args: call.arguments } },
        ],
      },
      {
        role: "user",
        parts: [{ functionResponse: { id: "agy_call_0", response: { content: "file data" } } }],
      },
    ];
    const second = await run({
      conversationId,
      tools: [{ name: "read_file" }],
      ...antigravityBodyToMessages({ request: { contents } }),
    });
    assert.equal(second.text, "file data received");
    assert.equal(promptsSent(log()).length, 1);
    assert.equal(second.toolCalls.length, 0);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
  });
});

test("a rewound conversation gets a fresh session rather than replaying into the old one", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({
      conversationId: "rewound",
      messages: [
        { role: "user", parts: [{ type: "text", text: "original question" }] },
        { role: "assistant", parts: [{ type: "text", text: "original answer" }] },
        { role: "user", parts: [{ type: "text", text: "more" }] },
      ],
    });

    // The client edited its history. These turns were never sent to the
    // session that holds the original ones, so it cannot be reused: the model
    // would be holding two versions of the same turn.
    await run({
      conversationId: "rewound",
      messages: [
        { role: "user", parts: [{ type: "text", text: "edited question" }] },
        { role: "assistant", parts: [{ type: "text", text: "edited answer" }] },
        { role: "user", parts: [{ type: "text", text: "again" }] },
      ],
    });

    assert.equal(
      log().filter((entry) => entry.event === "argv").length,
      2,
      "the diverged conversation gets its own agy process"
    );
    const [, secondPrompt] = promptsSent(log());
    assert.match(secondPrompt, /Human: edited question/, "the edited history is replayed in full");
    assert.doesNotMatch(secondPrompt, /original question/);
    assert.match(secondPrompt, /<current_turn>\nagain\n<\/current_turn>$/);
  });
});

test("an edit inside the live turn is a divergence, not a continuation", async () => {
  await withTransport("happy", async ({ run, log }) => {
    await run({
      conversationId: "edited-live-turn",
      messages: [
        { role: "user", parts: [{ type: "text", text: "question" }] },
        { role: "assistant", parts: [{ type: "text", text: "answer" }] },
        { role: "user", parts: [{ type: "text", text: "follow-up" }] },
      ],
    });

    // The client rewrote the trailing user turn that agy already answered. Every
    // earlier message still matches, so only recording the whole turn list
    // catches it: recording just the part before the live turn would accept the
    // edit as a continuation and leave the model holding both versions.
    await run({
      conversationId: "edited-live-turn",
      messages: [
        { role: "user", parts: [{ type: "text", text: "question" }] },
        { role: "assistant", parts: [{ type: "text", text: "answer" }] },
        { role: "user", parts: [{ type: "text", text: "rewritten follow-up" }] },
      ],
    });

    assert.equal(
      log().filter((entry) => entry.event === "argv").length,
      2,
      "the edited live turn retires the session that holds the old one"
    );
  });
});

test("a tool agy runs is reported back as the client's tool call", async () => {
  await withTransport("permission-tool", async ({ run }) => {
    const result = await run({
      tools: [{ name: "read_file" }],
      onToolCall: () => ({ content: "file body" }),
    });
    assert.equal(result.toolCalls.length, 1, "the call agy ran is part of the result");
    assert.equal(result.toolCalls[0].name, "read_file", "agy's ide-tools prefix is stripped");
  });
});

test("a turn that runs no tool reports none", async () => {
  await withTransport("happy", async ({ run }) => {
    const result = await run();
    assert.deepEqual(result.toolCalls, []);
  });
});

test("a call the client is meant to run comes back as a tool call, not a bridge error", async () => {
  // Codex CodeMode: the client declared the tool and runs it itself, so there is
  // no handler here. Failing the call with -32603 makes agy report a broken
  // bridge and the caller never sees the call it asked for.
  await withTransport("handoff", async ({ run }) => {
    const result = await run({ tools: [{ name: "read_file" }] });

    assert.equal(result.toolCalls.length, 1, "the call is in the reply");
    assert.equal(result.toolCalls[0].name, "read_file", "under the client's own name");
    assert.deepEqual(result.toolCalls[0].arguments, { path: "a.txt" });
    assert.equal(result.stopReason, "tool_use", "and it opens a tool-use block downstream");
    assert.equal(result.text, "calling the tool", "the narration before the call is kept");
  });
});

test("the session's estimated size grows with every turn it is sent", async () => {
  await withTransport("happy", async ({ run }) => {
    const first = await run({ conversationId: "growing" });
    const second = await run({
      conversationId: "growing",
      messages: [
        { role: "user", parts: [{ type: "text", text: "hi" }] },
        { role: "assistant", parts: [{ type: "text", text: "hello" }] },
        { role: "user", parts: [{ type: "text", text: "again" }] },
      ],
    });
    assert.ok((first.estimatedSessionTokens || 0) > 0, "the first turn is counted");
    assert.ok(
      (second.estimatedSessionTokens || 0) > (first.estimatedSessionTokens || 0),
      "and the second adds to it rather than replacing it"
    );
    assert.equal(second.preCompacted, false, "a session under budget is kept");
  });
});

test("a session past its token budget is reopened before the next turn is sent", async () => {
  // One token is the whole budget: the first turn is already over it, which is
  // the situation agy's own compaction creates at ~300k.
  const saved = process.env.AGY_BRIDGE_MAX_SESSION_TOKENS;
  process.env.AGY_BRIDGE_MAX_SESSION_TOKENS = "1";
  try {
    await withTransport("happy", async ({ run, log }) => {
      const first = await run({ conversationId: "rotating" });
      const second = await run({
        conversationId: "rotating",
        messages: [
          { role: "user", parts: [{ type: "text", text: "hi" }] },
          { role: "assistant", parts: [{ type: "text", text: "hello" }] },
          { role: "user", parts: [{ type: "text", text: "again" }] },
        ],
      });

      assert.equal(second.preCompacted, true, "the turn says it rotated");
      assert.equal(
        log().filter((entry) => entry.event === "session-new").length,
        2,
        "a second session was opened rather than sending into the full one"
      );
      assert.notEqual(second.sessionId, first.sessionId, "the retired session is not reused");
      assert.ok(
        (second.estimatedSessionTokens || 0) < 1000,
        "the reopened session starts counting from zero, not from the old total"
      );
      // The caller's conversation is still sent: rotation must not lose the task.
      const parts = log()
        .filter((entry) => entry.event === "prompt-parts")
        .at(-1)?.parts as Array<{ type: string; text?: string }>;
      assert.match(
        parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join(""),
        /<conversation_history>/,
        "a reopened session is replayed the history, not handed a bare turn"
      );
    });
  } finally {
    if (saved === undefined) delete process.env.AGY_BRIDGE_MAX_SESSION_TOKENS;
    else process.env.AGY_BRIDGE_MAX_SESSION_TOKENS = saved;
  }
});

test("an agy that never answers is refused after the start timeout", async () => {
  const savedTimeout = process.env.AGY_BRIDGE_START_TIMEOUT_MS;
  process.env.AGY_BRIDGE_START_TIMEOUT_MS = "300";
  try {
    await withTransport("slow-start", async ({ run }) => {
      await assert.rejects(run(), /timed out starting agy acp after 300ms/);
    });
  } finally {
    if (savedTimeout === undefined) delete process.env.AGY_BRIDGE_START_TIMEOUT_MS;
    else process.env.AGY_BRIDGE_START_TIMEOUT_MS = savedTimeout;
  }
});

// Discovery also reads fixed install paths no environment variable can hide.
const FIXED_AGY_INSTALLS =
  process.platform === "win32"
    ? []
    : ["/usr/local/bin/agy", "/opt/homebrew/bin/agy"].filter((file) => fs.existsSync(file));
const SKIP_WHEN_AGY_INSTALLED = FIXED_AGY_INSTALLS.length
  ? `agy is installed at ${FIXED_AGY_INSTALLS.join(", ")}`
  : false;

test(
  "a machine with no agy is reported as not found, never as a crash",
  { skip: SKIP_WHEN_AGY_INSTALLED },
  async () => {
    // This box has a real agy under %LOCALAPPDATA%, so discovery has to be
    // starved of every directory it looks in — otherwise this test would spawn
    // it and spend a real call.
    const empty = fs.mkdtempSync(path.join(os.tmpdir(), "agy-none-"));
    const keys = ["PATH", "Path", "PATHEXT", "LOCALAPPDATA", "USERPROFILE", "HOME", "AGY_PATH"];
    const saved = new Map(keys.map((key) => [key, process.env[key]]));
    try {
      for (const key of keys) delete process.env[key];
      process.env.PATH = "";
      process.env.LOCALAPPDATA = path.join(empty, "AppData", "Local");
      process.env.USERPROFILE = empty;
      process.env.HOME = empty;

      const acp = await import("../../open-sse/services/agyCliAcp.ts");
      assert.equal(acp.resolveAgyBinary(process.env), null, "nothing is installed here");
      await assert.rejects(
        acp.runAgyPrompt({
          connectionId: "c",
          conversationId: "v",
          workDir: empty,
          parts: [{ type: "text", text: "hi" }],
        }),
        /the `agy` CLI was not found/
      );
    } finally {
      for (const [key, value] of saved) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      fs.rmSync(empty, { recursive: true, force: true });
    }
  }
);
