import test from "node:test";
import assert from "node:assert/strict";
import { GET } from "../../src/app/api/translator/history/route.ts";
import { logTranslationEvent } from "../../src/lib/translatorEvents.ts";

test("history limits the newest events and preserves the total and routing metadata", async (t) => {
  const key = "__translatorEvents";
  const previous = Object.getOwnPropertyDescriptor(globalThis, key);
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: [] });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, key, previous);
    else Reflect.deleteProperty(globalThis, key);
  });
  const url = "http://localhost/api/translator/history";
  const older = {
    id: "old",
    timestamp: 1,
    provider: " ",
    comboName: "",
    endpoint: "  ",
    connectionId: " ",
  };
  const newer = {
    id: "new",
    timestamp: 2,
    provider: "openai",
    comboName: "primary",
    endpoint: "/v1/responses",
    connectionId: "abcdefgh1234",
  };
  logTranslationEvent(newer);
  logTranslationEvent(older);
  const latest = {
    ...newer,
    routeProvider: newer.provider,
    routeCombo: newer.comboName,
    routeEndpoint: newer.endpoint,
    routeConnectionId: newer.connectionId,
    routeConnectionShortId: "abcdefgh",
    isComboRouted: true,
  };
  const limited = await GET(new Request(url + "?limit=1"));
  assert.equal(limited.status, 200);
  assert.deepEqual(await limited.json(), { success: true, total: 2, events: [latest] });
  const all = await GET(new Request(url));
  assert.equal(all.status, 200);
  assert.deepEqual(await all.json(), {
    success: true,
    total: 2,
    events: [
      latest,
      {
        ...older,
        routeProvider: null,
        routeCombo: null,
        routeEndpoint: null,
        routeConnectionId: null,
        routeConnectionShortId: null,
        isComboRouted: false,
      },
    ],
  });
});
