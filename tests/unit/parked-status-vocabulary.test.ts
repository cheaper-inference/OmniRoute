import assert from "node:assert/strict";
import test from "node:test";
import {
  BANNED_EXPIRED_OR_DISABLED_STATUSES,
  BANNED_OR_EXPIRED_STATUSES,
  PARKED_WITH_QUOTA_EXCEPT_DEACTIVATED,
  TERMINAL_TEST_STATUSES,
  isParkedTestStatus,
} from "../../open-sse/utils/parkedStatus.ts";

test("the shared vocabulary preserves all four existing status subsets", () => {
  assert.deepEqual(
    TERMINAL_TEST_STATUSES,
    new Set(["banned", "expired", "deactivated", "credits_exhausted"])
  );
  assert.deepEqual(
    PARKED_WITH_QUOTA_EXCEPT_DEACTIVATED,
    new Set(["banned", "expired", "credits_exhausted"])
  );
  assert.deepEqual(BANNED_OR_EXPIRED_STATUSES, new Set(["banned", "expired"]));
  assert.deepEqual(BANNED_EXPIRED_OR_DISABLED_STATUSES, new Set(["disabled", "banned", "expired"]));
  assert.equal(TERMINAL_TEST_STATUSES.has(" BANNED "), false);
  assert.equal(isParkedTestStatus(" BANNED "), true);
});
