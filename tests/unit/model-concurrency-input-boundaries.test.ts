import assert from "node:assert/strict";
import test from "node:test";

import { parseModelConcurrencyInput } from "../../src/lib/providers/modelConcurrency.ts";
import {
  MODEL_CONCURRENCY_MAX_CAP,
  MODEL_CONCURRENCY_MAX_KEY_LENGTH,
} from "../../src/shared/constants/modelConcurrency.ts";

test("separator-only input clears caps without reporting a malformed entry", () => {
  assert.deepEqual(parseModelConcurrencyInput(" , \r\n, ,\n"), { map: null, invalidEntry: null });
});

test("the last cap wins after trimming model IDs at the length limit", () => {
  const id = "m".repeat(MODEL_CONCURRENCY_MAX_KEY_LENGTH);
  const input = `${id}=1, other=2\r\n  ${id} = ${MODEL_CONCURRENCY_MAX_CAP} ,`;
  assert.deepEqual(parseModelConcurrencyInput(input), {
    map: { [id]: MODEL_CONCURRENCY_MAX_CAP, other: 2 },
    invalidEntry: null,
  });
});

test("an oversized ID or cap rejects the entire edit at the first invalid entry", () => {
  const longId = "m".repeat(MODEL_CONCURRENCY_MAX_KEY_LENGTH + 1);
  for (const entry of [`${longId}=1`, `model = ${MODEL_CONCURRENCY_MAX_CAP + 1}`]) {
    assert.deepEqual(parseModelConcurrencyInput(`valid=2,  ${entry}  \nlater=0`), {
      map: null,
      invalidEntry: entry,
    });
  }
});
