/**
 * Reproduction test for #21533 (the Cloudflare part; commandcode has the same gap):
 * models.dev lists Workers AI models under "cloudflare" and "cloudflare-workers-ai", and both
 * must map to OmniRoute's canonical "cloudflare-ai" provider id (and the "cf" alias) so capability
 * and pricing sync populate rows for cloudflare-ai. "cloudflare-ai-gateway" stays unmapped: its
 * model ids are not Workers AI ids, so its prices and capabilities must not land on cloudflare-ai.
 */

import test, { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21533-cloudflare-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { saveModelsDevCapabilities } = await import("../../src/lib/modelsDevSync.ts");
const {
  mapProviderId,
  transformModelsDevToCapabilities,
  transformModelsDevToPricing,
  MODELS_DEV_PROVIDER_MAP,
} = await import("../../src/lib/modelsDevSync/transform.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Ids no registry row or static spec knows, so a resolved value can only come from the sync.
const WORKERS_MODEL = "@cf/omniroute-test/workers-21533";
const GATEWAY_MODEL = "omniroute-test/gateway-21533";

const RAW = {
  "cloudflare-workers-ai": {
    id: "cloudflare-workers-ai",
    models: {
      [WORKERS_MODEL]: {
        id: WORKERS_MODEL,
        name: "Workers AI test model",
        attachment: true,
        modalities: { input: ["text", "image"], output: ["text"] },
        limit: { context: 77_777, output: 4_096 },
        cost: { input: 0.05, output: 0.1 },
      },
    },
  },
  "cloudflare-ai-gateway": {
    id: "cloudflare-ai-gateway",
    models: {
      [GATEWAY_MODEL]: {
        id: GATEWAY_MODEL,
        name: "AI Gateway test model",
        attachment: false,
        modalities: { input: ["text"], output: ["text"] },
        limit: { context: 88_888, output: 2_048 },
        cost: { input: 3, output: 15 },
      },
    },
  },
};

describe("modelsDevSync provider mapping for cloudflare-ai (#21533)", () => {
  it("maps cloudflare and cloudflare-workers-ai to cloudflare-ai and cf, not the AI Gateway", () => {
    assert.deepEqual(mapProviderId("cloudflare"), ["cloudflare-ai", "cf"]);
    assert.deepEqual(mapProviderId("cloudflare-workers-ai"), ["cloudflare-ai", "cf"]);
    assert.deepEqual(mapProviderId("cloudflare-ai-gateway"), ["cloudflare-ai-gateway"]);
  });

  it("registers cloudflare-workers-ai in MODELS_DEV_PROVIDER_MAP and leaves the AI Gateway out", () => {
    assert.ok(MODELS_DEV_PROVIDER_MAP["cloudflare-workers-ai"]);
    assert.equal(MODELS_DEV_PROVIDER_MAP["cloudflare-ai-gateway"], undefined);
    assert.deepEqual(MODELS_DEV_PROVIDER_MAP["cloudflare"], ["cloudflare-ai", "cf"]);
    assert.deepEqual(MODELS_DEV_PROVIDER_MAP["cloudflare-workers-ai"], ["cloudflare-ai", "cf"]);
  });

  it("transforms capabilities for cloudflare-workers-ai into cloudflare-ai rows only", () => {
    const caps = transformModelsDevToCapabilities(RAW as never);
    assert.ok(caps["cloudflare-ai"], "cloudflare-ai must receive capabilities");
    const cfAiEntry = caps["cloudflare-ai"][WORKERS_MODEL];
    assert.ok(cfAiEntry, "cloudflare-ai must receive the capability entry");
    assert.equal(cfAiEntry.attachment, true);
    assert.equal(cfAiEntry.modalities_input, JSON.stringify(["text", "image"]));
    assert.equal(cfAiEntry.limit_context, 77_777);

    assert.ok(caps["cf"], "cf alias must receive capabilities");
    assert.ok(caps["cf"][WORKERS_MODEL], "cf alias must receive the capability entry");

    assert.equal(caps["cloudflare-ai"][GATEWAY_MODEL], undefined);
    assert.equal(caps["cf"][GATEWAY_MODEL], undefined);
    assert.equal(caps["cloudflare-ai-gateway"]?.[GATEWAY_MODEL]?.limit_context, 88_888);
  });

  it("transforms pricing for cloudflare-workers-ai into cloudflare-ai pricing only", () => {
    const pricing = transformModelsDevToPricing(RAW as never);
    assert.ok(pricing["cloudflare-ai"], "pricing must contain cloudflare-ai");
    assert.deepEqual(pricing["cloudflare-ai"][WORKERS_MODEL], { input: 0.05, output: 0.1 });
    assert.ok(pricing["cf"], "pricing must contain cf alias");
    assert.deepEqual(pricing["cf"][WORKERS_MODEL], { input: 0.05, output: 0.1 });

    assert.equal(pricing["cloudflare-ai"][GATEWAY_MODEL], undefined);
    assert.equal(pricing["cf"][GATEWAY_MODEL], undefined);
    assert.deepEqual(pricing["cloudflare-ai-gateway"]?.[GATEWAY_MODEL], { input: 3, output: 15 });
  });

  it("resolves a synced Workers AI capability through cloudflare-ai, but not an AI Gateway one", () => {
    saveModelsDevCapabilities(transformModelsDevToCapabilities(RAW as never));

    const workers = getResolvedModelCapabilities({
      provider: "cloudflare-ai",
      model: WORKERS_MODEL,
    });
    assert.equal(workers.contextWindow, 77_777);
    assert.equal(workers.supportsVision, true);

    const gateway = getResolvedModelCapabilities({
      provider: "cloudflare-ai",
      model: GATEWAY_MODEL,
    });
    assert.notEqual(gateway.contextWindow, 88_888);
  });
});
