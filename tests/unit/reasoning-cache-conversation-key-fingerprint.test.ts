// The conversation cache key now goes through opaqueTokenFingerprint() instead of an inline
// incremental SHA-256. The expected keys below were computed with the former implementation, so
// keys already stored in the reasoning cache keep matching after the move.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reasoning-cache-key-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { buildAssistantMessageCacheKey } = await import("../../open-sse/services/reasoningCache.ts");

test.after(() => {
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const messages = [
  { role: "user", content: "What is 2 + 2?" },
  { role: "assistant", content: "4", reasoning_content: "simple arithmetic" },
  { role: "user", content: "And 3 + 3? ação ✓" },
  {
    role: "assistant",
    content: [{ type: "text", text: "6" }],
    tool_calls: [
      { id: "call_1", type: "function", function: { name: "calc", arguments: '{"a":3}' } },
    ],
  },
];

test("conversation cache keys are unchanged by the move to the fingerprint helper", () => {
  assert.equal(
    buildAssistantMessageCacheKey("key-scope-1", messages, 1),
    "conversation:52c98b0d5c12dd4f90e0393dfdf7205a2763c37da6f92c56b250965571f17723"
  );
  assert.equal(
    buildAssistantMessageCacheKey("key-scope-1", messages, 3, " DeepSeek ", " deepseek-v4 "),
    "conversation:1eae1bce1ddcb1e21f356fa4a211a3d6c9903201a3dfb2ff0e3b3081e3b00582"
  );
  assert.equal(
    buildAssistantMessageCacheKey("key-scope-1", messages, 3, "openai", undefined),
    "conversation:a528861e7cab8846d72326691492cc2742528c348a35c3084b80cfab1b529ba4"
  );
  assert.equal(
    buildAssistantMessageCacheKey("key-scope-1", messages, 3, undefined, "gpt-x"),
    "conversation:3a96f157ff72bafa1437822ce6caeda1d1f36f4712760c4a6d5d24a293f38f95"
  );
  assert.equal(
    buildAssistantMessageCacheKey("key-scope-1", messages, 1, null, null),
    "conversation:ccd1ce09c923e394dfe7f717f592ba36f9b4556d4f844d42ccd7f8859f74a2dc"
  );
  assert.equal(buildAssistantMessageCacheKey("  ", messages, 1), "");
});
