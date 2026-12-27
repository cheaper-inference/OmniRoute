/**
 * #23976: a route that depends on a quota reading used to answer from outside its filter while the
 * reading was missing. It now refuses, so the missing reading has to be made before that.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-quota-read");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { getComboTrace } = await import("../../open-sse/services/combo/decisionTrace.ts");
const freeAccess = await import("../../open-sse/services/autoCombo/freeAccessQuota.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const FREE = "auto/coding:free";
const QUOTA_URL = "https://api.groq.com/openai/v1/models";
const GROQ = "host:api.groq.com";
const cache = freeAccess.__testing.cache;

type PostHandler = (request: Request, context?: unknown) => Promise<Response>;
type QuotaRead = (account: string) => Response | Promise<Response>;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The Groq reader takes the quota from the headers of its model list. */
function quotaLeft(percent: number) {
  const headers = {
    "x-ratelimit-limit-requests": "100",
    "x-ratelimit-remaining-requests": String(percent),
    "x-ratelimit-reset-requests": "2h",
  };
  return Response.json({ data: [] }, { headers });
}

let reads: string[] = [];

/** Quota reads go to `reads`; every other provider call stays in `h.calls`. */
function serveQuota(read: QuotaRead) {
  reads = [];
  h.installRecordingFetch();
  const dispatch = globalThis.fetch;
  globalThis.fetch = (async (url: RequestInfo | URL, init?: RequestInit) => {
    if (String(url) !== QUOTA_URL) return dispatch(url, init);
    const account = String(h.toPlainHeaders(init?.headers).authorization).replace("Bearer ", "");
    reads.push(account);
    return read(account);
  }) as typeof fetch;
}

async function ask(extra: Record<string, unknown> = {}) {
  const response = await (chatRoute.POST as PostHandler)(
    h.buildRequest({
      url: "http://localhost/api/v1/chat/completions",
      body: { model: FREE, messages: [{ role: "user", content: "hi" }], ...extra },
    })
  );
  return { status: response.status, headers: response.headers, text: await response.text() };
}

const addGroq = async (name: string) =>
  String((await h.seedConnection("groq", { name, apiKey: name })).id);

function storeReading(id: string, ageMs: number) {
  const fetchedAtMs = Date.now() - ageMs;
  const checkedAt = new Date(fetchedAtMs).toISOString();
  const state = { status: "SAFE", remainingFreeAllowance: 80, resetAt: null, checkedAt } as const;
  cache.set(`groq::${id}`, { state, fetchedAtMs });
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  cache.clear();
  // Keyless providers join these routes on their own; keep the pool to the accounts below.
  await h.settingsDb.updateSettings({
    freeAccessPolicy: "strict",
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
  });
  await h.seedConnection("openai");
});

test.after(() => h.cleanup());

test("the first strict request after a pause is served", async () => {
  await addGroq("groq-a");
  serveQuota(async () => {
    await wait(50);
    return quotaLeft(80);
  });
  const { status, headers, text } = await ask();
  assert.equal(status, 200, text);
  assert.deepEqual(h.providersSeen(), [GROQ]);

  const trace = getComboTrace(headers.get("X-OmniRoute-Combo-Trace") ?? "");
  const excluded = (trace?.autoEvaluation?.transitions ?? [])
    .filter((step) => step.outcome === "excluded")
    .map((step) => step.target);
  assert.ok(trace?.autoEvaluation?.candidates.length, "the trace must list the candidates");
  assert.ok(
    !excluded.includes(`groq/${h.calls[0].model}`),
    "the trace must keep only the evaluation that served the request"
  );
});

test("two simultaneous first requests are both served", async () => {
  await addGroq("groq-a");
  serveQuota(async () => {
    await wait(50);
    return quotaLeft(80);
  });
  const answers = await Promise.all(
    ["one", "two"].map((content) => ask({ messages: [{ role: "user", content }] }))
  );
  assert.deepEqual(
    answers.map((answer) => answer.status),
    [200, 200]
  );
});

test("an alias to the route is served after the same reading", async () => {
  await h.settingsDb.updateSettings({ modelAliases: { "my-free": FREE } });
  await addGroq("groq-a");
  serveQuota(() => quotaLeft(80));
  const { status, text } = await ask({ model: "my-free" });
  assert.equal(status, 200, text);
  assert.deepEqual(h.providersSeen(), [GROQ]);
});

test("two routes waiting for the same account share its reading", async () => {
  const account = { provider: "groq", connectionId: await addGroq("groq-a") };
  serveQuota(async () => {
    await wait(50);
    return quotaLeft(80);
  });
  const read = () => freeAccess.readFreeAccessStates([account], () => false, 60_000);
  await Promise.all([read(), read()]);
  assert.deepEqual(reads, ["groq-a"]);
});

test("a reading that arrives in the meantime is not asked for again", async () => {
  const connectionId = await addGroq("groq-a");
  serveQuota(() => quotaLeft(80));
  const done = freeAccess.readFreeAccessStates(
    [{ provider: "groq", connectionId }],
    () => false,
    60_000
  );
  storeReading(connectionId, 0);
  await done;
  assert.deepEqual(reads, []);
});

test("the fifth unread account is found", async () => {
  for (const name of ["a", "b", "c", "d", "e"]) await addGroq(`groq-${name}`);
  serveQuota((account) => quotaLeft(account === "groq-e" ? 80 : 0));
  const { status, text } = await ask();
  assert.equal(status, 200, text);
  assert.deepEqual(h.authKeysSeen(), ["Bearer groq-e"]);
});

test("an account with too little quota does not stop the search", async () => {
  await addGroq("groq-a");
  await addGroq("groq-b");
  serveQuota(async (account) => {
    if (account === "groq-a") return quotaLeft(1);
    await wait(200);
    return quotaLeft(80);
  });
  const { status, text } = await ask();
  assert.equal(status, 200, text);
  assert.deepEqual(h.authKeysSeen(), ["Bearer groq-b"]);
});

test("a reading older than the configured interval is refreshed", async () => {
  await h.settingsDb.updateSettings({ autoRefreshProviderQuotaInterval: 10 });
  storeReading(await addGroq("groq-a"), 60_000);
  serveQuota(() => quotaLeft(80));
  const { status, text } = await ask();
  assert.equal(status, 200, text);
});

test("an account whose reading came back empty is not read on every request", async () => {
  await addGroq("groq-a");
  serveQuota(() => Response.json({ data: [] }));
  await ask();
  await ask();
  assert.deepEqual(reads, ["groq-a"]);
  assert.deepEqual(h.calls, []);
});

for (const stream of [false, true]) {
  test(`a reading that does not arrive in time refuses the route (stream: ${stream})`, async (t) => {
    await addGroq("groq-a");
    let release = () => {};
    const late = new Promise<Response>((resolve) => {
      release = () => resolve(quotaLeft(80));
    });
    t.after(release);
    serveQuota(() => late);
    const { status, headers, text } = await ask({ stream });
    assert.deepEqual(h.calls, [], "no provider may be called");
    assert.match(text, /the remaining quota is not known/);
    // A streaming client already has its 200 by then, so the refusal arrives as an event.
    assert.equal(status, stream ? 200 : 503, text);
    assert.equal(headers.get("Retry-After"), stream ? null : "5");
  });
}

test("nothing to read means no wait", async () => {
  const startedAt = Date.now();
  await freeAccess.readFreeAccessStates([], () => false, 60_000);
  assert.ok(Date.now() - startedAt < 5_000);
});

test("a route that already has its reading asks for no other", async () => {
  const connectionId = await addGroq("groq-a");
  serveQuota(() => quotaLeft(80));
  await freeAccess.readFreeAccessStates([{ provider: "groq", connectionId }], () => true, 60_000);
  assert.deepEqual(reads, []);
});
