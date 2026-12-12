// #22095: the connection is parked with rateLimitedUntil but keeps testStatus "active", so the
// provider page's status presentation would show a green "Connected" row while routing already
// excludes it. The organization-policy error type must surface a warning before the active
// check, and the normal connected row returns once the cooldown/probe clears lastErrorType.
import test from "node:test";
import assert from "node:assert/strict";

const { getStatusPresentation } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/components/connectionRowStatus.ts");

const t = (key: string) => key;

test("#22095 an active connection with an organization-policy block is not shown as connected", () => {
  const presentation = getStatusPresentation(
    { testStatus: "active", lastErrorType: "organization_policy_block" },
    "active",
    false,
    t
  );

  assert.equal(presentation.statusVariant, "warning");
  assert.equal(presentation.statusLabel, "Organization policy block");
  assert.equal(presentation.errorType, "organization_policy_block");
});

test("#22095 the warning disappears once the stored error is cleared", () => {
  const presentation = getStatusPresentation({ testStatus: "active" }, "active", false, t);

  assert.equal(presentation.statusVariant, "success");
  assert.equal(presentation.statusLabel, "statusConnected");
});
