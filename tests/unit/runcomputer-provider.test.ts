/**
 * tests/unit/runcomputer-provider.test.ts
 *
 * RunComputer first-class provider wiring: registry entry, hardcoded chat URL,
 * API-key catalog row, discovery class and the translate-path golden.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it, after } from "node:test";

import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { getDiscoveryClass } from "../../src/lib/providerModels/discoveryClass.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resolveProviderAlias } from "../../open-sse/services/providerAlias.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { shutdownDbInstance } from "../../src/lib/db/core.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const API_ROOT = "https://api.runcomputer.id/v1";
const KEY_CHECK_URL = "https://api.runcomputer.id/v1/credits";

after(async () => {
  await shutdownDbInstance();
});

describe("runcomputer provider", () => {
  it("registers runcomputer as an OpenAI-compatible registry provider", () => {
    const entry = REGISTRY.runcomputer;
    assert.ok(entry, "runcomputer must be in the registry");
    assert.equal(entry.id, "runcomputer");
    assert.equal(entry.alias, "runcomputer");
    assert.equal(entry.format, "openai");
    assert.equal(entry.authType, "apikey");
    assert.equal(entry.baseUrl, `${API_ROOT}/chat/completions`);
    assert.equal(entry.modelsUrl, `${API_ROOT}/models`);
    assert.equal(entry.passthroughModels, true);
    assert.deepEqual(entry.models, []);
  });

  it("routes runcomputer/<model-id> to the passthrough model id", () => {
    assert.equal(resolveProviderAlias("runcomputer"), "runcomputer");
    const parsed = parseModel("runcomputer/claude-sonnet-4.5");
    assert.equal(parsed.provider, "runcomputer");
    assert.equal(parsed.model, "claude-sonnet-4.5");
  });

  it("hardcodes the chat endpoint in PROVIDER_ENDPOINTS", () => {
    assert.equal(PROVIDER_ENDPOINTS.runcomputer, `${API_ROOT}/chat/completions`);
  });

  it("lists a RunComputer API-key catalog row with no free offer", () => {
    const row = APIKEY_PROVIDERS.runcomputer;
    assert.ok(row, "runcomputer must be an API-key provider");
    assert.equal(row.alias, "runcomputer");
    assert.equal(row.name, "RunComputer");
    assert.equal(row.color, "#166534");
    assert.equal(row.textIcon, "RU");
    assert.equal(row.website, "https://runcomputer.id");
    assert.equal(row.hasFree, false);
    assert.equal(row.passthroughModels, true);
    assert.ok(row.freeNote.includes("(checked 2026-12-19)"));
    assert.match(row.apiHint, /api\.runcomputer\.id\/v1/);
    assert.match(row.apiHint, /IDR/);
  });

  it("classifies runcomputer as an openai-compat discovery provider", () => {
    assert.equal(getDiscoveryClass("runcomputer"), "openai-compat");
  });

  it("translate-path golden records the RunComputer chat endpoint", () => {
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
    assert.ok(snapshot.runcomputer, "runcomputer must be in the translate-path golden");
    assert.equal(snapshot.runcomputer.format, "openai");
    assert.equal(snapshot.runcomputer.url.stream, `${API_ROOT}/chat/completions`);
    assert.equal(snapshot.runcomputer.url.nonStream, `${API_ROOT}/chat/completions`);
    assert.equal(snapshot.runcomputer.headers.apiKey.Authorization, "Bearer <TOK>");
  });

  it("checks the key on the authenticated credits endpoint, because /v1/models is public", async (t) => {
    assert.equal(REGISTRY.runcomputer.testKeyModelsUrl, KEY_CHECK_URL);
    assert.match(
      REGISTRY.runcomputer.extraHeaders?.["User-Agent"] || "",
      /^OmniRoute\/1\.0/,
      "the registry must send the OmniRoute User-Agent on its key-validation probe"
    );
    const calls: string[] = [];
    const userAgents: Array<string | null> = [];
    t.mock.method(globalThis, "fetch", async (input: unknown, init?: RequestInit) => {
      calls.push(String(input));
      userAgents.push(new Headers(init?.headers).get("user-agent"));
      if (String(input) !== KEY_CHECK_URL) return Response.json({ data: [{ id: "public-model" }] });
      return new Headers(init?.headers).get("authorization") === "Bearer unit-test-good"
        ? Response.json({ data: { currency: "IDR", total_credits: 1, total_usage: 0 } })
        : Response.json({ error: { message: "Invalid key" } }, { status: 401 });
    });

    const bad = await validateProviderApiKey({ provider: "runcomputer", apiKey: "unit-test-bad" });
    assert.equal(bad.valid, false);
    assert.equal(bad.error, "Invalid API key");
    const good = await validateProviderApiKey({
      provider: "runcomputer",
      apiKey: "unit-test-good",
    });
    assert.equal(good.valid, true);
    assert.deepEqual(calls, [KEY_CHECK_URL, KEY_CHECK_URL]);
    for (const ua of userAgents) {
      assert.match(
        ua || "",
        /^OmniRoute\/1\.0/,
        `key validation must send the OmniRoute UA, got ${ua}`
      );
    }
  });
});
