/**
 * qwen-cloud-token-plan ("Qwen (Alibaba) Token Plan") pointed inference and validation at two
 * DIFFERENT hosts.
 *
 * #10290 moved the open-sse registry to the Token Plan host, but the dashboard's key
 * validation resolves its URL through ALIBABA_PROVIDER_REGION_ENDPOINTS, which still held
 * the legacy Coding Plan host. Verified live 2026-08-18 with a valid Token Plan key:
 *
 *   coding-intl.dashscope.aliyuncs.com   → 401 invalid_api_key
 *   token-plan.ap-southeast-1.maas...    → 429 Throttling.AllocationQuota (auth OK)
 *
 * validateQwenCloudTokenPlanProvider maps 401/403 to "Invalid API key", so a perfectly
 * good key was rejected at add-connection time while the very same key worked for
 * inference. These tests pin the two paths together.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { DEFAULT_PROVIDER_BASE_URLS } from "../../src/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers.ts";
import {
  ALIBABA_PROVIDER_ENDPOINTS,
  resolveAlibabaProviderBaseUrl,
} from "../../src/shared/constants/alibabaProviderRegions.ts";

const LEGACY_CODING_PLAN_HOST = "coding-intl.dashscope.aliyuncs.com";

test("validation resolves the same host the inference registry dispatches to", () => {
  const registryBaseUrl = REGISTRY["qwen-cloud-token-plan"].baseUrl;
  const resolved = resolveAlibabaProviderBaseUrl("qwen-cloud-token-plan", {
    region: "global-sg",
  });

  assert.equal(
    `${resolved}/chat/completions`,
    registryBaseUrl,
    "the dashboard would validate the key against a different host than inference uses"
  );
});

test("no default endpoint still points at the Coding Plan host", () => {
  // The catalog entry is a TOKEN Plan; Coding Plan keys are a different product and the
  // legacy host rejects Token Plan keys outright. Compare parsed hostnames, not URL
  // substrings (CodeQL js/incomplete-url-substring-sanitization).
  assert.notEqual(
    new URL(PROVIDER_ENDPOINTS["qwen-cloud-token-plan"]).hostname,
    LEGACY_CODING_PLAN_HOST,
    "PROVIDER_ENDPOINTS still defaults to the legacy Coding Plan host"
  );
  assert.notEqual(
    new URL(DEFAULT_PROVIDER_BASE_URLS["qwen-cloud-token-plan"]).hostname,
    LEGACY_CODING_PLAN_HOST,
    "the dashboard base-URL placeholder still shows the legacy Coding Plan host"
  );
  for (const region of ["global-sg", "china-beijing"] as const) {
    assert.notEqual(
      new URL(ALIBABA_PROVIDER_ENDPOINTS["qwen-cloud-token-plan"][region]).hostname,
      LEGACY_CODING_PLAN_HOST,
      `region ${region} still maps to the legacy Coding Plan host`
    );
  }
});

test("both regions use the OpenAI-compatible root, and the other protocols are on the same host", () => {
  for (const region of ["global-sg", "china-beijing"] as const) {
    assert.ok(
      ALIBABA_PROVIDER_ENDPOINTS["qwen-cloud-token-plan"][region].endsWith("/compatible-mode/v1"),
      `region ${region} must keep the /compatible-mode/v1 root`
    );
  }
  const { origin } = new URL(ALIBABA_PROVIDER_ENDPOINTS["qwen-cloud-token-plan"]["global-sg"]);
  assert.deepEqual(
    Object.fromEntries(
      REGISTRY["qwen-cloud-token-plan"].alternateFormats!.map(({ format, baseUrl }) => [
        format,
        baseUrl,
      ])
    ),
    {
      "openai-responses": `${origin}/compatible-mode/v1/responses`,
      claude: `${origin}/apps/anthropic/v1/messages`,
    }
  );
});

test("a saved legacy preset URL still follows the region selector", () => {
  // Migration guard: connections created before the fix carry the legacy host in
  // providerSpecificData.baseUrl. isFamilyPresetUrl must keep recognizing it as a
  // preset — otherwise it is treated as a deliberate custom URL and the connection
  // stays pinned to the host that rejects its key, with no way out but manual editing.
  const legacyPreset = "https://coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1";

  assert.equal(
    resolveAlibabaProviderBaseUrl("qwen-cloud-token-plan", {
      region: "global-sg",
      baseUrl: legacyPreset,
    }),
    ALIBABA_PROVIDER_ENDPOINTS["qwen-cloud-token-plan"]["global-sg"],
    "a stored legacy preset must not pin the connection to the dead host"
  );
});

test("a genuinely custom base URL still wins over the region preset", () => {
  const custom = "https://my-gateway.internal/apps/anthropic/v1";
  assert.equal(
    resolveAlibabaProviderBaseUrl("qwen-cloud-token-plan", {
      region: "global-sg",
      baseUrl: custom,
    }),
    custom
  );
});
