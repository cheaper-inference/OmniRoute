import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const events: unknown[] = [];
const pending = Promise.withResolvers<void>();
const guardFailure = new Error("guard failed");

// The module hook below substitutes these exports for both production dependencies.
export function isClaudeExtraUsageBlockEnabled(provider: unknown, data: unknown) {
  events.push(["guard", provider, data]);
  if (data === "throw") throw guardFailure;
  return data === "enabled";
}

export function fetchLiveProviderLimits(id: string) {
  events.push(["fetch", id]);
  if (id === "sync") throw new Error("sync failure");
  if (id === "async") return Promise.reject("async failure");
  return pending.promise;
}

test("Claude usage checks eligibility before handling refresh failures", async () => {
  const mocked = new Set<string>();
  const hook = registerHooks({
    resolve(specifier, context, next) {
      const resolved = next(specifier, context);
      const path = new URL(resolved.url).pathname;
      if (
        path.endsWith("/src/lib/usage/providerLimits.ts") ||
        path.endsWith("/src/lib/providers/claudeExtraUsage.ts")
      ) {
        mocked.add(path);
        return { url: import.meta.url, shortCircuit: true };
      }
      return resolved;
    },
  });
  const { maybeSyncClaudeExtraUsageState } =
    await import("../../open-sse/handlers/chatCore/telemetryHelpers.ts").finally(() =>
      hook.deregister()
    );
  assert.equal(mocked.size, 2);
  const log = {
    debug: (...args: unknown[]) => events.push(["debug", ...args]),
    warn: (...args: unknown[]) => events.push(["warn", ...args]),
  };
  const sync = (connectionId: string, providerSpecificData = "enabled") =>
    maybeSyncClaudeExtraUsageState({ provider: "claude", connectionId, providerSpecificData, log });

  await sync("");
  assert.deepEqual(events, []);
  await sync("skip", "disabled");
  await assert.rejects(sync("skip", "throw"), (error) => error === guardFailure);
  assert.deepEqual(events.splice(0), [
    ["guard", "claude", "disabled"],
    ["guard", "claude", "throw"],
  ]);

  const guard = ["guard", "claude", "enabled"];
  const refresh = sync("pending").then((value) => events.push(["done", value]));
  assert.deepEqual(events, [guard, ["fetch", "pending"]]);
  await Promise.resolve();
  assert.equal(events.length, 2);
  pending.resolve();
  await refresh;
  assert.deepEqual(events.splice(0), [guard, ["fetch", "pending"], ["done", undefined]]);

  for (const id of ["sync", "async"]) {
    const result = sync(id);
    assert.equal(events.length, id === "sync" ? 3 : 2);
    assert.equal(await result, undefined);
    assert.deepEqual(events.splice(0), [
      guard,
      ["fetch", id],
      ["debug", "CLAUDE_USAGE", "Failed to sync Claude extra-usage state: " + id + " failure"],
    ]);
  }
});
