import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { createQoderImageSession } from "../../open-sse/services/qoderCloudAgents.ts";

const CLOUD_PATH = "/api/v1/cloud";
const SETUP_CACHE_LIMIT = 256;

function fakeCloud(t: TestContext) {
  const prepared = new Map<string, number>();
  const staleOnce = new Set<string>();
  const cloud = async (input: RequestInfo | URL, init?: RequestInit) => {
    const path = new URL(String(input)).pathname.slice(CLOUD_PATH.length);
    const method = init?.method || "GET";
    const token = new Headers(init?.headers).get("authorization") ?? "";
    if (method === "GET") return Response.json({ data: [], has_more: false });
    if (path === "/environments") {
      prepared.set(token, (prepared.get(token) ?? 0) + 1);
      return Response.json({ id: "env" });
    }
    if (path === "/agents") return Response.json({ id: "agent" });
    if (path === "/sessions" && staleOnce.delete(token)) {
      return Response.json({}, { status: 404 });
    }
    return Response.json({ id: "session" });
  };
  t.mock.method(globalThis, "fetch", cloud);
  return {
    preparedFor: (pat: string) => prepared.get(`Bearer ${pat}`) ?? 0,
    rejectNextSession: (pat: string) => staleOnce.add(`Bearer ${pat}`),
  };
}

test("Qoder setup cache refreshes a stale entry in place and evicts only the oldest account at the limit", async (t) => {
  const cloud = fakeCloud(t);
  const { signal } = new AbortController();
  const account = (index: number) => `pt-cache-${index}`;

  for (let index = 0; index < SETUP_CACHE_LIMIT; index++) {
    assert.equal(await createQoderImageSession(account(index), signal), "session");
  }
  assert.equal(cloud.preparedFor(account(0)), 1);

  // A 404 on session creation replaces that account's setup without evicting another account.
  cloud.rejectNextSession(account(200));
  assert.equal(await createQoderImageSession(account(200), signal), "session");
  assert.equal(cloud.preparedFor(account(200)), 2);
  await createQoderImageSession(account(0), signal);
  assert.equal(cloud.preparedFor(account(0)), 1);

  // One account past the limit evicts the oldest entry and keeps the rest.
  await createQoderImageSession(account(SETUP_CACHE_LIMIT), signal);
  await createQoderImageSession(account(1), signal);
  assert.equal(cloud.preparedFor(account(1)), 1);
  await createQoderImageSession(account(0), signal);
  assert.equal(cloud.preparedFor(account(0)), 2);
});
