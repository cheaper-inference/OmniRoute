/**
 * tests/unit/openkodo-provider.test.ts
 *
 * OpenKodo first-class provider wiring: registry entry, hardcoded chat URL,
 * API-key catalog row, discovery class and the translate-path golden.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { getDiscoveryClass } from "../../src/lib/providerModels/discoveryClass.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resolveProviderAlias } from "../../open-sse/services/providerAlias.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const API_ROOT = "https://api.openkodo.ai/v1";
const KEY_CHECK_URL = "https://api.openkodo.ai/api/plugin/usage";

describe("openkodo provider", () => {
  it("registers openkodo as an OpenAI-compatible registry provider", () => {
    const entry = REGISTRY.openkodo;
    assert.ok(entry, "openkodo must be in the registry");
    assert.equal(entry.id, "openkodo");
    assert.equal(entry.alias, "openkodo");
    assert.equal(entry.format, "openai");
    assert.equal(entry.authType, "apikey");
    assert.equal(entry.baseUrl, `${API_ROOT}/chat/completions`);
    assert.equal(entry.modelsUrl, `${API_ROOT}/models`);
    assert.equal(entry.passthroughModels, true);
    assert.deepEqual(entry.models, []);
  });

  it("routes openkodo/<model-id> to the passthrough model id", () => {
    assert.equal(resolveProviderAlias("openkodo"), "openkodo");
    const parsed = parseModel("openkodo/qwen3-coder");
    assert.equal(parsed.provider, "openkodo");
    assert.equal(parsed.model, "qwen3-coder");
  });

  it("hardcodes the chat endpoint in PROVIDER_ENDPOINTS", () => {
    assert.equal(PROVIDER_ENDPOINTS.openkodo, `${API_ROOT}/chat/completions`);
  });

  it("lists an OpenKodo API-key catalog row with no free offer", () => {
    const row = APIKEY_PROVIDERS.openkodo;
    assert.ok(row, "openkodo must be an API-key provider");
    assert.equal(row.alias, "openkodo");
    assert.equal(row.name, "OpenKodo");
    assert.equal(row.color, "#0E7490");
    assert.equal(row.textIcon, "OK");
    assert.equal(row.website, "https://openkodo.ai");
    assert.equal(row.hasFree, false);
    assert.equal(row.passthroughModels, true);
    assert.ok(row.freeNote.includes("(checked 2026-12-19)"));
    assert.match(row.apiHint, /api\.openkodo\.ai\/v1/);
    assert.match(row.apiHint, /ok_live_/);
  });

  it("classifies openkodo as an openai-compat discovery provider", () => {
    assert.equal(getDiscoveryClass("openkodo"), "openai-compat");
  });

  it("translate-path golden records the OpenKodo chat endpoint", () => {
    const snapshot = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, "tests/snapshots/provider/translate-path.json"), "utf8")
    ) as Record<
      string,
      {
        format: string;
        url: { stream: string; nonStream: string };
        headers: { apiKey: Record<string, string> };
      }
    >;
    assert.ok(snapshot.openkodo, "openkodo must be in the translate-path golden");
    assert.equal(snapshot.openkodo.format, "openai");
    assert.equal(snapshot.openkodo.url.stream, `${API_ROOT}/chat/completions`);
    assert.equal(snapshot.openkodo.url.nonStream, `${API_ROOT}/chat/completions`);
    assert.equal(snapshot.openkodo.headers.apiKey.Authorization, "Bearer <TOK>");
  });

  it("checks the key on the authenticated usage endpoint, because /v1/models is public", async (t) => {
    assert.equal(REGISTRY.openkodo.testKeyModelsUrl, KEY_CHECK_URL);
    const calls: string[] = [];
    t.mock.method(globalThis, "fetch", async (input: unknown, init?: RequestInit) => {
      calls.push(String(input));
      if (String(input) !== KEY_CHECK_URL) return Response.json({ data: [{ id: "public-model" }] });
      return new Headers(init?.headers).get("authorization") === "Bearer unit-test-good"
        ? Response.json({ plan: "Go" })
        : Response.json({ error: { message: "Invalid key" } }, { status: 401 });
    });

    const bad = await validateProviderApiKey({ provider: "openkodo", apiKey: "unit-test-bad" });
    assert.equal(bad.valid, false);
    assert.equal(bad.error, "Invalid API key");
    const good = await validateProviderApiKey({ provider: "openkodo", apiKey: "unit-test-good" });
    assert.equal(good.valid, true);
    assert.deepEqual(calls, [KEY_CHECK_URL, KEY_CHECK_URL]);
  });
});
