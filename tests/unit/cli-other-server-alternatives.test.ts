// What a refusal of bin/cli/local-only.mjs tells the user to run must do the work on the other
// server. Each request goes through the authz pipeline and then to its route, the way Next calls
// them, with a token of the scope that `omniroute connect` asks for by default.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import test from "node:test";
import { NextRequest } from "next/server";
import { waitForConnectionFollowUps } from "../../src/lib/providers/connectionFollowUps.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

const serverDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-other-server-"));
process.env.DATA_DIR = serverDir;
process.env.API_KEY_SECRET = "fixture-other-server";

// The internet: an upstream provider that accepts every key. Some imports below already call it.
const internet = async () => Response.json({ data: [] });
const { fetch: realFetch } = globalThis;
globalThis.fetch = internet;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createAccessToken } = await import("../../src/lib/db/accessTokens.ts");
const { getProviderConnections } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { runAuthzPipeline } = await import("../../src/server/authz/pipeline.ts");
const connections = await import("../../src/app/api/providers/route.ts");
const connection = await import("../../src/app/api/providers/[id]/route.ts");
const connectionTest = await import("../../src/app/api/providers/[id]/test/route.ts");
const expiration = await import("../../src/app/api/providers/expiration/route.ts");

// From here on DATA_DIR is this machine's. The server above keeps its own.
globalThis.fetch = realFetch;
const { dataDir, omniroute, useContext } = await import("./_helpers/cliSandbox.ts");
const { fetch } = globalThis;
globalThis.fetch = (input, init) =>
  String(input).startsWith("http://elsewhere.test:") ? fetch(input, init) : internet();

type Handler = (request: Request, context: { params: Promise<{ id: string }> }) => Response;

function findRoute(pathname: string): [Record<string, unknown>, string] {
  if (pathname === "/api/health") return [{ GET: () => Response.json({}) }, ""];
  if (pathname === "/api/providers") return [connections, ""];
  if (pathname === "/api/providers/expiration") return [expiration, ""];
  const [, id, action] = /^\/api\/providers\/([^/]+)(\/test)?$/.exec(pathname) ?? [];
  return [action ? connectionTest : connection, id];
}

const server = http.createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk);
  const request = new NextRequest(new URL(req.url ?? "/", "http://localhost"), {
    method: req.method,
    headers: new Headers(req.headers as Record<string, string>),
    body: chunks.length ? Buffer.concat(chunks) : undefined,
  });
  let response: Response = await runAuthzPipeline(request, { enforce: true });
  if (response.headers.get("x-middleware-next") === "1") {
    const [route, id] = findRoute(request.nextUrl.pathname);
    response = await (route[request.method] as Handler)(request, {
      params: Promise.resolve({ id }),
    });
  }
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(await response.text());
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://elsewhere.test:${(server.address() as AddressInfo).port}`;

settleConnectionFollowUpsAfterEachTest();

test.after(() => {
  server.close();
  server.closeAllConnections();
  resetDbInstance();
  for (const dir of [serverDir, dataDir])
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the suggested commands act on the other server", async () => {
  await updateSettings({ requireLogin: true, password: "$2b$10$fixture" });
  const { secret } = createAccessToken({ name: "laptop", scope: "admin" });
  useContext(url, "prod", secret);
  const run = async (...args: string[]) => {
    const { code, all } = await omniroute(...args);
    assert.equal(code, 0, `${args.join(" ")}: ${all}`);
    return all;
  };
  const stored = async () =>
    (await getProviderConnections()).map(({ name, apiKey }) => `${name}: ${apiKey}`);

  process.env.PROVIDER_KEY = "sk-first";
  await run("providers", "add", "openai", "--name", "mine", "--credential-env", "PROVIDER_KEY");
  assert.deepEqual(await stored(), ["mine: sk-first"]);
  // A new connection is off until its automatic test passes, after the command has returned.
  assert.equal(await waitForConnectionFollowUps(10_000), true, "the automatic test ended");

  assert.match(await run("providers", "status"), /openai +mine/);
  assert.match(await run("test", "mine"), /Connection successful/);
  assert.match(await run("test", "--all-providers", "--json"), /"success": true/);

  const { stdin } = process;
  Object.defineProperty(process, "stdin", { value: Readable.from(["sk-second"]) });
  await run("providers", "edit", "mine", "--credential-stdin");
  Object.defineProperty(process, "stdin", { value: stdin });
  assert.deepEqual(await stored(), ["mine: sk-second"]);

  await run("providers", "remove", "mine", "--yes");
  assert.deepEqual(await stored(), []);
  assert.deepEqual(fs.readdirSync(dataDir), ["config.json"], "nothing was written here");
});
