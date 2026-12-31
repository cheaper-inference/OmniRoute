// A guardrail is set on a Bedrock connection by an operator, in providerSpecificData. Adding the
// same account again sends the key and the region, not the guardrail, so the stored one must stay.
// An edit of the connection must still be able to clear it.

import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const data = fs.mkdtempSync(path.join(os.tmpdir(), "omni-bedrock-guardrail-relogin-"));
process.env.DATA_DIR = data;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = "synthetic-bedrock-guardrail-management";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-bedrock-guardrail-storage";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const route = await import("../../src/app/api/providers/[id]/route.ts");
await updateSettings({ requireLogin: true, password: "synthetic-configured-password-hash" });

const guardrail = {
  guardrailIdentifier: "gr-fixture-one",
  guardrailVersion: "3",
  guardrailTrace: "enabled",
};

type Row = Record<string, unknown>;

async function add(account: string, providerSpecificData: Row): Promise<string> {
  const saved = await providers.createProviderConnection({
    provider: "bedrock",
    authType: "apikey",
    name: account,
    apiKey: `fixture-key-${account}`,
    providerSpecificData,
  });
  assert.ok(saved && typeof saved.id === "string");
  return saved.id;
}

/** Adds the account with a guardrail, then adds it again with `again`. */
async function addTwice(account: string, again: Row): Promise<{ id: string; stored: Row }> {
  const id = await add(account, { region: "us-east-1", ...guardrail });
  assert.equal(await add(account, again), id, "the same connection is updated");
  return { id, stored: await settings(id) };
}

async function settings(id: string): Promise<Row> {
  const saved = (await providers.getProviderConnectionById(id)) as Row | null;
  return (saved?.providerSpecificData ?? {}) as Row;
}

function guardrailOf(stored: Row): Row {
  return Object.fromEntries(Object.keys(guardrail).map((key) => [key, stored[key] ?? null]));
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("adding a Bedrock account again keeps its guardrail", async () => {
  const { stored } = await addTwice("kept", { region: "us-west-2" });
  assert.equal(stored.region, "us-west-2", "the region comes from the new request");
  assert.deepEqual(guardrailOf(stored), guardrail);
});

test("a guardrail sent with the account replaces the stored one", async () => {
  const next = {
    guardrailIdentifier: "gr-fixture-two",
    guardrailVersion: "1",
    guardrailTrace: "disabled",
  };
  const { stored } = await addTwice("replaced", { region: "us-east-1", ...next });
  assert.deepEqual(guardrailOf(stored), next);
});

test("a new version alone stays on the stored guardrail", async () => {
  const { stored } = await addTwice("version", { region: "us-east-1", guardrailVersion: "4" });
  assert.deepEqual(guardrailOf(stored), { ...guardrail, guardrailVersion: "4" });
});

test("the version stays with its own guardrail", async () => {
  const same = await addTwice("same", {
    region: "us-east-1",
    guardrailIdentifier: guardrail.guardrailIdentifier,
  });
  assert.deepEqual(guardrailOf(same.stored), guardrail);

  const other = await addTwice("other", {
    region: "us-east-1",
    guardrailIdentifier: "gr-fixture-two",
  });
  assert.deepEqual(guardrailOf(other.stored), {
    guardrailIdentifier: "gr-fixture-two",
    guardrailVersion: null,
    guardrailTrace: "enabled",
  });
});

test("an edit still clears the guardrail, and adding the account again does not bring it back", async (t) => {
  const network = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("no request is expected");
  });
  const id = await add("cleared", { region: "us-east-1", ...guardrail });
  const response = await route.PUT(
    await makeManagementSessionRequest(`http://localhost/api/providers/${id}`, {
      method: "PUT",
      body: { providerSpecificData: { guardrailIdentifier: null } },
    }),
    { params: Promise.resolve({ id }) }
  );
  assert.equal(response.status, 200);
  assert.equal(guardrailOf(await settings(id)).guardrailIdentifier, null);

  assert.equal(await add("cleared", { region: "us-east-1" }), id);
  assert.equal(guardrailOf(await settings(id)).guardrailIdentifier, null);
  assert.equal(network.mock.callCount(), 0);
});

test("an edit that leaves the guardrail out clears it", async () => {
  const id = await add("omitted", { region: "us-east-1", ...guardrail });
  await providers.updateProviderConnection(id, { providerSpecificData: { region: "us-east-1" } });
  assert.deepEqual(guardrailOf(await settings(id)), {
    guardrailIdentifier: null,
    guardrailVersion: null,
    guardrailTrace: null,
  });
});
