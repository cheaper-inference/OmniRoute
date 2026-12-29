import test from "node:test";
import assert from "node:assert/strict";

import { KimiExecutor } from "../../open-sse/executors/kimi.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const PROVIDERS = ["kimi-coding", "kimi-coding-apikey"] as const;
const PROTOCOLS = [FORMATS.OPENAI, FORMATS.CLAUDE] as const;
const MODELS = ["k3", "k3-256k", "k3.1-pro", "k3.1-pro-highspeed", "kimi-for-coding"] as const;

function transform(
  provider: string,
  model: string,
  protocol: string,
  body: Record<string, unknown>,
  thinkingPolicy: Record<string, unknown> = {
    supportsThinking: true,
    supportedThinkingEfforts: ["low", "high", "max"],
    defaultThinkingEffort: "max",
  }
): Record<string, unknown> {
  const executor = new KimiExecutor(provider);
  return executor.transformRequest(model, body, false, {
    apiKey: "test-key",
    providerSpecificData: {
      _omnirouteKimiTargetFormat: protocol,
      _omnirouteKimiThinking: thinkingPolicy,
    },
  }) as Record<string, unknown>;
}

test("KimiExecutor normalizes non-1 temperature to 1 on OpenAI and Anthropic paths when thinking is enabled", () => {
  for (const provider of PROVIDERS) {
    for (const model of MODELS) {
      for (const protocol of PROTOCOLS) {
        const input = {
          temperature: 0.1,
          messages: [{ role: "user", content: "handoff summary" }],
        };
        const output = transform(provider, model, protocol, input);
        assert.equal(output.temperature, 1, `${provider}/${model} (${protocol})`);
        assert.equal(input.temperature, 0.1, "must not mutate caller payload");

        const omitted = transform(provider, model, protocol, {
          messages: [{ role: "user", content: "hi" }],
        });
        assert.equal(
          Object.hasOwn(omitted, "temperature"),
          false,
          `${provider}/${model} (${protocol}) should not inject temperature when omitted`
        );
      }
    }
  }
});

test("KimiExecutor preserves custom temperature when thinking is explicitly disabled (#18038)", () => {
  for (const provider of PROVIDERS) {
    for (const protocol of PROTOCOLS) {
      const k31Disabled = transform(provider, "k3.1-pro", protocol, {
        temperature: 0.6,
        enable_thinking: false,
        messages: [{ role: "user", content: "fast reply" }],
      });
      assert.equal(
        (k31Disabled.thinking as Record<string, unknown>)?.type,
        "disabled",
        `${provider} k3.1-pro (${protocol})`
      );
      assert.equal(k31Disabled.temperature, 0.6, `${provider} k3.1-pro (${protocol})`);

      const k3Disabled = transform(provider, "k3", protocol, {
        temperature: 0.3,
        reasoning_effort: "off",
        messages: [{ role: "user", content: "fast reply" }],
      });
      assert.equal(
        (k3Disabled.thinking as Record<string, unknown>)?.type,
        "disabled",
        `${provider} k3 (${protocol})`
      );
      assert.equal(k3Disabled.temperature, 0.3, `${provider} k3 (${protocol})`);
    }
  }
});

test("KimiExecutor clamps temperature when alwaysThinking overrides thinking-off and preserves it when supportsThinking is false", () => {
  for (const protocol of PROTOCOLS) {
    const forcedThinking = transform(
      "kimi-coding-apikey",
      "kimi-for-coding",
      protocol,
      {
        temperature: 0.2,
        reasoning_effort: "off",
        messages: [{ role: "user", content: "hi" }],
      },
      {
        supportsThinking: true,
        alwaysThinking: true,
        supportedThinkingEfforts: ["medium", "high"],
        defaultThinkingEffort: "medium",
      }
    );
    assert.equal((forcedThinking.thinking as Record<string, unknown>)?.type, "enabled");
    assert.equal(forcedThinking.temperature, 1, `alwaysThinking (${protocol})`);

    const nonThinking = transform(
      "kimi-coding",
      "kimi-non-thinking",
      protocol,
      {
        temperature: 0.4,
        messages: [{ role: "user", content: "hi" }],
      },
      { supportsThinking: false }
    );
    assert.equal(nonThinking.temperature, 0.4, `supportsThinking=false (${protocol})`);
  }
});
