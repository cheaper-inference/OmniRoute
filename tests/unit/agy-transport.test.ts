/**
 * agyTransport.ts — the one question the two Antigravity transports ask.
 *
 * The contract these tests pin is the whole point of the module: on the ACP
 * transport OmniRoute must not touch a Google surface, and a surface that has
 * not been converted must fail closed rather than fall back to HTTP.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  AgyDirectApiBlocked,
  agyDirectApiBlocked,
  assertAgyDirectApiAllowed,
  isAgyAcpConnection,
  resolveAgyTransport,
  transportOf,
} from "../../open-sse/services/agyTransport.ts";

test("transportOf only opts in on an explicit, exact acp", () => {
  assert.equal(transportOf({ transport: "acp" }), "acp");
  assert.equal(transportOf({ transport: " ACP " }), "acp");
  assert.equal(transportOf({ transport: "http" }), "http");
  // Anything stated but not acp is HTTP, never "unset": a typo must not fall
  // through to the deployment-wide default and land on ACP.
  assert.equal(transportOf({ transport: "acpp" }), "http");
  assert.equal(transportOf({ transport: true }), null);
  assert.equal(transportOf({}), null);
  assert.equal(transportOf(null), null);
  assert.equal(transportOf("acp"), null);
});

test("the connection wins over the environment default", () => {
  assert.equal(resolveAgyTransport({}, { AGY_CLI_TRANSPORT: "acp" }), "acp");
  assert.equal(
    resolveAgyTransport(
      { providerSpecificData: { transport: "http" } },
      { AGY_CLI_TRANSPORT: "acp" }
    ),
    "http"
  );
  assert.equal(
    resolveAgyTransport(
      { providerSpecificData: { transport: "acp" } },
      { AGY_CLI_TRANSPORT: "http" }
    ),
    "acp"
  );
  assert.equal(resolveAgyTransport({}, {}), "http");
  // The dedicated provider is ACP by type, without any stored marker, and a
  // stale http marker cannot move it off the transport it exists for.
  assert.equal(resolveAgyTransport({}, {}, "agy-acp"), "acp");
  assert.equal(resolveAgyTransport({ providerSpecificData: {} }, {}, "agy-acp"), "acp");
  assert.equal(
    resolveAgyTransport({ providerSpecificData: { transport: "http" } }, {}, "agy-acp"),
    "acp"
  );
});

test("isAgyAcpConnection is false for every other provider", () => {
  const acp = { transport: "acp" };
  assert.equal(isAgyAcpConnection({ provider: "agy", providerSpecificData: acp }), true);
  assert.equal(isAgyAcpConnection({ provider: "antigravity", providerSpecificData: acp }), true);
  assert.equal(isAgyAcpConnection({ provider: "AGY", providerSpecificData: acp }), true);
  assert.equal(isAgyAcpConnection({ provider: "gemini", providerSpecificData: acp }), false);
  assert.equal(isAgyAcpConnection({ provider: "agy", providerSpecificData: {} }), false);
  assert.equal(isAgyAcpConnection({ provider: "agy-acp", providerSpecificData: {} }), true);
  assert.equal(isAgyAcpConnection(null), false);
});

test("the ACP environment default only applies to the Antigravity provider ids", () => {
  assert.equal(
    isAgyAcpConnection({ provider: "agy", providerSpecificData: {} }, { AGY_CLI_TRANSPORT: "acp" }),
    true
  );
  assert.equal(isAgyAcpConnection({ provider: "gemini" }, { AGY_CLI_TRANSPORT: "acp" }), false);
});

test("a direct Google surface is refused on ACP and allowed on HTTP", () => {
  assert.equal(
    assertAgyDirectApiAllowed({ provider: "agy", providerSpecificData: {} }, "usage"),
    undefined
  );
  assert.equal(
    assertAgyDirectApiAllowed(
      { provider: "gemini", providerSpecificData: { transport: "acp" } },
      "usage"
    ),
    undefined
  );

  assert.throws(
    () =>
      assertAgyDirectApiAllowed(
        { provider: "agy-acp", providerSpecificData: {} },
        "retrieveUserQuota"
      ),
    (error: unknown) => error instanceof AgyDirectApiBlocked
  );

  assert.throws(
    () =>
      assertAgyDirectApiAllowed(
        { provider: "antigravity", providerSpecificData: { transport: "acp" } },
        "retrieveUserQuota"
      ),
    (error: unknown) => {
      assert.ok(error instanceof AgyDirectApiBlocked);
      assert.equal(error.code, "AGY_ACP_DIRECT_API_BLOCKED");
      assert.equal(error.surface, "retrieveUserQuota");
      assert.match(error.message, /retrieveUserQuota/);
      return true;
    }
  );
});

test("agyDirectApiBlocked reports the block without throwing", () => {
  assert.equal(agyDirectApiBlocked({ provider: "agy", providerSpecificData: {} }, "models"), null);
  const blocked = agyDirectApiBlocked(
    { provider: "agy", providerSpecificData: { transport: "acp" } },
    "loadCodeAssist"
  );
  assert.ok(blocked instanceof AgyDirectApiBlocked);
  assert.equal(blocked?.surface, "loadCodeAssist");
});
