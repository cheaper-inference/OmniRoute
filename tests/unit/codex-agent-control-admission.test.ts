import assert from "node:assert/strict";
import { test } from "node:test";
import { getCodexAgentHub } from "../../src/server/realtime/codexAgentHub";
import { prepareCodexAgentControl } from "../../src/server/realtime/prepareCodexAgentControl";

const token = "fake-peer-stamp";
const ownerKey = "test-owner-key";

function controllerRequest(handle: string, key: string, peerToken = token) {
  const headers = {
    authorization: `Bearer ${key}`,
    "x-omniroute-peer-ip": `${peerToken}|127.0.0.1`,
    "x-omniroute-via-proxy": `${peerToken}|1`,
    "x-omniroute-client-ip": `${peerToken}|198.51.100.4`,
    "x-omniroute-peer-locality": "loopback",
    "x-omniroute-trusted-client-ip": "192.0.2.1",
  };
  return new Request(`http://omniroute.invalid/v1/realtime/calls/${handle}/control`, { headers });
}

test("binds the controller to the originating bearer and the actual proxy client", async (t) => {
  const previous = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  process.env.OMNIROUTE_PEER_STAMP_TOKEN = token;
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
    else process.env.OMNIROUTE_PEER_STAMP_TOKEN = previous;
  });
  const hub = getCodexAgentHub();
  const requests: Request[] = [];
  let authorized = true;
  const call = hub.create(ownerKey, "codex/gpt-live-1.1-codex", {
    async authorize(request) {
      requests.push(request);
      return authorized ? null : new Response(null, { status: 401 });
    },
  });
  assert.ok(call);
  t.after(() => call.end("call_closed"));

  const noAuth = await prepareCodexAgentControl(
    new Request("http://omniroute.invalid"),
    call.handle
  );
  assert.ok(noAuth instanceof Response);
  assert.equal(noAuth.status, 401);
  const forged = await prepareCodexAgentControl(
    controllerRequest(call.handle, ownerKey, "forged"),
    call.handle
  );
  assert.ok(forged instanceof Response);
  assert.equal(forged.status, 403);
  const wrongOwner = await prepareCodexAgentControl(
    controllerRequest(call.handle, "another-key"),
    call.handle
  );
  assert.ok(wrongOwner instanceof Response);
  assert.equal(wrongOwner.status, 404);
  assert.equal(requests.length, 0);

  const prepared = await prepareCodexAgentControl(
    controllerRequest(call.handle, ownerKey),
    call.handle
  );
  assert.ok(!(prepared instanceof Response));
  assert.equal(requests.length, 1);
  assert.equal(requests[0].headers.get("x-omniroute-peer-locality"), "remote");
  assert.equal(requests[0].headers.get("x-omniroute-trusted-client-ip"), "198.51.100.4");
  const events: unknown[] = [];
  const closes: number[] = [];
  assert.ok(
    prepared.attachController({
      send: (event) => events.push(event),
      close: (code) => closes.push(code),
    })
  );
  authorized = false;
  assert.equal(await prepared.check(), false);
  assert.equal(requests.length, 2);
  assert.deepEqual(events, [
    { type: "controller.registered" },
    { type: "error", code: "policy_denied" },
  ]);
  assert.deepEqual(closes, [1008]);
  assert.equal(hub.authenticate(call.handle, ownerKey), null);
});
