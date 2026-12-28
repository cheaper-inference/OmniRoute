import test from "node:test";
import assert from "node:assert/strict";
import { after, before } from "node:test";
import { createServer, type Server } from "node:http";

import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.data.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { ZYLO_DEFAULT_VALIDATION_MODEL_ID } from "../../src/lib/providers/validation/zylo.ts";

// #22796 — Zylo dropped `gpt-oss` from its catalog. Its chat route checks the key first
// (401 for a bad one) and then answers 404 for a model it does not serve, so the key check,
// which probed with `gpt-oss`, showed "Validation failed: 404" for every valid `zk-` key.
//
// The fake upstream serves only the free Basic models the curated catalog lists for Zylo.

const VALID_KEY = "zk-valid-test-key";
const SERVED_MODELS = new Set(
  FREE_MODEL_BUDGETS.filter(
    (entry) =>
      entry.provider === "zylo-api" &&
      entry.poolKey === "zylo-basic" &&
      entry.freeType !== "discontinued"
  ).map((entry) => entry.modelId)
);

let server: Server;
let baseUrl = "";
let lastModel: string | null = null;

before(async () => {
  server = createServer((req, res) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      if ((req.url || "").split("?")[0] !== "/v1/chat/completions") {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("Not Found");
        return;
      }
      if (req.headers["authorization"] !== `Bearer ${VALID_KEY}`) {
        res.writeHead(401, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Key not found: zk-i…" }));
        return;
      }
      lastModel = JSON.parse(raw).model ?? null;
      if (!lastModel || !SERVED_MODELS.has(lastModel)) {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "model not found" }));
        return;
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ choices: [{ message: { role: "assistant", content: "ok" } }] }));
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("no assigned port");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((err) => (err ? reject(err) : resolve()))
  );
});

test("#22796 a valid zylo key validates with the default probe model", async () => {
  assert.ok(SERVED_MODELS.size > 0, "the free catalog must list Zylo's Basic models");

  const result = await validateProviderApiKey({
    provider: "zylo-api",
    apiKey: VALID_KEY,
    providerSpecificData: { baseUrl },
  });

  assert.equal(lastModel, ZYLO_DEFAULT_VALIDATION_MODEL_ID);
  assert.deepEqual(result, { valid: true, error: null });
});

test("#22796 a probe model zylo no longer serves gives the reported 404", async () => {
  const result = await validateProviderApiKey({
    provider: "zylo-api",
    apiKey: VALID_KEY,
    providerSpecificData: { baseUrl, validationModelId: "gpt-oss" },
  });

  assert.equal(lastModel, "gpt-oss", "an explicit validationModelId still overrides the default");
  assert.deepEqual(result, { valid: false, error: "Validation failed: 404" });
});
