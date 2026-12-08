// #22095: Anthropic OAuth answers some 403s with
// "OAuth authentication is currently not allowed for this organization." — an
// organization-level policy/billing block, not an account ban. The reporter watched the same
// unmodified credential serve again after the payment/plan issue cleared, while the dashboard
// showed "Banned / Sandbox Violation" + "403 Banned".
//
// The ban is written by chatCore's FORBIDDEN branch, so the body must classify as the
// non-terminal ORGANIZATION_POLICY_BLOCK type before that branch is reached; the terminal
// resolver must also keep that type non-terminal. A generic forbidden body still bans.
import test from "node:test";
import assert from "node:assert/strict";

const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { resolveTerminalConnectionStatus } =
  await import("../../src/sse/services/authTerminalStatus.ts");

const ORG_POLICY_BODY =
  "[403]: OAuth authentication is currently not allowed for this organization.";

test("#22095 an organization-policy 403 classifies as non-terminal", () => {
  const errorType = classifyProviderError(403, ORG_POLICY_BODY, "claude");
  assert.equal(errorType, PROVIDER_ERROR_TYPES.ORGANIZATION_POLICY_BLOCK);
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: false },
      errorType,
      "claude",
      false,
      ORG_POLICY_BODY
    ),
    null,
    "the connection must stay recoverable instead of being parked as banned"
  );
});

test("#22095 the carve-out wins over a permanent fallback verdict", () => {
  const errorType = classifyProviderError(403, ORG_POLICY_BODY, "claude");
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: true },
      errorType,
      "claude",
      false,
      ORG_POLICY_BODY
    ),
    null,
    "the body says organization policy, not a violation that warrants a one-year ban"
  );
});

test("#22095 a FORBIDDEN caller that did not run the classifier still does not ban this body", () => {
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: false },
      PROVIDER_ERROR_TYPES.FORBIDDEN,
      "claude",
      false,
      ORG_POLICY_BODY
    ),
    null,
    "defense in depth for call sites that pass the raw forbidden type"
  );
});

test("#22095 a generic forbidden 403 still resolves to banned", () => {
  const errorType = classifyProviderError(403, "[403]: you do not have permission", "claude");
  assert.equal(errorType, PROVIDER_ERROR_TYPES.FORBIDDEN);
  assert.equal(
    resolveTerminalConnectionStatus(403, { permanent: false }, errorType, "claude", false),
    "banned"
  );
});
