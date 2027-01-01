import test from "node:test";
import assert from "node:assert/strict";

import {
  NotionAuthError,
  NotionNotFoundError,
  NotionRateLimitError,
  NotionValidationError,
  NotionServerError,
  NotionTimeoutError,
} from "../../src/lib/notion/api.ts";

test("NotionAuthError has correct name", () => {
  const err = new NotionAuthError("bad token");
  assert.equal(err.name, "NotionAuthError");
  assert.equal(err.message, "bad token");
});

test("NotionNotFoundError has correct name", () => {
  const err = new NotionNotFoundError("not found");
  assert.equal(err.name, "NotionNotFoundError");
});

test("NotionRateLimitError has retryAfter property", () => {
  const err = new NotionRateLimitError("rate limited", 5);
  assert.equal(err.retryAfter, 5);
  assert.equal(err.name, "NotionRateLimitError");
});

test("NotionValidationError has correct name", () => {
  const err = new NotionValidationError("invalid");
  assert.equal(err.name, "NotionValidationError");
});

test("NotionServerError has correct name", () => {
  const err = new NotionServerError("server error");
  assert.equal(err.name, "NotionServerError");
});

test("NotionTimeoutError has correct name", () => {
  const err = new NotionTimeoutError("timed out");
  assert.equal(err.name, "NotionTimeoutError");
});

test("createNotionClient returns object with expected methods", async () => {
  const { createNotionClient } = await import("../../src/lib/notion/api.ts");
  const client = createNotionClient("test-token");
  assert.deepEqual(Object.keys(client), [
    "searchPagesAndDatabases",
    "getPage",
    "listBlockChildren",
    "queryDatabase",
    "getDatabase",
    "appendBlocks",
  ]);
  assert.equal(typeof client.searchPagesAndDatabases, "function");
  assert.equal(typeof client.getPage, "function");
  assert.equal(typeof client.listBlockChildren, "function");
  assert.equal(typeof client.queryDatabase, "function");
  assert.equal(typeof client.getDatabase, "function");
  assert.equal(typeof client.appendBlocks, "function");
});

test("Notion retries use the rate limit delay and then the server backoff before a terminal error", async (t) => {
  const { createNotionClient } = await import("../../src/lib/notion/api.ts");
  const responses = [
    Response.json({ message: "Retry after 2" }, { status: 429 }),
    Response.json({ message: "unavailable" }, { status: 503 }),
    Response.json({ message: "missing" }, { status: 404 }),
  ];
  const fetchMock = t.mock.method(globalThis, "fetch", async () => responses.shift()!);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const done = assert.rejects(
    createNotionClient("test-token").getPage("sample"),
    NotionNotFoundError
  );
  const advance = async (ms: number) => {
    t.mock.timers.tick(ms);
    await new Promise<void>((resolve) => setImmediate(resolve));
  };
  await advance(0);
  await advance(2199);
  assert.equal(fetchMock.mock.callCount(), 1);
  await advance(1);
  await advance(999);
  assert.equal(fetchMock.mock.callCount(), 2);
  await advance(1);
  await done;
  assert.equal(fetchMock.mock.callCount(), 3);
});

test("Notion converts an aborted fetch to a timeout without retrying", async (t) => {
  const { createNotionClient } = await import("../../src/lib/notion/api.ts");
  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw Object.assign(new Error("aborted"), { name: "AbortError" });
  });
  await assert.rejects(createNotionClient("test-token").getPage("sample"), NotionTimeoutError);
  assert.equal(fetchMock.mock.callCount(), 1);
});
