import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// A combo, an API key or a client can still hold a name Ant Ling retired. The replacement answers
// it, so the request must keep the input and get the price of that model, not of the old name.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ant-ling-retired-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const pricingDb = await import("../../src/lib/db/settings/pricing.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { createPricingRowLookup } = await import("../../src/app/api/v1/models/catalogPricing.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");

const originalFetch = globalThis.fetch;
type Sent = { host: string; model: string; parts: string[] };
let sent: Sent[] = [];

test.before(async () => {
  for (const provider of ["ant-ling", "openai"]) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: provider,
      apiKey: `sk-${provider}-fixture`,
      isActive: true,
      testStatus: "active",
    });
  }
  globalThis.fetch = async (input: string | URL | Request, init?: RequestInit) => {
    const { hostname } = new URL(String(input instanceof Request ? input.url : input));
    const body = JSON.parse(String(init?.body)) as {
      model: string;
      messages: Array<{ content: unknown }>;
    };
    const content = body.messages.at(-1)?.content;
    const parts = Array.isArray(content) ? content.map((part) => String(part.type)) : ["text"];
    sent.push({ host: hostname, model: body.model, parts });
    return Response.json({
      id: "chatcmpl-retired",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1000, completion_tokens: 1_000_000, total_tokens: 1_001_000 },
    });
  };
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function ask(model: string, content: unknown): Promise<Response> {
  sent = [];
  const response = await chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({ model, messages: [{ role: "user", content }], stream: false }),
    })
  );
  await response.text();
  return response;
}

const text = { type: "text", text: "What is this?" };
const IMAGE = [
  text,
  {
    type: "image_url",
    image_url: {
      url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    },
  },
];
const VIDEO = [text, { type: "video_url", video_url: { url: "data:video/mp4;base64,AAAA" } }];

const CASES: Array<[string, string, string, unknown]> = [
  ["image_url", "Ling-2.6-1T", "Ling-3.3-flash", IMAGE],
  ["image_url", "Ling-3.0-flash-VL", "Ling-3.2-flash", IMAGE],
  ["video_url", "Ling-3.0-flash-VL", "Ling-3.2-flash", VIDEO],
];

for (const [kind, retired, successor, content] of CASES) {
  const expected = [{ host: "api.ant-ling.com", model: successor, parts: ["text", kind] }];

  test(`${retired} passes the ${kind} on to ${successor}`, async () => {
    assert.equal((await ask(`ant-ling/${retired}`, content)).status, 200);
    assert.deepEqual(sent, expected);
  });

  test(`a combo with ${retired} first sends the ${kind} there`, async () => {
    const name = `retired-${kind}-${successor}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    await combosDb.createCombo({
      name,
      strategy: "priority",
      models: [
        { provider: "ant-ling", model: retired },
        { provider: "openai", model: "gpt-4o" },
      ],
    });
    assert.equal((await ask(name, content)).status, 200);
    assert.deepEqual(sent, expected);
  });
}

test("a retired name costs what its replacement costs", async () => {
  const cost = async (model: string) =>
    (await ask(`ant-ling/${model}`, "hi")).headers.get("x-omniroute-response-cost");
  const price = await cost("Ling-3.3-flash");
  assert.ok(Number(price) > 1, String(price));
  assert.equal(await cost("Ling-2.6-1T"), price);

  const row = await pricingDb.getPricingForModel("ant-ling", "Ling-3.2-flash");
  assert.equal(row?.input, 0.3);
  assert.deepEqual(await pricingDb.getPricingForModel("ling", "Ling-3.0-flash-VL"), row);
  const catalogRow = createPricingRowLookup(await pricingDb.getPricing());
  assert.deepEqual(catalogRow("ant-ling", "Ling-3.0-flash-VL"), row);
  // A name nobody retired stays unpriced, and a price the user set for the old name still wins.
  assert.equal(await pricingDb.getPricingForModel("ant-ling", "Ling-9"), null);
  await pricingDb.updatePricing({ "ant-ling": { "Ling-1T": { input: 7, output: 8 } } });
  assert.equal((await pricingDb.getPricingForModel("ant-ling", "Ling-1T"))?.input, 7);
});
