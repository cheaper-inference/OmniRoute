import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dispatch-health-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "dispatch-health-fixture-secret";

const db = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { getAllKeyHealth } = await import("../../open-sse/services/apiKeyRotator.ts");

const beforeFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = beforeFetch;
});
test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function chat(prompt: string): Promise<Response> {
  return POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        stream: false,
      }),
    })
  );
}

function refused() {
  return Response.json({ error: { message: "Invalid API key" } }, { status: 401 });
}

function completed() {
  return Response.json({
    id: "chatcmpl-dispatch-fixture",
    choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  });
}

async function createAccount(key: string) {
  const conn = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: key,
    name: key,
    isActive: true,
    testStatus: "active",
  });
  return String(conn.id);
}

async function readKey(id: string) {
  const row = await getProviderConnectionById(id);
  const stored = row?.providerSpecificData?.apiKeyHealth as
    Record<string, { failures?: number }> | undefined;
  return { stored: stored?.primary, volatile: getAllKeyHealth()[`${id}:primary`] };
}

test("a dispatched rejection does not mutate the replacement key's persisted or volatile health", async () => {
  const id = await createAccount("sk-fixture-before");
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-before");
    await updateProviderConnection(id, { apiKey: "sk-fixture-after" });
    return refused();
  };

  try {
    assert.equal((await chat("dispatch with replaced key")).status, 401);
    assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
    assert.equal((await getProviderConnectionById(id))?.apiKey, "sk-fixture-after");
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("the current key's rejection still writes its health, despite an unrelated row change", async () => {
  const id = await createAccount("sk-fixture-current");
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-current");
    await updateProviderConnection(id, { name: "renamed-fixture" });
    return refused();
  };

  try {
    assert.equal((await chat("dispatch with unchanged key")).status, 401);
    const { stored, volatile } = await readKey(id);
    assert.equal(stored?.failures, 1);
    assert.equal(volatile?.failures, 1);
    assert.equal((await getProviderConnectionById(id))?.name, "renamed-fixture");
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("a late successful dispatch cannot reset a newer rejection on the same key", async () => {
  const id = await createAccount("sk-fixture-order");
  const entered = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  globalThis.fetch = async (_url, init) => {
    if (String(init?.body).includes("older response")) {
      entered.resolve();
      await release.promise;
      return completed();
    }
    return refused();
  };

  const older = chat("older response");
  try {
    await entered.promise;
    assert.equal((await chat("newer response")).status, 401);
    assert.equal((await readKey(id)).stored?.failures, 1);
  } finally {
    release.resolve();
  }
  assert.equal((await older).status, 200);
  const { stored, volatile } = await readKey(id);
  assert.equal(stored?.failures, 1);
  assert.equal(volatile?.failures, 1);
  await updateProviderConnection(id, { isActive: false });
});

test("reordering a key pool mid-dispatch cannot update the credential that moved into the slot", async () => {
  const id = await createAccount("sk-fixture-pool");
  const healthy = {
    status: "active",
    failures: 0,
    lastFailure: null,
    lastSuccess: null,
    totalRequests: 0,
    totalFailures: 0,
  };
  const unavailable = { ...healthy, status: "invalid", failures: 2 };
  await updateProviderConnection(id, {
    providerSpecificData: {
      extraApiKeys: ["  ", "sk-fixture-spare", "sk-fixture-sibling"],
      apiKeyHealth: { primary: unavailable, extra_1: unavailable },
    },
  });
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-spare");
    await updateProviderConnection(id, {
      providerSpecificData: {
        extraApiKeys: ["sk-fixture-reordered", "sk-fixture-sibling", "sk-fixture-spare"],
        apiKeyHealth: { primary: unavailable, extra_1: unavailable },
      },
    });
    return refused();
  };
  try {
    assert.equal((await chat("selected spare reordered")).status, 401);
    const stored = (await getProviderConnectionById(id))?.providerSpecificData?.apiKeyHealth;
    assert.deepEqual(stored, { primary: unavailable, extra_1: unavailable });
    assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.failures, 0);
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});
