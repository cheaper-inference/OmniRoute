/**
 * Since `moonshot` became the canonical `kimi` provider, the `kimi` skip prefix (meant for
 * Kimi Code) also swallowed the API provider: `kimi/kimi-k3.1-pro-highspeed-max` went
 * upstream verbatim and answered 404.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("omniroute-kimi-effort-suffix-");
test.after(cleanup);

const { getModelInfo } = await import("../../src/sse/services/model.ts");

for (const prefix of ["kimi", "moonshot"]) {
  for (const effort of ["low", "high", "max"]) {
    test(`${prefix}/…-${effort} resolves to the base model with that effort`, async () => {
      const info = (await getModelInfo(`${prefix}/kimi-k3.1-pro-highspeed-${effort}`)) as {
        provider?: string;
        model?: string;
        resolvedThinkingEffort?: string;
      };
      assert.equal(info.provider, "kimi");
      assert.equal(info.model, "kimi-k3.1-pro-highspeed");
      assert.equal(info.resolvedThinkingEffort, effort);
    });
  }
}
