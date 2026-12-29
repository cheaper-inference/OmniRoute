/**
 * #3955 — Compression must not wreck automatic prefix caching.
 *
 * OpenAI / Codex (and other OpenAI-format providers with automatic prompt caching)
 * cache the longest matching prefix of a request WITHOUT any explicit `cache_control`
 * markers in the body. The old cache-aware guard only protected the cacheable prefix
 * when BOTH `isCachingProvider` AND `hasCacheControl` were true, so for automatic-cache
 * providers (no `cache_control` markers) the guard was skipped. With compression active
 * and `preserveSystemPrompt: false` (or a prefix-compressing mode) this rewrote the
 * system prompt / earliest messages and guaranteed a cache miss — higher token spend
 * through OmniRoute than going direct.
 *
 * Fix: `isCachingProvider` ALONE is sufficient to protect the prefix (skipSystemPrompt),
 * independent of explicit `cache_control`. A non-caching provider is unaffected.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "../../open-sse/services/compression/cachingAware.ts";
import type { CachingDetectionContext } from "../../open-sse/services/compression/cachingAware.ts";
import { resolveCacheAwareConfig } from "../../open-sse/services/compression/strategySelector.ts";
import type { CompressionConfig } from "../../open-sse/services/compression/types.ts";
import {
  providerHonorsOpenAIFormatCacheControl,
  providerSupportsCaching,
  providerUsesAutomaticPrefixCaching,
} from "../../open-sse/utils/cacheControlPolicy.ts";

const LONG_SYSTEM_PROMPT =
  "You are a meticulous coding assistant. ".repeat(64) +
  "Follow every instruction precisely and never omit details.";

function autoCacheBody(model: string) {
  // NOTE: deliberately NO cache_control markers anywhere — this mirrors how
  // OpenAI / Codex automatic prefix caching works (the prefix is cached implicitly).
  return {
    model,
    messages: [
      { role: "system", content: LONG_SYSTEM_PROMPT },
      { role: "user", content: "Refactor this function for clarity." },
    ],
  };
}

function cfg(overrides: Partial<CompressionConfig> = {}): CompressionConfig {
  return {
    enabled: true,
    defaultMode: "aggressive",
    autoTriggerTokens: 0,
    cacheMinutes: 5,
    preserveSystemPrompt: true,
    comboOverrides: {},
    ...overrides,
  } as CompressionConfig;
}

describe("#3955 automatic-cache prefix protection (no explicit cache_control)", () => {
  it("treats openai as a caching provider for automatic prefix caching", () => {
    const ctx = detectCachingContext(autoCacheBody("openai/gpt-4o"), { provider: "openai" });
    assert.equal(ctx.hasCacheControl, false, "no explicit cache_control markers present");
    assert.equal(ctx.isCachingProvider, true, "openai has automatic prefix caching");
  });

  it("treats codex as a caching provider for automatic prefix caching", () => {
    const ctx = detectCachingContext(autoCacheBody("codex/gpt-5-codex"), { provider: "codex" });
    assert.equal(ctx.hasCacheControl, false);
    assert.equal(ctx.isCachingProvider, true, "codex has automatic prefix caching");
  });

  it("skips/protects the system prompt for an auto-cache provider WITHOUT cache_control", () => {
    const ctx = detectCachingContext(autoCacheBody("openai/gpt-4o"), { provider: "openai" });
    const result = getCacheAwareStrategy("aggressive", ctx);
    // The cacheable prefix must be preserved even though no cache_control markers exist.
    assert.equal(result.skipSystemPrompt, true);
    // Prefix-compressing modes are downgraded so the cacheable prefix is not rewritten.
    assert.equal(result.strategy, "standard");
    assert.equal(result.deterministicOnly, true);
  });

  it("protects codex the same way (ultra downgraded, system prompt skipped)", () => {
    const ctx = detectCachingContext(autoCacheBody("codex/gpt-5-codex"), { provider: "codex" });
    const result = getCacheAwareStrategy("ultra", ctx);
    assert.equal(result.skipSystemPrompt, true);
    assert.equal(result.strategy, "standard");
  });

  it("forces preserveSystemPrompt on for an auto-cache request that disabled it", () => {
    // This is the end-to-end cache-miss scenario from #3955: compression active,
    // preserveSystemPrompt explicitly off, automatic-cache provider, no cache_control.
    const out = resolveCacheAwareConfig(
      cfg({ preserveSystemPrompt: false }),
      autoCacheBody("openai/gpt-4o"),
      { provider: "openai" }
    );
    assert.equal(out.preserveSystemPrompt, true, "cacheable prefix must stay uncompressed");
  });

  it("protects an Antigravity Gemini prefix without explicit cache_control", () => {
    const body = autoCacheBody("gemini-3.7-flash");
    const ctx = detectCachingContext(body, {
      provider: "antigravity",
      model: "gemini-3.7-flash",
      geminiPromptCacheMode: "implicit",
    });
    assert.equal(ctx.isCachingProvider, true);

    const out = resolveCacheAwareConfig(cfg({ preserveSystemPrompt: false }), body, {
      provider: "antigravity",
      model: "gemini-3.7-flash",
      geminiPromptCacheMode: "implicit",
    });
    assert.equal(out.preserveSystemPrompt, true);
  });

  for (const provider of ["gemini", "vertex", "vertex-partner"]) {
    it(`applies implicit Gemini cache protection on ${provider}`, () => {
      const model = "gemini-4-neon";
      const targetFormat = "gemini";
      const geminiPromptCacheMode = "implicit";
      const body = autoCacheBody(model);
      const context = { provider, model, targetFormat, geminiPromptCacheMode } as const;
      const denied = { supportsPromptCaching: false };
      const allowed = { supportsPromptCaching: true };

      assert.equal(providerSupportsCaching(provider, targetFormat, null, model, "implicit"), true);
      assert.equal(providerUsesAutomaticPrefixCaching(provider, null, model, "implicit"), true);
      assert.equal(detectCachingContext(body, context).isCachingProvider, true);
      assert.equal(detectCachingContext(body, context).usesAutomaticPrefixCaching, true);
      assert.equal(
        resolveCacheAwareConfig(cfg({ preserveSystemPrompt: false }), body, context)
          .preserveSystemPrompt,
        true
      );

      assert.equal(
        providerSupportsCaching(provider, targetFormat, denied, model, "implicit"),
        false
      );
      assert.equal(providerUsesAutomaticPrefixCaching(provider, denied, model, "implicit"), false);
      assert.equal(providerHonorsOpenAIFormatCacheControl(provider, null, model), false);

      const off = { ...context, geminiPromptCacheMode: "off" } as const;
      assert.equal(detectCachingContext(body, off).isCachingProvider, false);
      assert.equal(detectCachingContext(body, off).usesAutomaticPrefixCaching, false);
      assert.equal(
        detectCachingContext(body, { ...off, connectionCacheOverride: allowed }).isCachingProvider,
        true
      );
    });
  }

  it("keeps Vertex Claude and non-Gemini Google models out of implicit prefix caching", () => {
    for (const provider of ["vertex", "vertex-partner"]) {
      const claude = detectCachingContext(autoCacheBody("claude-opus-4-6"), {
        provider,
        targetFormat: "claude",
        geminiPromptCacheMode: "implicit",
      });
      assert.equal(claude.isCachingProvider, true);
      assert.equal(claude.usesAutomaticPrefixCaching, false);
    }
    for (const [provider, model, targetFormat] of [
      ["gemini", "models/gemma-3-27b-it", "gemini"],
      ["vertex", "publishers/anthropic/models/claude-opus-4-6", "claude"],
      ["vertex-partner", "publishers/mistralai/models/mistral-large", "openai"],
    ]) {
      const context = detectCachingContext(autoCacheBody(model), {
        provider,
        targetFormat,
        geminiPromptCacheMode: "implicit",
      });
      assert.equal(context.usesAutomaticPrefixCaching, false, `${provider}/${model}`);
    }
  });

  it("keeps unrelated provider protection unchanged when Gemini mode is off", () => {
    const ctx = detectCachingContext(autoCacheBody("openai/gpt-4o"), {
      provider: "openai",
      geminiPromptCacheMode: "off",
    });
    assert.equal(ctx.isCachingProvider, true);
    assert.equal(
      detectCachingContext(autoCacheBody("codex/gpt-5-codex"), { provider: "codex" })
        .isCachingProvider,
      true
    );
  });

  it("defaults Gemini mode to off and never protects an Antigravity Gemini prefix", () => {
    for (const context of [undefined, { geminiPromptCacheMode: null }]) {
      for (const model of ["antigravity/gemini-4-hydrogen-high", "agy/gemini-3.8-flash"]) {
        const body = autoCacheBody(model);
        const ctx = detectCachingContext(body, context);
        assert.equal(ctx.hasCacheControl, false, model);
        assert.equal(ctx.isCachingProvider, false, model);
        assert.equal(ctx.usesAutomaticPrefixCaching, false, model);
        assert.equal(
          resolveCacheAwareConfig(cfg({ preserveSystemPrompt: false }), body, context)
            .preserveSystemPrompt,
          false,
          model
        );
      }
    }
  });

  it("protects the Antigravity Gemini system prefix once implicit mode is switched on", () => {
    for (const model of ["antigravity/gemini-4-hydrogen-high", "agy/gemini-3.8-flash"]) {
      const body = autoCacheBody(model);
      const context = { geminiPromptCacheMode: "implicit" } as const;
      const detected = detectCachingContext(body, context);
      assert.equal(detected.hasCacheControl, false, model);
      assert.equal(detected.isCachingProvider, true, model);
      assert.equal(detected.usesAutomaticPrefixCaching, true, model);
      assert.equal(
        resolveCacheAwareConfig(cfg({ preserveSystemPrompt: false }), body, context)
          .preserveSystemPrompt,
        true,
        model
      );
    }
  });

  it("keeps explicit off and non-Gemini models out of Antigravity prefix protection", () => {
    for (const [model, geminiPromptCacheMode] of [
      ["antigravity/gemini-4-hydrogen-high", "off"],
      ["agy/claude-sonnet-4-6", "implicit"],
      ["antigravity/gpt-5.5", "implicit"],
    ] as const) {
      const body = autoCacheBody(model);
      const context = { geminiPromptCacheMode };
      const ctx = detectCachingContext(body, context);
      assert.equal(ctx.isCachingProvider, false, model);
      assert.equal(ctx.usesAutomaticPrefixCaching, false, model);
      assert.equal(
        resolveCacheAwareConfig(cfg({ preserveSystemPrompt: false }), body, context)
          .preserveSystemPrompt,
        false,
        model
      );
    }
  });

  it("preserves explicit connection behavior independently of automatic eligibility", () => {
    const body = autoCacheBody("agy/gemini-3.8-flash");
    const connectionCacheOverride = {
      supportsPromptCaching: true,
      cacheControlPassthrough: "claude-format",
    } as const;
    const explicit = detectCachingContext(body, {
      connectionCacheOverride,
      geminiPromptCacheMode: "implicit",
    });
    assert.equal(explicit.isCachingProvider, true);
    assert.equal(explicit.usesAutomaticPrefixCaching, false);

    const disabled = detectCachingContext(body, {
      connectionCacheOverride: { supportsPromptCaching: false },
      geminiPromptCacheMode: "implicit",
    });
    assert.equal(disabled.isCachingProvider, false);
    assert.equal(disabled.usesAutomaticPrefixCaching, false);
  });

  it("leaves a NON-caching provider unaffected (no prefix protection without cache_control)", () => {
    const ctx = detectCachingContext(autoCacheBody("google/gemini-2.5-pro"), {
      provider: "google",
    });
    assert.equal(ctx.isCachingProvider, false);
    const result = getCacheAwareStrategy("aggressive", ctx);
    assert.equal(result.skipSystemPrompt, false);
    assert.equal(result.strategy, "aggressive");
    assert.equal(result.deterministicOnly, false);

    // And the config is left untouched (preserveSystemPrompt stays false).
    const out = resolveCacheAwareConfig(
      cfg({ preserveSystemPrompt: false }),
      autoCacheBody("google/gemini-2.5-pro"),
      { provider: "google" }
    );
    assert.equal(out.preserveSystemPrompt, false);
  });

  it("still protects explicit cache_control providers (existing #3890 behavior intact)", () => {
    const ctx = detectCachingContext(
      {
        messages: [
          { role: "system", content: "x", cache_control: { type: "ephemeral" } },
          { role: "user", content: "hi" },
        ],
      },
      { provider: "anthropic", targetFormat: "claude" }
    );
    assert.equal(ctx.hasCacheControl, true);
    const result = getCacheAwareStrategy("aggressive", ctx);
    assert.equal(result.skipSystemPrompt, true);
    assert.equal(result.strategy, "standard");
  });
});

describe("CachingDetectionContext — chatCore construction shape", () => {
  it("accepts the typed cacheCtx object chatCore builds before resolveCacheAwareConfig", () => {
    const cacheCtx: CachingDetectionContext = {
      provider: "google",
      targetFormat: "gemini",
      model: "gemini-2.5-flash",
      geminiPromptCacheMode: "implicit",
      connectionCacheOverride: null,
    };
    const out = resolveCacheAwareConfig(
      cfg({ preserveSystemPrompt: false }),
      autoCacheBody("gemini-2.5-flash"),
      cacheCtx
    );
    assert.equal(typeof out.preserveSystemPrompt, "boolean");
    assert.equal(out.defaultMode, "aggressive");
  });

  it("keeps an explicit off mode inside the supported literal union", () => {
    const cacheCtx: CachingDetectionContext = {
      provider: "google",
      targetFormat: "gemini",
      model: "gemini-2.5-flash",
      geminiPromptCacheMode: "off",
      connectionCacheOverride: null,
    };
    const out = resolveCacheAwareConfig(
      cfg({ preserveSystemPrompt: false }),
      autoCacheBody("gemini-2.5-flash"),
      cacheCtx
    );
    assert.equal(typeof out.preserveSystemPrompt, "boolean");
  });
});
