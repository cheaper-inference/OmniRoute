import assert from "node:assert/strict";
import { test } from "node:test";
import {
  connectionCircuitBreakerName,
  decodeConnectionCircuitBreakerName,
} from "../../../open-sse/services/connectionCircuitBreaker.ts";
import {
  getCircuitBreakerStatus,
  recordRefreshFailure,
  recordRefreshSuccess,
} from "../../../open-sse/services/tokenRefresh/circuitBreaker.ts";

test("refresh breaker writes the shared connection codec and keeps the provider key", () => {
  recordRefreshFailure("openai", {
    scope: "connection",
    connectionId: "raw::conn::id",
    failureThreshold: 1,
  });
  const keys = Object.keys(getCircuitBreakerStatus());
  assert.deepEqual(keys, [connectionCircuitBreakerName("openai", "raw::conn::id")]);
  assert.ok(!keys.some((key) => key.includes("::conn::")));
  recordRefreshSuccess("openai", { scope: "connection", connectionId: "raw::conn::id" });
  assert.deepEqual(Object.keys(getCircuitBreakerStatus()), []);

  recordRefreshFailure("openai", { scope: "provider", failureThreshold: 1 });
  assert.deepEqual(Object.keys(getCircuitBreakerStatus()), ["openai"]);
  recordRefreshSuccess("openai", { scope: "provider" });
  assert.deepEqual(Object.keys(getCircuitBreakerStatus()), []);
});

test("the encoded form is pinned and non-canonical spellings are rejected", () => {
  assert.equal(
    connectionCircuitBreakerName("openai", "eligible"),
    "v2:conn:u16:bwBwAGUAbgBhAGkA:ZQBsAGkAZwBpAGIAbABlAA"
  );
  const name = connectionCircuitBreakerName("openai", "eligible");
  assert.equal(decodeConnectionCircuitBreakerName(name.slice(0, -1)), null);
  assert.equal(decodeConnectionCircuitBreakerName(`${name}:extra`), null);
  assert.equal(
    decodeConnectionCircuitBreakerName(name.replace(":ZQBsAGkAZwBpAGIAbABlAA", ":A")),
    null
  );
  assert.equal(decodeConnectionCircuitBreakerName("openai::conn::eligible"), null);
  assert.equal(decodeConnectionCircuitBreakerName("v2:conn:u16:bwBwAGUAbgBhAGkA:"), null);
  assert.equal(decodeConnectionCircuitBreakerName("v2:conn:u16:ab$c:ZQBsAGkAZwBpAGIAbABlAA"), null);
});

test("a multi-byte 200-character id still round-trips", () => {
  const id = "中".repeat(200);
  const name = connectionCircuitBreakerName("openai", id);
  assert.equal(decodeConnectionCircuitBreakerName(name)?.connectionId, id);
  assert.ok(name.length < 2200);
});

test("refresh breaker keeps the full raw connection id", () => {
  const raw = "long\u0000tail";
  recordRefreshFailure("openai", { scope: "connection", connectionId: raw, failureThreshold: 1 });
  const [key] = Object.keys(getCircuitBreakerStatus());
  assert.equal(key, connectionCircuitBreakerName("openai", raw));
  assert.ok(key.endsWith(Buffer.from(raw, "utf16le").toString("base64url")));
  recordRefreshSuccess("openai", { scope: "connection", connectionId: raw });
});

test("a padded connection id is encoded byte-for-byte and never trimmed", () => {
  const padded = "  pad  ";
  assert.equal(
    connectionCircuitBreakerName("openai", padded),
    "v2:conn:u16:bwBwAGUAbgBhAGkA:IAAgAHAAYQBkACAAIAA"
  );
  assert.notEqual(
    connectionCircuitBreakerName("openai", padded),
    connectionCircuitBreakerName("openai", padded.trim())
  );
  recordRefreshFailure("openai", {
    scope: "connection",
    connectionId: padded,
    failureThreshold: 1,
  });
  assert.deepEqual(Object.keys(getCircuitBreakerStatus()), [
    "v2:conn:u16:bwBwAGUAbgBhAGkA:IAAgAHAAYQBkACAAIAA",
  ]);
  recordRefreshSuccess("openai", { scope: "connection", connectionId: padded });
  assert.deepEqual(Object.keys(getCircuitBreakerStatus()), []);
});

test("an over-long connection id is rejected by the decoder", () => {
  const ascii = "a".repeat(201);
  assert.equal(
    decodeConnectionCircuitBreakerName(connectionCircuitBreakerName("openai", ascii)),
    null
  );
  const cjk = "\u4e2d".repeat(201);
  assert.equal(
    decodeConnectionCircuitBreakerName(connectionCircuitBreakerName("openai", cjk)),
    null
  );
});

test("codec preserves every UTF-16 code unit in both opaque fields", () => {
  const units = ["\uD800", "\uD801", "\uFFFD"];
  const names = units.flatMap((provider) =>
    units.map((id) => {
      const key = connectionCircuitBreakerName(provider, id);
      assert.deepEqual(decodeConnectionCircuitBreakerName(key), { provider, connectionId: id });
      return key;
    })
  );
  assert.equal(new Set(names).size, units.length ** 2);
});
