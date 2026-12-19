/**
 * Plain anthropic-compatible-<uuid> relays could not share one System Transforms
 * pipeline: only an exact node-id key matched, and the Routing UI offered no
 * generic entry. `systemTransforms.providers["anthropic-compatible"]` now applies
 * to every anthropic-compatible-* node that has no exact entry. The CC bridge
 * (anthropic-compatible-cc-*) keeps its own key and stays handled downstream.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const {
  applyProviderSystemTransforms,
  isSystemTransformsHandledDownstream,
  PROVIDER_ANTHROPIC_COMPATIBLE,
  PROVIDER_CC_BRIDGE,
} = await import("../../open-sse/services/systemTransforms.ts");

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const NODE = "anthropic-compatible-6c7cddc6-b99b-4f33-83f4-5efbb368d998";
const appendOp = (text: string) => ({ kind: "append_system_block", text, idempotencyKey: text });

function body() {
  return {
    model: "claude-opus-5-5",
    messages: [
      { role: "system", content: "base" },
      { role: "user", content: "hi" },
    ],
  };
}

function systemText(result: { body: Record<string, unknown> }): string {
  const messages = result.body.messages as Array<{ role: string; content: unknown }>;
  return JSON.stringify(messages.filter((m) => m.role === "system"));
}

test("the generic anthropic-compatible entry applies to an anthropic-compatible-<uuid> node", () => {
  assert.equal(PROVIDER_ANTHROPIC_COMPATIBLE, "anthropic-compatible");
  const result = applyProviderSystemTransforms(NODE, body(), {
    providers: { "anthropic-compatible": { enabled: true, pipeline: [appendOp("generic-rule")] } },
  });
  assert.match(systemText(result), /generic-rule/);
});

test("an exact node-id entry wins over the generic one", () => {
  const result = applyProviderSystemTransforms(NODE, body(), {
    providers: {
      "anthropic-compatible": { enabled: true, pipeline: [appendOp("generic-rule")] },
      [NODE]: { enabled: true, pipeline: [appendOp("node-rule")] },
    },
  });
  const text = systemText(result);
  assert.match(text, /node-rule/);
  assert.doesNotMatch(text, /generic-rule/);
});

test("a disabled generic entry is a no-op", () => {
  const result = applyProviderSystemTransforms(NODE, body(), {
    providers: { "anthropic-compatible": { enabled: false, pipeline: [appendOp("generic-rule")] } },
  });
  assert.doesNotMatch(systemText(result), /generic-rule/);
});

test("the CC bridge keeps its own key and is not picked up by the generic entry", () => {
  const cc = `${PROVIDER_CC_BRIDGE}-0df288b3-ef8e-44bc-852e-000000000000`;
  assert.equal(isSystemTransformsHandledDownstream(cc), true);
  assert.equal(isSystemTransformsHandledDownstream(NODE), false);
  const result = applyProviderSystemTransforms(cc, body(), {
    providers: { "anthropic-compatible": { enabled: true, pipeline: [appendOp("generic-rule")] } },
  });
  assert.doesNotMatch(systemText(result), /generic-rule/);
});

test("other providers are not matched by the anthropic-compatible prefix", () => {
  const result = applyProviderSystemTransforms("openai-compatible-chat-1234", body(), {
    providers: { "anthropic-compatible": { enabled: true, pipeline: [appendOp("generic-rule")] } },
  });
  assert.doesNotMatch(systemText(result), /generic-rule/);
});

test("the Routing UI offers the generic anthropic-compatible entry in Add provider", () => {
  const src = readFileSync(
    join(repoRoot, "src/app/(dashboard)/dashboard/settings/components/RoutingTab.tsx"),
    "utf8"
  );
  assert.match(src, /const PROVIDER_ANTHROPIC_COMPATIBLE = "anthropic-compatible";/);
  assert.match(src, /entries\.push\(\{ id: PROVIDER_ANTHROPIC_COMPATIBLE,/);
});
