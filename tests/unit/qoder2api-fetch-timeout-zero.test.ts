// FETCH_TIMEOUT_MS=0 (or REQUEST_TIMEOUT_MS=0 feeding it) means "no fetch-start deadline" for
// every executor (runtimeTimeouts allowZero, base.ts skips the timer). The qoder2api route must
// read it the same way instead of aborting the request at once. Own process: the value is read
// once when open-sse/config/constants.ts loads.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import type { AddressInfo } from "node:net";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qoder2api-timeout-zero-"));
process.env.DATA_DIR = dataDir;
process.env.FETCH_TIMEOUT_MS = "0";
const { Qoder2apiExecutor } = await import("../../open-sse/executors/qoder2api.ts");

const server = http.createServer((_req, res) => {
  setTimeout(() => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end('{"ok":true}');
  }, 30);
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
test.after(() => {
  server.close();
  server.closeAllConnections();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("FETCH_TIMEOUT_MS=0 means no fetch-start deadline, not an immediate abort", async () => {
  process.env.QODER2API_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  for (const stream of [false, true]) {
    const { response } = await new Qoder2apiExecutor().execute({
      model: "kimi-k3",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream,
      credentials: {
        apiKey: "pt-zero-fixture",
        providerSpecificData: { qoder2apiMode: "passthrough" },
      },
    });
    assert.equal(response.status, 200, `stream=${stream}`);
    assert.deepEqual(await response.json(), { ok: true });
  }
});
