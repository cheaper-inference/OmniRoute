// The Agent Bridge page reads its first state from a management route of its own server.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import {
  trackOwnConnections,
  wrapRequestListenerWithPeerStamp,
} from "../../../scripts/dev/peer-stamp.mjs";
import { cleanupTempDataDir } from "../../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agent-bridge-page-"));
const CHANGED_ENV = ["DATA_DIR", "OMNIROUTE_PEER_STAMP_TOKEN", "OMNIROUTE_BASE_URL"];
const originalEnv = new Map(CHANGED_ENV.map((name) => [name, process.env[name]]));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_PEER_STAMP_TOKEN = "agent-bridge-page-stamp";
trackOwnConnections();

const settingsDb = await import("../../../src/lib/db/settings.ts");
const { runAuthzPipeline } = await import("../../../src/server/authz/pipeline.ts");
const { default: AgentBridgePage } =
  await import("../../../src/app/(dashboard)/dashboard/tools/agent-bridge/page.tsx");

const answers: string[] = [];
const server = http.createServer(
  wrapRequestListenerWithPeerStamp(async (req: http.IncomingMessage, res: http.ServerResponse) => {
    const request = new NextRequest("http://127.0.0.1" + req.url, {
      headers: req.headers as Record<string, string>,
    });
    const verdict = await runAuthzPipeline(request, { enforce: true });
    answers.push(req.url + " " + verdict.status);
    res.writeHead(verdict.status, { "content-type": "application/json" });
    res.end(JSON.stringify({ serverState: { running: true } }));
  })
);

test.before(async () => {
  await settingsDb.updateSettings({ requireLogin: false });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  process.env.OMNIROUTE_BASE_URL = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
});

test.after(async () => {
  server.closeAllConnections();
  server.close();
  for (const [name, value] of originalEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  await cleanupTempDataDir(TEST_DATA_DIR);
});

test("with the login off, the page opens with the state of the running bridge", async () => {
  const page = await AgentBridgePage();
  assert.deepEqual(answers, ["/api/tools/agent-bridge/state 200"]);
  assert.equal(page.props.initialData.serverState.running, true);
});
