import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveLiveWsPath,
  getLiveWsPath,
  isLiveWsServerEnabled,
  isLiveWsSameOriginRelayActive,
  LIVE_WS_SAME_ORIGIN_RELAY_FLAG,
  resolveLiveWsUrl,
} from "../../src/shared/utils/wsPath.ts";

test("the server flag defaults on and only explicit enabled values opt in when set", () => {
  assert.equal(isLiveWsServerEnabled({}), true);
  for (const flag of ["1", "TrUe"]) {
    assert.equal(isLiveWsServerEnabled({ OMNIROUTE_ENABLE_LIVE_WS: flag }), true);
  }
  for (const flag of ["0", "false", "", "invalid"]) {
    assert.equal(isLiveWsServerEnabled({ OMNIROUTE_ENABLE_LIVE_WS: flag }), false);
  }
});

test("path extraction falls back on malformed WebSocket URLs and ignores query strings", () => {
  assert.equal(deriveLiveWsPath("wss://["), "/live-ws");
  assert.equal(deriveLiveWsPath("https://dashboard.example.test/events"), "/live-ws");
  assert.equal(deriveLiveWsPath("wss://dashboard.example.test/events?mode=live#view"), "/events");
});

test("the runtime path is resolved again when the operator changes the public URL", () => {
  const previous = process.env.LIVE_WS_PUBLIC_URL;
  const previousBuildUrl = process.env.NEXT_PUBLIC_LIVE_WS_PUBLIC_URL;
  try {
    process.env.LIVE_WS_PUBLIC_URL = "wss://dashboard.example.test/first";
    assert.equal(getLiveWsPath(), "/first");
    process.env.LIVE_WS_PUBLIC_URL = "wss://dashboard.example.test/second";
    assert.equal(getLiveWsPath(), "/second");
    delete process.env.LIVE_WS_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_LIVE_WS_PUBLIC_URL;
    assert.equal(getLiveWsPath(), "/live-ws");
  } finally {
    if (previousBuildUrl === undefined) delete process.env.NEXT_PUBLIC_LIVE_WS_PUBLIC_URL;
    else process.env.NEXT_PUBLIC_LIVE_WS_PUBLIC_URL = previousBuildUrl;
    if (previous === undefined) delete process.env.LIVE_WS_PUBLIC_URL;
    else process.env.LIVE_WS_PUBLIC_URL = previous;
  }
});

test("same-origin URLs use the live path when the default is invalid or has no dedicated path", () => {
  const location = {
    protocol: "https:",
    hostname: "dashboard.example.test",
    host: "dashboard.example.test:8443",
  };
  for (const defaultUrl of ["not a URL", "wss://default.example.test/"]) {
    assert.equal(
      resolveLiveWsUrl({ location, defaultUrl, handshakePath: "relative" }),
      "wss://dashboard.example.test:8443/live-ws"
    );
  }
});

test("the relay requires the server wrapper's boolean flag", () => {
  const key = LIVE_WS_SAME_ORIGIN_RELAY_FLAG;
  const original = Object.getOwnPropertyDescriptor(globalThis, key);
  try {
    Object.defineProperty(globalThis, key, { configurable: true, value: "true" });
    assert.equal(isLiveWsSameOriginRelayActive(), false);
    Object.defineProperty(globalThis, key, { configurable: true, value: true });
    assert.equal(isLiveWsSameOriginRelayActive(), true);
  } finally {
    if (original) Object.defineProperty(globalThis, key, original);
    else Reflect.deleteProperty(globalThis, key);
  }
});
