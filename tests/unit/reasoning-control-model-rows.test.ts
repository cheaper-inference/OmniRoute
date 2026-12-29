import assert from "node:assert/strict";
import test from "node:test";

import { REASONING_CONTROL_MAX_MODELS } from "@/shared/reasoning/reasoningControl.ts";
import { detectReasoningControl } from "../../open-sse/utils/reasoningControl.ts";

const endpoint = { baseUrl: "https://example.test/v1" };

test("model detection ignores malformed rows and resolves nested owners", () => {
  const data = [
    null,
    "unrelated",
    { id: 1, owned_by: "vllm" },
    Object.assign([], { id: "array", owned_by: "vllm" }),
    { id: "nested", owned_by: "openai", openai: { owned_by: " SGLang " } },
  ];
  assert.deepEqual(detectReasoningControl({ data }, endpoint)?.modelBackends, { nested: "sglang" });
});

test("conflicting duplicate owners stay unresolved even after a repeated match", () => {
  const row = { id: "ambiguous", owned_by: "vllm" };
  const data = [row, { ...row, owned_by: "llamacpp" }, row];
  assert.equal(detectReasoningControl({ data }, endpoint), null);
});

test("model lists accept the configured limit and reject one additional row", () => {
  const data = Array.from({ length: REASONING_CONTROL_MAX_MODELS }, () => ({
    id: "m",
    owned_by: "vllm",
  }));
  assert.deepEqual(detectReasoningControl({ data }, endpoint)?.modelBackends, { m: "vllm" });
  data.push(data[0]);
  assert.equal(detectReasoningControl({ data }, endpoint), null);
});
