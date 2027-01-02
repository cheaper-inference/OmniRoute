import test from "node:test";
import assert from "node:assert/strict";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection, getProviderConnectionById } from "../../src/lib/db/providers.ts";
import { summarizeProviderConnectionForAudit } from "../../src/lib/compliance/providerAudit.ts";
import { sanitizeProviderSpecificDataForResponse } from "../../src/lib/providers/requestDefaults.ts";
import { GET as listProviders } from "../../src/app/api/providers/route.ts";
import { GET as listForClient } from "../../src/app/api/providers/client/route.ts";
import { GET as readProvider, PUT } from "../../src/app/api/providers/[id]/route.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

type Proxy = Record<string, unknown>;
type Account = { fingerprint: string; proxy?: Proxy | null; proxyId?: string };
type Connection = { id: string; providerSpecificData: { accountProxies: Account[] } };

const proxyOf = (name: string): Proxy => ({
  type: "socks5",
  host: name + ".proxy.example",
  port: 1080,
  username: name + "-user",
  password: name + "-pass",
});
const ACCOUNTS: Account[] = [
  { fingerprint: "one", proxy: proxyOf("one") },
  { fingerprint: "two", proxy: proxyOf("two") },
  { fingerprint: "three", proxyId: "pool-1" },
  { fingerprint: "four", proxy: null },
];
const HIDDEN = { username: "***", password: "***" };
const SHOWN = ACCOUNTS.map((account) =>
  account.proxy ? { ...account, proxy: { ...account.proxy, ...HIDDEN } } : account
);

let id = "";
const params = () => ({ params: Promise.resolve({ id }) });
const request = (path: string, options = {}) =>
  makeManagementSessionRequest("http://localhost/api/providers" + path, options);

async function stored(): Promise<Account[]> {
  const connection = (await getProviderConnectionById(id)) as unknown as Connection;
  return connection.providerSpecificData.accountProxies;
}

async function save(accountProxies: Account[]) {
  const response = await PUT(
    await request("/" + id, { method: "PUT", body: { providerSpecificData: { accountProxies } } }),
    params()
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.doesNotMatch(text, /-user|-pass/);
}

test.beforeEach(async () => {
  const connection = await createProviderConnection({
    provider: "mimocode",
    authType: "apikey",
    name: "accounts " + Math.random(),
    providerSpecificData: {
      fingerprints: ["one", "two", "three", "four"],
      accountProxies: ACCOUNTS,
    },
  });
  id = String(connection.id);
});

test.after(() => resetDbInstance());

test("the provider routes show the proxy of each account without its sign-in", async () => {
  const pick = (body: { connections: Connection[] }) =>
    body.connections.find((connection) => connection.id === id);
  const answers = {
    list: pick(await (await listProviders(await request(""))).json()),
    client: pick(await (await listForClient()).json()),
    one: (await (await readProvider(await request("/" + id), params())).json()).connection,
  };
  for (const [route, connection] of Object.entries(answers)) {
    assert.deepEqual(connection?.providerSpecificData.accountProxies, SHOWN, route);
  }
  assert.deepEqual(await stored(), ACCOUNTS, "the stored proxies keep their sign-in");
});

test("a list that comes back as it was shown changes nothing", async () => {
  await save(SHOWN);
  assert.deepEqual(await stored(), ACCOUNTS);
});

test("a list in another order, or with a port in text, keeps each sign-in with its account", async () => {
  const [one, two, ...rest] = SHOWN;
  await save([...rest, two, { ...one, proxy: { ...one.proxy, port: "1080" } }]);
  const saved = await stored();
  assert.deepEqual(
    saved.slice(2).map(({ proxy }) => [proxy?.username, proxy?.password]),
    [
      ["two-user", "two-pass"],
      ["one-user", "one-pass"],
    ]
  );
});

test("an account listed twice keeps the sign-in of each address", async () => {
  const twice = [...ACCOUNTS, { fingerprint: "one", proxy: proxyOf("six") }];
  await save(twice);
  await save([...SHOWN, { fingerprint: "one", proxy: { ...proxyOf("six"), ...HIDDEN } }]);
  assert.deepEqual(await stored(), twice);
});

test("an account listed twice with one address keeps each sign-in", async () => {
  const other = { ...proxyOf("one"), username: "another-user", password: "another-pass" };
  const again = { fingerprint: "one", proxy: other };
  const shownAgain = { fingerprint: "one", proxy: { ...other, ...HIDDEN } };
  await save([...ACCOUNTS, again]);
  await save([...SHOWN, shownAgain]);
  assert.deepEqual(await stored(), [...ACCOUNTS, again]);
  // Another account before them leaves the list, and then the first of the two.
  await save([ACCOUNTS[1], ACCOUNTS[0], again]);
  await save([SHOWN[0], shownAgain]);
  assert.deepEqual(await stored(), [ACCOUNTS[0], again]);
  await save([shownAgain]);
  assert.deepEqual(await stored(), [again]);
});

test("a saved sign-in does not go to another address", async () => {
  for (const change of [{ host: "other.example" }, { port: 1081 }, { type: "http" }]) {
    const [one, ...rest] = SHOWN;
    await save([{ ...one, proxy: { ...one.proxy, ...change } }, ...rest]);
    const [saved, ...others] = await stored();
    const { type, host, port } = { ...proxyOf("one"), ...change } as Proxy;
    assert.deepEqual(saved.proxy, { type, host, port });
    assert.deepEqual(others, ACCOUNTS.slice(1), "the other accounts do not change");
    await save(ACCOUNTS);
  }
});

test("a saved sign-in does not go to another account", async () => {
  await save([...SHOWN, { fingerprint: "five", proxy: SHOWN[0].proxy }]);
  assert.deepEqual((await stored()).at(-1), {
    fingerprint: "five",
    proxy: { type: "socks5", host: "one.proxy.example", port: 1080 },
  });
});

test("a new password is saved, and the username that was not touched stays", async () => {
  const [one, ...rest] = SHOWN;
  await save([{ ...one, proxy: { ...one.proxy, password: "typed-now" } }, ...rest].reverse());
  const saved = (await stored()).find(({ fingerprint }) => fingerprint === "one");
  assert.deepEqual(saved?.proxy, { ...proxyOf("one"), password: "typed-now" });
});

test("a removed proxy is gone, and so is its sign-in", async () => {
  await save(SHOWN.slice(1));
  assert.deepEqual(await stored(), ACCOUNTS.slice(1));
  // Typing the address again does not bring the password back.
  await save([SHOWN[0], ...SHOWN.slice(1)]);
  assert.deepEqual((await stored())[0].proxy, {
    type: "socks5",
    host: "one.proxy.example",
    port: 1080,
  });
  await save([]);
  assert.deepEqual(await stored(), []);
});

test("a value that is not a list of accounts is left out of the answer", () => {
  const value = { region: "us", accountProxies: { one: proxyOf("one") } };
  assert.deepEqual(sanitizeProviderSpecificDataForResponse(value), { region: "us" });
});

test("the audit record of a connection has no proxy sign-in", async () => {
  const summary = JSON.stringify(
    summarizeProviderConnectionForAudit(await getProviderConnectionById(id))
  );
  assert.match(summary, /one\.proxy\.example/);
  assert.doesNotMatch(summary, /-user|-pass/);
});
