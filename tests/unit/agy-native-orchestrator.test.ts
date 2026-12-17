import assert from "node:assert/strict";
import test from "node:test";
import { withTransport } from "./agy-acp-fake.ts";

test("native selection acknowledges an opaque offer using the advertised option id", async () => {
  await withTransport("native-consumer", async ({ run, log }) => {
    await run({ model: "opaque/native-v2", effort: "high", explicitEffort: false });
    assert.deepEqual(
      log().filter((entry) => entry.event === "config"),
      [{ event: "config", id: "account-model-option", value: "opaque/native-v2" }]
    );
    const requests = log().filter((entry) => entry.event === "request");
    assert.ok(
      requests.findIndex((entry) => entry.method === "session/set_config_option") <
        requests.findIndex((entry) => entry.method === "session/prompt")
    );
  });
});

test("enterprise native model uses its exact offered id with no role overrides", async () => {
  await withTransport("native-enterprise", async ({ run, log }) => {
    await run({ model: "gemini-pro-orchestrator" });
    assert.deepEqual(
      log().filter((entry) => entry.event === "config"),
      [{ event: "config", id: "account-model-option", value: "gemini-pro-orchestrator" }]
    );
  });
});

for (const fixture of ["native-unavailable", "native-no-ack", "native-denied"]) {
  test(`native model ${fixture} fails before prompt and cannot downgrade`, async () => {
    await withTransport(fixture, async ({ run, log }) => {
      await assert.rejects(
        run({
          model: fixture === "native-unavailable" ? "gemini-pro-orchestrator" : "opaque/native-v2",
        }),
        /unavailable|did not acknowledge|Model selection refused/
      );
      assert.ok(!log().some((entry) => entry.method === "session/prompt"));
      assert.ok(!log().some((entry) => entry.method === "session/set_model"));
    });
  });
}

test("native legacy selection is limited to the exact advertised model", async () => {
  await withTransport("native-legacy", async ({ run, log }) => {
    await run({ model: "opaque/native-v2" });
    assert.deepEqual(
      log().filter((entry) => entry.event === "set-model"),
      [{ event: "set-model", modelId: "opaque/native-v2" }]
    );
  });
});

test("explicit effort is rejected before changing the native session", async () => {
  await withTransport("native-consumer", async ({ run, log }) => {
    await assert.rejects(
      run({ model: "opaque/native-v2", effort: "high" }),
      /ordinary reasoning effort/
    );
    assert.ok(!log().some((entry) => entry.method === "session/prompt"));
    assert.ok(!log().some((entry) => entry.method === "session/set_config_option"));
  });
});

test("an opaque native offer is rejected inside the server-owned universal pipeline", async () => {
  const { withinUniversalOrchestration } =
    await import("../../open-sse/services/agyNativeOrchestrator.ts");
  await withTransport("native-consumer", async ({ run, log }) => {
    await assert.rejects(
      withinUniversalOrchestration(() => run({ model: "opaque/native-v2" })),
      /cannot run inside a universal orchestration role/
    );
    assert.ok(!log().some((entry) => entry.method === "session/prompt"));
  });
});

test("an ACP catalog probe uses the real session selector without entering a turn", async () => {
  const { inspectAgyAcpModels } = await import("../../open-sse/services/agyCliAcp.ts");
  await withTransport("native-consumer", async ({ fake, log }) => {
    const choices = await inspectAgyAcpModels("fixture-catalog", fake.path, process.cwd());
    assert.ok(choices.some((option) => option.value === "opaque/native-v2"));
    assert.ok(!log().some((entry) => entry.method === "session/prompt"));
    assert.ok(!log().some((entry) => entry.method === "session/set_config_option"));
  });
});

test("a completed native tool notification does not become a new client tool call", async () => {
  await withTransport("native-completed-tool", async ({ run }) => {
    const response = await run({ model: "opaque/native-v2" });
    assert.equal(response.text, "Finished");
    assert.deepEqual(response.toolCalls, []);
  });
});

test("a removed opaque native model is refused without legacy model selection", async () => {
  await withTransport("native-unavailable", async ({ run, log }) => {
    await assert.rejects(
      run({ model: "opaque/native-v2", nativeOrchestrator: true }),
      /unavailable/
    );
    assert.ok(!log().some((entry) => entry.method === "session/prompt"));
    assert.ok(!log().some((entry) => entry.method === "session/set_model"));
  });
});

test("concurrent native sessions for different account contexts do not share a worker", async () => {
  await withTransport("native-consumer", async ({ run, log }) => {
    const request = { conversationId: "same-client-id", model: "opaque/native-v2" };
    await Promise.all([
      run({ ...request, accountContext: "consumer" }),
      run({ ...request, accountContext: "enterprise" }),
    ]);
    assert.equal(log().filter((entry) => entry.method === "session/new").length, 2);
    assert.equal(log().filter((entry) => entry.event === "config").length, 2);
    assert.equal(log().filter((entry) => entry.method === "session/prompt").length, 2);
  });
});
