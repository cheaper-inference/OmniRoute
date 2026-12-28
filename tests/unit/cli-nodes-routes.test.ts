/** `omniroute nodes` against the real /api/provider-nodes routes on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-nodes-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { getProviderNodeById, updateProviderNode } = await import("../../src/models/index.ts");
const nodesRoute = await import("../../src/app/api/provider-nodes/route.ts");
const nodeRoute = await import("../../src/app/api/provider-nodes/[id]/route.ts");
const { registerNodes } = await import("../../bin/cli/commands/nodes.mjs");

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const { method = "GET", headers, body } = init;
  const request = new Request(url, { method, headers, body });
  const id = new URL(url).pathname.split("/api/provider-nodes/")[1];
  if (id) {
    const params = Promise.resolve({ id: decodeURIComponent(id) });
    if (method === "PUT") return nodeRoute.PUT(request, { params });
    return new Response(null, { status: 405 });
  }
  return method === "POST" ? nodesRoute.POST(request) : nodesRoute.GET(request);
}) as typeof fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function nodes(...args: string[]) {
  const program = new Command().exitOverride().option("--output <format>").option("--quiet");
  registerNodes(program);
  let stdout = "";
  let stderr = "";
  const { exit } = process;
  const { write: writeOut } = process.stdout;
  const { write: writeErr } = process.stderr;
  // the test runner reports over stdout too, in binary chunks
  process.stdout.write = ((chunk: string | Uint8Array) => {
    if (typeof chunk !== "string") return writeOut.call(process.stdout, chunk);
    stdout += chunk;
    return true;
  }) as typeof writeOut;
  process.stderr.write = ((chunk: string) => ((stderr += chunk), true)) as typeof writeErr;
  process.exit = ((code: number) => {
    throw new Error(`exit ${code}: ${stderr}`);
  }) as typeof exit;
  try {
    await program.parseAsync(["--output", "json", "nodes", ...args], { from: "user" });
    return JSON.parse(stdout);
  } finally {
    process.exit = exit;
    process.stdout.write = writeOut;
    process.stderr.write = writeErr;
  }
}

test("nodes add creates a node that is reached by its prefix", async () => {
  const node = await nodes(
    ...["add", "--provider", "my-ollama", "--endpoint", "http://127.0.0.1:11434/v1"],
    ...["--auth-header", "X-Team=blue=1"]
  );
  assert.deepEqual(node.customHeaders, ["X-Team"], "the value is not printed");
  const { nodes: listed } = await nodes("list");
  assert.deepEqual(listed.find((n: { id: string }) => n.id === node.id).customHeaders, ["X-Team"]);
  const saved = await getProviderNodeById(node.id);
  assert.equal(saved?.type, "openai-compatible");
  assert.equal(saved?.prefix, "my-ollama");
  assert.equal(saved?.name, "my-ollama");
  assert.equal(saved?.apiType, "chat");
  assert.equal(saved?.baseUrl, "http://127.0.0.1:11434/v1");
  assert.deepEqual(saved?.customHeaders, { "X-Team": "blue=1" });
});

test("nodes add refuses an --auth-header without a name or a value", async () => {
  const add = ["add", "--provider", "bad-header", "--endpoint", "http://127.0.0.1:11434/v1"];
  for (const header of ["X-Team", "=blue"]) {
    await assert.rejects(nodes(...add, "--auth-header", header), /Expected <name>=<value>/);
  }
});

test("nodes add and update print why the server refused the node", async () => {
  const add = ["add", "--provider", "refused", "--endpoint", "http://127.0.0.1:11434/v1"];
  await assert.rejects(
    nodes(...add, "--auth-header", "Host=evil"),
    /exit 1: Error: 400 customHeaders/
  );
  const node = await nodes(...add);
  await assert.rejects(nodes("update", node.id, "--name", ""), /exit 1: Error: 400 name: /);
});

test("nodes add is not sent again when the server fails", async () => {
  const serve = globalThis.fetch;
  let sent = 0;
  globalThis.fetch = (async () => (sent++, new Response(null, { status: 503 }))) as typeof fetch;
  try {
    await assert.rejects(
      nodes("add", "--provider", "once", "--endpoint", "http://127.0.0.1:11434/v1"),
      /Error: 503/
    );
  } finally {
    globalThis.fetch = serve;
  }
  assert.equal(sent, 1);
});

test("nodes add --type creates an Anthropic compatible node", async () => {
  const node = await nodes(
    ...["add", "--provider", "my-claude", "--type", "anthropic-compatible"],
    ...["--endpoint", "http://127.0.0.1:9000/v1", "--name", "Local"]
  );
  assert.equal((await getProviderNodeById(node.id))?.type, "anthropic-compatible");
  assert.equal(node.name, "Local");
});

test("nodes get prints the node with that ID", async () => {
  const node = await nodes(
    ...["add", "--provider", "get-node", "--endpoint", "http://127.0.0.1:11434/v1"]
  );
  assert.equal((await nodes("get", node.id)).prefix, "get-node");
  await assert.rejects(nodes("get", "missing"), /exit 1: Node not found: missing/);
});

test("nodes update changes one field and keeps the others", async () => {
  const node = await nodes(
    ...["add", "--provider", "kept-node", "--endpoint", "http://127.0.0.1:11434/v1"]
  );
  await updateProviderNode(node.id, { modelsPath: "/custom-models" });

  await nodes("update", node.id, "--endpoint", "http://127.0.0.1:11435/v1");
  const saved = await getProviderNodeById(node.id);
  assert.equal(saved?.baseUrl, "http://127.0.0.1:11435/v1");
  assert.equal(saved?.name, "kept-node");
  assert.equal(saved?.prefix, "kept-node");
  assert.equal(saved?.apiType, "chat");
  assert.equal(saved?.modelsPath, "/custom-models");
});
