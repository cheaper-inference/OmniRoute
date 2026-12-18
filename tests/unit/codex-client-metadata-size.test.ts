import assert from "node:assert/strict";
import test from "node:test";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";

const SESSION = "019a0000-1111-4222-8333-444444444444";
const LIMIT = 8096;
type Json = Record<string, unknown>;

// Synthetic turn metadata of a given serialized size, like the workspace map a real client sends.
function turnMetadata(chars: number): string {
  const base = JSON.stringify({ thread_source: "user", filler: "" });
  return JSON.stringify({ thread_source: "user", filler: "x".repeat(chars - base.length) });
}

async function sendMetadata(clientMetadata: Json | undefined): Promise<Json | undefined> {
  const originalFetch = globalThis.fetch;
  let sent: Json = {};
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    sent = JSON.parse(String(init?.body ?? "{}"));
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  try {
    await new CodexExecutor().execute({
      model: "gpt-5.6-terra",
      body: {
        model: "gpt-5.6-terra",
        input: [{ role: "user", content: "hi" }],
        ...(clientMetadata ? { client_metadata: clientMetadata } : {}),
      },
      stream: true,
      clientHeaders: { "session-id": SESSION },
      credentials: {
        accessToken: "synthetic-codex-token",
        connectionId: "conn-metadata-size",
        providerSpecificData: { codexFingerprintMode: "session" },
      },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  return sent.client_metadata as Json | undefined;
}

const size = (value: unknown) => JSON.stringify(value).length;

test("a small client_metadata still gets the converged identity keys", async () => {
  const sent = await sendMetadata({ custom: "kept" });
  assert.ok(sent);
  assert.equal(sent.custom, "kept");
  assert.ok(sent["x-codex-installation-id"]);
  assert.ok(sent.session_id);
  assert.ok(sent.thread_id);
  assert.ok(sent.turn_id);
});

test("no client_metadata at all still gets the installation id", async () => {
  const sent = await sendMetadata(undefined);
  assert.ok(sent?.["x-codex-installation-id"]);
});

test("identity keys that would push client_metadata over the limit are dropped, the client's own stay", async () => {
  const own = { "x-codex-turn-metadata": turnMetadata(7900), custom: "kept" };
  assert.ok(size(own) < LIMIT, "the client's own metadata fits");
  const sent = await sendMetadata(structuredClone(own));
  assert.deepEqual(sent, own);
  assert.ok(size(sent) <= LIMIT);
});

test("a client_metadata that is over the limit on its own is passed as the client sent it", async () => {
  const own = { "x-codex-turn-metadata": turnMetadata(9000), custom: "kept" };
  const sent = await sendMetadata(structuredClone(own));
  assert.deepEqual(sent, own);
});

test("client_metadata with no turn metadata and no room is not given identity keys either", async () => {
  const own = { big: "y".repeat(8000) };
  const sent = await sendMetadata(structuredClone(own));
  assert.deepEqual(sent, own);
});
