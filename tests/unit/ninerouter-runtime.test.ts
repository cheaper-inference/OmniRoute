import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

// Keep startup migrations and reasoning-cache cleanup off disk.
export const shouldPersistToDisk = false;
export function getDbInstance() {
  return { prepare: () => ({ run: () => ({ changes: 0 }) }) };
}

const events: string[] = [];
let state = "stopped";
let port = 21001;
let lookup = Promise.withResolvers<string>();
const failure = new Error("mock failure");

export function getSupervisor(tool: string) {
  events.push("registry:" + tool);
  if (state === "missing") return null;
  if (state === "error") throw failure;
  return {
    getStatus() {
      events.push("status");
      return {
        state,
        get port() {
          events.push("port");
          return port;
        },
      };
    },
  };
}

export function getOrCreateApiKey(tool: string) {
  events.push("lookup:" + tool);
  return lookup.promise;
}

test("NineRouter snapshots each running port before awaiting its own lookup", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected network access");
  });
  const mocked = new Set<string>();
  const hook = registerHooks({
    resolve(specifier, context, next) {
      const resolved = next(specifier, context);
      const path = new URL(resolved.url).pathname;
      if (
        path.endsWith("/src/lib/usage/migrations.ts") ||
        (path.endsWith("/src/lib/db/core.ts") &&
          context.parentURL?.endsWith("/src/lib/db/reasoningCache.ts"))
      ) {
        return { url: import.meta.url, shortCircuit: true };
      }
      if (
        path.endsWith("/src/lib/services/registry.ts") ||
        path.endsWith("/src/lib/services/apiKey.ts")
      ) {
        mocked.add(path);
        return { url: import.meta.url, shortCircuit: true };
      }
      return resolved;
    },
  });
  const { NineRouterExecutor } = await import("../../open-sse/executors/ninerouter.ts").finally(
    () => hook.deregister()
  );
  assert.equal(mocked.size, 2);
  class LocalExecutor extends NineRouterExecutor {
    protected override async dispatchRequest(url: string) {
      events.push(url);
      return new Response("{}");
    }
  }
  const executor = new LocalExecutor("http://127.0.0.1:21000");
  const input = { model: "9router/test", body: { messages: [] }, stream: false, credentials: {} };
  assert.deepEqual(events, []);
  for (const unavailable of ["missing", "stopped"]) {
    state = unavailable;
    const pending = executor.execute(input);
    assert.deepEqual(
      events.splice(0),
      state === "missing" ? ["registry:9router"] : ["registry:9router", "status"]
    );
    const result = await pending;
    assert.equal(result.response.status, 503);
    assert.equal(result.response.headers.get("X-Omni-Fallback-Hint"), "connection_cooldown");
    assert.equal((await result.response.json()).error.code, "service_not_running");
    assert.equal(result.url, "");
    assert.equal(result.transformedBody, null);
  }

  state = "running";
  const running = ["registry:9router", "status", "port", "lookup:9router"];
  for (const current of [21001, 21002]) {
    lookup = Promise.withResolvers<string>();
    const pending = executor.execute(input);
    assert.deepEqual(events.splice(0), running);
    port++;
    lookup.resolve("mock");
    await Promise.resolve();
    const url = "http://127.0.0.1:" + current + "/v1/chat/completions";
    assert.deepEqual(events.splice(0), [url]);
    assert.equal((await pending).url, url);
  }

  lookup = Promise.withResolvers<string>();
  const rejected = executor.execute(input);
  lookup.reject(failure);
  await assert.rejects(rejected, (error) => error === failure);
  assert.deepEqual(events.splice(0), running);
  state = "error";
  await assert.rejects(executor.execute(input), (error) => error === failure);
  assert.deepEqual(events, ["registry:9router"]);
});
