import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-auto-budget-family-"));
process.env.DATA_DIR = dataDir;
process.env.HOME = dataDir;
process.env.OMNIROUTE_PLUGINS_DIR = join(dataDir, "plugins");

const { handleComboChat } = await import("@omniroute/open-sse/services/combo");
const { resetDbInstance } = await import("@/lib/db/core");
const { createProviderConnection } = await import("@/lib/db/providers");
const { updatePricing } = await import("@/lib/db/settings");
const { createRequestFamilyFallback } =
  await import("@omniroute/open-sse/services/modelFamilyFallbackPolicy");
const { clearAllModelLockouts } = await import("@omniroute/open-sse/services/accountFallback");

const start = "codex/gpt-6-astra-high";
const max = "codex/gpt-6-astra-max";
const ultra = "codex/gpt-6-astra-ultra";
const log = { debug() {}, info() {}, warn() {}, error() {} };
const cap = 0.001;

test.before(async () => {
  await createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "Family fixture",
    apiKey: "fixture-only",
  });
});

test.beforeEach(() => clearAllModelLockouts());

test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

type FixtureOptions = {
  budgetCap?: number;
  budgetFallback?: "cheapest" | "strict";
  startPrice?: number;
  maxPrice: number | null;
  ultraPrice?: number;
  inspectDownstream?: boolean;
};

async function seedPrices({ startPrice = 2, maxPrice, ultraPrice = 1_000 }: FixtureOptions) {
  await updatePricing({
    codex: {
      "gpt-6-astra-high": { input: startPrice, output: startPrice },
      "gpt-6-astra-max": { input: maxPrice, output: maxPrice },
      "gpt-6-astra-ultra": { input: ultraPrice, output: ultraPrice },
    },
  });
}

async function recover(options: FixtureOptions, seed = true) {
  if (seed) await seedPrices(options);
  const sent: string[] = [];
  const downstream: Array<string | null> = [];
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: "Please answer with OK." }], stream: false },
    combo: {
      name: "family-budget-fixture",
      strategy: "auto",
      models: [start],
      config: { maxRetries: 0 },
    },
    relayOptions: {
      budgetCap: options.budgetCap,
      budgetFallback: options.budgetFallback,
    },
    handleSingleModel: async (_body, model) => {
      sent.push(model);
      if (options.inspectDownstream && model === start) {
        const family = createRequestFamilyFallback("codex", { connectionId: "family-fixture" });
        downstream.push(await family.getNext(start, new Set([start])));
        downstream.push(await family.getForContextOverflow(start, new Set([start])));
      }
      return Response.json(
        { choices: [{ message: { content: model === start ? "" : "OK" } }] },
        { headers: { "X-OmniRoute-Selected-Connection-Id": "family-fixture" } }
      );
    },
    isModelAvailable: async () => true,
    log,
  });
  return { status: response.status, sent, ...(options.inspectDownstream ? { downstream } : {}) };
}

test("no cap retains same-version family recovery for an undeclared sibling", async () => {
  const result = await recover({ maxPrice: 1_000 });
  assert.deepEqual(result, { status: 200, sent: [start, max] });
});

test("soft budget skips the too-expensive sibling and retains a known affordable sibling", async () => {
  const result = await recover({ budgetCap: cap, maxPrice: 1_000, ultraPrice: 4 });
  assert.deepEqual(result, { status: 200, sent: [start, ultra] });
});

test("strict budget skips every above-ceiling sibling after a quality failure", async () => {
  const result = await recover({ budgetCap: cap, budgetFallback: "strict", maxPrice: 1_000 });
  assert.equal(result.status >= 400, true);
  assert.ok(result.sent.length > 0 && result.sent.every((model) => model === start));
});

test("soft all-over fallback cannot pay more than the selected minimum", async () => {
  const result = await recover({ budgetCap: cap, startPrice: 1_000, maxPrice: 2_000 });
  assert.deepEqual(result, { status: 200, sent: [start, ultra] });
});

test("a sibling without an established price cannot join a capped recovery", async () => {
  const result = await recover({ budgetCap: cap, maxPrice: null, ultraPrice: 4 });
  assert.deepEqual(result, { status: 200, sent: [start, ultra] });
});

test("parallel uncapped recovery is unchanged and both chat-core fallback paths inherit only their own cap", async () => {
  const fixture = { maxPrice: 1_000, ultraPrice: 1_000, inspectDownstream: true };
  await seedPrices(fixture);
  const [capped, uncapped] = await Promise.all([
    recover({ ...fixture, budgetCap: cap }, false),
    recover(fixture, false),
  ]);
  assert.ok(capped.status >= 400);
  assert.ok(capped.sent.length > 0 && capped.sent.every((model) => model === start));
  assert.deepEqual(capped.downstream, [null, null]);
  assert.deepEqual(uncapped.sent, [start, max]);
  assert.equal(uncapped.status, 200);
  assert.equal(uncapped.downstream?.[0], max);
  assert.ok(uncapped.downstream?.[1]);
});

test("parallel delayed streaming legs keep their own budget context", async () => {
  await seedPrices({ maxPrice: 1_000, ultraPrice: 1_000 });
  const encoder = new TextEncoder();
  const streamed = (budgetCap?: number) =>
    handleComboChat({
      body: { messages: [{ role: "user", content: "Please answer with OK." }], stream: true },
      combo: {
        name: budgetCap ? "family-cap-stream" : "family-uncapped-stream",
        strategy: "auto",
        models: [start],
        config: { maxRetries: 0 },
      },
      relayOptions: { budgetCap },
      handleSingleModel: async () =>
        new Response(
          new ReadableStream<Uint8Array>({
            async start(controller) {
              await new Promise<void>((resolve) => setImmediate(resolve));
              const family = createRequestFamilyFallback("codex", {
                connectionId: "family-fixture",
              });
              const next = await family.getNext(start, new Set([start]));
              const event = { choices: [{ index: 0, delta: { content: next ?? "no-sibling" } }] };
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`)
              );
              controller.close();
            },
          }),
          { headers: { "Content-Type": "text/event-stream" } }
        ),
      isModelAvailable: async () => true,
      log,
    });

  const [capped, uncapped] = await Promise.all([streamed(cap), streamed()]);
  assert.equal(capped.status, 200);
  assert.equal(uncapped.status, 200);
  const [cappedBody, uncappedBody] = await Promise.all([capped.text(), uncapped.text()]);
  assert.match(cappedBody, /no-sibling/);
  assert.match(uncappedBody, /codex\/gpt-6-astra-max/);
});
