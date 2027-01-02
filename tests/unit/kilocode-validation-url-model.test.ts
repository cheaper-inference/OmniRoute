import test from "node:test";
import assert from "node:assert/strict";

import { resolveKilocodeChatUrl } from "../../src/lib/providers/validation/kilocode.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import {
  KILOCODE_DEFAULT_VALIDATION_MODEL,
  resolveKilocodeValidationModel,
} from "../../src/lib/providers/kilocodeValidationModel.ts";

// #16298 — the Kilo Code validation probe must hit EXACTLY the route the executor
// would hit, and must probe a model every account can serve: a paid model answers 402
// for an account without credit, which the probe would report as an invalid key.
//
// The live route (verified against the real upstream):
//   https://api.kilo.ai/api/openrouter/chat/completions

test("#16298: resolveKilocodeChatUrl resolves the live Kilo Code chat route", () => {
  assert.equal(
    resolveKilocodeChatUrl("https://api.kilo.ai/api/openrouter/chat/completions"),
    "https://api.kilo.ai/api/openrouter/chat/completions"
  );
});

test("#16298: resolveKilocodeChatUrl accepts a custom base URL", () => {
  assert.equal(
    resolveKilocodeChatUrl("https://proxy.example.com/api/openrouter"),
    "https://proxy.example.com/api/openrouter/v1/chat/completions"
  );
  assert.equal(
    resolveKilocodeChatUrl("https://proxy.example.com/api/openrouter/chat/completions"),
    "https://proxy.example.com/api/openrouter/chat/completions"
  );
});

test("#16298: an empty base URL resolves to an empty URL (no probe against a garbage host)", () => {
  assert.equal(resolveKilocodeChatUrl(""), "");
  assert.equal(resolveKilocodeChatUrl("   "), "");
});

test("#16298: the Kilo Code probe model is the free router", () => {
  assert.equal(resolveKilocodeValidationModel(), KILOCODE_DEFAULT_VALIDATION_MODEL);
  assert.equal(KILOCODE_DEFAULT_VALIDATION_MODEL, "openrouter/free");
});

test("#16298: a connection can override the probe model", () => {
  assert.equal(
    resolveKilocodeValidationModel({ validationModelId: "  anthropic/claude-sonnet-5  " }),
    "anthropic/claude-sonnet-5"
  );
});

test("#16298: a malformed validationModelId falls back to the default", () => {
  for (const bad of [undefined, null, "", "   ", 42, {}, []]) {
    assert.equal(
      resolveKilocodeValidationModel({ validationModelId: bad }),
      KILOCODE_DEFAULT_VALIDATION_MODEL,
      `a malformed override (${JSON.stringify(bad)}) must not reach the upstream`
    );
  }
});

test("#16298: the validator resolves EXACTLY the URL the executor would request", () => {
  // The strongest form of the URL contract: the probe and the real request must
  // agree on the endpoint, otherwise a valid key can be reported as invalid (or an
  // invalid key can pass) purely because the two paths disagree.
  const cases: { provider: "kilocode"; baseUrl: string }[] = [
    { provider: "kilocode", baseUrl: "https://proxy.example.com" },
    { provider: "kilocode", baseUrl: "https://api.kilo.ai/api/openrouter/chat/completions" },
    { provider: "kilocode", baseUrl: "https://api.kilo.ai/api/openrouter" },
    { provider: "kilocode", baseUrl: "https://proxy.example.com/api/openrouter" },
  ];

  for (const { provider, baseUrl } of cases) {
    const executor = new DefaultExecutor(provider);
    const executorUrl = executor.buildUrl("test-model", true, 0, {
      providerSpecificData: { baseUrl },
    });
    const validatorUrl = resolveKilocodeChatUrl(baseUrl);
    assert.equal(
      validatorUrl,
      executorUrl,
      `${provider} with base URL ${baseUrl}: the probe must hit the same route as the executor`
    );
  }
});
