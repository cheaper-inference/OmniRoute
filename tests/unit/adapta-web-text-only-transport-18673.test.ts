/**
 * #18673: the Adapta executor forwards only the text parts of a message, so an image sent to an
 * Adapta model has to become a description before the request leaves, whatever vision verdict the
 * model id or its registry entry would give. These cases follow the real path: the Vision Bridge
 * guardrail first, then the executor, with only the vision call and the network stubbed.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omni-adapta-text-only-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { VisionBridgeGuardrail } = await import("../../src/lib/guardrails/visionBridge.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { AdaptaWebExecutor } = await import("../../open-sse/executors/adapta-web.ts");

const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const DESCRIPTION = "a red bicycle against a wall";

/** Runs the Vision Bridge on one user turn with an image; each case needs its own image bytes. */
async function throughVisionBridge(model: string, imageBytes: string) {
  const payload = {
    model,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "What is in the picture?" },
          { type: "image_url", image_url: { url: `data:image/png;base64,${imageBytes}` } },
        ],
      },
    ],
  };
  let described = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        visionBridgeEnabled: true,
        visionBridgeModel: "openai/gpt-4o-mini",
      }),
      callVisionModel: async () => {
        described++;
        return DESCRIPTION;
      },
      hasUsableCredentials: async () => true,
    },
  });
  const result = await guardrail.preCall(payload, { model });
  return { described, body: (result.modifiedPayload ?? payload) as typeof payload };
}

/** Sends the body through the real executor and returns the text that reached Adapta. */
async function textSentToAdapta(model: string, body: unknown, cookie: string): Promise<string> {
  let sent = "";
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/v1/client")) {
      return Response.json({ response: { sessions: [{ id: "session-1", status: "active" }] } });
    }
    if (url.includes("/tokens")) return Response.json({ jwt: "eyJ.test-session.jwt" });
    const upstream = JSON.parse(String(init?.body)) as {
      messages: Array<{ parts: Array<{ text: string }> }>;
    };
    sent = upstream.messages.flatMap((message) => message.parts.map((part) => part.text)).join("");
    return new Response('data: {"type":"finish"}\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;
  const { response } = await new AdaptaWebExecutor().execute({
    model,
    body,
    stream: true,
    credentials: { apiKey: `__client=${cookie}` },
    signal: null,
  });
  await response.text();
  return sent;
}

// The registry marks the MiniMax M3 models as vision-capable, and "gemini-3" matches the model-id
// heuristic: without the transport rule both skip the bridge and the executor drops the image.
for (const prefix of ["adapta-web", "adp-web"]) {
  for (const model of [
    "adapta-minimax-m3",
    "adapta-minimax-m3-1-flash",
    "adapta-gemini-3-8-flash",
  ]) {
    test(`${prefix}/${model}: an image reaches Adapta as its description`, async () => {
      const id = `${prefix}/${model}`;
      const { described, body } = await throughVisionBridge(id, btoa(id));
      assert.equal(described, 1);
      const sent = await textSentToAdapta(model, body, `${prefix}-${model}-cookie`);
      assert.match(sent, /What is in the picture\?/);
      assert.ok(sent.includes(DESCRIPTION), `the description is missing from: ${sent}`);
    });
  }
}

test("MiniMax's own M3 still receives the image itself", async () => {
  const { described, body } = await throughVisionBridge("minimax/MiniMax-M3", btoa("neighbour"));
  assert.equal(described, 0);
  assert.equal(body.messages[0].content[1].type, "image_url");
});

test("/v1/models lists the Adapta MiniMax M3 models as text-only", async () => {
  await providersDb.createProviderConnection({
    provider: "adapta-web",
    authType: "apikey",
    name: "adapta-text-only",
    apiKey: "__client=test",
    isActive: true,
    testStatus: "active",
  });
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as {
    data: Array<{
      id: string;
      capabilities?: { vision?: boolean };
      input_modalities?: string[];
    }>;
  };
  const rows = data.filter((row) => /\/adapta-minimax-m3(-1-flash)?$/.test(row.id));
  assert.ok(rows.length >= 2, `expected the Adapta M3 rows, got ${rows.length}`);
  for (const row of rows) {
    assert.notEqual(row.capabilities?.vision, true, row.id);
    assert.deepEqual(row.input_modalities, ["text"], row.id);
  }
});
