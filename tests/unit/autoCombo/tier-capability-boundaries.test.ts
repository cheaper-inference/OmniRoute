import { expect, it } from "vitest";

import { deriveTierFromCapabilities } from "../../../open-sse/services/autoCombo/tierFitness.ts";

it("requires a known context of at least 128000 tokens for the standard tool tier", () => {
  const capabilities = { reasoning: false, tool_call: true };
  for (const limit_context of [null, 127_999]) {
    expect(deriveTierFromCapabilities({ ...capabilities, limit_context })).toBe("fast");
  }
  for (const limit_context of [128_000, 256_000]) {
    expect(deriveTierFromCapabilities({ ...capabilities, limit_context })).toBe("standard");
  }
});

it("does not promote a large context alone when tool support is absent or unknown", () => {
  for (const tool_call of [false, null]) {
    expect(deriveTierFromCapabilities({ reasoning: null, tool_call, limit_context: 256_000 })).toBe(
      "budget"
    );
  }
});

it("prioritizes reasoning capability independently of tool and context metadata", () => {
  const capabilities = { tool_call: true, limit_context: null };
  expect(deriveTierFromCapabilities({ ...capabilities, reasoning: null })).toBe("fast");
  expect(deriveTierFromCapabilities({ ...capabilities, reasoning: true })).toBe("premium");
  expect(
    deriveTierFromCapabilities({ reasoning: true, tool_call: null, limit_context: null })
  ).toBe("premium");
});
