import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const directory = mkdtempSync(join(tmpdir(), "inbox-entries-"));
const previous = process.env.DATA_DIR;
process.env.DATA_DIR = directory;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { listUnseenModels } = await import("../../src/lib/db/seenModels.ts");
const { recordSyncedModelsForInbox: record } = await import("../../src/lib/newModelsInbox.ts");

test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(directory, { recursive: true, maxRetries: 5 });
});

test("an unreadable entry discards the batch without logging its thrown value", (t) => {
  record("openai", ["seed"]);
  const warn = t.mock.method(console, "warn", () => {});
  const malformed = {
    get id(): never {
      throw { detail: "private" };
    },
  };
  record("openai", Object.freeze(["partial", malformed]));
  assert.deepEqual(
    warn.mock.calls.map((call) => call.arguments),
    [["[NewModelsInbox] Failed to record synced models for openai:", "unknown error"]]
  );
  assert.deepEqual(listUnseenModels(), []);
  record("openai", Object.freeze([false, { id: 123 }, { id: "next" }]));
  assert.deepEqual(
    listUnseenModels().map((entry) => entry.modelId),
    ["next"]
  );
});
