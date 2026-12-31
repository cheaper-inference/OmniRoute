import { describe, it } from "node:test";
import assert from "node:assert";

describe("Gitlawb Opengateway providers", () => {
  describe("gitlawb (xiaomi-mimo)", () => {
    it("should be registered in APIKEY_PROVIDERS", async () => {
      const { APIKEY_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
      const provider = APIKEY_PROVIDERS["gitlawb"];
      assert.ok(provider, "gitlawb should exist in APIKEY_PROVIDERS");
      assert.strictEqual(provider.id, "gitlawb");
      assert.strictEqual(provider.alias, "glb");
      assert.ok(provider.name.includes("Gitlawb"));
      // https://twigpine.com/opengateway/docs (2026-11-27): new MiMo allowance with a zero balance.
      assert.strictEqual(provider.hasFree, true);
    });

    it("should have registry entry with correct baseUrl", async () => {
      const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
      const entry = REGISTRY["gitlawb"];
      assert.ok(entry, "gitlawb should exist in REGISTRY");
      // https://twigpine.com/opengateway/docs (2026-11-27): OpenAI-compatible endpoint.
      assert.strictEqual(entry.baseUrl, "https://api.twigpine.com/v1/chat/completions");
      assert.strictEqual(entry.modelsUrl, "https://api.twigpine.com/v1/models");
      assert.strictEqual(entry.format, "openai");
      assert.strictEqual(entry.executor, "default");
      assert.strictEqual(entry.authType, "apikey");
    });

    it("should use bearer auth without client impersonation headers", async () => {
      const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
      const entry = REGISTRY["gitlawb"];
      // https://twigpine.com/opengateway/docs (2026-11-27) only asks for bearer auth.
      assert.equal(entry.authHeader, "bearer");
      for (const name of ["user-agent", "x-title", "http-referer"]) {
        assert.ok(
          ![...Object.keys(entry.headers ?? {}), ...Object.keys(entry.extraHeaders ?? {})].some(
            (key) => key.toLowerCase() === name
          ),
          name
        );
      }
    });

    it("should list MiMo models", async () => {
      const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
      const entry = REGISTRY["gitlawb"];
      assert.ok(
        entry.models.length >= 5,
        `should have at least 5 models, got ${entry.models.length}`
      );
      // https://api.twigpine.com/v1/models (2026-11-27): the old short ID remains an alias.
      const pro = entry.models.find((m: any) => m.id === "mimo-v2.5-pro");
      assert.ok(pro, "mimo-v2.5-pro should be listed");
      const canonicalPro = entry.models.find((m) => m.id === "xiaomi/mimo-v2.6-pro");
      assert.ok(canonicalPro, "xiaomi/mimo-v2.6-pro should be listed");
      assert.strictEqual(canonicalPro.contextLength, 262144);
      assert.strictEqual(canonicalPro.toolCalling, true);
    });
  });

  it("gitlawb should pass schema validation without its retired GMI Cloud duplicate", async () => {
    const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
    assert.ok(AI_PROVIDERS["gitlawb"], "gitlawb should be in AI_PROVIDERS");
    assert.equal(AI_PROVIDERS["gitlawb-gmi"], undefined);
  });
});
