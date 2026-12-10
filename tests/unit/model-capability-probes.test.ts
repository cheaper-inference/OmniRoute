import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { measureModelCapabilities } from "../../src/lib/api/modelCapabilityProbe.ts";
import {
  deleteModelCapabilityProbes,
  listModelCapabilityProbes,
  saveModelCapabilityProbes,
} from "../../src/lib/db/modelCapabilityProbes.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import {
  MODEL_PROBE_TTL_MS,
  type ModelProbeCapability,
} from "../../src/shared/contracts/modelCapabilityProbes.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

test.after(async () => {
  const { waitForCallLogSaves, closeCallLogSaves } =
    await import("../../src/lib/usage/callLogs.ts");
  await waitForCallLogSaves(10_000);
  await closeCallLogSaves(2_000);
  resetDbInstance();
});

test("persists evidence per connection and retries only transient results before expiry", async () => {
  const model = "openai/gpt-4o";
  const [good, expiredKey] = await Promise.all(
    ["good", "expired"].map((name) =>
      createProviderConnection({ provider: "openai", authType: "apikey", apiKey: `test-${name}` })
    )
  );
  assert.equal(typeof good.id, "string");
  assert.equal(typeof expiredKey.id, "string");
  const goodTarget = { connectionId: String(good.id), model };
  const badTarget = { connectionId: String(expiredKey.id), model };
  const calls: ModelProbeCapability[] = [];
  const respond = async (capability: ModelProbeCapability, body: Record<string, unknown>) => {
    calls.push(capability);
    if (capability === "vision")
      return Response.json({ error: "Unsupported image" }, { status: 400 });
    assert.ok(Array.isArray(body.tools));
    assert.equal(body.model, model);
    const tool = { type: "function", function: { name: "probe_ack", arguments: "{}" } };
    return Response.json({ choices: [{ message: { tool_calls: [tool] } }] });
  };
  const unauthorized = async (capability: ModelProbeCapability) => {
    calls.push(capability);
    return Response.json({ error: "Invalid key" }, { status: 401 });
  };

  const now = Date.now();
  saveModelCapabilityProbes(
    goodTarget,
    await measureModelCapabilities(model, {}, false, now, respond),
    now
  );
  saveModelCapabilityProbes(
    badTarget,
    await measureModelCapabilities(model, {}, false, now, unauthorized),
    now
  );
  resetDbInstance();
  const stored = listModelCapabilityProbes(now + 1);
  const goodEvidence = stored.find(
    (entry) => entry.connectionId === goodTarget.connectionId
  )?.capabilities;
  const badEvidence = stored.find(
    (entry) => entry.connectionId === badTarget.connectionId
  )?.capabilities;
  assert.equal(goodEvidence?.chat?.verdict, "answered");
  assert.equal(goodEvidence?.tools?.verdict, "answered");
  assert.equal(goodEvidence?.vision?.verdict, "error");
  assert.equal(badEvidence?.chat?.verdict, "auth");
  assert.equal(badEvidence?.tools?.verdict, "auth");
  assert.equal(badEvidence?.vision, undefined);
  assert.deepEqual(calls, ["tools", "vision", "tools"]);

  calls.length = 0;
  await measureModelCapabilities(model, goodEvidence ?? {}, false, now + 1, respond);
  await measureModelCapabilities(model, badEvidence ?? {}, false, now + 1, unauthorized);
  assert.deepEqual(calls, ["tools"]);
  assert.deepEqual(listModelCapabilityProbes(now + MODEL_PROBE_TTL_MS), []);
  await measureModelCapabilities(
    model,
    goodEvidence ?? {},
    false,
    now + MODEL_PROBE_TTL_MS,
    respond
  );
  assert.deepEqual(calls, ["tools", "tools", "vision"]);

  deleteModelCapabilityProbes([badTarget]);
  assert.deepEqual(
    listModelCapabilityProbes(now).map((entry) => entry.connectionId),
    [goodTarget.connectionId]
  );
});

test("a tools rejection falls back to text and an audio pass leaves settled evidence alone", async () => {
  const calls: ModelProbeCapability[] = [];
  const send = async (capability: ModelProbeCapability) => {
    calls.push(capability);
    if (capability === "tools")
      return Response.json({ error: "Unsupported tools" }, { status: 400 });
    return Response.json({ choices: [{ message: { content: "OK" } }] });
  };
  const now = Date.now();
  const measured = await measureModelCapabilities("openai/gpt-4o", {}, false, now, send);
  assert.deepEqual(calls, ["tools", "chat", "vision"]);
  assert.equal(measured.tools, "error");
  assert.equal(measured.chat, "answered");
  assert.equal(measured.vision, "answered");
  const cached = {
    chat: { verdict: measured.chat, probedAt: now },
    tools: { verdict: measured.tools, probedAt: now },
    vision: { verdict: measured.vision, probedAt: now },
  };
  calls.length = 0;
  const additional = await measureModelCapabilities("openai/gpt-4o", cached, true, now + 1, send);
  assert.deepEqual(calls, ["audioInput"]);
  assert.deepEqual(additional, { audioInput: "answered" });
});

test("the management route dispatches on the selected key, then reads and clears the saved evidence", async (t) => {
  // The real chat pipeline can cold-start slowly on a loaded runner. This test checks
  // dispatch, persistence, and auth, so leave the scan deadline outside its assertions.
  const timeout = AbortSignal.timeout;
  t.mock.method(AbortSignal, "timeout", (ms: number) => timeout(ms === 10_000 ? 120_000 : ms));
  const { GET, POST, DELETE } = await import("../../src/app/api/models/probe/route.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  const { shouldIsolateProbeFailures } = await import("../../src/shared/utils/probeOrigin.ts");
  await updateSettings({ requireLogin: true, setupComplete: true });
  const url = "http://localhost/api/models/probe";
  assert.equal((await GET(new Request(url))).status, 401);
  const malformed = await POST(
    await makeManagementSessionRequest(url, { method: "POST", body: { targets: [] } })
  );
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error.message, "Invalid model capability probe targets");

  const first = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "test-route-first",
  });
  const selected = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "test-route-selected",
  });
  assert.notEqual(first.id, selected.id);
  const target = { connectionId: String(selected.id), model: "openai/gpt-4o" };
  const providerUrl = "https://api.openai.com/v1/chat/completions";
  const outbound = t.mock.method(
    globalThis,
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(String(input), providerUrl);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-route-selected");
      assert.equal(await shouldIsolateProbeFailures(), true);
      const body = JSON.parse(String(init?.body));
      const message = body.tools?.length
        ? {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "call_probe",
                type: "function",
                function: { name: "probe_ack", arguments: "{}" },
              },
            ],
          }
        : { role: "assistant", content: "OK" };
      return Response.json({
        id: "probe",
        object: "chat.completion",
        model: "gpt-4o",
        choices: [{ index: 0, message, finish_reason: body.tools?.length ? "tool_calls" : "stop" }],
      });
    }
  );
  // Count the selected provider's completions separately from auxiliary gateway requests.
  const providerCalls = () =>
    outbound.mock.calls.filter(({ arguments: [input] }) => String(input) === providerUrl);

  const post = async () =>
    POST(
      await makeManagementSessionRequest(url, {
        method: "POST",
        body: { targets: [target] },
      })
    );
  const response = await post();
  assert.equal(response.status, 200);
  const measured = (await response.json()).results[0];
  assert.equal(measured.connectionId, selected.id);
  assert.equal(measured.capabilities.tools.verdict, "answered");
  assert.equal(measured.capabilities.vision.verdict, "answered");
  assert.equal(providerCalls().length, 2);
  const repeated = await post();
  assert.deepEqual((await repeated.json()).results[0], measured);
  assert.equal(providerCalls().length, 2);

  const stored = await GET(await makeManagementSessionRequest(url));
  assert.equal(stored.headers.get("Cache-Control"), "no-store");
  assert.ok(
    (await stored.json()).results.some(
      (entry: { connectionId: string }) => entry.connectionId === selected.id
    )
  );
  const deleted = await DELETE(
    await makeManagementSessionRequest(url, { method: "DELETE", body: { targets: [target] } })
  );
  assert.equal(deleted.status, 200);
  const remaining = await GET(await makeManagementSessionRequest(url));
  assert.ok(
    !(await remaining.json()).results.some(
      (entry: { connectionId: string }) => entry.connectionId === selected.id
    )
  );
});
