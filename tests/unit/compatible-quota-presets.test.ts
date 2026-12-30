import assert from "node:assert/strict";
import test from "node:test";

import {
  buildStandardCreditsQuotaEndpoint,
  inheritCompatibleQuotaCheck,
  isCompatibleQuotaProvider,
  readCompatibleQuotaCheck,
} from "../../src/shared/utils/compatibleQuotaCheck.ts";

const options = { baseUrl: "https://example.test/v1", auth: "bearer" } as const;

test("Quota preset eligibility distinguishes compatible nodes from built-in providers", () => {
  for (const id of ["openai-compatible-demo", "anthropic-compatible-demo"]) {
    assert.equal(isCompatibleQuotaProvider(id), true);
  }
  for (const id of ["openai", "anthropic", null, 42]) {
    assert.equal(isCompatibleQuotaProvider(id), false);
  }
});

test("Quota preset inheritance uses the first marked sibling and defaults missing paths", () => {
  for (const quotaPath of [undefined, "", 42]) {
    const siblings = [
      { providerSpecificData: { quotaEndpoint: { quotaPath: "/manual" } } },
      { providerSpecificData: { quotaEndpoint: { preset: "standard-credits", quotaPath } } },
      {
        providerSpecificData: {
          quotaEndpoint: { preset: "standard-credits", quotaPath: "/later" },
        },
      },
    ];
    assert.deepEqual(readCompatibleQuotaCheck(siblings), { enabled: true, path: "/credits" });
    const data = Object.freeze({ prefix: "demo" });
    const inherited = inheritCompatibleQuotaCheck(data, siblings, options);
    assert.equal(inherited.prefix, "demo");
    assert.partialDeepStrictEqual(inherited, {
      quotaEndpoint: { quotaPath: "/credits", url: "https://example.test/v1/credits" },
    });
  }
});

test("Quota preset inheritance leaves a manually configured endpoint untouched", () => {
  const data = { quotaEndpoint: { url: "https://example.test/custom" } };
  const sibling = { providerSpecificData: { quotaEndpoint: { preset: "standard-credits" } } };
  assert.equal(inheritCompatibleQuotaCheck(data, [sibling], options), data);
});

test("Quota preset falls back to the credits path when the configured path is blank", () => {
  const endpoint = buildStandardCreditsQuotaEndpoint(" https://example.test/v1/// ", " \t ");
  assert.equal(endpoint.quotaPath, "/credits");
  assert.equal(endpoint.url, "https://example.test/v1/credits");
});
