// The Fish Audio voice routes follow the key's endpoint categories, as the other /v1 routes do.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("fishaudio-voice-category");
const { apiKeysDb, resetStorage, seedApiKey, seedConnection } = harness;
const collection = await import("../../src/app/api/v1/providers/[provider]/voices/route.ts");
const item = await import("../../src/app/api/v1/providers/[provider]/voices/[voiceId]/route.ts");

const BASE = "http://localhost/v1/providers";
const CALLS = [
  { method: "GET", handler: collection.GET, path: "voices" },
  { method: "POST", handler: collection.POST, path: "voices" },
  { method: "GET", handler: item.GET, path: "voices/voice-1" },
  { method: "PATCH", handler: item.PATCH, path: "voices/voice-1" },
  { method: "DELETE", handler: item.DELETE, path: "voices/voice-1" },
];

async function call(
  { method, handler, path }: (typeof CALLS)[number],
  allowedEndpoints: string[],
  url = `${BASE}/fishaudio/${path}`
) {
  await seedConnection("fishaudio");
  const key = await seedApiKey();
  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedEndpoints });
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return Response.json({ items: [] });
  };
  const body = method === "POST" ? new FormData() : method === "PATCH" ? "{}" : undefined;
  const response = await handler(
    new Request(url, { method, headers: { Authorization: `Bearer ${key.key}` }, body }),
    { params: Promise.resolve({ provider: "fishaudio", voiceId: "voice-1" }) }
  );
  return { status: response.status, upstreamCalls };
}

test.beforeEach(resetStorage);
test.after(harness.cleanup);

for (const entry of CALLS) {
  test(`${entry.method} ${entry.path}: a chat-only key gets 403`, async () => {
    assert.deepEqual(await call(entry, ["chat"]), { status: 403, upstreamCalls: 0 });
  });

  test(`${entry.method} ${entry.path}: an audio key reaches the provider`, async () => {
    assert.deepEqual(await call(entry, ["audio"]), { status: 200, upstreamCalls: 1 });
  });
}

test("the check holds for the /api/v1 and the percent-encoded spellings", async () => {
  for (const url of [
    "http://localhost/api/v1/providers/fishaudio/voices",
    `${BASE}/fish%61udio/voices`,
  ]) {
    await resetStorage();
    assert.deepEqual(await call(CALLS[0], ["chat"], url), { status: 403, upstreamCalls: 0 }, url);
  }
});
