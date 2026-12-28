import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const directory = fs.mkdtempSync(path.join(os.tmpdir(), "audio-transcription-fallback-"));
process.env.DATA_DIR = directory;
process.env.AUDIO_REMOTE_PROVIDER_NODES = "true";
const core = await import("../../src/lib/db/core.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { deleteProviderConnections } = await import("../../src/lib/db/providers/deletion.ts");
const { POST } = await import("../../src/app/api/v1/audio/transcriptions/route.ts");

test.after(() => {
  delete process.env.AUDIO_REMOTE_PROVIDER_NODES;
  core.resetDbInstance();
  fs.rmSync(directory, { recursive: true, force: true });
});

const HOSTS = {
  openai: "api.openai.com",
  openrouter: "openrouter.ai",
  cheaperinference: "api.cheaperinference.com",
};
type Provider = keyof typeof HOSTS;

async function connect(t: test.TestContext, provider: Provider, testStatus = "active") {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "test",
    isActive: true,
    testStatus,
  });
  t.after(() => deleteProviderConnections([connection.id as string]));
}

async function transcribe(t: test.TestContext, model: string, apiKey?: string) {
  const hosts: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string | URL | Request) => {
    hosts.push(new URL(url instanceof Request ? url.url : url).host);
    return Response.json({ text: "hello" });
  });
  const body = new FormData();
  body.set("model", model);
  body.set("file", new File([new Uint8Array([0, 1, 2])], "clip.wav", { type: "audio/wav" }));
  const response = await POST(
    new Request("http://localhost/v1/audio/transcriptions", {
      method: "POST",
      headers: apiKey ? { authorization: `Bearer ${apiKey}` } : {},
      body,
    })
  );
  return { status: response.status, hosts };
}

const CASES: { model: string; connected: Provider[]; servedBy: Provider }[] = [
  { model: "openai/whisper-1", connected: ["cheaperinference"], servedBy: "cheaperinference" },
  {
    model: "openai/gpt-transcribe",
    connected: ["cheaperinference"],
    servedBy: "cheaperinference",
  },
  { model: "openai/gpt-transcribe", connected: ["openrouter"], servedBy: "openrouter" },
  { model: "gpt-transcribe", connected: ["openai"], servedBy: "openai" },
  {
    model: "gpt-transcribe",
    connected: ["openai", "cheaperinference"],
    servedBy: "cheaperinference",
  },
];

for (const { model, connected, servedBy } of CASES) {
  test(`${model} goes to ${servedBy} with ${connected.join(" and ")} connected`, async (t) => {
    for (const provider of connected) await connect(t, provider);
    assert.deepEqual(await transcribe(t, model), { status: 200, hosts: [HOSTS[servedBy]] });
  });
}

test("a provider whose only account is out of credit is skipped", async (t) => {
  await connect(t, "openrouter", "credits_exhausted");
  await connect(t, "cheaperinference");
  assert.deepEqual(await transcribe(t, "openai/gpt-transcribe"), {
    status: 200,
    hosts: [HOSTS.cheaperinference],
  });
});

test("a bearer that is not an OmniRoute key still reaches another provider", async (t) => {
  await connect(t, "openrouter");
  assert.deepEqual(await transcribe(t, "openai/whisper-1", "your-api-key"), {
    status: 200,
    hosts: [HOSTS.openrouter],
  });
});

test("a provider the API key blocks is skipped", async (t) => {
  await connect(t, "openrouter");
  await connect(t, "cheaperinference");
  const { id, key } = await createApiKey("no openrouter", "fixture-machine");
  await updateApiKeyPermissions(id, { blockedModels: ["openrouter/*"] });
  assert.deepEqual(await transcribe(t, "openai/gpt-transcribe", key), {
    status: 200,
    hosts: [HOSTS.cheaperinference],
  });
});

test("a combo named on the API key does not let a stand-in provider past its blocks", async (t) => {
  await connect(t, "openrouter");
  await connect(t, "cheaperinference");
  await createCombo({
    name: "voice",
    strategy: "priority",
    models: [{ provider: "openai", model: "whisper-1" }],
  });
  const { id, key } = await createApiKey("voice without openrouter", "fixture-machine");
  await updateApiKeyPermissions(id, { allowedCombos: ["voice"], blockedModels: ["openrouter/*"] });
  assert.deepEqual(await transcribe(t, "voice", key), {
    status: 200,
    hosts: [HOSTS.cheaperinference],
  });
});

test("audio for a custom provider without a key goes nowhere else", async (t) => {
  await createProviderNode({
    id: "openai-compatible-audio-transcriptions-studio",
    type: "openai-compatible",
    name: "Studio",
    prefix: "studio",
    apiType: "audio-transcriptions",
    baseUrl: "https://stt.example.com/v1",
  });
  await connect(t, "openai");
  await connect(t, "cheaperinference");
  assert.deepEqual(await transcribe(t, "studio/whisper-1"), { status: 400, hosts: [] });
});
