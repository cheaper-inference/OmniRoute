// #22095: Anthropic OAuth answers some 403s with
// "OAuth authentication is currently not allowed for this organization." — an
// organization-level policy/billing block, not an account ban. The reporter watched the same
// unmodified credential serve again after the payment/plan issue cleared, while the dashboard
// showed "Banned / Sandbox Violation" + "403 Banned". resolveTerminalConnectionStatus() must
// not park that connection as `banned`; a genuine forbidden body still must.
import test from "node:test";
import assert from "node:assert/strict";

const { resolveTerminalConnectionStatus } =
  await import("../../src/sse/services/authTerminalStatus.ts");

const ORG_POLICY_BODY =
  "[403]: OAuth authentication is currently not allowed for this organization.";

test("#22095 an organization-policy 403 does not park the connection as banned", () => {
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: false },
      "forbidden",
      "claude",
      false,
      ORG_POLICY_BODY
    ),
    null
  );
});

test("#22095 the carve-out wins over a permanent fallback verdict", () => {
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: true },
      "forbidden",
      "claude",
      false,
      ORG_POLICY_BODY
    ),
    null,
    "the body says organization policy, not a violation that warrants a one-year ban"
  );
});

test("#22095 a generic forbidden 403 still resolves to banned", () => {
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: false },
      "forbidden",
      "claude",
      false,
      "[403]: you do not have permission"
    ),
    "banned"
  );
});
