import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  buildQuotaProviderLabels,
  PROVIDER_LABEL,
} from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/constants.ts";

describe("buildQuotaProviderLabels", () => {
  test("names a custom node by its name instead of the generated id", () => {
    const id = "openai-compatible-chat-95565442-1b4b-4082-b428-9503ac8ca716";
    const labels = buildQuotaProviderLabels(
      [id],
      new Map([[id, { name: "sensenova-pool", prefix: "snova" }]])
    );
    assert.equal(labels[id], "sensenova-pool");
  });

  test("falls back to the prefix when the node has no name", () => {
    const id = "anthropic-compatible-95565442-1b4b-4082-b428-9503ac8ca716";
    const labels = buildQuotaProviderLabels([id], new Map([[id, { prefix: "snova" }]]));
    assert.equal(labels[id], "snova");
  });

  test("uses a UUID-free label when the node has no name or prefix", () => {
    const id = "openai-compatible-chat-95565442-1b4b-4082-b428-9503ac8ca716";
    const labels = buildQuotaProviderLabels([id], new Map([[id, {}]]));
    assert.equal(labels[id], "Compatible (openai)");
  });

  test("keeps the built-in labels even when a node has the same id", () => {
    const labels = buildQuotaProviderLabels(
      ["codex"],
      new Map([["codex", { name: "Custom Codex" }]])
    );
    assert.deepEqual(labels, PROVIDER_LABEL);
    assert.equal(labels.codex, "OpenAI Codex");
  });
});
