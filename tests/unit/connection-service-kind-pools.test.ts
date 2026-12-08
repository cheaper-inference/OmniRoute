import assert from "node:assert/strict";
import test from "node:test";

process.env.NODE_ENV = "test";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const {
  createProviderConnection,
  getProviderConnectionById,
  mergeConnectionProviderSpecificData,
  updateProviderConnection,
} = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getProviderCredentials, isCodexPoolPlanIneligibleForModel } =
  await import("../../src/sse/services/auth.ts");
const { updateProviderConnectionSchema } =
  await import("../../src/shared/validation/schemas/provider.ts");
const imageRoute = await import("../../src/app/api/v1/images/generations/route.ts");
const { PUT } = await import("../../src/app/api/providers/[id]/route.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

test.after(async () => {
  await closeCallLogSaves();
  resetDbInstance();
});

test("a Codex connection excluded from images still serves chat and other media", async (t) => {
  const text = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-text",
    email: "text@example.com",
    isActive: true,
    testStatus: "active",
    priority: 1,
    accessToken: "text-access",
    refreshToken: "text-refresh",
    providerSpecificData: { disabledKinds: ["image"], workspacePlanType: "plus" },
  });
  const image = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-image",
    email: "image@example.com",
    isActive: true,
    testStatus: "active",
    priority: 2,
    accessToken: "image-access",
    providerSpecificData: { workspacePlanType: "plus" },
  });

  await t.test("preserves text and unrelated media eligibility", async () => {
    const chat = await getProviderCredentials("codex", null, null, "gpt-5.6-sol");
    assert.ok(chat && "connectionId" in chat);
    assert.equal(chat.connectionId, text.id);
    const speech = await getProviderCredentials("codex", null, null, null, { serviceKind: "stt" });
    assert.ok(speech && "connectionId" in speech);
    assert.equal(speech.connectionId, text.id);
  });

  await t.test("the image route only dispatches the legacy-enabled sibling", async (t) => {
    const calls: Array<{ url: string; authorization: string | null }> = [];
    t.mock.method(globalThis, "fetch", async (url: unknown, init?: RequestInit) => {
      calls.push({
        url: String(url),
        authorization: new Headers(init?.headers).get("authorization"),
      });
      const event = {
        type: "response.output_item.done",
        item: { type: "image_generation_call", status: "completed", result: "aW1hZ2U=" },
      };
      return new Response(`data: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`, {
        headers: { "content-type": "text/event-stream" },
      });
    });
    const response = await imageRoute.POST(
      new Request("http://localhost/api/v1/images/generations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: "codex/gpt-5.6-sol", prompt: "draw a cup" }),
      })
    );
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(calls, [
      {
        url: "https://chatgpt.com/backend-api/codex/responses",
        authorization: "Bearer image-access",
      },
    ]);
  });

  await t.test("a disabled pin cannot be recovered and cannot contribute a cooldown", async () => {
    const options = { serviceKind: "image", forcedConnectionId: String(text.id) } as const;
    assert.equal(await getProviderCredentials("codex", null, null, null, options), null);

    await updateProviderConnection(String(text.id), { isActive: false });
    assert.equal(await getProviderCredentials("codex", null, null, null, options), null);

    await updateProviderConnection(String(text.id), {
      rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
    });
    assert.equal(
      await getProviderCredentials("codex", null, [String(text.id)], null, {
        serviceKind: "image",
      }),
      null
    );
    const selectedImage = await getProviderCredentials("codex", null, null, null, {
      serviceKind: "image",
    });
    assert.ok(selectedImage && "connectionId" in selectedImage);
    assert.equal(selectedImage.connectionId, image.id);
  });
});

test("provider settings accept media opt-outs and reject invalid kinds", () => {
  const parse = (disabledKinds: unknown) =>
    updateProviderConnectionSchema.safeParse({ providerSpecificData: { disabledKinds } });

  assert.equal(parse(["image", "webSearch"]).success, true);
  assert.equal(parse([]).success, true);
  for (const invalid of ["image", ["llm"], ["unknown"], [false]]) {
    const result = parse(invalid);
    assert.equal(result.success, false, JSON.stringify(invalid));
    assert.deepEqual(result.error?.issues[0].path, ["providerSpecificData", "disabledKinds"]);
  }
});

test("the image pool stays empty when its only scoped account opted out", async () => {
  const account = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-free-text",
    email: "free@example.com",
    isActive: true,
    testStatus: "active",
    accessToken: "free-text-access",
    providerSpecificData: { disabledKinds: ["image"], workspacePlanType: "free" },
  });
  const scope = [String(account.id)];
  assert.equal(await isCodexPoolPlanIneligibleForModel("gpt-5.6-sol", scope), true);
  assert.equal(await isCodexPoolPlanIneligibleForModel("gpt-5.6-sol", scope, "image"), false);
});

test("concurrent media changes and runtime metadata writes preserve each service setting", async () => {
  await updateSettings({ requireLogin: false });
  const connection = await createProviderConnection({
    provider: "openai",
    name: "multi-service",
    authType: "apikey",
    apiKey: "test-media-key",
    isActive: true,
    providerSpecificData: { tag: "keep" },
  });
  const id = String(connection.id);
  const put = (body: Record<string, unknown>) =>
    PUT(
      new Request(`http://localhost/api/providers/${id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
      { params: Promise.resolve({ id }) }
    );

  const updates = await Promise.all([
    put({ mediaService: { kind: "image", enabled: false } }),
    put({ mediaService: { kind: "tts", enabled: false } }),
  ]);
  for (const response of updates) assert.equal(response.status, 200, await response.text());

  await updateProviderConnection(id, {
    providerSpecificData: { tag: "keep", disabledKinds: ["image"] },
  });
  await mergeConnectionProviderSpecificData(id, { disabledKinds: ["image"], runtime: true });
  const stored = await getProviderConnectionById(id);
  assert.equal(stored?.isActive, true);
  assert.equal(stored?.providerSpecificData?.tag, "keep");
  assert.equal(stored?.providerSpecificData?.runtime, true);
  assert.deepEqual(
    new Set(stored?.providerSpecificData?.disabledKinds as string[]),
    new Set(["image", "tts"])
  );

  const enable = await put({ mediaService: { kind: "image", enabled: true } });
  assert.equal(enable.status, 200);
  const saved = await enable.json();
  assert.deepEqual(saved.connection.providerSpecificData.disabledKinds, ["tts"]);

  const replace = await put({ providerSpecificData: { disabledKinds: [] } });
  assert.equal(replace.status, 200);
  assert.deepEqual((await replace.json()).connection.providerSpecificData.disabledKinds, []);
});
