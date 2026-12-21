import assert from "node:assert/strict";
import test from "node:test";
import { SignJWT } from "jose";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { updateSettings } from "../../src/lib/db/settings.ts";

const model = "qwen/qwen3-235b-a22b";
const credentials = { apiKey: "test-key", providerSpecificData: { preset: "connection-preset" } };

test.after(() => resetDbInstance());

test("OpenRouter chat intersects the saved precision policy and enforces ZDR on the wire", async (t) => {
  await updateSettings({ openRouterRouting: { quantizations: ["fp8", "bf16"], zdr: true } });
  const calls: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json({ choices: [] });
  });

  const preferences = { quantizations: ["mxfp8", "int4"], zdr: false, sort: "latency" };
  const result = await new DefaultExecutor("openrouter").execute({
    model,
    body: { model, messages: [{ role: "user", content: "hello" }], provider: preferences },
    credentials,
    stream: false,
  });
  assert.equal((result instanceof Response ? result : result.response).status, 200);
  assert.deepEqual(calls, [
    {
      model,
      messages: [{ role: "user", content: "hello" }],
      preset: "connection-preset",
      provider: { quantizations: ["mxfp8"], zdr: true, sort: "latency" },
    },
  ]);
  assert.equal(preferences.zdr, false);
});

test("management API validates, saves and clears the provider policy independently", async (t) => {
  const { GET, PUT } = await import("../../src/app/api/settings/openrouter-routing/route.ts");
  const { getSettings } = await import("../../src/lib/db/settings.ts");
  await updateSettings({
    requireLogin: false,
    providerOverrides: { openrouter: { maxRetries: 2 } },
  });
  const url = "http://localhost/api/settings/openrouter-routing";
  const previousSecret = process.env.JWT_SECRET;
  const sessionSecret = "openrouter-routing-test-session";
  process.env.JWT_SECRET = sessionSecret;
  t.after(() => {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  });
  const session = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(sessionSecret));
  const put = (body: string) =>
    PUT(new Request(url, { method: "PUT", body, headers: { cookie: `auth_token=${session}` } }));
  const read = async () => (await GET(new Request(url))).json();

  const saved = { zdr: true, quantizations: ["bf16"], allowVideoWithoutZdr: true };
  assert.equal((await put(JSON.stringify(saved))).status, 200);
  for (const invalid of ["{", '{"quantizations":[]}', '{"zdr":"true"}', '{"unknown":true}']) {
    assert.equal((await put(invalid)).status, 400);
  }
  const anonymousClear = await PUT(new Request(url, { method: "PUT", body: "null" }));
  assert.equal(anonymousClear.status, 401);
  assert.deepEqual(await read(), saved);
  assert.deepEqual((await getSettings()).providerOverrides, { openrouter: { maxRetries: 2 } });
  assert.equal((await put("null")).status, 200);
  assert.equal(await read(), null);
});

test("OpenRouter rejects incompatible precision before dispatch and keeps the proprietary-model exemption", async (t) => {
  await updateSettings({ openRouterRouting: { quantizations: ["bf16"], zdr: true } });
  const requested = { quantizations: ["unknown"], zdr: false, only: ["anthropic"] };
  const calls: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json({ choices: [] });
  });
  const executor = new DefaultExecutor("openrouter");
  const execute = (target: string, models?: string[]) =>
    executor.execute({
      model: target,
      body: {
        model: target,
        models,
        messages: [{ role: "user", content: "hello" }],
        provider: requested,
      },
      stream: false,
      credentials: { apiKey: "test-key" },
    });

  const mixed = await execute("anthropic/claude-sonnet-4.5", ["openai/gpt-oss-120b"]);
  assert.equal((mixed instanceof Response ? mixed : mixed.response).status, 400);
  const conflict = await execute("openai/gpt-oss-120b");
  assert.equal((conflict instanceof Response ? conflict : conflict.response).status, 400);
  assert.equal(calls.length, 0);
  const closed = await execute("anthropic/claude-sonnet-4.5");
  assert.equal((closed instanceof Response ? closed : closed.response).status, 200);
  assert.deepEqual(
    calls.map((body) => body.provider),
    [{ quantizations: ["unknown"], zdr: true, only: ["anthropic"] }]
  );
});
