import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const data = mkdtempSync(join(tmpdir(), "power-rejection-"));
process.env.DATA_DIR = data;
process.env.JWT_SECRET = crypto.randomUUID();
await import("../_helpers/offlineCatalogDiscovery.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { normalizeCodexModelsResponse } =
  await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");

test.after(async () => {
  const { waitForCallLogSaves, closeCallLogSaves } =
    await import("../../src/lib/usage/callLogs.ts");
  await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  await closeCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  resetDbInstance();
  rmSync(data, { recursive: true, force: true });
});

test("a rejected Power revision reaches the chat gateway but never the provider", async (t) => {
  const { id } = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "Local fixture",
    accessToken: "fixture",
    isActive: true,
    providerSpecificData: { planType: "pro" },
  });
  assert.ok(typeof id === "string" && id.length > 0);
  const models = normalizeCodexModelsResponse({
    models: [
      {
        slug: "gpt-6.3-astra",
        visibility: "list",
        supported_in_api: true,
        supported_reasoning_levels: [{ effort: "max" }],
      },
    ],
  });
  await persistDiscoveredModels("codex", id, models);
  const provider = t.mock.method(globalThis, "fetch", async () => {
    throw Error("Unexpected request after a stale preview");
  });
  const response = await POST(
    new Request("http://localhost/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-OmniRoute-Connection": id,
        "X-OmniRoute-Power-Revision": "obsolete",
      },
      body: JSON.stringify({
        model: "cx/gpt-6.3-astra",
        messages: [{ role: "user", content: "Check status" }],
        stream: true,
      }),
    })
  );
  await response.text();
  assert.equal(response.status, 409);
  assert.equal(response.headers.get("x-omniroute-power-rejected"), "1");
  assert.equal(provider.mock.callCount(), 0);
});
