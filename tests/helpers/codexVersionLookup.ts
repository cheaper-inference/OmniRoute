import assert from "node:assert/strict";
import dns from "node:dns";
import { mock } from "node:test";
import { DEFAULT_CODEX_CLIENT_VERSION } from "../../open-sse/config/codexClient.ts";
import { setSafeOutboundPinnedFetchTestOverride } from "../../src/shared/network/safeOutboundFetch.ts";

const currentVersion = () =>
  Response.json({ name: "@openai/codex", version: DEFAULT_CODEX_CLIENT_VERSION });

/**
 * Codex model discovery asks the npm registry for the current client version over a connection
 * pinned to the resolved address, so replacing `globalThis.fetch` does not intercept it. This
 * answers that request and every DNS lookup in memory. Returns a function that restores both.
 */
export function answerCodexVersionLookup(respond: () => Response = currentVersion): () => void {
  const lookup = mock.method(
    dns.promises,
    "lookup",
    async () => [{ address: "8.8.8.8", family: 4 }] as never
  );
  setSafeOutboundPinnedFetchTestOverride(() => async (input) => {
    assert.equal(new URL(String(input)).hostname, "registry.npmjs.org");
    return respond();
  });
  return () => {
    setSafeOutboundPinnedFetchTestOverride(undefined);
    lookup.mock.restore();
  };
}
