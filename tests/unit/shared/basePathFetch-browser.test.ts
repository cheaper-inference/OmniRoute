import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import {
  __resetBasePathFetchForTests,
  installBasePathFetch,
} from "../../../src/shared/utils/basePathFetch";

class FakeEventSource {
  constructor(
    readonly url: string,
    readonly options?: EventSourceInit
  ) {}
}

const origin = "https://app.test";

function setupBrowser(t: TestContext) {
  const priorWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const priorFetch = globalThis.fetch;
  const inputs: (RequestInfo | URL)[] = [];
  t.after(() => {
    __resetBasePathFetchForTests();
    globalThis.fetch = priorFetch;
    if (priorWindow) Object.defineProperty(globalThis, "window", priorWindow);
    else Reflect.deleteProperty(globalThis, "window");
  });
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { location: { origin }, EventSource: FakeEventSource },
  });
  globalThis.fetch = async (input) => {
    inputs.push(input);
    return new Response(null);
  };
  return inputs;
}

test("base path rewriting preserves URL parameters and leaves the caller's URL untouched", async (t) => {
  const inputs = setupBrowser(t);
  installBasePathFetch("/app");
  const url = new URL("/models?sort=name#recent", origin);
  await fetch(url);
  assert.ok(inputs[0] instanceof URL);
  assert.equal(inputs[0].href, origin + "/app/models?sort=name#recent");
  assert.equal(url.pathname, "/models");
});

test("same-origin requests retain their method and headers while external requests pass through", async (t) => {
  const inputs = setupBrowser(t);
  installBasePathFetch("/app");
  const local = new Request(origin + "/api/items", {
    method: "POST",
    headers: { "X-Example": "keep" },
  });
  const external = new Request("https://other.test/api/items");
  await fetch(local);
  await fetch(external);
  assert.ok(inputs[0] instanceof Request);
  assert.equal(inputs[0].url, origin + "/app/api/items");
  assert.equal(inputs[0].method, "POST");
  assert.equal(inputs[0].headers.get("X-Example"), "keep");
  assert.equal(inputs[1], external);
});

test("EventSource keeps its prototype and options until the last distinct subscriber leaves", async (t) => {
  const inputs = setupBrowser(t);
  const first = installBasePathFetch("/app");
  const second = installBasePathFetch("/app");
  first();
  first();
  const options = { withCredentials: true };
  const stream = new window.EventSource("/events", options);
  assert.ok(stream instanceof FakeEventSource);
  assert.equal(stream.url, "/app/events");
  assert.equal(stream.options, options);
  assert.equal(
    new window.EventSource(new URL("/events?q=1", origin)).url,
    origin + "/app/events?q=1"
  );
  await fetch("/items");
  second();
  assert.equal(window.EventSource, FakeEventSource);
  await fetch("/items");
  assert.deepEqual(inputs, ["/app/items", "/items"]);
});

test("reset restores both browser APIs even when a consumer has not uninstalled", async (t) => {
  const inputs = setupBrowser(t);
  installBasePathFetch("/app");
  __resetBasePathFetchForTests();
  assert.equal(window.EventSource, FakeEventSource);
  await fetch("/events");
  assert.deepEqual(inputs, ["/events"]);
});

test("a saved fetch wrapper delegates without rewriting after uninstall", async (t) => {
  const inputs = setupBrowser(t);
  const uninstall = installBasePathFetch("/app");
  const savedFetch = globalThis.fetch;
  uninstall();
  await savedFetch("/items");
  assert.deepEqual(inputs, ["/items"]);
});

test("installation without fetch leaves EventSource and the next installation unaffected", async (t) => {
  const inputs = setupBrowser(t);
  const native = globalThis.fetch;
  Reflect.deleteProperty(globalThis, "fetch");
  const inactive = installBasePathFetch("/unused");
  assert.equal(window.EventSource, FakeEventSource);
  globalThis.fetch = native;
  const active = installBasePathFetch("/app");
  inactive();
  await fetch("/items");
  active();
  assert.deepEqual(inputs, ["/app/items"]);
  assert.equal(window.EventSource, FakeEventSource);
});
