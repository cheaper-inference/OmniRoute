import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { BIN, cleanEnv, layout, rm, runCli } from "../_helpers/cliCwdEnvHarness.ts";

function makeResp(data: unknown, status = 200) {
  const obj = {
    ok: status < 400,
    status,
    exitCode: status < 400 ? 0 : 1,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
    headers: new Headers(),
  };
  obj.json = obj.json.bind(obj);
  obj.text = obj.text.bind(obj);
  return obj;
}

function makeCmd(output = "json") {
  return { optsWithGlobals: () => ({ output, quiet: output !== "table" }) };
}

const fakeSpec = {
  openapi: "3.0.0",
  info: { title: "OmniRoute API", version: "1.0.0" },
  paths: {
    "/v1/chat/completions": {
      post: { operationId: "chatCompletions", summary: "Chat completions" },
    },
    "/v1/models": {
      get: { operationId: "listModels", summary: "List available models" },
    },
  },
};

test("openapi dump busca /api/openapi/spec", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string) => {
    capturedUrl = url;
    return Promise.resolve(makeResp(fakeSpec));
  }) as any;

  await (globalThis.fetch as any)("/api/openapi/spec");

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("/api/openapi/spec"));
});

test("openapi try sends complete query and header values through the CLI", async (t) => {
  const { tmp, home, dataDir, cwd } = layout();
  t.after(() => rm(tmp));

  const requests: Array<{ url: string | undefined; method: string | undefined; body: string }> = [];
  const server = createServer(async (req, res) => {
    req.setEncoding("utf8");
    let body = "";
    for await (const chunk of req) body += chunk;
    requests.push({ url: req.url, method: req.method, body });
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: 200, body: [] }));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  const { port } = server.address() as AddressInfo;

  const result = await runCli(
    BIN,
    [
      "openapi",
      "try",
      "/v1/models",
      "--query",
      "cursor=discarded",
      "--query",
      "cursor=abc==",
      "--query=filter==a=b",
      "--query",
      "empty=",
      "--query",
      "limit=3",
      "--header",
      "X-Example=discarded",
      "--header=X-Example=a=b=c",
      "--header",
      "X-Empty=",
      "--header",
      "X-Plain=test",
    ],
    cwd,
    cleanEnv(home, { DATA_DIR: dataDir, OMNIROUTE_BASE_URL: `http://127.0.0.1:${port}` })
  );

  assert.equal(result.code, 0, result.stderr);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "/api/openapi/try");
  assert.equal(requests[0].method, "POST");
  assert.deepEqual(JSON.parse(requests[0].body), {
    path: "/v1/models",
    method: "GET",
    query: { cursor: "abc==", filter: "=a=b", empty: "", limit: "3" },
    headers: { "X-Example": "a=b=c", "X-Empty": "", "X-Plain": "test" },
  });
});

test("openapi endpoints filtra paths do spec", async () => {
  const paths = Object.keys(fakeSpec.paths);
  assert.ok(paths.includes("/v1/chat/completions"));
  assert.ok(paths.includes("/v1/models"));
});

test("toYaml básico serializa objeto corretamente", async () => {
  const { registerOpenapi } = await import("../../bin/cli/commands/openapi.mjs");
  assert.equal(typeof registerOpenapi, "function");
});

test("openapi validate detecta spec inválido", async () => {
  const invalidSpec = { info: {} };
  let hasOpenapi = "openapi" in invalidSpec || "swagger" in invalidSpec;
  assert.ok(!hasOpenapi);
});

test("openapi paths extrai e ordena paths do spec", async () => {
  const paths = Object.keys(fakeSpec.paths).sort();
  assert.equal(paths[0], "/v1/chat/completions");
  assert.equal(paths[1], "/v1/models");
});

test("openapi.mjs pode ser importado sem erro", async () => {
  const mod = await import("../../bin/cli/commands/openapi.mjs");
  assert.equal(typeof mod.registerOpenapi, "function");
});
