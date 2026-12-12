/**
 * A fusion panel member can be a structured target that pins a provider. Every
 * call fusion makes to that member has to carry the target, not only the panel
 * fan-out: without it the call is routed by the provider prefix of the model
 * string.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-fusion-target-identity-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "fusion-target-identity-test-secret";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const core = await import("../../src/lib/db/core.ts");

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

type Body = Record<string, unknown>;
type Call = { model: string; providerId?: string | null };

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function okResponse(content: string): Response {
  return new Response(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

const twoMembers = ["vendor/model-a", "vendor/model-b"];

async function runFusion(
  body: Body,
  { members = twoMembers, failing = [] as string[] } = {}
): Promise<Call[]> {
  const calls: Call[] = [];
  const res = await handleComboChat({
    body,
    combo: {
      name: "structured-fusion",
      strategy: "fusion",
      models: members.map((model) => ({ model, providerId: "nvidia" })),
      config: {},
    },
    handleSingleModel: async (_body: Body, model: string, target) => {
      calls.push({
        model,
        providerId: target && "providerId" in target ? target.providerId : undefined,
      });
      return failing.includes(model)
        ? new Response("{}", { status: 500 })
        : okResponse(`answer-${model}`);
    },
    log,
    settings: {},
    allCombos: [],
  });
  assert.equal(res.status, 200);
  return calls;
}

const question = { messages: [{ role: "user", content: "Q" }] };

test("the default judge call carries the panel member's target", async () => {
  const calls = await runFusion(question);

  assert.equal(calls.length, 3);
  assert.deepEqual(calls[2], { model: "vendor/model-a", providerId: "nvidia" });
});

test("when the first member fails, the judge is the first survivor with its target", async () => {
  const calls = await runFusion(question, {
    members: [...twoMembers, "vendor/model-c"],
    failing: ["vendor/model-a"],
  });

  assert.equal(calls.length, 4);
  assert.deepEqual(calls[3], { model: "vendor/model-b", providerId: "nvidia" });
});

test("a lone survivor answers through its own target", async () => {
  const calls = await runFusion(question, { failing: ["vendor/model-a"] });

  assert.deepEqual(calls[calls.length - 1], { model: "vendor/model-b", providerId: "nvidia" });
});

test("a lone survivor keeps its provider and connection when both steps share a model", async () => {
  const model = "vendor/shared-model";
  const first = { model, providerId: "nvidia", connectionId: "conn-nvidia" };
  const survivor = { model, providerId: "openrouter", connectionId: "conn-openrouter" };
  const calls: Array<Call & { connectionId?: string | null }> = [];
  const response = await handleComboChat({
    body: question,
    combo: { name: "duplicate-model-fusion", strategy: "fusion", models: [first, survivor] },
    handleSingleModel: async (_body, model, target) => {
      const resolved = target && "providerId" in target ? target : undefined;
      calls.push({
        model,
        providerId: resolved?.providerId,
        connectionId: resolved?.connectionId,
      });
      return resolved?.connectionId === first.connectionId
        ? new Response("{}", { status: 500 })
        : okResponse("survivor answer");
    },
    log,
    settings: {},
    allCombos: [],
  });

  assert.deepEqual(calls, [first, survivor, survivor]);
  assert.equal(response.status, 200);
});

test("a tool-bearing request goes to the first member's target", async () => {
  const calls = await runFusion({
    ...question,
    tools: [{ type: "function", function: { name: "lookup", parameters: {} } }],
  });

  assert.deepEqual(calls, [{ model: "vendor/model-a", providerId: "nvidia" }]);
});
