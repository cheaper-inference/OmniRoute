import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

const previousDataDir = process.env.DATA_DIR;
const dataDir = mkdtempSync(join(tmpdir(), "native-affinity-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { applyStrategyOrdering } =
  await import("../../open-sse/services/combo/applyStrategyOrdering.ts");
const { applyPromptCacheAffinity, resolvePromptCacheAffinityKey: resolve } =
  await import("../../open-sse/services/combo/promptCacheAffinity.ts");

test.after(() => {
  resetDbInstance();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  rmSync(dataDir, { recursive: true, force: true });
});

const provider = "mock-prefix";
const modelStr = provider + "/model";
const target: ResolvedComboTarget = {
  kind: "model",
  stepId: "step",
  executionKey: "step",
  modelStr,
  provider,
  providerId: provider,
  connectionId: null,
  weight: 1,
  label: null,
};
const user = { role: "user", content: "one" };
const history = [user, { role: "assistant", content: "answer" }, { role: "user", content: "two" }];
const geminiTurns = (turns: typeof history) =>
  turns.map(({ role, content }) => ({
    role: role === "assistant" ? "model" : role,
    parts: [{ text: content }],
  }));
const shapes: Record<string, (text: string, turns: typeof history) => Record<string, unknown>> = {
  "Claude string": (system, messages) => ({ system, messages }),
  "Claude blocks": (text, messages) => ({ system: [{ type: "text", text }], messages }),
  "Responses instructions": (instructions, input) => ({ instructions, input }),
  "Responses developer": (text, turns) => ({
    input: [{ role: "developer", content: [{ type: "input_text", text }] }, ...turns],
  }),
  "Chat developer": (content, turns) => ({ messages: [{ role: "developer", content }, ...turns] }),
  Gemini: (text, contents) => ({
    systemInstruction: { parts: [{ text }] },
    contents: geminiTurns(contents),
  }),
  Vertex: (text, contents) => ({
    system_instruction: { parts: [{ text }] },
    contents: geminiTurns(contents),
  }),
  "Cloud Code": (text, contents) => ({
    request: { systemInstruction: { parts: [{ text }] }, contents: geminiTurns(contents) },
  }),
};

for (const [format, makeBody] of Object.entries(shapes)) {
  test(format + " keeps one eligible winner after history grows and account order changes", () => {
    const candidates = ["a", "b", "c"].map((connectionId) => ({ ...target, connectionId }));
    const first = makeBody("prefix", [user]);
    const snapshot = structuredClone(first);
    const next = makeBody("prefix", history);
    const initial = applyPromptCacheAffinity(candidates, first);
    const followUp = applyPromptCacheAffinity([...candidates].reverse(), next);
    assert.equal(initial.source, "prefix");
    assert.equal(followUp.fingerprint, initial.fingerprint);
    assert.equal(followUp.targets[0], initial.targets[0]);
    assert.notEqual(resolve(makeBody("prefix ", history))?.fingerprint, initial.fingerprint);
    assert.equal(resolve({ ...first, metadata: { prompt_cache_key: "manual" } })?.key, "manual");
    assert.equal(applyPromptCacheAffinity(candidates, first, false).source, null);
    assert.deepEqual(first, snapshot);
  });
}

test("routing considers all leading instructions, keeps block boundaries and stops before users", () => {
  const build = (content: string) => ({
    instructions: "base",
    input: [{ role: "developer", content }, user],
  });
  assert.ok(resolve(build("A")));
  assert.notDeepEqual(resolve(build("A")), resolve(build("B")));
  assert.notDeepEqual(
    resolve({ systemInstruction: { parts: [{ text: "A" }, { text: "B" }] } }),
    resolve({ systemInstruction: { parts: [{ text: "A\nB" }] } })
  );
  assert.deepEqual(
    resolve({ instructions: "base", input: "one" }),
    resolve({ instructions: "base", input: history })
  );
  assert.equal(resolve({ input: [user, { role: "developer", content: "late" }] }), null);
  assert.equal(
    resolve({
      input: [
        user,
        {
          get content() {
            throw Error("read past user");
          },
          role: "system",
        },
      ],
    }),
    null
  );
});

test("empty native placeholders preserve existing system affinity", () => {
  const input = [{ role: "system", content: "tools" }, user];
  const existing = resolve({ input });
  assert.ok(existing);
  assert.deepEqual(resolve({ input, instructions: "" }), existing);
  assert.deepEqual(resolve({ messages: input, system: [] }), existing);
});

test("invalid or non-text prefixes and excessive inputs do not pin an account", () => {
  for (const body of [
    { system: "  " },
    { messages: [{ role: "system", content: {} }, user] },
    {
      instructions: "x".repeat(140000),
      input: [{ role: "developer", content: "a".repeat(140000) }],
    },
    { instructions: { text: "not an instruction" } },
    { system: [{ type: "image", text: "caption" }] },
    { systemInstruction: { parts: [{ inlineData: {} }] } },
    { systemInstruction: { parts: [{ text: "A" }, { functionCall: {} }] } },
    { system: [{ type: "text", text: "   " }] },
    { input: [{ role: "developer", content: [{ type: "input_image" }] }] },
    { instructions: "x".repeat(1024 * 1024) },
    { systemInstruction: { parts: Array(1024).fill({ text: "a" }) } },
  ])
    assert.equal(resolve(body), null);
});

const log = { info() {}, warn() {}, debug() {} };
const combo = {
  name: "scoped-cache-prefix",
  strategy: "round-robin",
  models: [modelStr],
  config: { maxRetries: 0, disableSessionStickiness: true, connectionAwareExpansion: false },
};
const body = { model: combo.name, messages: [user], prompt_cache_key: "fixture" };
async function scopedFixture() {
  const candidates: ResolvedComboTarget[] = [];
  for (const name of ["first", "second"]) {
    const account = await createProviderConnection({
      provider,
      name,
      authType: "apikey",
      apiKey: "fixture-" + name,
      isActive: true,
    });
    assert.ok(account);
    candidates.push({ ...target, connectionId: String(account.id) });
  }
  // Select the runner-up so failing to apply the caller's scope always changes the winner.
  return applyPromptCacheAffinity(candidates, body).targets[1].connectionId;
}
let allowed: string | null;
test.before(async () => {
  allowed = await scopedFixture();
});

test("cache-optimized ranks only accounts in the caller's connection scope", async () => {
  assert.ok(allowed);
  const { orderedTargets } = await applyStrategyOrdering("cache-optimized", [target], {
    combo,
    config: {},
    body,
    log,
    apiKeyAllowedConnections: [allowed],
  });
  assert.deepEqual(
    orderedTargets.map((entry) => entry.connectionId),
    [allowed]
  );
});

async function dispatch(
  request: Record<string, unknown>,
  scope: string[] | null,
  strategy = "round-robin"
) {
  const attempts: Array<string | null> = [];
  const response = await handleComboChat({
    body: request,
    combo: { ...combo, strategy },
    log,
    apiKeyAllowedConnections: scope,
    handleSingleModel: async (_body, _model, step) => {
      attempts.push(step && "connectionId" in step ? step.connectionId : null);
      return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
    },
  });
  assert.equal(response.status, 200);
  assert.equal(attempts.length, 1);
  return attempts[0];
}

test("round-robin expands the chosen step only within the caller's connection scope", async () => {
  assert.ok(allowed);
  assert.equal(await dispatch(body, [allowed]), allowed);
});

test("native instructions steer an unbound round-robin step with stickiness disabled", async () => {
  const native = { model: combo.name, instructions: "stable prefix", input: "one" };
  const first = await dispatch(native, null);
  assert.ok(first);
  assert.equal(await dispatch({ ...native, input: history }, null), first);
});

test("context relay leaves account selection to the handoff flow unless the caller pins a key", async () => {
  const request = { model: combo.name, instructions: "preserve context", input: "one" };
  assert.equal(await dispatch(request, null, "context-relay"), null);
  assert.ok(allowed);
  const explicit = { ...request, prompt_cache_key: "fixture" };
  assert.equal(await dispatch(explicit, [allowed], "context-relay"), allowed);
});
