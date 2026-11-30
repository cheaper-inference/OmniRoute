// omni-queue REST client: the shared rate-limit pause (github.mjs awaitSharedPause, on for the
// tick's clients). One rate-limited answer holds every request of the client for the wait GitHub
// asked for.
import assert from "node:assert/strict";
import test from "node:test";
import { GitHubError, createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { startFakeGitHub } from "./helpers/fake-github.mjs";

const TOKEN = "ghs_PauseTestInstallationToken0123456789";
const SECONDARY = { message: "You have exceeded a secondary rate limit" };

async function setup(t) {
  const fake = await startFakeGitHub({ token: TOKEN });
  t.after(() => fake.close());
  const clock = { now: 1_000_000 };
  const sleeps = [];
  const logs = [];
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    nowMs: () => clock.now,
    // The clock stands still while a request "sleeps": every reader that starts meanwhile is
    // inside the same limit window.
    sleep: async (ms) => {
      sleeps.push(ms);
    },
    log: (line) => logs.push(line),
    sharedRateLimitPause: true,
  });
  for (let n = 1; n <= 3; n++) fake.addPull({ number: n });
  const sent = (n) => fake.requests.filter((r) => r.path === `/pulls/${n}`).length;
  return { fake, gh, clock, sleeps, logs, sent };
}

test("a Retry-After holds the other requests of the client for the same wait", async (t) => {
  const { fake, gh, sleeps, logs, sent } = await setup(t);
  fake.inject({ path: "/pulls/1", status: 403, body: SECONDARY, headers: { "retry-after": "2" } });
  await gh.getPull(1);
  assert.deepEqual(sleeps, [2000], "the refused request waits once, for what GitHub asked");
  assert.equal(gh.rateLimitHits(), 1);
  // Another reader during the window: it waits the same deadline before it sends anything.
  await gh.getPull(2);
  assert.deepEqual(sleeps, [2000, 2000]);
  assert.equal(sent(1), 2);
  assert.equal(sent(2), 1, "sent once, after the pause");
  assert.ok(logs.some((line) => /pulls\/2: waits 2000 ms for the rate limit/.test(line)));
});

test("after the deadline the requests go straight out", async (t) => {
  const { fake, gh, clock, sleeps } = await setup(t);
  fake.inject({ path: "/pulls/1", status: 429, body: SECONDARY, headers: { "retry-after": "2" } });
  await gh.getPull(1);
  clock.now += 2001;
  await gh.getPull(2);
  assert.deepEqual(sleeps, [2000]);
});

test("a wait over the retry cap: the refused request fails, the others are not even sent", async (t) => {
  const { fake, gh, sent } = await setup(t);
  fake.inject({
    path: "/pulls/1",
    status: 403,
    body: SECONDARY,
    headers: { "retry-after": "600" },
  });
  await assert.rejects(gh.getPull(1), (e) => e instanceof GitHubError && e.rateLimited === true);
  await assert.rejects(gh.getPull(2), (e) => {
    assert.ok(e instanceof GitHubError);
    assert.equal(e.rateLimited, true);
    assert.match(e.message, /not sent: this client is rate-limited for 600 s more/);
    return true;
  });
  assert.equal(sent(2), 0);
  assert.equal(gh.rateLimitHits(), 1, "a request not sent is no new hit");
});

test("a request that may not be retried is not sent during the pause", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  fake.inject({ path: "/pulls/1", status: 403, body: SECONDARY, headers: { "retry-after": "2" } });
  await gh.getPull(1);
  const before = fake.requests.length;
  await assert.rejects(
    gh.request("GET", `/repos/${fake.repository}/pulls/3`, { retry: false }),
    (e) => e.rateLimited === true && /not sent/.test(e.message)
  );
  assert.equal(fake.requests.length, before);
  assert.deepEqual(sleeps, [2000]);
});

test("a 5xx or a plain 403 sets no pause", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  fake.inject({ path: "/pulls/1", status: 502, body: { message: "Bad Gateway" } });
  await gh.getPull(1);
  fake.inject({ path: "/pulls/2", status: 403, body: { message: "Resource not accessible" } });
  await assert.rejects(gh.getPull(2), (e) => e.status === 403 && e.rateLimited === undefined);
  await gh.getPull(3);
  assert.equal(gh.rateLimitHits(), 0);
  assert.deepEqual(sleeps, [1000], "only the 5xx backoff of #1");
});

test("without sharedRateLimitPause each request backs off alone, as before", async (t) => {
  const fake = await startFakeGitHub({ token: TOKEN });
  t.after(() => fake.close());
  const sleeps = [];
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    nowMs: () => 1_000_000,
    sleep: async (ms) => {
      sleeps.push(ms);
    },
  });
  fake.addPull({ number: 1 });
  fake.addPull({ number: 2 });
  fake.inject({
    path: "/pulls/1",
    status: 403,
    body: SECONDARY,
    headers: { "retry-after": "600" },
  });
  await assert.rejects(gh.getPull(1), (e) => e.rateLimited === true);
  await gh.getPull(2);
  assert.deepEqual(sleeps, []);
  assert.equal(gh.rateLimitHits(), 1, "counted all the same");
});

test("the tick's clients share the pause (createTickDeps)", async () => {
  const { createTickDeps } = await import("../../../scripts/merge-queue/tick.mjs");
  const deps = createTickDeps(
    {
      OMNI_QUEUE_TOKEN: TOKEN,
      GITHUB_REPOSITORY: "acme/widget",
      GITHUB_API_URL: "http://127.0.0.1:9",
      OMNI_QUEUE_LAND_TOKEN: "ghp_owner",
    },
    {}
  );
  for (const client of [deps.gh, deps.landGh, deps.voiceGh].filter(Boolean)) {
    assert.equal(typeof client.rateLimitHits, "function");
  }
});
