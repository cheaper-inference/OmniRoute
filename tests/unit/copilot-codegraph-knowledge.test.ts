import test from "node:test";
import assert from "node:assert/strict";

import {
  findCallees,
  findCallers,
  getFileContext,
  getCodeGraphStats,
  isCodeGraphAvailable,
  searchSymbols,
  type CodeGraphQueryResult,
  setCodeGraphPathForTest,
} from "../../src/lib/copilot/codegraphKnowledge.ts";

test("CodeGraph knowledge helpers fail closed when the index is unavailable", () => {
  setCodeGraphPathForTest(null);
  try {
    assert.equal(isCodeGraphAvailable(), false);

    const unavailable: CodeGraphQueryResult = {
      success: false,
      data: null,
      error: "CodeGraph DB not found",
      engine: "none",
    };
    assert.deepEqual(searchSymbols("handleChatCore"), unavailable);
    assert.deepEqual(findCallers("handleChatCore"), unavailable);
    assert.deepEqual(findCallees("handleChatCore"), unavailable);
    assert.deepEqual(getFileContext("open-sse/handlers/chatCore.ts"), unavailable);
    assert.deepEqual(getCodeGraphStats(), unavailable);
  } finally {
    setCodeGraphPathForTest(undefined);
  }
});
