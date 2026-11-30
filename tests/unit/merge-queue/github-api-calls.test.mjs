// omni-queue REST client: the request counter (github.apiCalls, apiRoute and the helpers the
// tick log line is made of), against the in-process fake GitHub.
import assert from "node:assert/strict";
import test from "node:test";
import {
  apiRoute,
  createGitHubClient,
  diffApiCalls,
  formatApiCalls,
  sumApiCalls,
} from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

const TOKEN = "ghs_CounterTestInstallationToken0123456789";

async function setup(t, fakeOptions = {}) {
  const fake = await startFakeGitHub({ token: TOKEN, ...fakeOptions });
  t.after(() => fake.close());
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    sleep: async () => {},
  });
  return { fake, gh };
}

test("apiRoute names a request by its kind, not by its PR, SHA, label, file or branch", () => {
  const head = sha("head");
  assert.equal(
    apiRoute("/repos/acme/widget/pulls/7/files"),
    "/repos/{owner}/{repo}/pulls/{n}/files"
  );
  assert.equal(
    apiRoute(`/repos/acme/widget/commits/${head}/check-runs`),
    "/repos/{owner}/{repo}/commits/{sha}/check-runs"
  );
  assert.equal(
    apiRoute("/repos/acme/widget/issues/7/labels/omni-queue"),
    "/repos/{owner}/{repo}/issues/{n}/labels/{name}"
  );
  assert.equal(
    apiRoute("/repos/acme/widget/contents/state/release-v1.0.0.json"),
    "/repos/{owner}/{repo}/contents/{path}"
  );
  assert.equal(
    apiRoute("/repos/acme/widget/branches/release/v1.0.0"),
    "/repos/{owner}/{repo}/branches/{path}"
  );
  assert.equal(
    apiRoute("/repos/acme/widget/git/matching-refs/heads/omni-queue/"),
    "/repos/{owner}/{repo}/git/matching-refs/{path}"
  );
  assert.equal(
    apiRoute("/repos/acme/widget/actions/workflows/ci.yml/runs"),
    "/repos/{owner}/{repo}/actions/workflows/{name}/runs"
  );
  assert.equal(apiRoute("/user"), "/user");
  // GitHub Enterprise Server: the API root's own path is not part of the route.
  assert.equal(
    apiRoute("/api/v3/repos/acme/widget/pulls", "/api/v3"),
    "/repos/{owner}/{repo}/pulls"
  );
});

test("apiCalls counts every request by route, each page and each retry included", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 1 });
  fake.addPull({ number: 3 });
  fake.files.set(3, [{ filename: "a.txt" }, { filename: "b.txt" }, { filename: "c.txt" }]);
  assert.deepEqual(gh.apiCalls(), {});
  await gh.getPull(3);
  await gh.listPullFiles(3);
  fake.inject({ method: "GET", path: "/pulls/3", status: 502, body: { message: "bad" } });
  await gh.getPull(3);
  assert.deepEqual(gh.apiCalls(), {
    "GET /repos/{owner}/{repo}/pulls/{n}": 3,
    "GET /repos/{owner}/{repo}/pulls/{n}/files": 3,
  });
  // The counter matches what the server received.
  assert.equal(fake.requests.length, 6);
  // A copy: the caller cannot change the client's counts.
  gh.apiCalls()["GET /repos/{owner}/{repo}/pulls/{n}"] = 99;
  assert.equal(gh.apiCalls()["GET /repos/{owner}/{repo}/pulls/{n}"], 3);
});

test("sumApiCalls adds the clients up once each; diffApiCalls keeps what a tick added", () => {
  const a = { apiCalls: () => ({ "GET /x": 2, "POST /y": 1 }) };
  const b = { apiCalls: () => ({ "GET /x": 5 }) };
  // The same client twice (landGh is gh with landing.actor "app") counts once; a fake without
  // a counter, or a missing client, is skipped.
  const before = sumApiCalls([a, b, a, null, {}]);
  assert.deepEqual(before, { "GET /x": 7, "POST /y": 1 });
  assert.deepEqual(diffApiCalls(before, { "GET /x": 10, "POST /y": 1, "GET /z": 4 }), {
    "GET /x": 3,
    "GET /z": 4,
  });
  assert.deepEqual(diffApiCalls({}, {}), {});
});

test("formatApiCalls prints the total and the busiest routes, most first, ties by name", () => {
  assert.equal(formatApiCalls({}), "API calls: 0");
  assert.equal(
    formatApiCalls({ "GET /b": 2, "GET /a": 2, "POST /c": 5, "GET /d": 1 }, { top: 3 }),
    "API calls: 10 (POST /c ×5, GET /a ×2, GET /b ×2, +1 more route(s))"
  );
});
