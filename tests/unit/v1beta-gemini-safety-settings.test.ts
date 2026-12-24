// A Gemini client's `safetySettings` must reach a Gemini-family upstream through /v1beta,
// and must not be sent to an upstream that does not know the field.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("v1beta-safety-settings");
const { buildGeminiResponse, buildOpenAIResponse, resetStorage, seedConnection } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/v1beta/models/[...path]/route.ts");

const SETTINGS = [{ category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_LOW_AND_ABOVE" }];

// Cloud Code answers as an SSE stream with each chunk under `response`.
const antigravityStream = () =>
  new Response(
    `data: ${JSON.stringify({
      response: { candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }] },
    })}\n\n`,
    { headers: { "Content-Type": "text/event-stream" } }
  );

async function upstreamBodies(provider: string, model: string, extra: Record<string, unknown>) {
  const bodies: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url, init) => {
    if (typeof init?.body === "string" && init.body.includes("synthetic turn")) {
      bodies.push(JSON.parse(init.body));
    }
    if (provider === "openai") return buildOpenAIResponse();
    return provider === "antigravity" ? antigravityStream() : buildGeminiResponse();
  };
  const action = `${model}:generateContent`;
  await route.POST(
    new Request(`http://localhost/v1beta/models/${provider}/${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: "synthetic turn" }] }],
        ...extra,
      }),
    }),
    { params: Promise.resolve({ path: [provider, action] }) }
  );
  assert.ok(bodies.length > 0, "the request reached the upstream");
  return bodies[0];
}

const antigravitySeed = () =>
  providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "antigravity-primary",
    accessToken: ["test", "token"].join("-"),
    projectId: "project-1",
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
  });

const TARGETS = [
  { provider: "gemini", model: "gemini-2.5-flash", seed: () => seedConnection("gemini") },
  { provider: "vertex", model: "gemini-2.5-flash", seed: () => seedConnection("vertex") },
  { provider: "antigravity", model: "gemini-3.1-pro-high", seed: antigravitySeed },
];

const sent = (body: Record<string, unknown>) =>
  ((body.request as Record<string, unknown> | undefined) ?? body).safetySettings;

test.beforeEach(resetStorage);
test.after(harness.cleanup);

for (const { provider, model, seed } of TARGETS) {
  test(`/v1beta sends the client's safetySettings to ${provider}`, async () => {
    await seed();
    assert.deepEqual(
      sent(await upstreamBodies(provider, model, { safetySettings: SETTINGS })),
      SETTINGS
    );
  });
}

test("/v1beta without safetySettings keeps the Gemini defaults", async () => {
  await seedConnection("gemini");
  const settings = sent(await upstreamBodies("gemini", "gemini-2.5-flash", {})) as Array<{
    threshold: string;
  }>;
  assert.ok(settings.length > 0 && settings.every((s) => s.threshold === "OFF"));
});

test("/v1beta does not send safetySettings to an OpenAI upstream", async () => {
  await seedConnection("openai");
  const body = await upstreamBodies("openai", "gpt-4o-mini", { safetySettings: SETTINGS });
  assert.deepEqual(
    Object.keys(body).filter((key) => /safety/i.test(key)),
    []
  );
});
