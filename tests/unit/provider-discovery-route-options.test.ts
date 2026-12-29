import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const previous = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "discovery-route-options-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(dir, { recursive: true, force: true });
});

const { maybeHandleConolModelDiscovery } =
  await import("../../src/app/api/providers/[id]/models/conolDiscovery.ts");
const { maybeHandleTwinmindModelDiscovery } =
  await import("../../src/app/api/providers/[id]/models/twinmindDiscovery.ts");

for (const cached of [true, false]) {
  test(`Conol and Twinmind return the ${cached ? "cached" : "auto-fetch disabled"} response unchanged`, async () => {
    const response = new Response("local");
    const unexpected = (): never => assert.fail("Discovery must stop at the local response");
    const options = {
      connectionId: "local",
      apiKey: null,
      accessToken: null,
      providerSpecificData: null,
      proxy: null,
      maybeReturnCachedDiscovery: () => (cached ? response : null),
      maybeReturnAutoFetchDisabled: cached ? unexpected : () => response,
      buildDiscoveryFallbackResponse: unexpected,
      buildResponse: unexpected,
      buildApiDiscoveryResponse: unexpected,
    };
    assert.equal(
      await maybeHandleConolModelDiscovery({ ...options, provider: "conol-web" }),
      response
    );
    assert.equal(
      await maybeHandleTwinmindModelDiscovery({
        ...options,
        provider: "twinmind",
        refreshToken: null,
        onCredentialsRefreshed: unexpected,
      }),
      response
    );
  });
}
