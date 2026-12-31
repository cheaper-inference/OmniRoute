import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// A managed (hard session lease) key keeps its owner on the leased connection. An unresolved
// previous_response_id must neither move that lease nor reach another connection.

const h = await createChatPipelineHarness("responses-previous-id-passthrough-lease");
const { apiKeysDb, buildRequest, handleChat, resetStorage, seedConnection } = h;
const leaseDb = await import("../../src/lib/db/exclusiveConnectionLeases.ts");
const flagsDb = await import("../../src/lib/db/featureFlags.ts");

const OWNER = "vlo_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

type Call = { auth: string; body: { previous_response_id?: string } };
let calls: Call[] = [];

function responsesSSE(id: string) {
  const event = {
    type: "response.completed",
    response: { id, object: "response", status: "completed", output: [] },
  };
  return new Response(`data: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

test.beforeEach(async () => {
  await resetStorage();
  flagsDb.setFeatureFlagOverride("RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED", "true");
  calls = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    calls.push({
      auth: headers.get("authorization") ?? "",
      body: init.body ? JSON.parse(String(init.body)) : null,
    });
    return responsesSSE(`resp_up_${calls.length}`);
  }) as typeof fetch;
});
test.after(() => h.cleanup());

async function managedPost(boundOptedIn: boolean) {
  const bound = await seedConnection("codex", {
    name: "bound",
    apiKey: "bound-secret",
    priority: 1,
    providerSpecificData: boundOptedIn ? { openaiStoreEnabled: true } : {},
  });
  const other = await seedConnection("codex", {
    name: "other",
    apiKey: "other-secret",
    priority: 2,
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await apiKeysDb.createApiKey("managed-pt", "test", ["lease:exclusive"], {
    allowedConnections: [bound.id, other.id],
  });
  const acquired = leaseDb.acquireExclusiveConnectionLease({
    leaseOwnerId: OWNER,
    apiKeyId: key.id,
    provider: "codex",
    connectionId: bound.id,
  });
  assert.equal(acquired.kind, "ACQUIRED");
  if (acquired.kind !== "ACQUIRED") throw new Error("lease not acquired");
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey: key.key,
      headers: {
        "X-OmniRoute-Lease-Owner": OWNER,
        "X-OmniRoute-Lease-Generation": String(acquired.lease.generation),
      },
      body: {
        model: "codex/gpt-5.5",
        stream: false,
        input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "next" }] }],
        previous_response_id: "resp_upstream_only",
      },
    })
  );
  return { bound, other, status: response.status, text: await response.text() };
}

test("a leased connection that stores Responses state receives the unresolved id", async () => {
  const { bound, status, text } = await managedPost(true);
  assert.equal(status, 200, text);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].auth, "Bearer bound-secret");
  assert.equal(calls[0].body.previous_response_id, "resp_upstream_only");
  assert.equal(leaseDb.getActiveExclusiveConnectionLease(OWNER)?.connectionId, bound.id);
});

test("a leased connection that does not store state is neither replaced nor bypassed", async () => {
  const { bound, status, text } = await managedPost(false);
  assert.equal(status, 400, text);
  assert.match(text, /previous_response_not_found/);
  assert.equal(calls.length, 0, "nothing reaches any connection");
  assert.equal(
    leaseDb.getActiveExclusiveConnectionLease(OWNER)?.connectionId,
    bound.id,
    "the owner stays bound to its connection"
  );
});
